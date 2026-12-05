import { describe, it, expect } from "vitest";
import {
  generateNames,
  periodSupportsGender,
  titleListFor,
} from "../generateNames";
import { realisticDataset } from "../datasets/realistic";
import {
  realisticSurnames,
  realisticSurnamesByCulture,
} from "../datasets/realisticSurnames";
import { realisticTitlesByEra } from "../datasets/realisticTitlesAndEpithets";
import { surnameGender } from "../datasets/surnameGender";
import {
  centralAsianModern,
  romanisationKey,
  CENTRAL_ASIAN_COUNTRIES,
  DROPPED_UNROMANISED,
} from "../datasets/centralAsianModernNames";
import type { Gender } from "../types";

const PERIOD = "central_asia_21st_century";

const generate = (gender: Gender, count = 60) =>
  generateNames({
    setting: "realistic",
    gender,
    count,
    region: "central_asia",
    century: "21st_century",
  });

const cell = () => realisticDataset[PERIOD];

describe("Central Asia, 21st century: counted at one occurrence, and that is the measurement", () => {
  it("holds all five republics, Uzbekistan and Turkmenistan included", () => {
    // The import carried three (KZ, KG, TJ) and gave them 24 men's and 26
    // women's names between them. Uzbekistan is the region's most populous
    // country and was absent purely because the CC0 list does not cover it.
    expect([...CENTRAL_ASIAN_COUNTRIES].sort()).toEqual(
      ["KG", "KZ", "TJ", "TM", "UZ"].sort()
    );
    for (const country of CENTRAL_ASIAN_COUNTRIES) {
      expect(centralAsianModern.male[country].length).toBeGreaterThan(0);
      expect(centralAsianModern.female[country].length).toBeGreaterThan(0);
      expect(centralAsianModern.surnames[country].length).toBeGreaterThan(0);
    }
  });

  it("is no longer thin: the cell was 24 men and 26 women", () => {
    expect(cell().male.length).toBeGreaterThan(550);
    expect(cell().female.length).toBeGreaterThan(350);
  });

  it("keeps the import's names as well as the count's", () => {
    // The two sources do not say the same thing. The import is a frequency
    // list of actual births, so it is where the Kazakh and Kyrgyz names live;
    // the count is the record of notable people, where more than half the
    // words are Russian. Replacing one with the other would make the cell
    // less Kazakh than it was.
    const male = cell().male.map((entry) => entry.name);
    const female = cell().female.map((entry) => entry.name);
    expect(male).toContain("Nurlan"); // counted
    expect(female).toContain("Dinara"); // counted
    expect(female.some((name) => name.startsWith("M"))).toBe(true);
    for (const imported of ["Aruuke", "Aruuzat"]) {
      expect(female).toContain(imported);
    }
  });

  it("holds each name once per culture, so none is twice as likely", () => {
    // The two sources overlap by construction, and nothing merged them until
    // this cell was built. The American pool had the same defect in v0.18.0.
    for (const gender of ["male", "female"] as Gender[]) {
      const seen = cell()[gender].map((entry) => `${entry.culture}/${entry.name}`);
      expect(new Set(seen).size).toBe(seen.length);
    }
  });

  it("folds one name's several romanisations into its commonest spelling", () => {
    // Sergey and Sergej, Yevgeny and Yevgeni and Yevgeniy, Artyom and Artem,
    // Vladimir and Wladimir, Nataliya and Natalia and Natalja and Nataliia
    // and Natalija are one name written by several transliterators. The fold
    // is a rule and not a list, as Amharic's is, and it took 86 words out of
    // the five republics' 1 081.
    //
    // The invariant, checked on the shipped pools rather than trusted of the
    // collection script: no country holds two words with the same key.
    for (const key of ["male", "female", "surnames"] as const) {
      for (const country of CENTRAL_ASIAN_COUNTRIES) {
        const seen = new Map<string, string>();
        for (const word of centralAsianModern[key][country]) {
          const folded = romanisationKey(word);
          expect(seen.get(folded), `${country} ${key}: ${seen.get(folded)} / ${word}`)
            .toBeUndefined();
          seen.set(folded, word);
        }
      }
    }
    const words = Object.values(centralAsianModern.male).flat();
    expect(words).toContain("Sergey");
    for (const variant of ["Sergej", "Sergei", "Yevgeni", "Artem", "Wladimir", "Pawel"]) {
      expect(words).not.toContain(variant);
    }
  });

  it("ships nothing the count never romanised, and nothing with two spellings", () => {
    const counted = [
      ...Object.values(centralAsianModern.male).flat(),
      ...Object.values(centralAsianModern.female).flat(),
      ...Object.values(centralAsianModern.surnames).flat(),
    ];
    // Three Cyrillic labels were dropped. Two cost nothing, because the pool
    // holds their Latin forms already; the third, Вилен, is a name lost, and
    // that is the measured price of dropping rather than transliterating by
    // hand — one word out of 1 081.
    for (const cyrillic of DROPPED_UNROMANISED) {
      expect(counted).not.toContain(cyrillic);
    }
    expect(Object.values(centralAsianModern.female).flat()).toContain("Tatyana");
    expect(Object.values(centralAsianModern.male).flat()).toContain("Anwar");
    expect(counted).not.toContain("Vilen");
    // "Isayev/Isaev" is two romanisations in one string, not a name.
    expect(counted.filter((word) => word.includes("/"))).toEqual([]);
    // The letters NFD will not take apart, mapped rather than shipped:
    // dotless i, Ossetian ae, the turned comma of Uzbek Latin.
    expect(counted.filter((word) => /[^A-Za-z \-.]/.test(word))).toEqual([]);
  });

  it("strips diacritics, which the western European cell keeps", () => {
    // The opposite answer to the same question, and both are measured: a mark
    // stands on 2.7% of this cell's words against 21% of Spain's, and the
    // marks here are the Kazakh Latin alphabet as one transcriber chose it
    // (Mädïna, Almàs, Däuren) rather than part of the name. Africa's 5% came
    // off for the same reason.
    const counted = [
      ...Object.values(centralAsianModern.male).flat(),
      ...Object.values(centralAsianModern.female).flat(),
      ...Object.values(centralAsianModern.surnames).flat(),
    ];
    const marked = counted.filter((word) =>
      /[̀-ͯ]/.test(word.normalize("NFD"))
    );
    expect(marked).toEqual([]);
  });

  it("holds no bare initial", () => {
    const counted = [
      ...Object.values(centralAsianModern.male).flat(),
      ...Object.values(centralAsianModern.female).flat(),
      ...Object.values(centralAsianModern.surnames).flat(),
    ];
    expect(counted.filter((word) => !/\p{L}\p{L}/u.test(word))).toEqual([]);
  });

  it("never hands a man a feminine surname, on a pool twenty times bigger", () => {
    // The rule was already there and almost nothing to test: on 24 names the
    // chance of seeing it was small. On this pool it would be in every batch.
    for (const country of CENTRAL_ASIAN_COUNTRIES) {
      const feminine = (realisticSurnamesByCulture.central_asia[country] ?? [])
        .filter((surname) => surnameGender(country, surname) === "female");
      expect(feminine.length).toBeGreaterThan(0);
    }
    const men = generate("male", 300);
    const flagged = men.filter((full) => {
      const surname = full.slice(full.indexOf(" ") + 1);
      return surnameGender("KZ", surname) === "female";
    });
    expect(flagged).toEqual([]);
  });

  it("gives every republic a surname pool of its own", () => {
    // Before this the region held 33 imported Kazakh surnames plus two
    // Wikidata pools; Uzbekistan and Turkmenistan had none at all.
    for (const country of CENTRAL_ASIAN_COUNTRIES) {
      expect((realisticSurnamesByCulture.central_asia[country] ?? []).length)
        .toBeGreaterThan(25);
    }
    expect(realisticSurnames.central_asia.length).toBeGreaterThan(700);
  });

  it("has no neutral pool, and that is a count rather than an omission", () => {
    // The project floor is five records behind each sex, three in Africa. At
    // three this cohort gives nothing; at one it gives Darya (1 man, 13
    // women), Aigerim (1/8) and Alisher (7/1) — three single-sex names with
    // one miscoded record each. The four the spike wrote by hand are not
    // epicene either, measured: Ayan 1 man and no women, Nurlan 9/0, Aidos
    // 3/0, Dinara 0 men and 11 women.
    expect(cell().neutral).toEqual([]);
    expect(periodSupportsGender(PERIOD, "neutral")).toBe(false);
    const male = cell().male.map((entry) => entry.name);
    const female = cell().female.map((entry) => entry.name);
    expect(male).toContain("Aidos");
    expect(female).toContain("Dinara");
  });

  it("has a title list of its own instead of the generic modern one", () => {
    const own = titleListFor(PERIOD);
    expect(own).not.toBe(realisticTitlesByEra.modern);
    expect(own.map((title) => title.text)).toContain("Aksakal");
  });

  it("binds every culture-bound title to a republic of the cell", () => {
    for (const title of titleListFor(PERIOD)) {
      for (const culture of title.cultures ?? []) {
        expect(CENTRAL_ASIAN_COUNTRIES).toContain(culture);
      }
    }
  });

  it("holds no title that is also a name or a surname of the cell", () => {
    // The Imam Quli rule, checked against the live cell rather than the
    // counted file, so the imported names are covered too.
    const pool = new Set<string>([
      ...cell().male.map((entry) => entry.name),
      ...cell().female.map((entry) => entry.name),
      ...realisticSurnames.central_asia,
    ]);
    const clashing = titleListFor(PERIOD)
      .map((title) => title.text)
      .filter((text) => pool.has(text));
    expect(clashing).toEqual([]);
  });

  it("draws names that pair with a surname, and mostly different ones", () => {
    for (const gender of ["male", "female"] as Gender[]) {
      const drawn = generate(gender, 60);
      expect(drawn).toHaveLength(60);
      expect(new Set(drawn).size).toBeGreaterThan(50);
      for (const name of drawn) {
        expect(name.split(" ").length).toBeGreaterThanOrEqual(2);
      }
    }
  });
});
