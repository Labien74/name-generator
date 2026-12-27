import { beforeAll, describe, expect, it } from "vitest";
import { originLabel } from "@/app/labels";
import { culturesRu } from "@/app/places.ru";
import evidenceJson from "../data-import/central-asian-20th-evidence.json";
import { centralAsian20thByCountry } from "../datasets/centralAsian20thCentury";
import { COMMUNITY_SHARE, isCommunityName } from "../datasets/communities";
import { countriesByRegion } from "../datasets/countries";
import { realisticDataset } from "../datasets/realistic";
import { realisticPeriodSurnames } from "../datasets/realisticPeriodSurnames";
import { generateNames } from "../generateNames";
import { dictionaries, loadDictionary, russianName } from "../russian";
import { cellsOf, gaps } from "./russianCells";

/** Средняя Азия XX века по республикам, v1.0.2. */
beforeAll(() => Promise.all(dictionaries.map(loadDictionary)));

const CELL = "central_asia_20th_century" as const;
const REPUBLICS = ["KZ", "KG", "TJ", "TM", "UZ"] as const;
const GENDERS = ["male", "female"] as const;
const COUNTRY = { KZ: "kazakhstan", KG: "kyrgyzstan", TJ: "tajikistan", TM: "turkmenistan", UZ: "uzbekistan" };

const evidenceOf = evidenceJson as Record<
  "male" | "female" | "surnames",
  Record<(typeof REPUBLICS)[number], Record<string, string>>
>;

const namesOf = (gender: "male" | "female", code: string) =>
  realisticDataset[CELL][gender].filter(({ culture }) => culture === code).map(({ name }) => name);
const surnamesOf = (code: string) => realisticPeriodSurnames[CELL]?.[code] ?? [];

describe("Средняя Азия, XX век, по республикам", () => {
  it.each(REPUBLICS)("%s: от тридцати имён каждого пола и от ста фамилий, без повторов", (code) => {
    for (const gender of GENDERS) {
      const names = namesOf(gender, code);
      expect.soft(names.length, gender).toBeGreaterThanOrEqual(30);
      expect.soft(new Set(names).size, gender).toBe(names.length);
    }
    const surnames = surnamesOf(code);
    expect(surnames.length).toBeGreaterThanOrEqual(100);
    expect(new Set(surnames).size).toBe(surnames.length);
  });

  it("у каждого слова записан человек, и слово дошло до списка", () => {
    for (const code of REPUBLICS) {
      for (const field of ["male", "female", "surnames"] as const) {
        const evidence = evidenceOf[field][code];
        expect(Object.keys(evidence).sort()).toEqual([...centralAsian20thByCountry[field][code]].sort());
        const pool = field === "surnames" ? surnamesOf(code) : namesOf(field, code);
        for (const [word, source] of Object.entries(evidence)) {
          expect.soft(source, `${code} ${word}`).toMatch(/^19\d\d, .+ \(Q\d+\)$/);
          expect.soft(pool, `${code} ${word}`).toContain(word);
        }
      }
    }
  });

  it.each(REPUBLICS)("%s: пришлых не больше 30%", (code) => {
    for (const gender of GENDERS) {
      const names = namesOf(gender, code);
      const foreign = names.filter((name) => isCommunityName(code, name));
      expect.soft(foreign.length / names.length, gender).toBeLessThanOrEqual(COMMUNITY_SHARE);
    }
  });

  it.each(REPUBLICS)("%s: выбранная страна берёт только своё, и фамилии в десятке не повторяются", (code) => {
    for (const gender of GENDERS) {
      const own = new Set(namesOf(gender, code));
      const surnames = new Set(surnamesOf(code));
      const people = generateNames({
        setting: "realistic", gender, count: 10, region: "central_asia", century: "20th_century", country: COUNTRY[code],
      });
      const last = people.map((full) => full.slice(full.lastIndexOf(" ") + 1));
      for (const full of people) {
        expect.soft(own.has(full.slice(0, full.lastIndexOf(" "))), full).toBe(true);
      }
      for (const surname of last) expect.soft(surnames.has(surname), surname).toBe(true);
    }
  });

  it("советской строки в селекте нет, и новых имён с SU не выходит", () => {
    const rows = countriesByRegion.central_asia;
    expect(rows.map(({ id }) => id)).not.toContain("soviet_central_asia");
    expect(rows.flatMap(({ cultures }) => cultures)).not.toContain("SU");
    for (const gender of GENDERS) expect(namesOf(gender, "SU")).toEqual([]);
    expect(realisticPeriodSurnames[CELL]).not.toHaveProperty("SU");
  });

  it("имя, сохранённое под SU, по-прежнему пишется по-русски целиком", () => {
    // Ни имени, ни фамилии в списках больше нет. Весь прежний список
    // проверяет russianOriental.test.ts.
    const say = (gender: "male" | "female", given: string, second: string) =>
      russianName({
        origin: { period: CELL, culture: "SU" },
        parts: { gender, given, second, cell: { period: CELL, culture: "SU" } },
      });
    expect(say("male", "Utkir", "Sagulyyew")).toBe("Уткир Сагулыев");
    expect(say("female", "Rimma", "Sagulyyewa")).toBe("Римма Сагулыева");
  });

  it("подпись SU у сохранённых имён остаётся", () => {
    expect(culturesRu).toHaveProperty("SU", "Советская Средняя Азия");
    expect(originLabel({ period: CELL, culture: "SU" }, "ru")).toMatch(/^Советская Средняя Азия · /);
    expect(originLabel({ period: CELL, culture: "SU" }, "en")).toMatch(/^Soviet Central Asia · /);
    expect(originLabel({ period: CELL, culture: "KG" }, "ru")).toMatch(/^Кыргызстан · /);
  });

  it("на русском экране нет латиницы", () => {
    expect(gaps(cellsOf([...REPUBLICS]).filter(({ period }) => period === CELL))).toEqual([]);
  });
});
