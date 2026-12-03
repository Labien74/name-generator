// @vitest-environment node
import { spawnSync } from "node:child_process";
import { mkdtempSync, readFileSync, writeFileSync, existsSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const script = join(dirname(fileURLToPath(import.meta.url)), "loop-budget-guard.mjs");

let dir;
let budgetFile;

beforeEach(() => {
  dir = mkdtempSync(join(tmpdir(), "loop-budget-"));
  budgetFile = join(dir, "loop-budget.json");
});

afterEach(() => rmSync(dir, { recursive: true, force: true }));

function run(command, raw) {
  const input = raw ?? JSON.stringify({ tool_name: "Bash", tool_input: { command } });
  const res = spawnSync(process.execPath, [script], {
    input,
    env: { ...process.env, LOOP_BUDGET_FILE: budgetFile },
    encoding: "utf8",
  });
  expect(res.status).toBe(0);
  return res.stdout.trim() ? JSON.parse(res.stdout) : null;
}

const budget = () => JSON.parse(readFileSync(budgetFile, "utf8"));

describe("loop-budget-guard", () => {
  it("stays silent on unrelated commands and creates no state", () => {
    expect(run("npm test")).toBeNull();
    expect(existsSync(budgetFile)).toBe(false);
  });

  it("never auto-approves: a pass-through prints nothing, so normal permission prompts still apply", () => {
    expect(run("git commit -m x")).toBeNull();
  });

  it("starts a fresh loop on a new branch", () => {
    writeFileSync(budgetFile, JSON.stringify({ maxIterations: 10, maxMinutes: 240, iterations: 7, startedAt: "2000-01-01T00:00:00Z" }));
    expect(run("git checkout -b feat/x")).toBeNull();
    expect(budget().iterations).toBe(0);
    expect(Date.now() - Date.parse(budget().startedAt)).toBeLessThan(60_000);
  });

  it("treats git switch -c as a new branch too", () => {
    writeFileSync(budgetFile, JSON.stringify({ maxIterations: 10, maxMinutes: 240, iterations: 7, startedAt: new Date().toISOString() }));
    run("git switch -c feat/x");
    expect(budget().iterations).toBe(0);
  });

  it("counts commits", () => {
    run("git checkout -b feat/x");
    run("git add . && git commit -m one");
    run("git commit -m two");
    expect(budget().iterations).toBe(2);
  });

  it("denies the commit that goes over the iteration limit", () => {
    writeFileSync(budgetFile, JSON.stringify({ maxIterations: 10, maxMinutes: 240, iterations: 10, startedAt: new Date().toISOString() }));
    const out = run("git commit -m eleven");
    expect(out.hookSpecificOutput.permissionDecision).toBe("deny");
    expect(out.hookSpecificOutput.permissionDecisionReason).toMatch(/11\/10/);
  });

  it("denies a commit after the time limit", () => {
    const fiveHoursAgo = new Date(Date.now() - 5 * 3600_000).toISOString();
    writeFileSync(budgetFile, JSON.stringify({ maxIterations: 10, maxMinutes: 240, iterations: 1, startedAt: fiveHoursAgo }));
    expect(run("git commit -m late").hookSpecificOutput.permissionDecision).toBe("deny");
  });

  it("survives a corrupt state file and malformed input", () => {
    writeFileSync(budgetFile, "{not json");
    expect(run("git commit -m x")).toBeNull();
    expect(budget().iterations).toBe(1);
    expect(run(null, "garbage")).toBeNull();
  });
});
