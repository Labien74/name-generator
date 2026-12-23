import { beforeEach, describe, expect, it } from "vitest";
import { cleanup, fireEvent, render, screen, within } from "@testing-library/react";
import Home from "../page";
import { nameIn } from "./nameIn";
import { originLabel } from "../labels";
import { countriesByRegion } from "@/lib/names/datasets/countries";
import { realisticDataset, realisticPeriodMeta } from "@/lib/names/datasets/realistic";
import { SAVED_NAMES_KEY } from "@/lib/savedNames";
import type { RealisticPeriod } from "@/lib/names/types";

beforeEach(() => localStorage.clear());

const choose = (label: string, value: string) =>
  fireEvent.change(screen.getByLabelText(label), { target: { value } });
const generate = () => fireEvent.click(screen.getByRole("button", { name: "Generate" }));
const rows = () =>
  within(screen.getByRole("list", { name: "Generated names" })).getAllByRole("listitem");
const copyButton = (row: HTMLElement) => within(row).getByRole("button", { name: /^Copy / });
const saved = () => screen.getByRole("region", { name: "Saved names" });

describe("подпись «откуда имя»", () => {
  it("называет культуру и век, а не строку селекта", () => {
    render(<Home />);
    choose("Region", "eastern_europe");
    choose("Country", "czechia");
    choose("Century", "1300_1550");
    generate();
    for (const row of rows()) {
      expect(copyButton(row)).toHaveAccessibleDescription("Bohemia · 1300–1550");
    }
  });

  it("у фэнтези называет расу", () => {
    render(<Home />);
    choose("Setting", "fantasy");
    choose("Race", "dwarvish");
    generate();
    for (const row of rows()) {
      expect(copyButton(row)).toHaveAccessibleDescription("Dwarvish");
    }
  });

  it("сохраняется с именем и переживает перезагрузку", () => {
    render(<Home />);
    choose("Region", "japan");
    choose("Century", "1300_1550");
    generate();
    const name = nameIn(rows()[0]);
    fireEvent.click(within(rows()[0]).getByRole("button", { name: `Save ${name}` }));
    cleanup();
    render(<Home />);
    expect(within(saved()).getByRole("button", { name: `Copy ${name}` }))
      .toHaveAccessibleDescription("Japan · 1300–1550");
  });

  it("имена, сохранённые раньше или с испорченной записью, стоят без подписи", () => {
    localStorage.setItem(
      SAVED_NAMES_KEY,
      JSON.stringify([
        { name: "Ada", note: "" },
        { name: "Bob", note: "", origin: 5 },
        { name: "Cyd", note: "", origin: { period: "constructor", culture: {} } },
        { name: "Dee", note: "", origin: { race: "toString" } },
      ])
    );
    render(<Home />);
    for (const name of ["Ada", "Bob", "Cyd", "Dee"]) {
      expect(within(saved()).getByRole("button", { name: `Copy ${name}` }))
        .not.toHaveAccessibleDescription();
    }
  });
});

describe("originLabel", () => {
  it("у каждой культуры данных есть своё название", () => {
    for (const period of Object.keys(realisticDataset) as RealisticPeriod[]) {
      const rowLabels = countriesByRegion[realisticPeriodMeta[period].region];
      for (const gender of ["male", "female"] as const) {
        for (const culture of new Set(realisticDataset[period][gender].map((e) => e.culture))) {
          if (!culture) continue;
          const label = originLabel({ period, culture })!.split(" · ")[0];
          const shared = rowLabels.filter(({ cultures }) => cultures.includes(culture)).length > 1;
          // Составная строка селекта («Greece & Byzantium») и общая на
          // несколько стран культура названы отдельно.
          expect(rowLabels.some((row) => row.label === label && row.label.includes(" & ")), label).toBe(false);
          if (shared) expect(rowLabels.map((row) => row.label), culture).not.toContain(label);
        }
      }
    }
  });

  it("имя без культуры подписывает регионом", () => {
    expect(originLabel({ period: "latin_america_20th_century" })).toBe(
      "Latin America · 20th century"
    );
  });
});
