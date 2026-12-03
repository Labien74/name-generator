// Claude Code PreToolUse hook: hard stop on a runaway TDD loop.
// See docs/LOOP-GUARDRAILS.md → "Loop and token budgets".
//
// Node, not PowerShell, so it runs wherever the project runs: Windows,
// macOS, Linux, cloud sessions. A pass-through prints nothing — printing
// "allow" would silently skip the user's permission prompts.
import { readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const budgetFile =
  process.env.LOOP_BUDGET_FILE ??
  join(dirname(fileURLToPath(import.meta.url)), "..", "loop-budget.json");

const DEFAULTS = { maxIterations: 10, maxMinutes: 240, iterations: 0, startedAt: null };

function readStdin() {
  try {
    return JSON.parse(readFileSync(0, "utf8"))?.tool_input?.command ?? "";
  } catch {
    return "";
  }
}

function load() {
  try {
    return { ...DEFAULTS, ...JSON.parse(readFileSync(budgetFile, "utf8")) };
  } catch {
    return { ...DEFAULTS };
  }
}

const save = (budget) => writeFileSync(budgetFile, JSON.stringify(budget, null, 2));

const command = readStdin();
const startsBranch = /\bgit\s+(checkout\s+-b|switch\s+-c)\s/.test(command);
const commits = /\bgit\s+commit\b/.test(command);

if (startsBranch) {
  save({ ...load(), iterations: 0, startedAt: new Date().toISOString() });
}

if (commits) {
  const budget = load();
  budget.startedAt ??= new Date().toISOString();
  budget.iterations = Number(budget.iterations) + 1;
  save(budget);

  const minutes = (Date.now() - Date.parse(budget.startedAt)) / 60_000;
  if (budget.iterations > budget.maxIterations || minutes > budget.maxMinutes) {
    process.stdout.write(
      JSON.stringify({
        hookSpecificOutput: {
          hookEventName: "PreToolUse",
          permissionDecision: "deny",
          permissionDecisionReason:
            `Loop budget exceeded: ${budget.iterations}/${budget.maxIterations} iterations, ` +
            `${minutes.toFixed(1)}/${budget.maxMinutes} min on this branch. ` +
            "Stop and ask the user before continuing.",
        },
      }),
    );
  }
}
