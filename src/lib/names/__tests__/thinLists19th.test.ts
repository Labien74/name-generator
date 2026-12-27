import { beforeAll, describe, expect, it } from "vitest";
import { COMMUNITY_SHARE } from "../datasets/communities";
import { realisticDataset } from "../datasets/realistic";
import { realisticPeriodSurnames } from "../datasets/realisticPeriodSurnames";
import { thinNames19th, thinSurnames19th } from "../datasets/thinNineteenthCenturyNames";
import { dictionaries, loadDictionary } from "../russian";
import type { RealisticPeriod, RealisticRegion } from "../types";
import { cellsOf, gaps } from "./russianCells";

/** Самые тонкие списки 1800–1900, v1.0.0. */
beforeAll(() => Promise.all(dictionaries.map(loadDictionary)));

type G = "male" | "female";
const periodOf = (region: RealisticRegion) => `${region}_1800_1900` as RealisticPeriod;
const namesOf = (region: RealisticRegion, gender: G, code: string) =>
  realisticDataset[periodOf(region)][gender]
    .filter(({ culture }) => culture === code)
    .map(({ name }) => name);

/** Страна, пол и сколько имён было до добора. */
const LISTS: [RealisticRegion, string, G, number][] = [
  ["latin_america", "PR", "male", 2],
  ["latin_america", "PR", "female", 3],
  ["mena", "IQ", "female", 2],
  ["mena", "SY", "female", 6],
  ["mena", "IR", "female", 9],
  ["mena", "LB", "female", 9],
  ["mena", "IL", "female", 22],
  ["eastern_europe", "AL", "female", 6],
  ["subsaharan_africa", "ET", "female", 8],
  ["latin_america", "BO", "female", 18],
  ["latin_america", "DO", "female", 19],
  ["latin_america", "CR", "female", 23],
  ["latin_america", "VE", "female", 25],
];

/** Имена пришлых общин по написанию: европейские, турецкие, еврейские и курдские в Ираке. */
const FOREIGN: Record<string, string[]> = {
  IQ: ["Zekiye", "Hapsa", "Meyan", "Siwa"],
  SY: ["Zeynep", "Zekiye", "Soraya", "Mary", "Alice", "Victoria", "Adela"],
  LB: ["Rose", "Julia", "Marie", "Laure", "Violet", "Alexandra", "Evelyne", "Esther", "Mary"],
  IR: ["Gövher"],
  AL: ["Marie"],
  ET: [],
};

describe("тонкие списки XIX века", () => {
  it.each(LISTS)("%s %s %s: не меньше тридцати, без повторов", (region, code, gender, before) => {
    const names = namesOf(region, gender, code);
    expect(names.length).toBeGreaterThanOrEqual(30);
    expect(names.length).toBeGreaterThan(before);
    expect(new Set(names).size).toBe(names.length);
  });

  it("у Пуэрто-Рико свои фамилии", () => {
    const surnames = realisticPeriodSurnames.latin_america_1800_1900!.PR;
    expect(surnames.length).toBeGreaterThanOrEqual(60);
    expect(new Set(surnames).size).toBe(surnames.length);
  });

  it("пришлые общины — не больше 30%", () => {
    for (const [region, code, gender] of LISTS) {
      if (!FOREIGN[code]) continue;
      const names = namesOf(region, gender, code);
      for (const name of FOREIGN[code]) expect.soft(names, code).toContain(name);
      expect.soft(FOREIGN[code].length / names.length, code).toBeLessThanOrEqual(COMMUNITY_SHARE);
    }
  });

  it("у каждого добранного имени записан человек или источник, и имя дошло до списка", () => {
    for (const [region, byGender] of Object.entries(thinNames19th))
      for (const [gender, byCountry] of Object.entries(byGender!))
        for (const [code, names] of Object.entries(byCountry))
          for (const [name, evidence] of Object.entries(names)) {
            expect.soft(evidence, `${code} ${name}`).toMatch(/\d{4}/);
            expect.soft(namesOf(region as RealisticRegion, gender as G, code)).toContain(name);
          }
    for (const [name, evidence] of Object.entries(thinSurnames19th.latin_america!.PR))
      expect.soft(evidence, name).toMatch(/18\d\d/);
  });

  it("на русском экране нет латиницы", () => {
    const codes = [...new Set(LISTS.map(([, code]) => code))];
    const periods = new Set(LISTS.map(([region]) => periodOf(region)));
    expect(gaps(cellsOf(codes).filter(({ period }) => periods.has(period)))).toEqual([]);
  });
});
