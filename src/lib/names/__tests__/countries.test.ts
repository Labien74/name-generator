import { describe, expect, it } from "vitest";
import { countriesByRegion, FEW_NAMES } from "../datasets/countries";
import { realisticDataset, realisticPeriodMeta } from "../datasets/realistic";
import {
  generateNames,
  hasRealisticPeriod,
  realisticNameCount,
} from "../generateNames";
import type { RealisticCentury, RealisticPeriod, RealisticRegion } from "../types";

/** Выбор страны внутри региона. План — docs/ROADMAP.md, «Выбор страны». */
const periods = Object.keys(realisticDataset) as RealisticPeriod[];
const regions = Object.keys(countriesByRegion) as RealisticRegion[];

function culturesOf(region: RealisticRegion): Set<string> {
  const found = new Set<string>();
  for (const period of periods) {
    if (realisticPeriodMeta[period].region !== region) continue;
    for (const gender of ["male", "female"] as const) {
      for (const { culture } of realisticDataset[period][gender]) {
        if (culture) found.add(culture);
      }
    }
  }
  return found;
}

/** Имена страны в её ячейках: из них обязана состоять выдача. */
function givenNames(region: RealisticRegion, cultures: string[], century?: RealisticCentury) {
  return periods
    .filter(
      (period) =>
        realisticPeriodMeta[period].region === region &&
        (!century || realisticPeriodMeta[period].century === century)
    )
    .flatMap((period) => [...realisticDataset[period].male, ...realisticDataset[period].female])
    .filter(({ culture }) => culture !== undefined && cultures.includes(culture))
    .map(({ name }) => name);
}

const startsWithOneOf = (name: string, given: string[]) =>
  given.some((first) => name.startsWith(`${first} `));

describe("список стран", () => {
  it("покрывает каждую культуру каждого региона и не выдумывает лишних", () => {
    for (const region of regions) {
      const listed = new Set(countriesByRegion[region].flatMap(({ cultures }) => cultures));
      expect([...listed].sort(), region).toEqual([...culturesOf(region)].sort());
    }
  });

  it("не повторяет ни id, ни подпись внутри региона", () => {
    for (const region of regions) {
      const rows = countriesByRegion[region];
      expect(new Set(rows.map(({ id }) => id)).size, region).toBe(rows.length);
      expect(new Set(rows.map(({ label }) => label)).size, region).toBe(rows.length);
    }
  });

  it("Богемия стоит с Чехией, Русь с Россией", () => {
    const row = (culture: string) =>
      countriesByRegion.eastern_europe.find(({ cultures }) => cultures.includes(culture));
    expect(row("bohemia")).toBe(row("CZ"));
    expect(row("rus")?.cultures).toContain("RU");
  });
});

describe("генерация по стране", () => {
  it("каждая страна в каждой своей ячейке выдаёт только свои имена", () => {
    for (const region of regions) {
      for (const { id, cultures } of countriesByRegion[region]) {
        const centuries = new Set(
          periods
            .map((period) => realisticPeriodMeta[period])
            .filter((meta) => meta.region === region)
            .map((meta) => meta.century)
        );
        for (const century of centuries) {
          for (const gender of ["male", "female", "any"] as const) {
            if (!hasRealisticPeriod(region, century, gender, id)) continue;
            const given = givenNames(region, cultures, century);
            const names = generateNames({
              setting: "realistic", gender, count: 6, region, century, country: id,
            });
            expect(names.length).toBeGreaterThan(0);
            for (const name of names) {
              expect(startsWithOneOf(name, given), `${id} ${century} ${gender}: ${name}`).toBe(true);
              expect(name).not.toContain("undefined");
            }
          }
        }
      }
    }
  });

  it("чешские фамилии остаются чешскими и польскими не разбавляются", async () => {
    const { realisticSurnamesByCulture } = await import("../datasets/realisticSurnames");
    const own = new Set(realisticSurnamesByCulture.eastern_europe.CZ);
    const names = generateNames({
      setting: "realistic", gender: "male", count: 60,
      region: "eastern_europe", century: "21st_century", country: "czechia",
    });
    for (const name of names) {
      expect([...own].some((surname) => name.endsWith(` ${surname}`)), name).toBe(true);
    }
  });

  it("гасит века, которых у страны нет", () => {
    expect(hasRealisticPeriod("eastern_europe", "600_1100", "male", "slovakia")).toBe(false);
    expect(hasRealisticPeriod("eastern_europe", "600_1100", "male", "czechia")).toBe(true);
  });

  it("«любой пол» не идёт туда, где у страны женских имён нет", () => {
    // Монета, упавшая на пустой пол, отпускала бы век или страну. С v0.54.0 такой
    // ячейки в данных нет ни одной, поэтому катарские имена убраны на время проверки.
    const cell = realisticDataset.mena_20th_century;
    const { female } = cell;
    cell.female = female.filter(({ culture }) => culture !== "QA");
    try {
      expect(hasRealisticPeriod("mena", "20th_century", "female", "qatar")).toBe(false);
      const given = givenNames("mena", ["QA"], "20th_century");
      for (const name of generateNames({
        setting: "realistic", gender: "any", count: 10,
        region: "mena", century: "20th_century", country: "qatar",
      })) {
        expect(startsWithOneOf(name, given), name).toBe(true);
      }
    } finally {
      cell.female = female;
    }
  });
});

describe("тонкие сочетания", () => {
  it("Словакия 1300–1550 тонкая, Словакия XXI века нет", () => {
    // До v0.51.0 примером была Чехия, 10 и 7 имён; теперь их 64 и 34.
    expect(realisticNameCount("eastern_europe", "1300_1550", "male", "slovakia")).toBe(31);
    expect(realisticNameCount("eastern_europe", "1300_1550", "female", "slovakia")).toBe(20);
    expect(
      realisticNameCount("eastern_europe", "21st_century", "male", "slovakia")
    ).toBeGreaterThanOrEqual(FEW_NAMES);
  });
});

describe("откат при пустой ячейке", () => {
  it("отпускает век, а не регион", () => {
    const given = periods
      .filter((period) => realisticPeriodMeta[period].region === "north_america")
      .flatMap((period) => realisticDataset[period].male.map(({ name }) => name));
    for (const name of generateNames({
      setting: "realistic", gender: "male", count: 10,
      region: "north_america", century: "600_1100",
    })) {
      expect(startsWithOneOf(name, given), name).toBe(true);
    }
  });

  it("у страны тоже: остаётся страна", () => {
    const given = givenNames("eastern_europe", ["SK"]);
    for (const name of generateNames({
      setting: "realistic", gender: "male", count: 10,
      region: "eastern_europe", century: "600_1100", country: "slovakia",
    })) {
      expect(startsWithOneOf(name, given), name).toBe(true);
    }
  });
});
