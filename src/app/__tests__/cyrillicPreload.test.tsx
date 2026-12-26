import { afterEach, beforeEach, expect, it, vi } from "vitest";
import { act, fireEvent, render, screen } from "@testing-library/react";
import { LANGUAGE_KEY } from "@/lib/language";
import { dictionariesForRequest } from "@/lib/names/russian";
import { NAME_SCRIPT_KEY } from "@/lib/useNameScript";

/**
 * Без сети работает только то, что успело попасть в кеш. Поэтому русский экран
 * в простое догружает и те словари, которые выбранным настройкам не нужны.
 */
const network = vi.hoisted(() => ({
  asked: [] as string[],
  answers: new Map<string, { arrive: () => void; fail: () => void }>(),
}));
vi.mock("@/lib/names/russian", async (importOriginal) => ({
  ...(await importOriginal<typeof import("@/lib/names/russian")>()),
  loadDictionary: (name: string) => {
    network.asked.push(name);
    return new Promise<void>((arrive, reject) =>
      network.answers.set(name, { arrive, fail: () => reject(new Error("Failed to load chunk")) })
    );
  },
}));

/** Чего ждёт первый экран: на нём реализм без выбранного места, то есть все его языки. */
const NEEDED = dictionariesForRequest({});

let idle: (() => void)[] = [];
const flush = () => act(async () => void (await new Promise((done) => setTimeout(done, 0))));
/** Браузер освободился: всё, что ждало простоя, выполняется. */
async function rest() {
  await flush();
  idle.splice(0).forEach((run) => run());
  await flush();
}
async function answer(how: "arrive" | "fail", ...names: string[]) {
  for (const name of names) network.answers.get(name)![how]();
  await flush();
}
/** Отвечать на всё, пока фоновая загрузка не закончит. */
async function finish() {
  for (let step = 0; step < 20; step++) {
    await rest();
    await answer("arrive", ...network.answers.keys());
  }
}

/** Хранилище словарей живёт в модуле: каждому тесту — своё, как новой вкладке. */
async function open(language: "ru" | "en", script = "cyrillic") {
  localStorage.setItem(LANGUAGE_KEY, language);
  localStorage.setItem(NAME_SCRIPT_KEY, script);
  vi.resetModules();
  const { default: Home } = await import("../page");
  const { dictionaries } = await import("@/lib/names/russian");
  render(<Home />);
  await flush();
  return dictionaries;
}
const choose = (label: string, value: string) =>
  fireEvent.change(screen.getByLabelText(label), { target: { value } });
const complaint = () => screen.queryByText(/не загрузилась/);

beforeEach(() => {
  localStorage.clear();
  network.asked = [];
  network.answers.clear();
  idle = [];
  vi.stubGlobal("requestIdleCallback", (run: () => void) => idle.push(run));
});
afterEach(() => {
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
});

it("сперва нужные словари, остальные в простое и только после них", async () => {
  const dictionaries = await open("ru");
  expect(network.asked).toEqual(NEEDED);
  await rest();
  expect(network.asked).toHaveLength(NEEDED.length);
  await answer("arrive", ...NEEDED);
  await finish();
  // Список берётся у самих загрузчиков: словарь нового этапа попадёт сюда сам.
  expect([...network.asked].sort()).toEqual([...dictionaries].sort());
  expect(dictionaries).toContain("fantasy");
});

it("пока страница не загрузилась, фоновой загрузки нет", async () => {
  const state = vi.spyOn(document, "readyState", "get").mockReturnValue("interactive");
  await open("ru");
  await answer("arrive", ...NEEDED);
  await rest();
  expect(network.asked).not.toContain("fantasy");
  state.mockReturnValue("complete");
  fireEvent(window, new Event("load"));
  await finish();
  expect(network.asked).toContain("fantasy");
});

it("браузер без requestIdleCallback тоже догружает", async () => {
  vi.stubGlobal("requestIdleCallback", undefined);
  await open("ru");
  await answer("arrive", ...NEEDED);
  await vi.waitFor(() => expect(network.asked).toContain("fantasy"), 3000);
});

it.each([
  ["английский экран", "en", "cyrillic"],
  ["выбранная латиница", "ru", "latin"],
] as const)("%s не грузит ничего и в простое", async (_, language, script) => {
  await open(language, script);
  await finish();
  expect(network.asked).toEqual([]);
});

it("переключился на латиницу до простоя — догрузки нет", async () => {
  await open("ru");
  await answer("arrive", ...NEEDED);
  fireEvent.click(screen.getByRole("button", { name: "Латиница" }));
  await finish();
  expect(network.asked).toEqual(NEEDED);
});

it("сбой фоновой догрузки не виден, выбор сеттинга пробует снова", async () => {
  await open("ru");
  await answer("arrive", ...NEEDED);
  await rest();
  await answer("fail", "fantasy");
  expect(complaint()).not.toBeInTheDocument();
  choose("Сеттинг", "fantasy");
  // Новая попытка ещё идёт: жаловаться рано.
  expect(complaint()).not.toBeInTheDocument();
  await flush();
  expect(network.asked.filter((name) => name === "fantasy")).toHaveLength(2);
  await answer("fail", "fantasy");
  expect(complaint()).toBeInTheDocument();
});

it("словарь понадобился, пока грузился в фоне: о сбое экран говорит", async () => {
  await open("ru");
  await answer("arrive", ...NEEDED);
  await rest();
  choose("Сеттинг", "fantasy");
  await flush();
  expect(network.asked.filter((name) => name === "fantasy")).toHaveLength(1);
  await answer("fail", "fantasy");
  expect(complaint()).toBeInTheDocument();
});
