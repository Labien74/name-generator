import { describe, it, expect } from "vitest";
import { generateNames } from "../generateNames";
import { realisticDataset } from "../datasets/realistic";
import {
  realisticSurnames,
  realisticSurnamesByCulture,
} from "../datasets/realisticSurnames";
import { realisticPeriodSurnames } from "../datasets/realisticPeriodSurnames";
import type { Gender, RealisticPeriod } from "../types";

/**
 * The American half of North America, counted.
 *
 * Canada arrived in v0.16.0 counted off Wikidata and brought 169 names per
 * gender to each modern cell. The American half was not counted at all — it
 * was the top of the SSA decade tabulations plus the twenty names the CC0
 * import gives the country, 83/91 in the 20th century and 80/80 in the 21st.
 * The result was a region that leaned Canadian: 33% of the male 20th-century
 * output was American against 67% Canadian, in a region where the United
 * States is eight times the population.
 *
 * ROADMAP said to fill the American side rather than trim the Canadian one,
 * which is the same rule that keeps the thin «western Europe, 20th century»
 * cell from being merged into its neighbour. These tests hold that fill.
 */
const CELLS: RealisticPeriod[] = [
  "north_america_1800_1900",
  "north_america_20th_century",
  "north_america_21st_century",
];

const usNames = (period: RealisticPeriod, gender: Gender) =>
  realisticDataset[period][gender].filter((entry) => entry.culture === "US");

describe("the American pools, counted", () => {
  it("gives every cell a sizeable American fund in both genders", () => {
    for (const cell of CELLS) {
      for (const gender of ["male", "female"] as Gender[]) {
        expect(usNames(cell, gender).length, `${cell} ${gender}`).toBeGreaterThan(300);
      }
    }
  });

  it("repeats no name inside one American pool", () => {
    // The counted fund is added on top of the SSA lists and the import, and
    // all three go in under the same culture. A name present in two of them
    // would be twice as likely as its neighbour, which is the one thing a
    // pool built from three sources can quietly get wrong.
    for (const cell of CELLS) {
      for (const gender of ["male", "female"] as Gender[]) {
        const names = usNames(cell, gender).map((entry) => entry.name);
        expect(new Set(names).size, `${cell} ${gender}`).toBe(names.length);
      }
    }
  });

  it("keeps the American fund of each cell its own cohort", () => {
    // Each cell is counted on its own birth-year cohort, so the cells must
    // not be copies of one another: Jim and Bob belong to the century that
    // produced them, Tyler and Brandon to the one after.
    const male = (cell: RealisticPeriod) =>
      new Set(usNames(cell, "male").map((entry) => entry.name));
    const c19 = male("north_america_1800_1900");
    const c21 = male("north_america_21st_century");
    const shared = [...c19].filter((name) => c21.has(name)).length;
    expect(shared / c19.size).toBeLessThan(0.75);
  });

  it("counts American surnames too, modern and 19th-century", () => {
    const modern = realisticSurnamesByCulture.north_america.US;
    expect(modern.length).toBeGreaterThan(300);
    expect(new Set(modern).size, "a repeated surname").toBe(modern.length);
    expect(modern).toContain("Hernandez");
    expect(realisticSurnames.north_america).toContain("Hernandez");

    const period = realisticPeriodSurnames.north_america_1800_1900?.US ?? [];
    expect(period.length).toBeGreaterThan(200);
    expect(new Set(period).size, "a repeated 19th-century surname").toBe(period.length);
  });

  it("leaves the region American-leaning, and leaves Canada alone", () => {
    // Pool size is the only weight this generator has, so «American-leaning»
    // means exactly «the American pool is the bigger one». No attempt is made
    // to match the 8:1 population ratio: that would need a fund nobody has
    // counted and would push the Canadian half below the size at which a
    // surname pool pairs sensibly.
    for (const cell of CELLS) {
      const pool = realisticDataset[cell].male;
      const us = pool.filter((entry) => entry.culture === "US").length;
      expect(us / pool.length, cell).toBeGreaterThan(0.55);
      for (const fund of ["canada_en", "canada_fr"] as const) {
        expect(
          pool.filter((entry) => entry.culture === fund).length,
          `${cell} lost ${fund}`
        ).toBeGreaterThan(40);
      }
    }
  });

  it("still pairs an American given name with an American surname", () => {
    const us = new Set(
      usNames("north_america_20th_century", "male").map((entry) => entry.name)
    );
    const canadian = new Set(
      realisticDataset.north_america_20th_century.male
        .filter((entry) => entry.culture !== "US")
        .map((entry) => entry.name)
    );
    const surnames = new Set(realisticSurnamesByCulture.north_america.US);
    let own = 0;
    let counted = 0;
    for (const name of generateNames({
      setting: "realistic",
      gender: "male",
      count: 600,
      region: "north_america",
      century: "20th_century",
    })) {
      const [first, ...rest] = name.split(" ");
      // Only the names that belong to nobody else: a shared one says nothing
      // about which fund the surname came from. Same rule as the 19th-century
      // test — see data-import/README.md.
      if (!us.has(first) || canadian.has(first)) continue;
      counted += 1;
      if (surnames.has(rest.join(" "))) own += 1;
    }
    expect(counted).toBeGreaterThan(100);
    expect(own / counted).toBeGreaterThan(0.5);
  });
});
