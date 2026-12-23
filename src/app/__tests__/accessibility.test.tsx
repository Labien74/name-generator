import { beforeEach, describe, expect, it } from "vitest";
import { fireEvent, render, screen, within } from "@testing-library/react";
import Home from "../page";
import { nameIn } from "./nameIn";

/** Мелочи аудита (docs/UI-AUDIT.md, п. 7–9 и 14–15). */
beforeEach(() => localStorage.clear());

const HINT = /greyed-out options have no names/i;
const select = (label: string, value: string) =>
  fireEvent.change(screen.getByLabelText(label), { target: { value } });

const names = () =>
  within(screen.getByRole("list", { name: "Generated names" }))
    .getAllByRole("listitem")
    .map(nameIn);

const saved = () => within(screen.getByRole("region", { name: "Saved names" }));

function saveTwo() {
  render(<Home />);
  fireEvent.click(screen.getByRole("button", { name: "Generate" }));
  const [first, second] = names();
  for (const name of [first, second]) {
    fireEvent.click(screen.getByRole("button", { name: `Save ${name}` }));
  }
  return first;
}

describe("погасшие варианты", () => {
  it("объясняются, когда они есть, и только тогда", () => {
    render(<Home />);
    expect(screen.queryByText(HINT)).not.toBeInTheDocument();
    select("Region", "north_america");
    expect(screen.getByText(HINT)).toBeInTheDocument();
    expect(screen.getByLabelText("Century")).toHaveAccessibleDescription(HINT);
    select("Region", "japan");
    expect(screen.queryByText(HINT)).not.toBeInTheDocument();
  });
});

describe("экранный диктор", () => {
  it("слышит новые имена", () => {
    render(<Home />);
    const live = screen.getByTestId("names-announcement");
    expect(live).toHaveAttribute("aria-live", "polite");
    expect(live).toBeEmptyDOMElement();
    fireEvent.click(screen.getByRole("button", { name: "Generate" }));
    expect(live).toHaveTextContent(`5 names: ${names().join(", ")}`);
  });
});

describe("фокус после удаления", () => {
  it("переходит на Undo, а после отмены возвращается к имени", () => {
    const first = saveTwo();
    fireEvent.click(saved().getByRole("button", { name: `Remove ${first}` }));
    const undo = saved().getByRole("button", { name: "Undo" });
    expect(undo).toHaveFocus();
    expect(undo).toHaveAccessibleDescription(`Removed ${first}`);
    fireEvent.click(undo);
    expect(saved().getByRole("button", { name: `Remove ${first}` })).toHaveFocus();
    expect(screen.queryByRole("button", { name: "Undo" })).not.toBeInTheDocument();
  });

  it("снятая звёздочка фокус не уводит", () => {
    const first = saveTwo();
    const star = screen.getByRole("button", { name: `Unsave ${first}` });
    star.focus();
    fireEvent.click(star);
    expect(star).toHaveFocus();
  });
});

it("заголовок называет вещь, а не её устройство", () => {
  render(<Home />);
  expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(/^Name Generator$/);
});
