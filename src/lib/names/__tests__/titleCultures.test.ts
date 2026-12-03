import { describe, it, expect } from "vitest";
import { titlesFor } from "../generateNames";
import { realisticDataset, realisticPeriodMeta } from "../datasets/realistic";
import { realisticTitlesByEra } from "../datasets/realisticTitlesAndEpithets";
import type { NameEra, RealisticPeriod } from "../types";

const texts = (era: NameEra, gender: "male" | "female", culture?: string) =>
  titlesFor(era, gender, culture).map((title) => title.text);

const periods = Object.keys(realisticDataset) as RealisticPeriod[];

function culturesOfEra(era: NameEra): Set<string | undefined> {
  const found = new Set<string | undefined>();
  for (const period of periods) {
    if (realisticPeriodMeta[period].era !== era) continue;
    for (const gender of ["male", "female"] as const) {
      for (const entry of realisticDataset[period][gender]) found.add(entry.culture);
    }
  }
  return found;
}

describe("titles bound to a culture", () => {
  it("keeps Jarl with the Norse and Ealdorman with the Anglo-Saxons", () => {
    expect(texts("early_medieval", "male", "norse")).toContain("Jarl");
    expect(texts("early_medieval", "male", "norse")).not.toContain("Ealdorman");
    expect(texts("early_medieval", "male", "anglo_saxon")).toContain("Ealdorman");
    expect(texts("early_medieval", "male", "anglo_saxon")).not.toContain("Jarl");
    expect(texts("early_medieval", "male", "rus")).not.toContain("Jarl");
  });

  it("keeps the English parish words in England", () => {
    for (const word of ["Parson", "Goodman", "Squire", "Sheriff"]) {
      expect(texts("early_modern", "male", "GB")).toContain(word);
      expect(texts("early_modern", "male", "ES")).not.toContain(word);
    }
    expect(texts("early_modern", "female", "FR")).not.toContain("Goody");
  });

  it("gives a name with no culture only the open titles", () => {
    const bound = realisticTitlesByEra.early_medieval
      .filter((title) => title.cultures)
      .map((title) => title.text);
    for (const word of bound) {
      expect(texts("early_medieval", "male")).not.toContain(word);
    }
  });

  it("still leaves every culture of every era a real choice", () => {
    for (const era of Object.keys(realisticTitlesByEra) as NameEra[]) {
      for (const culture of culturesOfEra(era)) {
        for (const gender of ["male", "female"] as const) {
          expect(
            titlesFor(era, gender, culture).length,
            `${era}/${culture}/${gender}`
          ).toBeGreaterThanOrEqual(6);
        }
      }
    }
  });

  it("names only cultures that exist in that era", () => {
    // A typo in a culture list would silently hide the title from everybody.
    for (const era of Object.keys(realisticTitlesByEra) as NameEra[]) {
      const existing = culturesOfEra(era);
      for (const title of realisticTitlesByEra[era]) {
        for (const culture of title.cultures ?? []) {
          expect(existing.has(culture), `${era}: ${title.text} → ${culture}`).toBe(true);
        }
      }
    }
  });
});
