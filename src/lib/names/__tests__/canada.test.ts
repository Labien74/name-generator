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
 * Canada, in all three cells the region already had.
 *
 * The region was renamed to North America in v0.14.0 and held one country.
 * Canada's fund is not in the CC0 import at all — the import files one country
 * under this region, `US` — so the whole of it is counted off Wikidata, the
 * method the Middle East and Serbia closed their modern cells with.
 *
 * Two cultures and not one, and that is a measurement: see the README section
 * «Канада: два фонда в одной стране». English and French Canada separate
 * cleanly on the share rule for given names and by the language of the word
 * for surnames, and leaving them in one culture would have paired roughly four
 * names in ten across the two funds — Jean-Baptiste Campbell.
 */
const CELLS: RealisticPeriod[] = [
  "north_america_1800_1900",
  "north_america_20th_century",
  "north_america_21st_century",
];

const EN = "canada_en";
const FR = "canada_fr";

const poolOf = (cell: RealisticPeriod, gender: Gender, culture: string) =>
  realisticDataset[cell][gender].filter((entry) => entry.culture === culture);

describe("Canada in the North American cells", () => {
  it("fills both funds, both genders, in all three cells", () => {
    for (const cell of CELLS) {
      for (const gender of ["male", "female"] as Gender[]) {
        for (const culture of [EN, FR]) {
          expect(
            poolOf(cell, gender, culture).length,
            `${cell} ${gender} ${culture}`
          ).toBeGreaterThanOrEqual(40);
        }
      }
    }
  });

  it("leaves the United States pool where it was", () => {
    for (const cell of CELLS) {
      for (const gender of ["male", "female"] as Gender[]) {
        expect(poolOf(cell, gender, "US").length, `${cell} ${gender}`).toBeGreaterThan(60);
      }
    }
  });

  it("gives each fund a surname pool of its own, modern and 19th century", () => {
    // The modern pool is shared between the 20th- and 21st-century cells, as
    // the Middle Eastern one is: a surname does not turn over in a generation.
    for (const culture of [EN, FR]) {
      expect(
        realisticSurnamesByCulture.north_america[culture]?.length,
        culture
      ).toBeGreaterThanOrEqual(50);
      // The 19th-century cell has its own, so it never reaches for a 2010s
      // surname statistic.
      expect(
        realisticPeriodSurnames.north_america_1800_1900?.[culture]?.length,
        culture
      ).toBeGreaterThanOrEqual(50);
    }
    expect(realisticSurnames.north_america).toContain("Tremblay");
    expect(realisticSurnames.north_america).toContain("MacDonald");
  });

  it("pairs a French given name with a French surname far more often than not", () => {
    // Only names no other culture of the cell carries, the same correction the
    // Serbian pair test needed: Catherine and Sophie sit in both funds.
    const french = new Set(
      poolOf("north_america_20th_century", "male", FR).map((entry) => entry.name)
    );
    for (const other of [EN, "US"]) {
      for (const entry of poolOf("north_america_20th_century", "male", other)) {
        french.delete(entry.name);
      }
    }
    const frenchSurnames = new Set(
      realisticPeriodSurnames.north_america_1800_1900?.[FR] ?? []
    );
    expect(french.size).toBeGreaterThan(10);
    expect(frenchSurnames.size).toBeGreaterThan(10);

    const names = generateNames({
      setting: "realistic",
      gender: "male",
      // Two thousand and not four hundred, and that is a fix rather than a
      // round number: at 400 only ten to twenty draws carry a French given
      // name, so the measured rate swung about fifteen points between runs and
      // the assertion below sat roughly one standard deviation from its floor.
      // It failed about one run in twelve, on main as much as on a branch.
      // Widening the sample tightens the measurement instead of lowering the
      // bar.
      count: 2000,
      region: "north_america",
      century: "20th_century",
    });
    let seen = 0;
    let paired = 0;
    for (const full of names) {
      const first = full.slice(0, full.indexOf(" "));
      if (!french.has(first)) continue;
      seen += 1;
      const modernFrench = realisticSurnamesByCulture.north_america[FR] ?? [];
      if (modernFrench.includes(full.slice(full.indexOf(" ") + 1))) paired += 1;
    }
    expect(seen).toBeGreaterThan(10);
    // SAME_CULTURE_SURNAME_CHANCE is 0.7 and the wide pool holds French
    // surnames too, so the floor is well below 0.7 rather than at it.
    expect(paired / seen).toBeGreaterThan(0.5);
  });
});
