import { beforeEach, describe, expect, it, vi } from "vitest";
import { act, cleanup, fireEvent, render, screen, within } from "@testing-library/react";
import { renderToString } from "react-dom/server";
import Home from "../page";
import { nameIn } from "./nameIn";
import { realisticDataset } from "@/lib/names/datasets/realistic";
import { SAVED_NAMES_KEY } from "@/lib/savedNames";

/**
 * Блок «имя не теряется»: копирование касанием, сохранение с пометкой и
 * список, который всегда отвечает выбранным фильтрам.
 */
const writeText = vi.fn<(text: string) => Promise<void>>();

beforeEach(() => {
  localStorage.clear();
  writeText.mockReset().mockResolvedValue(undefined);
  Object.defineProperty(navigator, "clipboard", {
    value: { writeText },
    configurable: true,
  });
});

function generate() {
  render(<Home />);
  fireEvent.click(screen.getByRole("button", { name: "Generate" }));
  return generatedNames();
}

const generatedNames = () =>
  within(screen.getByRole("list", { name: "Generated names" }))
    .getAllByRole("listitem")
    .map(nameIn);

const saved = () => screen.getByRole("region", { name: "Saved names" });
const stored = () => JSON.parse(localStorage.getItem(SAVED_NAMES_KEY) ?? "null");

describe("копирование", () => {
  it("касание имени кладёт его в буфер и говорит об этом", async () => {
    const [first] = generate();
    await act(async () => {
      fireEvent.click(screen.getAllByRole("button", { name: `Copy ${first}` })[0]);
    });
    expect(writeText).toHaveBeenCalledWith(first);
    expect(screen.getByRole("status")).toHaveTextContent(`Copied: ${first}`);
  });

  it("если буфер запрещён, копирует через выделение", async () => {
    // Встроенные окна мессенджеров: navigator.clipboard есть, но отказывает.
    writeText.mockRejectedValue(new Error("denied"));
    let selected = "";
    document.execCommand = vi.fn(() => {
      selected = (document.activeElement as HTMLTextAreaElement).value;
      return true;
    });
    const [first] = generate();
    await act(async () => {
      fireEvent.click(screen.getAllByRole("button", { name: `Copy ${first}` })[0]);
    });
    expect(selected).toBe(first);
    expect(screen.getByRole("status")).toHaveTextContent(`Copied: ${first}`);
    expect(document.querySelector("textarea")).toBeNull();
  });

  it("если буфер недоступен, не врёт, что скопировал", async () => {
    writeText.mockRejectedValue(new Error("denied"));
    document.execCommand = vi.fn(() => false);
    const [first] = generate();
    await act(async () => {
      fireEvent.click(screen.getAllByRole("button", { name: `Copy ${first}` })[0]);
    });
    expect(screen.getByRole("status")).toHaveTextContent("Could not copy");
  });
});

describe("сохранённые имена", () => {
  it("звёздочка сохраняет имя, и оно переживает перезагрузку вместе с пометкой", () => {
    const [first] = generate();
    fireEvent.click(screen.getAllByRole("button", { name: `Save ${first}` })[0]);
    fireEvent.change(within(saved()).getByLabelText(`Who is ${first}`), {
      target: { value: "blacksmith, lies" },
    });
    expect(stored()).toMatchObject([{ name: first, note: "blacksmith, lies" }]);

    cleanup();
    render(<Home />);
    expect(within(saved()).getByText(first)).toBeInTheDocument();
    expect(within(saved()).getByLabelText(`Who is ${first}`)).toHaveValue("blacksmith, lies");
  });

  it("список остаётся, когда приходят новые имена", () => {
    const [first] = generate();
    fireEvent.click(screen.getAllByRole("button", { name: `Save ${first}` })[0]);
    fireEvent.click(screen.getAllByRole("button", { name: "New names" })[0]);
    expect(within(saved()).getByText(first)).toBeInTheDocument();
  });

  it("предупреждает, где список хранится", () => {
    const [first] = generate();
    expect(screen.queryByRole("region", { name: "Saved names" })).not.toBeInTheDocument();
    fireEvent.click(screen.getAllByRole("button", { name: `Save ${first}` })[0]);
    expect(saved()).toHaveTextContent(/only on this device/i);
  });

  it("если браузер не даёт хранить, предупреждает про перезагрузку", () => {
    const setItem = vi.spyOn(Storage.prototype, "setItem").mockImplementation(() => {
      throw new Error("quota");
    });
    const [first] = generate();
    fireEvent.click(screen.getAllByRole("button", { name: `Save ${first}` })[0]);
    expect(within(saved()).getByText(first)).toBeInTheDocument();
    expect(saved()).toHaveTextContent(/until you reload/i);
    setItem.mockRestore();
  });

  it("удаление можно отменить, и пометка возвращается", () => {
    const [first] = generate();
    fireEvent.click(screen.getAllByRole("button", { name: `Save ${first}` })[0]);
    fireEvent.change(within(saved()).getByLabelText(`Who is ${first}`), {
      target: { value: "innkeeper" },
    });
    fireEvent.click(within(saved()).getByRole("button", { name: `Remove ${first}` }));
    expect(stored()).toEqual([]);
    fireEvent.click(within(saved()).getByRole("button", { name: "Undo" }));
    expect(stored()).toMatchObject([{ name: first, note: "innkeeper" }]);
  });

  it("повреждённое хранилище не роняет экран", () => {
    for (const broken of ["{", "42", '[{"name":5},null]']) {
      localStorage.setItem(SAVED_NAMES_KEY, broken);
      render(<Home />);
      expect(screen.getByRole("button", { name: "Generate" })).toBeInTheDocument();
      cleanup();
    }
  });

  it("серверная сборка отдаёт пустой список, иначе гидратация разойдётся", () => {
    localStorage.setItem(SAVED_NAMES_KEY, JSON.stringify([{ name: "Ada", note: "" }]));
    expect(renderToString(<Home />)).not.toContain("Ada");
  });
});

describe("смена фильтра", () => {
  it("пересобирает показанный список под новые настройки", () => {
    generate();
    fireEvent.change(screen.getByLabelText("Region"), { target: { value: "japan" } });
    fireEvent.change(screen.getByLabelText("Century"), { target: { value: "1300_1550" } });
    const japanese = realisticDataset.japan_1300_1550.male.map((entry) => entry.name);
    for (const name of generatedNames()) {
      expect(japanese.some((given) => name.startsWith(`${given} `)), name).toBe(true);
    }
    fireEvent.change(screen.getByLabelText("Count"), { target: { value: "3" } });
    expect(generatedNames()).toHaveLength(3);
  });

  it("до первого нажатия ничего не показывает", () => {
    render(<Home />);
    fireEvent.change(screen.getByLabelText("Region"), { target: { value: "japan" } });
    expect(screen.queryByRole("list")).not.toBeInTheDocument();
  });
});
