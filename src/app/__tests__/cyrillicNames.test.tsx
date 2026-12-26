import { beforeAll, beforeEach, describe, expect, it, vi } from "vitest";
import { act, cleanup, fireEvent, render, screen, within } from "@testing-library/react";
import Home from "../page";
import { LANGUAGE_KEY } from "@/lib/language";
import { NAME_SCRIPT_KEY } from "@/lib/useNameScript";
import { SAVED_NAMES_KEY } from "@/lib/savedNames";
import { dictionaries, loadDictionary } from "@/lib/names/russian";

/** Имена кириллицей на русском экране. */
const writeText = vi.fn<(text: string) => Promise<void>>();

// Первая загрузка всех словарей рядом с полным прогоном не укладывается в пять секунд теста.
beforeAll(async () => void (await Promise.all(dictionaries.map(loadDictionary))), 30_000);

beforeEach(() => {
  localStorage.clear();
  localStorage.setItem(LANGUAGE_KEY, "ru");
  writeText.mockReset().mockResolvedValue(undefined);
  Object.defineProperty(navigator, "clipboard", { value: { writeText }, configurable: true });
});

const press = (name: string | RegExp) => fireEvent.click(screen.getByRole("button", { name }));
const choose = (label: string, value: string) =>
  fireEvent.change(screen.getByLabelText(label), { target: { value } });
/** Словарь приходит отдельным файлом, экран ждать его не должен. */
const open = async () => {
  render(<Home />);
  await act(async () => void (await Promise.all(dictionaries.map(loadDictionary))));
};
const buttons = (list = 0) =>
  within(screen.getAllByRole("list")[list])
    .getAllByRole("listitem")
    .map((item) => item.querySelector("button")!);
const spans = () => buttons().map((button) => button.querySelector("span")!);
const shown = () => spans().map((span) => span.textContent!);
const latin = (button: Element) => button.querySelector("[lang='und-Latn']")!.textContent!;
const saved = () => within(screen.getByRole("region", { name: "Сохранённые имена" }));
const stored = () => JSON.parse(localStorage.getItem(SAVED_NAMES_KEY)!);
const scripts = () => screen.queryByRole("group", { name: "Имена" });

async function elves() {
  await open();
  choose("Сеттинг", "fantasy");
  choose("Раса", "elvish");
  fireEvent.click(screen.getByLabelText("С титулом"));
  fireEvent.click(screen.getByLabelText("С прозвищем"));
  press("Сгенерировать");
}

describe("показ", () => {
  it("кириллица крупно, латиница и раса в подписи", async () => {
    await elves();
    for (const button of buttons()) {
      const name = button.querySelector("span")!;
      expect(name).toHaveAttribute("lang", "ru");
      expect(name.textContent).toMatch(/^[А-ЯЁа-яё -]+$/);
      expect(latin(button)).toMatch(/^[A-Za-z' -]+$/);
      expect(button).toHaveAccessibleName(`Скопировать ${name.textContent}`);
      expect(button).toHaveAccessibleDescription(`${latin(button)} · Эльфы`);
    }
    const live = screen.getByTestId("names-announcement");
    expect(live).toHaveTextContent(`5 имён: ${shown().join(", ")}`);
    expect(live.querySelectorAll("[lang='ru']")).toHaveLength(5);
  });

  it("переключатель меняет письмо, а не имена, и помнит выбор", async () => {
    await elves();
    const cyrillic = shown();
    const latins = buttons().map(latin);
    press("Латиница");
    expect(shown()).toEqual(latins);
    for (const span of spans()) expect(span).toHaveAttribute("lang", "und-Latn");
    for (const button of buttons()) expect(button).toHaveAccessibleDescription("Эльфы");
    expect(localStorage.getItem(NAME_SCRIPT_KEY)).toBe("latin");
    press("Кириллица");
    expect(shown()).toEqual(cyrillic);
    press("Латиница");
    cleanup();
    await open();
    expect(screen.getByRole("button", { name: "Латиница" })).toHaveAttribute("aria-pressed", "true");
  });

  it("на английском экране всё латиницей и переключателя письма нет", async () => {
    await elves();
    const latins = buttons().map(latin);
    const cyrillic = shown();
    press(/^EN/);
    expect(shown()).toEqual(latins);
    expect(scripts()).not.toBeInTheDocument();
    expect(document.body.textContent).not.toMatch(/[А-яЁё]/);
    press(/^RU/);
    expect(shown()).toEqual(cyrillic);
    expect(scripts()).toBeInTheDocument();
  });

  it("запрещённое хранилище не мешает переключить письмо", async () => {
    await elves();
    const setItem = vi.spyOn(Storage.prototype, "setItem").mockImplementation(() => {
      throw new Error("denied");
    });
    press("Латиница");
    expect(shown()[0]).toMatch(/^[A-Za-z' -]+$/);
    setItem.mockRestore();
    press("Кириллица");
  });
});

describe("где кириллицы ещё нет", () => {
  const HINT = "Здесь пока есть только латиница.";

  it("имя целиком латиницей, и экран это объясняет", async () => {
    await open();
    choose("Регион", "subsaharan_africa");
    expect(scripts()).toHaveAccessibleDescription(HINT);
    fireEvent.click(screen.getByLabelText("С титулом"));
    press("Сгенерировать");
    for (const span of spans()) {
      expect(span).toHaveAttribute("lang", "und-Latn");
      expect(span.textContent).not.toMatch(/[А-яЁё]/);
    }
    choose("Сеттинг", "fantasy");
    expect(screen.queryByText(HINT)).not.toBeInTheDocument();
  });

  it("при выбранной латинице объяснять нечего", async () => {
    await open();
    choose("Регион", "subsaharan_africa");
    expect(screen.getByText(HINT)).toBeInTheDocument();
    press("Латиница");
    expect(screen.queryByText(HINT)).not.toBeInTheDocument();
    press("Кириллица");
  });
});

describe("люди севера и юга в фэнтези", () => {
  it.each(["human_north", "human_south"])("все кириллицей, с титулом и прозвищем: %s", async (race) => {
    await open();
    choose("Сеттинг", "fantasy");
    choose("Раса", race);
    fireEvent.click(screen.getByLabelText("С титулом"));
    fireEvent.click(screen.getByLabelText("С прозвищем"));
    press("Сгенерировать");
    expect(scripts()).not.toHaveAccessibleDescription();
    for (const span of spans()) expect(span.textContent).toMatch(/^[А-ЯЁа-яё' -]+$/);
  });
});

describe("реализм", () => {
  const PARTLY = /Латиницей пока Африка южнее Сахары/;

  it.each([
    ["western_europe", "britain", "1100_1300"],
    ["western_europe", "ireland", "600_1100"],
    ["north_america", "united_states", "20th_century"],
    ["north_america", "canada_english", "1800_1900"],
    ["north_america", "canada_french", "1550_1800"],
    ["western_europe", "spain", "600_1100"],
    ["latin_america", "brazil", "20th_century"],
    ["western_europe", "switzerland", "21st_century"],
    ["western_europe", "malta", "20th_century"],
    ["northern_europe", "iceland", "600_1100"],
    ["northern_europe", "finland", "1300_1550"],
    ["eastern_europe", "russia", "1100_1300"],
    ["eastern_europe", "greece", "600_1100"],
    ["eastern_europe", "hungary", "1100_1300"],
    ["eastern_europe", "lithuania", "20th_century"],
    ["india", "pakistan", "1550_1800"],
    ["china", "taiwan", "1800_1900"],
    ["japan", "", "600_1100"],
  ])("%s, %s, %s: всё кириллицей, объяснять нечего", async (region, country, century) => {
    await open();
    choose("Регион", region);
    // У Японии страна одна, выбирать её не из чего.
    if (country) choose("Страна", country);
    choose("Период", century);
    fireEvent.click(screen.getByLabelText("С титулом"));
    fireEvent.click(screen.getByLabelText("С прозвищем"));
    press("Сгенерировать");
    expect(scripts()).not.toHaveAccessibleDescription();
    for (const button of buttons()) {
      expect(button.querySelector("span")).toHaveAttribute("lang", "ru");
      expect(button.querySelector("span")!.textContent).toMatch(/^[А-ЯЁа-яё' -]+$/);
      expect(latin(button)).not.toMatch(/[А-яЁё]/);
    }
  });

  it("любой регион: письма вперемешку, но не внутри имени, и это объяснено", async () => {
    await open();
    expect(scripts()).toHaveAccessibleDescription(PARTLY);
    choose("Регион", "north_america");
    expect(scripts()).toHaveAccessibleDescription(PARTLY);
    for (const region of ["western_europe", "northern_europe"]) {
      choose("Регион", region);
      expect(scripts()).not.toHaveAccessibleDescription();
    }
    choose("Регион", "");
    expect(scripts()).toHaveAccessibleDescription(PARTLY);
    choose("Количество", "10");
    press("Сгенерировать");
    const seen = new Set<string | null>();
    for (let round = 0; round < 40 && seen.size < 2; round++) {
      for (const span of spans()) {
        seen.add(span.getAttribute("lang"));
        const both = /[А-яЁё]/.test(span.textContent!) && /[A-Za-z]/.test(span.textContent!);
        expect(both, span.textContent!).toBe(false);
      }
      fireEvent.click(screen.getAllByRole("button", { name: "Новые имена" })[0]);
    }
    expect([...seen].sort()).toEqual(["ru", "und-Latn"]);
  });

  it("сохранённое до этого этапа получает кириллицу", async () => {
    const period = "western_europe_20th_century";
    const parts = { gender: "male", given: "James", second: "Smith", cell: { period, culture: "GB" } };
    localStorage.setItem(
      SAVED_NAMES_KEY,
      JSON.stringify([{ name: "James Smith", note: "кучер", origin: { period, culture: "GB" }, parts }])
    );
    await open();
    expect(saved().getByRole("button", { name: "Скопировать Джеймс Смит" })).toBeInTheDocument();
    expect(stored()).toMatchObject([{ name: "James Smith", cyrillic: "Джеймс Смит", note: "кучер" }]);
  });
});

describe("копирование и избранное", () => {
  it("копируется то написание, которое показано крупно", async () => {
    await elves();
    const [name] = shown();
    const [original] = buttons().map(latin);
    await act(async () => void fireEvent.click(buttons()[0]));
    expect(writeText).toHaveBeenLastCalledWith(name);
    expect(screen.getByRole("status")).toHaveTextContent(`Скопировано: ${name}`);
    expect(within(screen.getByRole("status")).getByText(name)).toHaveAttribute("lang", "ru");
    press("Латиница");
    await act(async () => void fireEvent.click(buttons()[0]));
    expect(writeText).toHaveBeenLastCalledWith(original);
    press("Кириллица");
  });

  it("избранное хранит оба написания и показывает нужное", async () => {
    await elves();
    const [name] = shown();
    const [original] = buttons().map(latin);
    press(`Сохранить ${name}`);
    expect(stored()).toMatchObject([{ name: original, cyrillic: name, origin: { race: "elvish" } }]);
    expect(saved().getByRole("button", { name: `Скопировать ${name}` })).toHaveAccessibleDescription(
      `${original} · Эльфы`
    );
    expect(saved().getByLabelText(`Кто это: ${name}`)).toBeInTheDocument();
    press("Латиница");
    expect(saved().getByRole("button", { name: `Скопировать ${original}` })).toBeInTheDocument();
    press("Кириллица");
    fireEvent.click(saved().getByRole("button", { name: `Удалить ${name}` }));
    expect(screen.getByRole("button", { name: "Вернуть" })).toHaveAccessibleDescription(
      `Удалено: ${name}`
    );
    press("Вернуть");
    expect(stored()).toMatchObject([{ name: original, cyrillic: name }]);
  });

  it("сохранённое на английском экране получает кириллицу на русском", async () => {
    await elves();
    const [name] = shown();
    press(/^EN/);
    press(`Save ${shown()[0]}`);
    press(/^RU/);
    expect(saved().getByRole("button", { name: `Скопировать ${name}` })).toBeInTheDocument();
    expect(stored()).toMatchObject([{ cyrillic: name }]);
  });

  it("сохранённое до этой версии остаётся латиницей и не теряется", async () => {
    const old = [
      { name: "Lathariel Aelorien", note: "эльфийка", origin: { race: "elvish" } },
      { name: "Jean Moreau", note: "", origin: { period: "western_europe_20th_century", culture: "FR" } },
      { name: "Ada", note: "без подписи" },
      { name: "Bob", note: "", cyrillic: 5, parts: "мусор", origin: { race: "any" } },
    ];
    localStorage.setItem(SAVED_NAMES_KEY, JSON.stringify(old));
    await open();
    for (const { name } of old) {
      expect(saved().getByRole("button", { name: `Скопировать ${name}` })).toBeInTheDocument();
    }
    expect(saved().getByLabelText("Кто это: Lathariel Aelorien")).toHaveValue("эльфийка");
    expect(stored()).toHaveLength(4);
  });
});
