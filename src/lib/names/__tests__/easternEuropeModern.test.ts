import { describe, it, expect } from "vitest";
import { realisticDataset } from "../datasets/realistic";
import { EASTERN_EUROPE_MODERN_COUNTRIES } from "../datasets/easternEuropeModernNames";
import type { Gender, RealisticPeriod } from "../types";

/**
 * The two modern eastern European cells, recounted country by country.
 *
 * The complaint that opened this work came from the table: the region was
 * answering with Serbs and Albanians. It was arithmetic rather than taste. Of
 * 182 male names in the 20th-century cell, 122 were Serbian or Albanian,
 * while Russia held ten, Poland eight and Bohemia six; Ukraine, Slovakia,
 * Croatia and Lithuania were not in that cell at all, though the cells on
 * either side of it carry them. The 21st century had the same shape from a
 * different cause — Serbia 79 and Albania 70 against ten apiece.
 *
 * What this file guards is the arithmetic, because that is what went wrong:
 * every country of the cell present, none of them dominant, and none of them
 * thin. See easternEuropeModernNames.ts for the cohorts, the cap and the
 * spelling folds.
 */

/** Every country these cells are meant to hold. */
const ALL = [
  ...EASTERN_EUROPE_MODERN_COUNTRIES,
  "GR",
  "CY",
  "RS",
  "AL",
] as const;

const CELLS: RealisticPeriod[] = [
  "eastern_europe_20th_century",
  "eastern_europe_21st_century",
];

const GENDERS: Exclude<Gender, "neutral">[] = ["male", "female"];

/**
 * The share no single country may hold. Perfect balance across fifteen
 * countries is 6.7%; the ceiling is set at a bit over twice that, so a
 * country counted deeper than its neighbours is fine and a country holding a
 * third of the cell — which is where this started — is not.
 */
const MAX_SHARE = 0.15;

/**
 * The floor, and it applies only to the eleven counted here. Greece and
 * Cyprus are left out on purpose: their pools are deliberately short demotic
 * forms, and Cyprus is thin by measurement rather than by omission. Serbia
 * and Albania are left out because they are not this pass's work.
 */
const MIN_PER_COUNTRY = 40;

const poolsByCountry = (period: RealisticPeriod, gender: Gender) => {
  const byCountry = new Map<string, string[]>();
  for (const entry of realisticDataset[period][gender]) {
    if (!entry.culture) continue;
    const list = byCountry.get(entry.culture) ?? [];
    list.push(entry.name);
    byCountry.set(entry.culture, list);
  }
  return byCountry;
};

describe("eastern Europe, both modern cells, recounted", () => {
  it("holds every country of the cell in both genders", () => {
    for (const period of CELLS) {
      for (const gender of GENDERS) {
        const byCountry = poolsByCountry(period, gender);
        for (const country of ALL) {
          expect(byCountry.has(country), `${period} ${gender} ${country}`).toBe(
            true
          );
        }
      }
    }
  });

  it("gives no single country more than 15% of a cell", () => {
    for (const period of CELLS) {
      for (const gender of GENDERS) {
        const byCountry = poolsByCountry(period, gender);
        const total = realisticDataset[period][gender].length;
        for (const [country, names] of byCountry) {
          expect(
            names.length / total,
            `${period} ${gender} ${country}: ${names.length} of ${total}`
          ).toBeLessThanOrEqual(MAX_SHARE);
        }
      }
    }
  });

  it("gives each recounted country at least forty names per gender", () => {
    for (const period of CELLS) {
      for (const gender of GENDERS) {
        const byCountry = poolsByCountry(period, gender);
        for (const country of EASTERN_EUROPE_MODERN_COUNTRIES) {
          expect(
            byCountry.get(country)?.length ?? 0,
            `${period} ${gender} ${country}`
          ).toBeGreaterThanOrEqual(MIN_PER_COUNTRY);
        }
      }
    }
  });

  it("spells each name once inside a country's pool", () => {
    for (const period of CELLS) {
      for (const gender of GENDERS) {
        for (const [country, names] of poolsByCountry(period, gender)) {
          expect(
            new Set(names).size,
            `${period} ${gender} ${country} repeats a name`
          ).toBe(names.length);
        }
      }
    }
  });
});
