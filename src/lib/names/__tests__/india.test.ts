import { describe, it, expect } from "vitest";
import {
  generateNames,
  hasRealisticPeriod,
  periodSupportsGender,
  titleListFor,
} from "../generateNames";
import { realisticDataset, realisticPeriodMeta } from "../datasets/realistic";
import { cleaned } from "../datasets/cleanup";
import { realisticPeriodSurnames } from "../datasets/realisticPeriodSurnames";
import { realisticTitlesByEra } from "../datasets/realisticTitlesAndEpithets";
import {
  indianMaleByPeriod,
  indianFemaleClassical,
  indianFemaleIndoPersian,
  indianClansByPeriod,
} from "../datasets/indianHistoricalNames";
import type { RealisticCentury, RealisticPeriod } from "../types";

const CENTURIES: RealisticCentury[] = [
  "600_1100",
  "1100_1300",
  "1300_1550",
  "1550_1800",
  "20th_century",
  "21st_century",
];

const PRE_MODERN: RealisticPeriod[] = [
  "india_600_1100",
  "india_1100_1300",
  "india_1300_1550",
  "india_1550_1800",
];

/** Только сама Индия: у соседей с v0.53.0 в тех же ячейках свои списки. */
const namesOf = (period: RealisticPeriod, gender: "male" | "female") =>
  new Set(
    realisticDataset[period][gender]
      .filter(({ culture }) => culture === "india")
      .map((entry) => entry.name)
  );

describe("India across the whole timeline", () => {
  it("fills every cell of the row", () => {
    for (const century of CENTURIES) {
      expect(hasRealisticPeriod("india", century, "male"), century).toBe(true);
      expect(hasRealisticPeriod("india", century, "female"), century).toBe(true);
    }
  });

  it("keeps the given name first and never shouts the second element", () => {
    // China and Japan mark the family name because their own languages put it
    // first and a reader cannot tell which half is which. An Indian label puts
    // the personal name first — measured on the 20th-century band, where the
    // recorded family name sits in the last slot 5753 times against 136 in the
    // first — so there is nothing to disambiguate and nothing to upper-case.
    for (const period of [...PRE_MODERN, "india_20th_century"] as RealisticPeriod[]) {
      expect(realisticPeriodMeta[period].markFamilyName, period).toBeUndefined();
    }
    const names = generateNames({
      setting: "realistic",
      gender: "male",
      count: 30,
      region: "india",
      // Neighbours share the cell since v0.53.0 and have names of their own.
      country: "india",
      century: "1300_1550",
    });
    for (const name of names) {
      const given = name.split(" ")[0];
      expect(indianMaleByPeriod["1300_1550"], name).toContain(given);
      for (const word of name.split(" ")) {
        expect(word, name).not.toBe(word.toUpperCase());
      }
    }
  });

  it("keeps the Mughal women out of the eighth century", () => {
    // The women's pool is shared by all four pre-modern cells, because the
    // count gives 3, 9, 16 and 44 names and no band can carry its own. But it
    // is shared in two strands: a Persian name in 800 CE would be four
    // centuries early, so the Indo-Persian strand starts at 1100.
    const earliest = namesOf("india_600_1100", "female");
    for (const name of indianFemaleClassical) expect(earliest).toContain(name);
    for (const name of indianFemaleIndoPersian) expect(earliest).not.toContain(name);

    for (const period of PRE_MODERN.slice(1)) {
      const pool = namesOf(period, "female");
      for (const name of indianFemaleIndoPersian) expect(pool, period).toContain(name);
    }
  });

  it("gives the men a pool per band", () => {
    // Measured: neighbouring bands share 19%, 32% and 28% of their male given
    // names, so no two of them can share a pool.
    const pools = PRE_MODERN.map((period) => namesOf(period, "male"));
    for (let i = 0; i < pools.length - 1; i++) {
      expect(pools[i]).not.toEqual(pools[i + 1]);
    }
    expect(pools[0].size).toBeGreaterThanOrEqual(80);
  });

  it("leaves the pre-modern neutral pools empty and fills the modern one", () => {
    for (const period of PRE_MODERN) {
      expect(periodSupportsGender(period, "neutral"), period).toBe(false);
    }
    expect(periodSupportsGender("india_20th_century", "neutral")).toBe(true);
  });

  it("draws the second element from the clan pool of its own band", () => {
    for (const period of PRE_MODERN) {
      const pool = realisticPeriodSurnames[period]?.india ?? [];
      expect(pool.length, period).toBeGreaterThanOrEqual(15);
      expect(pool, period).toEqual(
        cleaned(
          "india",
          "surnames",
          indianClansByPeriod[
            realisticPeriodMeta[period].century as keyof typeof indianClansByPeriod
          ]
        )
      );
    }
    // The 20th-century cell has a counted surname pool of its own, as the
    // Chinese and Japanese ones do not: India had no surname statistics to
    // fall back on, only 34 imported names.
    expect(realisticPeriodSurnames.india_20th_century?.IN ?? []).toContain("Singh");
  });

  it("carries its own titles instead of the European era lists", () => {
    for (const period of [...PRE_MODERN, "india_20th_century"] as RealisticPeriod[]) {
      const titles = titleListFor(period);
      const era = realisticTitlesByEra[realisticPeriodMeta[period].era];
      expect(titles, period).not.toBe(era);
      const words = titles.map((title) => title.text);
      for (const european of ["Sir", "Friar", "Goodwife", "Ealdorman"]) {
        expect(words, period).not.toContain(european);
      }
    }
    expect(titleListFor("india_1300_1550").map((t) => t.text)).toContain("Raja");
  });

  it("can hand a woman a title the history books would not", () => {
    // The project rule: restrict by the word, not by what history made rare.
    // Rani and Begum have no masculine reading; Raja and Pandit are open.
    for (const period of [...PRE_MODERN] as RealisticPeriod[]) {
      const forWomen = titleListFor(period).filter(
        (title) => title.gender === undefined || title.gender === "female"
      );
      expect(forWomen.length, period).toBeGreaterThan(3);
    }
  });
});
