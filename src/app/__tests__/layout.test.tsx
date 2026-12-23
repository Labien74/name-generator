import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { fireEvent, render, screen, within } from "@testing-library/react";
import Home from "../page";
import { nameIn } from "./nameIn";

/**
 * Раскладка по аудиту (docs/UI-AUDIT.md, п. 1–5): после нажатия имена должны
 * оказаться на экране, а Count — менять длину списка, а не сами имена.
 */
const scrollIntoView = vi.fn();
const original = Element.prototype.scrollIntoView;

beforeEach(() => {
  localStorage.clear();
  scrollIntoView.mockReset();
  Element.prototype.scrollIntoView = scrollIntoView;
});

afterEach(() => {
  Element.prototype.scrollIntoView = original;
  vi.restoreAllMocks();
});

const names = () =>
  within(screen.getByRole("list", { name: "Generated names" }))
    .getAllByRole("listitem")
    .map(nameIn);

const setCount = (value: string) =>
  fireEvent.change(screen.getByLabelText("Count"), { target: { value } });

/** jsdom раскладку не считает, поэтому место списка задаётся руками. */
function placeList(top: number, bottom: number) {
  vi.spyOn(Element.prototype, "getBoundingClientRect").mockReturnValue({
    top,
    bottom,
  } as DOMRect);
}

const press = (name: string, index = 0) =>
  fireEvent.click(screen.getAllByRole("button", { name })[index]);

describe("Count", () => {
  it("увеличение дописывает имена, прежние остаются на месте", () => {
    render(<Home />);
    press("Generate");
    const before = names();
    setCount("8");
    expect(names()).toHaveLength(8);
    expect(names().slice(0, 5)).toEqual(before);
    expect(new Set(names()).size).toBe(8);
  });

  it("уменьшение убирает имена с конца", () => {
    render(<Home />);
    press("Generate");
    const before = names();
    setCount("3");
    expect(names()).toEqual(before.slice(0, 3));
  });

  it("до первой генерации ничего не показывает", () => {
    render(<Home />);
    setCount("8");
    expect(screen.queryByRole("list")).not.toBeInTheDocument();
  });
});

describe("прокрутка к именам", () => {
  it("после нажатия прокручивает к списку, если он не помещается", () => {
    render(<Home />);
    placeList(700, window.innerHeight + 200);
    press("Generate");
    expect(scrollIntoView).toHaveBeenCalledTimes(1);
    press("New names");
    expect(scrollIntoView).toHaveBeenCalledTimes(2);
  });

  it("не дёргает страницу, если список и так виден целиком", () => {
    render(<Home />);
    placeList(100, 400);
    press("Generate");
    expect(scrollIntoView).not.toHaveBeenCalled();
  });

  it("смена фильтра не уводит от формы", () => {
    render(<Home />);
    placeList(700, window.innerHeight + 200);
    press("Generate");
    scrollIntoView.mockClear();
    fireEvent.change(screen.getByLabelText("Region"), { target: { value: "japan" } });
    setCount("8");
    expect(scrollIntoView).not.toHaveBeenCalled();
  });
});

it("кнопка под списком выдаёт новые имена", () => {
  render(<Home />);
  expect(screen.queryByRole("button", { name: "New names" })).not.toBeInTheDocument();
  press("Generate");
  const before = names();
  expect(screen.getAllByRole("button", { name: "New names" })).toHaveLength(2);
  press("New names", 1);
  expect(names()).not.toEqual(before);
});
