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

/** ISO-время `minutes` минут назад. */
const ago = (minutes) => new Date(Date.now() - minutes * 60_000).toISOString();

describe("loop-budget-guard", () => {
  it("stays silent on unrelated commands and creates no state", () => {
    expect(run("npm test")).toBeNull();
    expect(existsSync(budgetFile)).toBe(false);
  });

  it("never auto-approves: a pass-through prints nothing, so normal permission prompts still apply", () => {
    expect(run("git commit -m x")).toBeNull();
  });

  it("starts a fresh loop on a new branch", () => {
    writeFileSync(budgetFile, JSON.stringify({ maxIterations: 10, maxMinutes: 240, iterations: 7, startedAt: "2000-01-01T00:00:00Z", activeMinutes: 190 }));
    expect(run("git checkout -b feat/x")).toBeNull();
    expect(budget().iterations).toBe(0);
    expect(budget().activeMinutes).toBe(0);
    expect(Date.now() - Date.parse(budget().startedAt)).toBeLessThan(60_000);
    expect(Date.now() - Date.parse(budget().lastSeenAt)).toBeLessThan(60_000);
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

  it("denies a commit once the loop's active time is over the limit", () => {
    writeFileSync(budgetFile, JSON.stringify({ maxIterations: 10, maxMinutes: 240, iterations: 1, startedAt: ago(5 * 60), lastSeenAt: ago(1), activeMinutes: 241 }));
    const out = run("git commit -m late");
    expect(out.hookSpecificOutput.permissionDecision).toBe("deny");
    expect(out.hookSpecificOutput.permissionDecisionReason).toMatch(/active min/);
  });

  // Это и есть правка: раньше гейт мерил настенное время от нарезки ветки, и
  // ветка, пролежавшая ночь в ожидании ответа человека, упиралась в лимит на
  // последнем шаге — коммите перед слиянием. Ожидание петлёй не является.
  it("does not count a human-sized pause as loop work", () => {
    writeFileSync(budgetFile, JSON.stringify({ maxIterations: 10, maxMinutes: 240, iterations: 2, startedAt: ago(11 * 60), lastSeenAt: ago(10 * 60), activeMinutes: 35 }));
    expect(run("git commit -m morning")).toBeNull();
    expect(budget().activeMinutes).toBeCloseTo(35, 1);
  });

  it("counts the gaps between commands when the loop is actually running", () => {
    writeFileSync(budgetFile, JSON.stringify({ maxIterations: 10, maxMinutes: 240, iterations: 2, startedAt: ago(200), lastSeenAt: ago(5), activeMinutes: 100 }));
    // Пульс ставит любая команда, а не только коммит: петля, которая молотит
    // тестами, время копит, и гейт её ловит.
    expect(run("npm test")).toBeNull();
    expect(budget().activeMinutes).toBeCloseTo(105, 0);
    expect(Date.now() - Date.parse(budget().lastSeenAt)).toBeLessThan(60_000);
  });

  it("carries an old state file without active time", () => {
    // Файл, написанный до этой правки: ни `activeMinutes`, ни `lastSeenAt`.
    // Отсчёт начинается с `startedAt`, и ночной разрыв в активное время не идёт.
    writeFileSync(budgetFile, JSON.stringify({ maxIterations: 10, maxMinutes: 240, iterations: 1, startedAt: ago(5 * 60) }));
    expect(run("git commit -m legacy")).toBeNull();
    expect(budget().activeMinutes).toBe(0);
  });

  it("survives a corrupt state file and malformed input", () => {
    writeFileSync(budgetFile, "{not json");
    expect(run("git commit -m x")).toBeNull();
    expect(budget().iterations).toBe(1);
    expect(run(null, "garbage")).toBeNull();
  });
});
