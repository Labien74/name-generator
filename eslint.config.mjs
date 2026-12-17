import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  // Override default ignores of eslint-config-next.
  globalIgnores([
    // Default ignores of eslint-config-next:
    ".next/**",
    "out/**",
    "build/**",
    "next-env.d.ts",
    // Ворктри сессий — это чужие ветки целиком, вместе со своими `out/` и
    // `.next/`: шаблоны выше относительны корню и туда не достают. Без этой
    // строки `npm run lint` в основном чекауте падает на сборке соседней
    // ветки, то есть pre-commit блокирует коммит за чужой код.
    ".claude/worktrees/**",
  ]),
]);

export default eslintConfig;
