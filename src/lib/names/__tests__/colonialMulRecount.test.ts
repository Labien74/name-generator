import { describe, it, expect } from "vitest";
import {
  northAmericanColonialNames,
  northAmericanColonialSurnames,
} from "../datasets/northAmericanColonialNames";
import { realisticDataset } from "../datasets/realistic";
import { realisticTitlesByPeriod } from "../datasets/realisticTitlesAndEpithets";

/**
 * Colonial North America recounted with `mul`, the last hole the label defect
 * of v0.23.0 left open.
 *
 * What the recount settled, and it is not what the hole said: this cell is
 * **not** a pool that parses the person's own label. Its stored lists
 * reproduce the count over name objects (`P735`/`P734`) word for word — the
 * ten commonest surnames in stored order are the ten commonest by object
 * count in the same order, and the women's list opens on Elizabeth before
 * Mary, which is the object order and not the label order. So the cell
 * belongs to the family v0.23.0 topped up, and it was simply missed there.
 *
 * These tests check the decisions, not that data exists.
 */

const words = (list: string[] | undefined) => new Set(list ?? []);

describe("colonial North America, recounted with mul", () => {
  it("gives British America the words the English-only filter could not see", () => {
    // Inside the depth the lists were counted to, and each on records of its
    // own: Julia stands 22nd of the women's count, Henderson 43rd and Hunt
    // 45th of the surnames.
    expect(words(northAmericanColonialNames.male.british_america)).toContain("Christian");
    expect(words(northAmericanColonialNames.male.british_america)).toContain("Abijah");
    for (const name of ["Julia", "Bathsheba", "Angelica"]) {
      expect(words(northAmericanColonialNames.female.british_america)).toContain(name);
    }
    for (const name of ["Henderson", "Hunt", "Strong", "Bond"]) {
      expect(words(northAmericanColonialSurnames.british_america)).toContain(name);
    }
  });

  it("adds and never replaces, because a recount would delete the band's own point", () => {
    // The rule comes from v0.23.0, and this cell is the sharpest case for it.
    // Ranking the stored lists by today's counts puts the Puritan given-name
    // stock outside the depth — Peleg, Ichabod, Zephaniah — and that stock is
    // the whole reason the band is split off from 1300-1550. A fund is
    // bounded by language, not by what history made rare.
    const male = words(northAmericanColonialNames.male.british_america);
    for (const kept of ["Peleg", "Ichabod", "Zephaniah", "Horatio", "Bartholomew"]) {
      expect(male, kept).toContain(kept);
    }
    const female = words(northAmericanColonialNames.female.british_america);
    for (const kept of ["Joice", "Zipporah", "Hepzibah", "Hilletje", "Floride"]) {
      expect(female, kept).toContain(kept);
    }
    const surnames = words(northAmericanColonialSurnames.british_america);
    for (const kept of ["Sherman", "Thayer", "Stockton", "Pendleton", "Mather"]) {
      expect(surnames, kept).toContain(kept);
    }
  });

  it("gives New France only the words of its own fund", () => {
    // The Canadian cohort of this band is not the New France fund: Jones,
    // Smith and Dickson stand at ranks 2, 5 and 6 of its surname count and
    // are in neither colonial pool. So the pool is admitted by fund, and the
    // recount is admitted the same way — the French words go in, the
    // anglophone ones standing at the same depth stay out.
    const surnames = words(northAmericanColonialSurnames.new_france);
    for (const name of ["de Villiers", "Juchereau Duchesnay", "Dufour", "Lagueux", "Méthot"]) {
      expect(surnames, name).toContain(name);
    }
    for (const name of ["Barss", "Casey", "Hagerman", "Montagu", "Jones", "Smith", "Dickson"]) {
      expect(surnames, name).not.toContain(name);
    }
    expect(words(northAmericanColonialNames.male.new_france)).toContain("Noël");
  });

  it("keeps the two-occurrence threshold, and the threshold earns its keep here", () => {
    // Below it the women's list of British America takes Wadsworth and White,
    // which are not women's names at all, on one record each. Suzanne, Frena
    // and Winnifred go with them, and that is the price, recorded as a hole.
    const female = words(northAmericanColonialNames.female.british_america);
    for (const w of ["Wadsworth", "White", "Suzanne", "Frena", "Winnifred"]) {
      expect(female, w).not.toContain(w);
    }
    // One record in the Canadian count, and not a French word either.
    expect(words(northAmericanColonialNames.female.new_france)).not.toContain("Julia");
  });

  it("leaves the two indigenous cultures exactly as they were", () => {
    // They are attested people read out of historiography, one bearer per
    // name, and the count cannot reach them: by ethnic group this cohort
    // returns the fund of the French missions, not an Algonquian one.
    expect(northAmericanColonialNames.male.algonquian).toHaveLength(53);
    expect(northAmericanColonialNames.male.iroquoian).toHaveLength(34);
    expect(northAmericanColonialNames.female.algonquian).toHaveLength(9);
    expect(northAmericanColonialNames.female.iroquoian).toHaveLength(6);
    expect(Object.keys(northAmericanColonialSurnames).sort()).toEqual([
      "british_america",
      "new_france",
    ]);
  });

  it("keeps the cell without a neutral pool, as every pre-modern cell is", () => {
    // Not an omission of this work: the project emptied the epicene pools of
    // the pre-modern cells deliberately, because such a fund did not exist.
    expect(realisticDataset.north_america_1550_1800.neutral).toEqual([]);
  });

  it("files no word that reads as a title of its own cell", () => {
    const titles = new Set(
      (realisticTitlesByPeriod.north_america_1550_1800 ?? []).map((t) => t.text)
    );
    // 66 до v1.0.2; Loyalist, Factor, Trapper и Fishing Admiral пришли с англоканадцами.
    expect(titles.size).toBe(70);
    const added = [
      "Christian", "Abijah", "Julia", "Bathsheba", "Angelica",
      "Henderson", "Hunt", "Strong", "Bond",
    ];
    expect(added.filter((w) => titles.has(w))).toEqual([]);
  });

  it("holds each word once, in Latin letters, in every list it touched", () => {
    const lists: [string, string[]][] = [];
    for (const gender of ["male", "female"] as const) {
      for (const [culture, list] of Object.entries(northAmericanColonialNames[gender])) {
        lists.push([`${gender}/${culture}`, list]);
      }
    }
    for (const [culture, list] of Object.entries(northAmericanColonialSurnames)) {
      lists.push([`surnames/${culture}`, list]);
    }
    for (const [label, list] of lists) {
      expect(new Set(list).size, label).toBe(list.length);
      expect(list.filter((w) => !/\p{L}\p{L}/u.test(w)), label).toEqual([]);
      expect(
        list.filter((w) => /[^\p{Script=Latin}\p{M}\s'.-]/u.test(w)),
        label
      ).toEqual([]);
    }
  });
});
