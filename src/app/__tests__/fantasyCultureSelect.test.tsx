import { describe, it, expect, vi, beforeEach } from "vitest";
import { render, screen, fireEvent, within } from "@testing-library/react";

/**
 * Селектор регистра включается порогом, который считается из данных, и в
 * фазе 2 порог не проходит ни один регистр — то есть ветка «селектор
 * показан» на живых данных недостижима. Здесь она проверяется с подменённым
 * списком: фазе 3 останется дописать слова, а не чинить интерфейс.
 */
const generateNames = vi.fn(() => ["Lathariel Aelorien"]);

// Все восемь регистров типа, чтобы ни один не оказался без названия в
// списке, когда фаза 3 откроет порог кому-то из них.
const ALL_CULTURES = [
  "elvish",
  "dwarvish",
  "orcish",
  "halfling",
  "draconic",
  "infernal",
  "human_north",
  "human_south",
];

vi.mock("@/lib/names/generateNames", async (importOriginal) => {
  const actual = await importOriginal<typeof import("@/lib/names/generateNames")>();
  return {
    ...actual,
    generateNames,
    offeredFantasyCultures: ALL_CULTURES,
  };
});

const Home = (await import("../page")).default;

describe("селектор регистра, когда порог кем-то пройден", () => {
  beforeEach(() => {
    generateNames.mockClear();
  });

  it("показывает прошедшие порог регистры, и «Any» первым", () => {
    render(<Home />);
    fireEvent.change(screen.getByLabelText("Setting"), { target: { value: "fantasy" } });

    const select = screen.getByLabelText("Register") as HTMLSelectElement;
    expect(Array.from(select.options).map((option) => option.value)).toEqual([
      "",
      ...ALL_CULTURES,
    ]);
    expect(Array.from(select.options)[0].text).toBe("Any");
    // Каждый регистр назван словом, а не слагом: иначе фаза 3 откроет порог
    // и в списке окажется `human_north`.
    for (const option of Array.from(select.options).slice(1)) {
      expect(option.text, option.value).not.toBe("");
      expect(option.text, option.value).not.toContain("_");
    }
    // «Любой» — значение по умолчанию: фаза 2 ничего не меняет в выдаче,
    // пока регистр не выбран руками.
    expect(select.value).toBe("");
  });

  it("не показывает регистр на реалистичной стороне", () => {
    render(<Home />);
    expect(screen.queryByLabelText("Register")).not.toBeInTheDocument();

    fireEvent.change(screen.getByLabelText("Setting"), { target: { value: "fantasy" } });
    expect(screen.getByLabelText("Register")).toBeInTheDocument();

    fireEvent.change(screen.getByLabelText("Setting"), { target: { value: "realistic" } });
    expect(screen.queryByLabelText("Register")).not.toBeInTheDocument();
  });

  it("передаёт выбранный регистр в движок", () => {
    render(<Home />);
    fireEvent.change(screen.getByLabelText("Setting"), { target: { value: "fantasy" } });
    fireEvent.change(screen.getByLabelText("Register"), { target: { value: "dwarvish" } });
    fireEvent.click(screen.getByRole("button", { name: "Generate" }));

    expect(generateNames).toHaveBeenCalledWith(
      expect.objectContaining({ setting: "fantasy", culture: "dwarvish" })
    );
  });

  it("не передаёт регистр, пока он «любой»", () => {
    render(<Home />);
    fireEvent.change(screen.getByLabelText("Setting"), { target: { value: "fantasy" } });
    fireEvent.click(screen.getByRole("button", { name: "Generate" }));

    expect(generateNames).toHaveBeenCalledWith(
      expect.objectContaining({ culture: "any" })
    );
  });

  it("сбрасывает регистр при уходе на реалистичную сторону", () => {
    // Как регион и век: иначе выбранный регистр переживёт поход на другую
    // сторону и вернётся вместе с ней.
    render(<Home />);
    fireEvent.change(screen.getByLabelText("Setting"), { target: { value: "fantasy" } });
    fireEvent.change(screen.getByLabelText("Register"), { target: { value: "elvish" } });
    fireEvent.change(screen.getByLabelText("Setting"), { target: { value: "realistic" } });
    fireEvent.change(screen.getByLabelText("Setting"), { target: { value: "fantasy" } });

    expect((screen.getByLabelText("Register") as HTMLSelectElement).value).toBe("");
  });

});
