import { useSyncExternalStore } from "react";
import { detectLanguage, LANGUAGE_KEY, type Language } from "./language";

let current: Language = "en";
const listeners = new Set<() => void>();

function subscribe(listener: () => void) {
  if (listeners.size === 0) current = detectLanguage();
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

/** На сборке всегда английский: статическая страница обязана совпасть с гидратацией. */
export function useLanguage(): Language {
  return useSyncExternalStore(subscribe, () => current, () => "en");
}

export function setLanguage(language: Language) {
  try {
    localStorage.setItem(LANGUAGE_KEY, language);
  } catch {
    // Хранить нельзя — выбор живёт до перезагрузки.
  }
  current = language;
  listeners.forEach((listener) => listener());
}
