import { describe, it, expect } from "vitest";
import { generateNames, hasRealisticPeriod } from "../generateNames";
import { realisticDataset, realisticPeriodMeta } from "../datasets/realistic";
import {
  realisticSurnames,
  realisticSurnamesByCulture,
} from "../datasets/realisticSurnames";
import { c19, c19Neutral } from "../datasets/nineteenthCenturyNames";
import type { Gender, RealisticPeriod } from "../types";

/**
 * The region `usa` renamed to `north_america`.
 *
 * Decision in ROADMAP, «План: закрытие сетки», пункт 1: the region is named
 * after the continent, as the southern one already is, and it takes Canada.
 * This file is the rename half — the slug, the period keys and the label.
 * Canada's own names were the other half and arrived in v0.16.0, in two funds
 * (`canada_en`, `canada_fr`), which is why the culture checks below no longer
 * say «US and nothing else». See canada.test.ts for that half.
 *
 * Mexico stays in `latin_america` whatever the continent says: the criterion
 * here is the name fund, not the land mass.
 *
 * The three source files keep their own key, `usa`, because they are the CC0
 * counts as published and this project does not edit them — the mapping lives
 * in code, the same rule that moves the Nordic countries out of western
 * Europe at load time. See importRegions.ts and nordic.ts.
 */
const CELLS: RealisticPeriod[] = [
  "north_america_1800_1900",
  "north_america_20th_century",
  "north_america_21st_century",
];

describe("North America, renamed from usa", () => {
  it("keys its three cells by the new region name and keeps no old ones", () => {
    const periods = Object.keys(realisticPeriodMeta) as RealisticPeriod[];
    expect(periods.filter((period) => period.startsWith("usa"))).toEqual([]);
    for (const cell of CELLS) {
      expect(periods, cell).toContain(cell);
      expect(realisticPeriodMeta[cell].region, cell).toBe("north_america");
    }
  });

  it("has no band before 1550, and that is the measurement", () => {
    // 600-1100 and 1100-1300 find ~0 records and 1300-1550 finds 4 in Canada
    // and ~0 in the United States, so those three stay empty. 1550-1800 is
    // the one band that is there in the records, and it arrived in v0.17.0 —
    // see northAmericaColonial.test.ts.
    for (const century of ["600_1100", "1100_1300", "1300_1550"] as const) {
      expect(hasRealisticPeriod("north_america", century), century).toBe(false);
    }
    for (const century of ["1550_1800", "1800_1900", "20th_century", "21st_century"] as const) {
      expect(hasRealisticPeriod("north_america", century), century).toBe(true);
    }
  });

  it("still gets its names through the import, whose key did not change", () => {
    // Until v0.16.0 this asked that every name in the region carry the culture
    // `US`. That was true of the rename and is deliberately false now: the
    // second country arrived. What the rename is still answerable for is that
    // the American half comes through the import under its unchanged key, so
    // the check is that `US` is there and sizeable, not that it is alone.
    for (const cell of CELLS) {
      for (const gender of ["male", "female"] as Gender[]) {
        const pool = realisticDataset[cell][gender];
        expect(pool.length, `${cell} ${gender}`).toBeGreaterThan(60);
        expect(
          pool.filter((entry) => entry.culture === "US").length,
          `${cell} ${gender} lost the American pool`
        ).toBeGreaterThan(60);
      }
    }
    // The counted 19th-century cell and the only pre-20th-century neutral
    // pool in the project come from the same files.
    expect(Object.keys(c19.north_america.male)).toEqual(["US"]);
    expect(c19.north_america.surnames.US.length).toBeGreaterThan(20);
    expect(c19Neutral.north_america.map((entry) => entry.name)).toContain("Marion");
    expect(realisticDataset.north_america_1800_1900.neutral.length).toBeGreaterThan(0);
  });

  it("keeps its surname pools, flat and by country", () => {
    expect(realisticSurnames.north_america.length).toBeGreaterThan(50);
    expect(realisticSurnamesByCulture.north_america.US.length).toBeGreaterThan(50);
  });

  it("generates names out of its own cell under the new name", () => {
    // Asking for a region the resolver does not know falls back to the whole
    // mix rather than returning nothing, which is the right behaviour and
    // also means a rename that only half landed would pass a weaker test than
    // this one. So the check is that every drawn name comes from this cell.
    const own = new Set(
      realisticDataset.north_america_21st_century.female.map((entry) => entry.name)
    );
    const names = generateNames({
      setting: "realistic",
      gender: "female",
      count: 40,
      region: "north_america",
      century: "21st_century",
    });
    expect(names).toHaveLength(40);
    for (const name of names) {
      const [first, ...rest] = name.split(" ");
      expect(own.has(first), name).toBe(true);
      expect(rest.join(" ").length, name).toBeGreaterThan(0);
    }
  });
});
