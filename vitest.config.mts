import { configDefaults, defineConfig } from "vitest/config";
import react from "@vitejs/plugin-react";
import tsconfigPaths from "vite-tsconfig-paths";

export default defineConfig({
  plugins: [tsconfigPaths(), react()],
  test: {
    environment: "jsdom",
    globals: true,
    setupFiles: ["./vitest.setup.ts"],
    // Та же причина, что у `eslint.config.mjs`: в `.claude/worktrees/` лежат
    // чужие ветки со своими копиями этих же тестов. Без этой строки
    // `npm test` в основном чекауте гоняет 204 файла вместо 42 — то есть
    // проверяет не то, что коммитится.
    exclude: [...configDefaults.exclude, "**/.claude/worktrees/**"],
  },
});
