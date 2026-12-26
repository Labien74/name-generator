import { useSyncExternalStore } from "react";

/** Каким письмом русский экран пишет имена. На английском всегда латиница. */
export const NAME_SCRIPTS = ["cyrillic", "latin"] as const;
export type NameScript = (typeof NAME_SCRIPTS)[number];

/** Префикс проекта: на github.io хранилище общее на все сайты владельца. */
export const NAME_SCRIPT_KEY = "name-generator:name-script";

let current: NameScript = "cyrillic";
const listeners = new Set<() => void>();

function read(): NameScript {
  try {
    return localStorage.getItem(NAME_SCRIPT_KEY) === "latin" ? "latin" : "cyrillic";
  } catch {
    return "cyrillic";
  }
}

function subscribe(listener: () => void) {
  if (listeners.size === 0) current = read();
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

export function useNameScript(): NameScript {
  return useSyncExternalStore(subscribe, () => current, () => "cyrillic");
}

export function setNameScript(script: NameScript) {
  try {
    localStorage.setItem(NAME_SCRIPT_KEY, script);
  } catch {
    // Хранить нельзя — выбор живёт до перезагрузки.
  }
  current = script;
  listeners.forEach((listener) => listener());
}
