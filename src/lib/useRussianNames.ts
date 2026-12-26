import { useEffect, useSyncExternalStore } from "react";
import type { russianName } from "./names/russian";

/** Имя кириллицей или `undefined`, если русской формы у него нет. */
export type SpellInRussian = typeof russianName;

interface RussianNames {
  spell?: SpellInRussian;
  failed: boolean;
}

const EMPTY: RussianNames = { failed: false };
let state = EMPTY;
let loading = false;
const listeners = new Set<() => void>();

function set(next: RussianNames) {
  loading = false;
  state = next;
  listeners.forEach((listener) => listener());
}

function load() {
  if (loading || state.spell) return;
  loading = true;
  import("./names/russian")
    .then(({ russianName }) => set({ spell: russianName, failed: false }))
    .catch(() => set({ failed: true }));
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

/**
 * Русский словарь имён. Он лежит отдельным файлом и грузится, только когда
 * нужен: английскому экрану платить за него незачем. Не загрузился — имена
 * остаются латиницей, а новая попытка приходит со сменой `attempt`.
 */
export function useRussianNames(wanted: boolean, attempt: unknown): RussianNames {
  useEffect(() => {
    if (wanted) load();
  }, [wanted, attempt]);
  return useSyncExternalStore(subscribe, () => state, () => EMPTY);
}
