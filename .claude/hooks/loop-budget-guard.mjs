// Claude Code PreToolUse hook: hard stop on a runaway TDD loop.
// See docs/LOOP-GUARDRAILS.md → "Loop and token budgets".
//
// Node, not PowerShell, so it runs wherever the project runs: Windows,
// macOS, Linux, cloud sessions. A pass-through prints nothing — printing
// "allow" would silently skip the user's permission prompts.
//
// Время гейт меряет **активное**, а не настенное: любая команда ставит пульс
// (`lastSeenAt`), промежуток между соседними командами копится в
// `activeMinutes`, а промежуток длиннее `idleGapMinutes` в счёт не идёт — это
// не петля, а пауза (ночь, ожидание ответа человека, остановленная сессия).
// Настенное время от нарезки ветки лимит переживала любая ветка, дожившая до
// утра, и упиралась в отказ ровно на последнем шаге — коммите перед слиянием.
import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const budgetFile =
  process.env.LOOP_BUDGET_FILE ??
  join(dirname(fileURLToPath(import.meta.url)), "..", "loop-budget.json");

const DEFAULTS = {
  maxIterations: 10,
  maxMinutes: 240,
  idleGapMinutes: 30,
  iterations: 0,
  startedAt: null,
  lastSeenAt: null,
  activeMinutes: 0,
};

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

/** Минуты с момента `iso`; `null` и мусор дают 0. */
function minutesSince(iso, nowMs) {
  const parsed = Date.parse(iso ?? "");
  if (!Number.isFinite(parsed)) return 0;
  return Math.max(0, (nowMs - parsed) / 60_000);
}

const command = readStdin();
const startsBranch = /\bgit\s+(checkout\s+-b|switch\s+-c)\s/.test(command);
const commits = /\bgit\s+commit\b/.test(command);
const nowMs = Date.now();
const nowIso = new Date(nowMs).toISOString();

if (startsBranch) {
  // Новая ветка — новая петля: и счётчик, и часы с нуля.
  save({ ...load(), iterations: 0, activeMinutes: 0, startedAt: nowIso, lastSeenAt: nowIso });
} else if (commits || existsSync(budgetFile)) {
  // Пульс петли. Без файла состояния и без коммита делать нечего: иначе хук
  // заводил бы петлю на любой команде в любом проекте.
  const budget = load();
  const gap = minutesSince(budget.lastSeenAt ?? budget.startedAt, nowMs);
  if (gap > 0 && gap <= budget.idleGapMinutes) {
    budget.activeMinutes = Number(budget.activeMinutes) + gap;
  }
  budget.startedAt ??= nowIso;
  budget.lastSeenAt = nowIso;
  if (commits) budget.iterations = Number(budget.iterations) + 1;
  save(budget);

  const overIterations = commits && budget.iterations > budget.maxIterations;
  const overTime = commits && budget.activeMinutes > budget.maxMinutes;
  if (overIterations || overTime) {
    process.stdout.write(
      JSON.stringify({
        hookSpecificOutput: {
          hookEventName: "PreToolUse",
          permissionDecision: "deny",
          permissionDecisionReason:
            `Loop budget exceeded: ${budget.iterations}/${budget.maxIterations} iterations, ` +
            `${budget.activeMinutes.toFixed(1)}/${budget.maxMinutes} active min on this branch ` +
            `(pauses over ${budget.idleGapMinutes} min are not counted). ` +
            "Stop and ask the user before continuing.",
        },
      }),
    );
  }
}
