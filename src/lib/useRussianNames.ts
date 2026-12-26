import { useEffect, useSyncExternalStore } from "react";
import { dictionaries, loadDictionary, russianName, type Dictionary } from "./names/russian";

/** Имя кириллицей или `undefined`, если русской формы у него нет. */
export type SpellInRussian = typeof russianName;

interface State {
  /** Новая функция после каждого словаря: по ней экран узнаёт, что пора переписать. */
  spell: SpellInRussian;
  ready: ReadonlySet<Dictionary>;
  failed: ReadonlySet<Dictionary>;
}

const EMPTY: State = { spell: russianName, ready: new Set(), failed: new Set() };
let state = EMPTY;
const loading = new Map<Dictionary, Promise<void>>();
/** Словари, которых ждёт экран. О сбое остальных, взятых в запас, он молчит. */
const awaited = new Set<Dictionary>();
const listeners = new Set<() => void>();

function settle(name: Dictionary, arrived: boolean) {
  loading.delete(name);
  if (!arrived && !awaited.has(name)) return;
  const ready = new Set(state.ready);
  const failed = new Set(state.failed);
  (arrived ? ready : failed).add(name);
  if (arrived) failed.delete(name);
  state = { spell: (made) => russianName(made), ready, failed };
  listeners.forEach((listener) => listener());
}

function load(name: Dictionary): Promise<void> {
  if (state.ready.has(name)) return Promise.resolve();
  const running = loading.get(name);
  if (running) return running;
  const started = loadDictionary(name).then(
    () => settle(name, true),
    () => settle(name, false)
  );
  loading.set(name, started);
  return started;
}

const pageLoaded = () =>
  new Promise<void>((done) => {
    if (document.readyState === "complete") done();
    else window.addEventListener("load", () => done(), { once: true });
  });

/** Safari не знает `requestIdleCallback`: там хватает короткой паузы. */
const idle = () =>
  new Promise<void>((done) => {
    if (typeof requestIdleCallback === "function") requestIdleCallback(() => done());
    else setTimeout(done, 1000);
  });

/** Остальные словари, по одному и только когда не грузится нужный. */
async function loadSpare(cancelled: () => boolean) {
  await pageLoaded();
  for (const name of dictionaries) {
    await idle();
    while (loading.size > 0) await Promise.all(loading.values());
    if (cancelled()) return;
    await load(name);
  }
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

/**
 * Русские словари имён. Каждый лежит отдельным файлом; нужные настройкам грузятся
 * сразу, остальные — в запас, см. `useSpareRussianNames`. Не загрузился
 * — имена остаются латиницей, а новая попытка приходит со сменой `attempt`.
 */
export function useRussianNames(
  wanted: readonly Dictionary[],
  attempt: unknown
): { spell: SpellInRussian; failed: boolean } {
  // Строкой, потому что список на каждой отрисовке новый, а имена те же.
  const key = wanted.join();
  useEffect(() => {
    if (!key) return;
    for (const name of key.split(",") as Dictionary[]) {
      awaited.add(name);
      load(name);
    }
  }, [key, attempt]);
  const { spell, failed } = useSyncExternalStore(subscribe, () => state, () => EMPTY);
  return { spell, failed: wanted.some((name) => failed.has(name)) };
}

/**
 * В простое догружает все готовые словари, чтобы они легли в кеш и без сети
 * работали оба сеттинга, а не только тот, который успели открыть.
 */
export function useSpareRussianNames(wanted: boolean) {
  useEffect(() => {
    if (!wanted) return;
    let cancelled = false;
    void loadSpare(() => cancelled);
    return () => {
      cancelled = true;
    };
  }, [wanted]);
}
