import { describe, it, expect } from "vitest";
import { c19 } from "../datasets/nineteenthCenturyNames";
import {
  westernEurope20thCentury,
} from "../datasets/westernEurope20thCenturyNames";
import { africanModern, africanNineteenthCentury } from "../datasets/africanNames";
import { menaModern } from "../datasets/menaNames";
import { centralAsianModern } from "../datasets/centralAsianModernNames";
import { wikidataSurnames } from "../datasets/wikidataSurnames";
import { unitedStatesNames } from "../datasets/unitedStatesNames";
import { canadianNames } from "../datasets/canadianNames";
import { balkanModernNames } from "../datasets/balkanNames";

/**
 * The `mul` label defect, measured across every counted pool.
 *
 * Wikidata moved the labels of name objects onto a single multilingual label
 * with the code `mul`, and a migrated object has no English label at all. Every
 * count in this project before v0.22.0 asked for `LANG(?label) = "en"`, so it
 * never saw those objects, nor the people behind them.
 *
 * These tests check the decisions the repair rests on, not that data exists.
 */

const words = (list: string[] | undefined) => new Set(list ?? []);

describe("mul-label refill: the words the old filter could not see", () => {
  it("gives the surname pools the words that sat at the head of their own count", () => {
    // The heaviest finding of the whole repair, and it is in the surnames
    // rather than the given names. Uganda's most frequent surname in the
    // cohort was absent from its pool; Senegal's second; France's eighth and
    // ninth; Britain's eighth in the 19th century.
    expect(words(africanModern.surnames.UG)).toContain("Karungi");
    expect(words(africanModern.surnames.SN)).toContain("Diop");
    expect(words(africanModern.surnames.ZA)).toContain("du Toit");
    expect(words(africanModern.surnames.GH)).toContain("Adjei");
    expect(words(westernEurope20thCentury.surnames.FR)).toContain("Thomas");
    expect(words(westernEurope20thCentury.surnames.FR)).toContain("Roux");
    expect(words(westernEurope20thCentury.surnames.DE)).toContain("Klein");
    expect(words(westernEurope20thCentury.surnames.IT)).toContain("Conti");
    expect(words(c19.western_europe.surnames.GB)).toContain("Thomas");
    expect(words(c19.western_europe.surnames.FR)).toContain("Lévy");
  });

  it("gives Gutiérrez back to Spain and to the five Latin American lists that lost it", () => {
    // One word, six pools: a top-twenty Spanish surname that no count in this
    // project could see.
    expect(words(westernEurope20thCentury.surnames.ES)).toContain("Gutiérrez");
    for (const iso of ["AR", "CO", "PE", "MX"]) {
      expect(words(c19.latin_america.surnames[iso])).toContain("Gutiérrez");
    }
  });

  it("gives the given-name pools their missing ordinary names", () => {
    expect(words(westernEurope20thCentury.male.DE)).toContain("Christian");
    expect(words(westernEurope20thCentury.male.DE)).toContain("Carl");
    expect(words(westernEurope20thCentury.male.GB)).toContain("Eric");
    expect(words(westernEurope20thCentury.female.BE)).toContain("Suzanne");
    expect(words(c19.western_europe.male.DE)).toContain("Carl");
    expect(words(c19.western_europe.female.FR)).toContain("Suzanne");
    // Khalid is missing from nine of the region's male lists at once.
    for (const iso of ["EG", "SY", "JO", "PS", "DZ", "BH", "YE"]) {
      expect(words(menaModern["21st_century"].male[iso])).toContain("Khalid");
    }
    // Iceland's -ína fund, which the filter hid whole.
    expect(words(c19.northern_europe.female.IS)).toContain("Guðmundína");
  });

  it("adds and never replaces, because re-ranking would delete a fund", () => {
    // The measurement that settled this: ranking the German 19th-century lists
    // by today's counts puts the Jewish fund of the century outside the cap —
    // not because the words are wrong, but because Wikidata has since grown by
    // ordinary Germans. A fund is bounded by language, not by what history
    // made rare, so the top-up appends and removes nothing.
    const surnames = words(c19.western_europe.surnames.DE);
    for (const kept of ["Levy", "Kahn", "Rosenthal", "Salomon", "Cohen", "Rothschild"]) {
      expect(surnames).toContain(kept);
    }
    for (const kept of ["David", "Simon", "Samuel"]) {
      expect(words(c19.western_europe.male.DE)).toContain(kept);
    }
    // Same shape in the 20th-century cell: the words a recount would evict.
    for (const kept of ["Gerold", "Tilman", "Hagen", "Kay", "Marcel"]) {
      expect(words(westernEurope20thCentury.male.DE)).toContain(kept);
    }
  });

  it("keeps the occurrence threshold the pools were built with", () => {
    // Without it the top-up files `Abu` as a Sudanese given name and `Anas` as
    // a Sudanese surname, each on one record. Two occurrences, falling back to
    // one only where the stored fund is under forty words.
    expect(words(menaModern["21st_century"].male.SD)).not.toContain("Abu");
    expect(words(menaModern["20th_century"].surnames.SD)).not.toContain("Anas");
    expect(words(africanModern["21st_century"].female.ET)).not.toContain("Alfa");
    expect(words(centralAsianModern.male.UZ)).not.toContain("Misha");
    expect(words(africanNineteenthCentury.female.ZA)).not.toContain("Bernice");
  });

  it("reaches the pools that live inside modules, not in the import folder", () => {
    // Easy to miss: the job list is built from the files of data-import, and
    // these four pools are not there. The surname pool of v0.9.0 was missing
    // the commonest Polish surname of its cohort and the fifth Brazilian;
    // the American 20th-century cell was missing three names of its own top
    // fifty, each on about a thousand records.
    expect(words(wikidataSurnames.eastern_europe?.PL)).toContain("Nowak");
    expect(words(wikidataSurnames.latin_america?.BR)).toContain("dos Santos");
    expect(words(wikidataSurnames.western_europe?.DE)).toContain("Klein");
    expect(words(wikidataSurnames.western_europe?.FR)).toContain("Roux");
    for (const name of ["Carl", "Steven", "Eric"]) {
      expect(words(unitedStatesNames["20th_century"].male)).toContain(name);
    }
    expect(words(unitedStatesNames["20th_century"].female)).toContain("Lisa");
    expect(words(balkanModernNames["20th_century"].female.RS)).toContain("Snežana");
  });

  it("files a refilled Canadian name by the rule that filed the others", () => {
    // Canada holds two funds in one country, so a refilled word cannot just be
    // appended: the engine pairs a given name with a surname of its own
    // culture. The module's rule is by share against France against Britain
    // and the United States, and it puts Christian in the French fund, Terry
    // and Steven in the English one, and Suzanne and Eric — current in both
    // Canadas — into both lists.
    const en = words(canadianNames["20th_century"].male.canada_en);
    const fr = words(canadianNames["20th_century"].male.canada_fr);
    expect(fr).toContain("Christian");
    expect(en).not.toContain("Christian");
    for (const name of ["Terry", "Steven", "Carl"]) expect(en).toContain(name);
    expect(en).toContain("Eric");
    expect(fr).toContain("Eric");
    const womenEn = words(canadianNames["20th_century"].female.canada_en);
    const womenFr = words(canadianNames["20th_century"].female.canada_fr);
    expect(womenEn).toContain("Suzanne");
    expect(womenFr).toContain("Suzanne");
  });

  it("holds no bare initial and no non-Latin word in any pool it touched", () => {
    const all: string[] = [];
    for (const region of Object.values(c19)) {
      for (const bucket of ["male", "female", "surnames"] as const) {
        all.push(...Object.values(region[bucket] ?? {}).flat());
      }
    }
    for (const bucket of ["male", "female", "surnames"] as const) {
      all.push(...Object.values(westernEurope20thCentury[bucket] ?? {}).flat());
    }
    for (const cell of ["20th_century", "21st_century"] as const) {
      for (const bucket of ["male", "female", "surnames"] as const) {
        all.push(...Object.values(menaModern[cell][bucket] ?? {}).flat());
      }
      // Africa files its surnames once for the region rather than per cell.
      for (const bucket of ["male", "female"] as const) {
        all.push(...Object.values(africanModern[cell][bucket] ?? {}).flat());
      }
    }
    all.push(...Object.values(africanModern.surnames).flat());

    expect(all.filter((w) => !/\p{L}\p{L}/u.test(w))).toEqual([]);
    expect(all.filter((w) => /[^\p{Script=Latin}\p{M}\s'.-]/u.test(w))).toEqual([]);
  });

  it("holds each word once per list, so the top-up did not double anything", () => {
    const lists: [string, string[]][] = [];
    for (const [name, region] of Object.entries(c19)) {
      for (const bucket of ["male", "female", "surnames"] as const) {
        for (const [iso, list] of Object.entries(region[bucket] ?? {})) {
          lists.push([`c19/${name}/${bucket}/${iso}`, list as string[]]);
        }
      }
    }
    for (const bucket of ["male", "female", "surnames"] as const) {
      for (const [iso, list] of Object.entries(westernEurope20thCentury[bucket] ?? {})) {
        lists.push([`we20/${bucket}/${iso}`, list as string[]]);
      }
    }
    for (const [label, list] of lists) {
      expect(new Set(list).size, label).toBe(list.length);
    }
  });
});
