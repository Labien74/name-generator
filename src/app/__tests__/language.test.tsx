import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { cleanup, fireEvent, render, screen, within } from "@testing-library/react";
import { hydrateRoot } from "react-dom/client";
import { renderToString } from "react-dom/server";
import { act } from "react";
import Home from "../page";
import { loadDictionary } from "@/lib/names/russian";
import { originLabel } from "../labels";
import { messages } from "../messages";
import { countriesRu } from "../places.ru";
import { LANGUAGE_KEY, LANGUAGE_SCRIPT } from "@/lib/language";
import { countriesByRegion } from "@/lib/names/datasets/countries";
import { realisticDataset, realisticPeriodMeta } from "@/lib/names/datasets/realistic";
import { SAVED_NAMES_KEY } from "@/lib/savedNames";
import type { RealisticPeriod } from "@/lib/names/types";

/** Латиница в русском тексте законна только в номере века: «XX век». */
const withoutCentury = (text: string) => text.replace(/\bXXI? век/g, "");

/** Русский экран: один адрес, переключатель, имена остаются латиницей. */
const root = document.documentElement;

function browserSpeaks(...languages: string[]) {
  vi.spyOn(navigator, "languages", "get").mockReturnValue(languages);
}

beforeEach(() => {
  localStorage.clear();
  root.lang = "en";
  root.removeAttribute("data-language-pending");
});
afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
});

const press = (name: string | RegExp) => fireEvent.click(screen.getByRole("button", { name }));
const toRussian = () => press(/^RU/);
const toEnglish = () => press(/^EN/);
const choose = (label: string, value: string) =>
  fireEvent.change(screen.getByLabelText(label), { target: { value } });
const optionTexts = (label: string) =>
  Array.from((screen.getByLabelText(label) as HTMLSelectElement).options, ({ text }) => text);
/** Первый список на экране — выданные имена, имя — первый span в его кнопке. */
const nameSpans = () =>
  within(screen.getAllByRole("list")[0])
    .getAllByRole("listitem")
    .map((item) => item.querySelector("button > span")!);
const shownNames = () =>
  nameSpans().map((element) => element.textContent!);

describe("выбор языка", () => {
  it.each([
    [["ru-RU", "en"], "Сеттинг"],
    [["ru"], "Сеттинг"],
    [["en-US", "ru"], "Setting"],
    [["de"], "Setting"],
    [["rup"], "Setting"],
  ])("первый заход: браузер %j", (languages, label) => {
    browserSpeaks(...languages);
    render(<Home />);
    expect(screen.getByLabelText(label)).toBeInTheDocument();
  });

  it("помнится после перезагрузки и важнее языка браузера", () => {
    browserSpeaks("ru");
    render(<Home />);
    toEnglish();
    cleanup();
    render(<Home />);
    expect(screen.getByLabelText("Setting")).toBeInTheDocument();
  });

  it("мусор в хранилище не роняет экран", () => {
    localStorage.setItem(LANGUAGE_KEY, "constructor");
    render(<Home />);
    expect(screen.getByLabelText("Setting")).toBeInTheDocument();
  });

  it("запрещённое хранилище не мешает переключить", () => {
    const denied = () => {
      throw new Error("denied");
    };
    vi.spyOn(Storage.prototype, "getItem").mockImplementation(denied);
    vi.spyOn(Storage.prototype, "setItem").mockImplementation(denied);
    render(<Home />);
    toRussian();
    expect(screen.getByLabelText("Сеттинг")).toBeInTheDocument();
  });

  it("меняет lang страницы и заголовок вкладки", () => {
    render(<Home />);
    expect(root.lang).toBe("en");
    expect(document.title).toBe("Name Generator");
    toRussian();
    expect(root.lang).toBe("ru");
    expect(document.title).toBe("Генератор имён");
    toEnglish();
    expect(root.lang).toBe("en");
    expect(document.title).toBe("Name Generator");
  });

  it("переключатель говорит диктору, какой язык включён", () => {
    render(<Home />);
    const group = within(screen.getByRole("group", { name: "Language" }));
    expect(group.getByRole("button", { name: "EN English" })).toHaveAttribute("aria-pressed", "true");
    const russian = group.getByRole("button", { name: "RU Русский" });
    expect(russian).toHaveAttribute("aria-pressed", "false");
    russian.focus();
    fireEvent.click(russian);
    expect(russian).toHaveFocus();
    expect(russian).toHaveAttribute("aria-pressed", "true");
    expect(screen.getByRole("group", { name: "Язык" })).toBeInTheDocument();
  });
});

describe("первая отрисовка", () => {
  it.each([
    [null, ["ru-RU"]],
    [null, ["en", "ru"]],
    [null, ["rup"]],
    ["en", ["ru"]],
    ["ru", ["en"]],
    ["мусор", ["ru"]],
  ])("скрипт в head решает так же, как экран: %j, %j", (stored, languages) => {
    if (stored) localStorage.setItem(LANGUAGE_KEY, stored);
    browserSpeaks(...languages);
    new Function(LANGUAGE_SCRIPT)();
    const early = root.lang;
    expect(root.hasAttribute("data-language-pending")).toBe(early === "ru");
    render(<Home />);
    expect(root.lang).toBe(early);
    // Экран уже на своём языке, прятать его больше незачем.
    expect(root).not.toHaveAttribute("data-language-pending");
  });

  it("гидратация русского экрана проходит без ошибок", async () => {
    const html = renderToString(<Home />);
    expect(html).toContain("Setting");
    browserSpeaks("ru");
    const container = document.createElement("div");
    container.innerHTML = html;
    document.body.append(container);
    const onRecoverableError = vi.fn();
    const consoleError = vi.spyOn(console, "error");
    const app = await act(async () => hydrateRoot(container, <Home />, { onRecoverableError }));
    expect(container).toHaveTextContent("Сеттинг");
    expect(onRecoverableError).not.toHaveBeenCalled();
    expect(consoleError).not.toHaveBeenCalled();
    act(() => app.unmount());
    container.remove();
  });
});

it("переключение не сбрасывает имена, фильтры, сохранённое и заметки", () => {
  render(<Home />);
  choose("Region", "eastern_europe");
  choose("Country", "czechia");
  choose("Century", "1300_1550");
  choose("Gender", "female");
  fireEvent.click(screen.getByLabelText("Include title"));
  press("Generate");
  const before = shownNames();
  press(`Save ${before[0]}`);
  fireEvent.change(screen.getByLabelText(`Who is ${before[0]}`), { target: { value: "innkeeper" } });
  const stored = localStorage.getItem(SAVED_NAMES_KEY);
  toRussian();
  expect(shownNames()).toEqual(before);
  expect(screen.getByLabelText("Регион")).toHaveValue("eastern_europe");
  expect(screen.getByLabelText("Страна")).toHaveValue("czechia");
  expect(screen.getByLabelText("Период")).toHaveValue("1300_1550");
  expect(screen.getByLabelText("Пол")).toHaveValue("female");
  expect(screen.getByLabelText("С титулом")).toBeChecked();
  expect(screen.getByLabelText(`Кто это: ${before[0]}`)).toHaveValue("innkeeper");
  expect(localStorage.getItem(SAVED_NAMES_KEY)).toBe(stored);
  for (const name of nameSpans()) {
    expect(name).toHaveAttribute("lang", "und-Latn");
  }
});

describe("русские слова", () => {
  beforeEach(() => localStorage.setItem(LANGUAGE_KEY, "ru"));

  it("утверждённые названия", () => {
    render(<Home />);
    expect(optionTexts("Сеттинг")).toEqual(["Фэнтези", "Реализм"]);
    expect(optionTexts("Регион")[0]).toBe("Любой");
    expect(optionTexts("Регион")).toContain("Африка южнее Сахары");
    expect(optionTexts("Период")[0]).toBe("Любой");
    choose("Регион", "eastern_europe");
    expect(optionTexts("Страна")[0]).toBe("Любая");
    expect(optionTexts("Страна")).toContain("Греция и Византия");
    choose("Страна", "croatia");
    expect(optionTexts("Период")).toContain("600–1100 (мало\u00a0имён)");
    choose("Сеттинг", "fantasy");
    expect(optionTexts("Раса")[0]).toBe("Любая");
    expect(optionTexts("Раса")).toEqual(expect.arrayContaining(["Полурослики", "Инфернальные"]));
  });

  it("страны стоят по русскому алфавиту, а на английском — как раньше", () => {
    render(<Home />);
    for (const [region, rows] of Object.entries(countriesByRegion)) {
      if (rows.length < 2) continue;
      choose("Регион", region);
      const shown = optionTexts("Страна").slice(1);
      expect(shown).toEqual([...shown].sort((a, b) => a.localeCompare(b, "ru")));
      expect(shown).toHaveLength(rows.length);
    }
    toEnglish();
    choose("Region", "western_europe");
    expect(optionTexts("Country").slice(1)).toEqual(
      countriesByRegion.western_europe.map(({ label }) => label)
    );
  });

  it.each([
    [1, "1 имя"],
    [2, "2 имени"],
    [4, "4 имени"],
    [5, "5 имён"],
    [10, "10 имён"],
    [11, "11 имён"],
    [21, "21 имя"],
    [22, "22 имени"],
    [112, "112 имён"],
  ])("склоняет %i", (count, text) => {
    expect(messages.ru.nameCount(count)).toBe(text);
  });

  it("у каждой страны есть перевод, и лишних нет", () => {
    const ids = Object.values(countriesByRegion).flatMap((rows) => rows.map(({ id }) => id));
    expect(Object.keys(countriesRu).sort()).toEqual([...ids].sort());
    for (const [id, label] of Object.entries(countriesRu)) {
      expect(label, id).toMatch(/^[А-ЯЁ][А-Яа-яЁё0-9 ()’-]+$/);
    }
  });

  it("у каждой культуры данных есть русское название", () => {
    for (const period of Object.keys(realisticDataset) as RealisticPeriod[]) {
      const { region } = realisticPeriodMeta[period];
      const rows = countriesByRegion[region];
      for (const gender of ["male", "female"] as const) {
        for (const culture of new Set(realisticDataset[period][gender].map((e) => e.culture))) {
          const label = originLabel({ period, culture }, "ru")!;
          expect(withoutCentury(label), culture).not.toMatch(/[A-Za-z]/);
          if (!culture) continue;
          const place = label.split(" · ")[0];
          const own = rows.filter(({ cultures }) => cultures.includes(culture));
          // Составная строка селекта и общая на несколько стран культура
          // обязаны иметь своё название, иначе подпись соврёт про страну.
          if (own.length !== 1 || own[0].label.includes(" & ")) {
            expect(own.map(({ id }) => countriesRu[id]), culture).not.toContain(place);
          }
        }
      }
    }
  });
});

/** Всё, что видно или слышно, кроме самих имён и подписей переключателя. */
function latinLeftovers(names: string[]) {
  const texts: string[] = [];
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  while (walker.nextNode()) {
    const { parentElement, textContent } = walker.currentNode;
    if (!parentElement!.closest("[lang='und-Latn'], [role='group']")) texts.push(textContent!);
  }
  for (const element of document.body.querySelectorAll("[aria-label], [placeholder]")) {
    if (element.closest("[role='group']")) continue;
    texts.push(element.getAttribute("aria-label") ?? "", element.getAttribute("placeholder") ?? "");
  }
  return texts
    .map((text) => names.reduce((rest, name) => rest.replace(name, ""), withoutCentury(text)))
    .filter((text) => /[A-Za-z]/.test(text));
}

it.each(["realistic", "fantasy"])("на русском экране не осталось английского: %s", async (setting) => {
  localStorage.setItem(LANGUAGE_KEY, "ru");
  Object.defineProperty(navigator, "clipboard", {
    value: { writeText: vi.fn().mockResolvedValue(undefined) },
    configurable: true,
  });
  render(<Home />);
  // Словарь имён грузится отдельно: дождаться, чтобы имена не сменились посреди теста.
  await act(async () => void (await Promise.all((["fantasy", "realistic", "english"] as const).map(loadDictionary))));
  expect(latinLeftovers([])).toEqual([]);
  choose("Сеттинг", setting);
  if (setting === "realistic") choose("Регион", "north_america");
  // Людям при «Любой» расе нужны словари, которых тест не ждал.
  else choose("Раса", "elvish");
  press("Сгенерировать");
  const names = shownNames();
  press(`Сохранить ${names[0]}`);
  press(`Сохранить ${names[1]}`);
  press(`Удалить ${names[1]}`);
  await act(async () => press(`Скопировать ${names[2]}`));
  expect(screen.getByRole("status")).toHaveTextContent(`Скопировано: ${names[2]}`);
  expect(screen.getByTestId("names-announcement")).toHaveTextContent(`5 имён: ${names.join(", ")}`);
  expect(screen.getByRole("button", { name: "Вернуть" })).toHaveAccessibleDescription(
    `Удалено: ${names[1]}`
  );
  expect(latinLeftovers(names)).toEqual([]);
});
