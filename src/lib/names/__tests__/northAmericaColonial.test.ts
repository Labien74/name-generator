import { describe, it, expect } from "vitest";
import { generateNames, hasRealisticPeriod, titleListFor } from "../generateNames";
import { realisticDataset, realisticPeriodMeta } from "../datasets/realistic";
import { realisticPeriodSurnames } from "../datasets/realisticPeriodSurnames";
import { realisticBynames } from "../datasets/realisticBynames";
import { realisticTitlesByPeriod } from "../datasets/realisticTitlesAndEpithets";
import type { Gender, RealisticPeriod } from "../types";

/**
 * North America, 1550-1800: the band the region did not have.
 *
 * Decision in ROADMAP, v0.17.0. One new band and not
 * four: 600-1100 and 1100-1300 find ~0 records, 1300-1550 finds four in
 * Canada and ~0 in the United States, and this one finds 14 366 and 1 873.
 *
 * The cell is mixed, like eastern_europe_1300_1550: the two colonial funds
 * carry hereditary family names — measured, 83% of the American records and
 * 78% of the Canadian ones hold a family-name object — and the two indigenous
 * cultures carry a toponymic byname, because those names have no second
 * element at all.
 */
const CELL: RealisticPeriod = "north_america_1550_1800";
const COLONIAL = ["british_america", "british_north_america", "new_france"];
const INDIGENOUS = ["algonquian", "iroquoian"];

const poolOf = (gender: Gender, culture: string) =>
  realisticDataset[CELL][gender].filter((entry) => entry.culture === culture);

describe("North America, 1550-1800", () => {
  it("exists as a cell of the region, and the three earlier bands still do not", () => {
    expect(realisticPeriodMeta[CELL]).toEqual({
      region: "north_america",
      century: "1550_1800",
      era: "early_modern",
    });
    expect(hasRealisticPeriod("north_america", "1550_1800")).toBe(true);
    for (const century of ["600_1100", "1100_1300", "1300_1550"] as const) {
      expect(hasRealisticPeriod("north_america", century), century).toBe(false);
    }
  });

  it("fills all five cultures, and the indigenous ones in both genders", () => {
    for (const culture of [...COLONIAL, ...INDIGENOUS]) {
      expect(poolOf("male", culture).length, culture).toBeGreaterThanOrEqual(30);
    }
    for (const culture of COLONIAL) {
      expect(poolOf("female", culture).length, culture).toBeGreaterThanOrEqual(30);
    }
    // Five and six: the record, not curation. Written down in the README.
    for (const culture of INDIGENOUS) {
      expect(poolOf("female", culture).length, culture).toBeGreaterThanOrEqual(5);
    }
    // Pre-modern cells carry no neutral pool anywhere in the project.
    expect(realisticDataset[CELL].neutral).toEqual([]);
  });

  it("gives the colonial funds period surnames and the indigenous ones a byname", () => {
    for (const culture of COLONIAL) {
      expect(
        realisticPeriodSurnames[CELL]?.[culture]?.length,
        culture
      ).toBeGreaterThanOrEqual(50);
      expect(realisticBynames[CELL]?.[culture], culture).toBeUndefined();
    }
    for (const culture of INDIGENOUS) {
      const rules = realisticBynames[CELL]?.[culture];
      expect(rules?.length, culture).toBeGreaterThan(0);
      expect(rules![0].kind, culture).toBe("toponymic");
      expect(realisticPeriodSurnames[CELL]?.[culture], culture).toBeUndefined();
    }
  });

  it("names an indigenous figure by their people and a colonist by a family name", () => {
    const indigenous = new Set(
      INDIGENOUS.flatMap((culture) => poolOf("male", culture).map((e) => e.name))
    );
    const colonialSurnames = new Set(
      COLONIAL.flatMap((culture) => realisticPeriodSurnames[CELL]![culture])
    );
    const names = generateNames({
      setting: "realistic",
      gender: "male",
      count: 300,
      region: "north_america",
      century: "1550_1800",
    });
    let seenIndigenous = 0;
    let seenColonial = 0;
    for (const full of names) {
      const first = full.slice(0, full.indexOf(" "));
      const rest = full.slice(full.indexOf(" ") + 1);
      if (indigenous.has(first)) {
        seenIndigenous += 1;
        expect(rest, full).toMatch(/^of the /);
      } else {
        seenColonial += 1;
        expect(colonialSurnames.has(rest), full).toBe(true);
      }
    }
    expect(seenIndigenous).toBeGreaterThan(10);
    expect(seenColonial).toBeGreaterThan(10);
  });

  it("has a title list of its own, and never hands a colonial office to a sachem", () => {
    const own = realisticTitlesByPeriod[CELL];
    expect(own?.length).toBeGreaterThan(20);
    expect(titleListFor(CELL)).toBe(own);
    // Every word in this list belongs to a fund, so every one is bound: the
    // frontier list of the 19th century would make "Marshal Tecumseh", and
    // the early_modern era list "Goodwife Weetamoo".
    for (const title of own!) {
      expect(title.cultures, title.text).toBeDefined();
    }
    const indigenous = new Set(
      INDIGENOUS.flatMap((culture) =>
        (["male", "female"] as Gender[]).flatMap((gender) =>
          poolOf(gender, culture).map((entry) => entry.name)
        )
      )
    );
    const indigenousTitles = new Set(
      own!
        .filter((title) => title.cultures!.some((c) => INDIGENOUS.includes(c)))
        .map((title) => title.text)
    );
    expect(indigenousTitles.size).toBeGreaterThan(2);

    let seen = 0;
    for (const gender of ["male", "female"] as Gender[]) {
      for (const full of generateNames({
        setting: "realistic",
        gender,
        count: 200,
        region: "north_america",
        century: "1550_1800",
        includeTitle: true,
      })) {
        const title = own!.find((t) => full.startsWith(`${t.text} `))!;
        expect(title, full).toBeDefined();
        const name = full.slice(title.text.length + 1);
        const first = name.slice(0, name.indexOf(" "));
        if (!indigenous.has(first)) continue;
        seen += 1;
        expect(indigenousTitles.has(title.text), full).toBe(true);
      }
    }
    expect(seen).toBeGreaterThan(5);
  });
});
