import { describe, it, expect } from "vitest";
import { titlesFor, titleListFor } from "../generateNames";
import { realisticDataset } from "../datasets/realistic";
import type { RealisticPeriod } from "../types";

// Titles are drawn per period now, not per era: a period brings its own list
// where it has one and falls back to its era's otherwise. The cultures these
// tests care about all live in European periods, so each case names the
// period it means rather than the era.
const EARLY_WEST: RealisticPeriod = "western_europe_600_1100";
const EARLY_MODERN_WEST: RealisticPeriod = "western_europe_1550_1800";

const texts = (
  period: RealisticPeriod,
  gender: "male" | "female",
  culture?: string
) => titlesFor(period, gender, culture).map((title) => title.text);

const periods = Object.keys(realisticDataset) as RealisticPeriod[];

function culturesOf(period: RealisticPeriod): Set<string | undefined> {
  const found = new Set<string | undefined>();
  for (const gender of ["male", "female"] as const) {
    for (const entry of realisticDataset[period][gender]) found.add(entry.culture);
  }
  return found;
}

describe("titles bound to a culture", () => {
  it("keeps Jarl with the Norse and Ealdorman with the Anglo-Saxons", () => {
    // С v0.55.0 у северных стран свои списки в своём регионе.
    for (const culture of ["denmark", "norway", "sweden"]) {
      expect(texts("northern_europe_600_1100", "male", culture)).toContain("Jarl");
      expect(texts("northern_europe_600_1100", "male", culture)).not.toContain("Ealdorman");
    }
    expect(texts(EARLY_WEST, "male", "anglo_saxon")).toContain("Ealdorman");
    expect(texts(EARLY_WEST, "male", "anglo_saxon")).not.toContain("Jarl");
    expect(texts("eastern_europe_600_1100", "male", "rus")).not.toContain("Jarl");
  });

  it("keeps the English parish words in England", () => {
    for (const word of ["Parson", "Goodman", "Squire", "Sheriff"]) {
      expect(texts(EARLY_MODERN_WEST, "male", "GB")).toContain(word);
      expect(texts(EARLY_MODERN_WEST, "male", "ES")).not.toContain(word);
    }
    expect(texts(EARLY_MODERN_WEST, "female", "FR")).not.toContain("Goody");
  });

  it("offers Szlachcic only in the lands of the Polish-Lithuanian gentry", () => {
    const cells: [RealisticPeriod, string[]][] = [
      ["eastern_europe_1300_1550", ["poland", "LT"]],
      ["eastern_europe_1550_1800", ["PL", "LT", "UA"]],
      ["eastern_europe_1800_1900", ["PL", "LT", "UA"]],
    ];
    for (const [period, home] of cells) {
      for (const culture of culturesOf(period)) {
        const where = `${period}/${culture}`;
        const own = culture !== undefined && home.includes(culture);
        const men = texts(period, "male", culture);
        const women = texts(period, "female", culture);
        expect(men.includes("Szlachcic"), where).toBe(own);
        expect(women.includes("Szlachcianka"), where).toBe(own);
        expect(men, where).not.toContain("Szlachcianka");
        expect(women, where).not.toContain("Szlachcic");
      }
      for (const culture of home) expect(culturesOf(period)).toContain(culture);
    }
    expect(texts("eastern_europe_1100_1300", "male", "poland")).not.toContain("Szlachcic");
  });

  it("gives a name with no culture only the open titles", () => {
    const bound = titleListFor(EARLY_WEST)
      .filter((title) => title.cultures)
      .map((title) => title.text);
    expect(bound.length).toBeGreaterThan(0);
    for (const word of bound) {
      expect(texts(EARLY_WEST, "male")).not.toContain(word);
    }
  });

  it("still leaves every culture of every period a real choice", () => {
    for (const period of periods) {
      for (const culture of culturesOf(period)) {
        for (const gender of ["male", "female"] as const) {
          expect(
            titlesFor(period, gender, culture).length,
            `${period}/${culture}/${gender}`
          ).toBeGreaterThanOrEqual(6);
        }
      }
    }
  });

  it("offers no title twice to the same person", () => {
    // A word written twice in a list is drawn twice as often as its
    // neighbours, and nothing on the screen says why.
    const twice: string[] = [];
    for (const period of periods) {
      for (const culture of [undefined, ...culturesOf(period)]) {
        for (const gender of ["male", "female"] as const) {
          const offered = texts(period, gender, culture);
          for (const text of new Set(offered.filter((one, i) => offered.indexOf(one) !== i))) {
            twice.push(`${period}/${culture}/${gender}: ${text}`);
          }
        }
      }
    }
    expect(twice).toEqual([]);
  });

  it("names only cultures that exist in that period", () => {
    // A typo in a culture list would silently hide the title from everybody.
    // A title list shared by several periods only has to match somewhere, so
    // the check is against every period that actually draws from it.
    for (const period of periods) {
      const sharedWith = periods.filter(
        (other) => titleListFor(other) === titleListFor(period)
      );
      for (const title of titleListFor(period)) {
        for (const culture of title.cultures ?? []) {
          const anywhere = sharedWith.some((other) =>
            culturesOf(other).has(culture)
          );
          expect(anywhere, `${period}: ${title.text} → ${culture}`).toBe(true);
        }
      }
    }
  });
});
