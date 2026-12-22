import { useSyncExternalStore } from "react";

/**
 * Сохранённые имена: звёздочка на экране, пометка «кому досталось».
 *
 * Лежат в localStorage, то есть на одном устройстве и бесплатно: сервера и
 * аккаунта у приложения нет. Ключ с префиксом проекта, потому что на
 * github.io хранилище общее на все сайты владельца.
 *
 * Имя сохраняется один раз: второй такой же «Jan Novák» неотличим от первого,
 * и звёздочка на нём уже горит.
 */
export const SAVED_NAMES_KEY = "name-generator:saved-names";

export interface SavedName {
  name: string;
  note: string;
}

interface SavedNamesState {
  items: SavedName[];
  /** Последнее удалённое и его место: пометка не должна теряться от промаха. */
  removed?: { item: SavedName; index: number };
  /** false — браузер хранить отказался, список живёт до перезагрузки. */
  persisted: boolean;
}

const EMPTY: SavedNamesState = { items: [], persisted: true };

let state = EMPTY;
const listeners = new Set<() => void>();

function read(): SavedName[] {
  try {
    const parsed: unknown = JSON.parse(localStorage.getItem(SAVED_NAMES_KEY) ?? "[]");
    if (!Array.isArray(parsed)) return [];
    return parsed
      .filter((item) => typeof item?.name === "string")
      .map((item) => ({
        name: item.name,
        note: typeof item.note === "string" ? item.note : "",
      }));
  } catch {
    return [];
  }
}

function commit(items: SavedName[], removed?: SavedNamesState["removed"]) {
  let persisted = true;
  try {
    localStorage.setItem(SAVED_NAMES_KEY, JSON.stringify(items));
  } catch {
    persisted = false;
  }
  state = { items, removed, persisted };
  listeners.forEach((listener) => listener());
}

/** Вторая вкладка правит тот же список, без этого она затёрла бы первую. */
function onStorage(event: StorageEvent) {
  if (event.key !== null && event.key !== SAVED_NAMES_KEY) return;
  state = { items: read(), persisted: true };
  listeners.forEach((listener) => listener());
}

function subscribe(listener: () => void) {
  if (listeners.size === 0) {
    state = { items: read(), persisted: true };
    window.addEventListener("storage", onStorage);
  }
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
    if (listeners.size === 0) window.removeEventListener("storage", onStorage);
  };
}

/** На сборке списка нет: статическая страница обязана совпасть с гидратацией. */
export function useSavedNames(): SavedNamesState {
  return useSyncExternalStore(subscribe, () => state, () => EMPTY);
}

export function saveName(name: string) {
  if (state.items.some((item) => item.name === name)) return;
  commit([...state.items, { name, note: "" }]);
}

export function removeName(name: string) {
  const index = state.items.findIndex((item) => item.name === name);
  if (index < 0) return;
  commit(
    state.items.filter((item) => item.name !== name),
    { item: state.items[index], index }
  );
}

export function undoRemove() {
  if (!state.removed) return;
  const { item, index } = state.removed;
  if (state.items.some((other) => other.name === item.name)) return;
  commit([...state.items.slice(0, index), item, ...state.items.slice(index)]);
}

export function setNote(name: string, note: string) {
  commit(
    state.items.map((item) => (item.name === name ? { ...item, note } : item)),
    state.removed
  );
}
