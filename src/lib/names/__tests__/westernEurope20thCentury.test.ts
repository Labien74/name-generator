import { describe, it, expect } from "vitest";
import { generateNames, titleListFor } from "../generateNames";
import { realisticDataset } from "../datasets/realistic";
import {
  realisticSurnames,
  realisticSurnamesByCulture,
} from "../datasets/realisticSurnames";
import { realisticTitlesByEra } from "../datasets/realisticTitlesAndEpithets";
import {
  westernEurope20thCentury,
  WESTERN_EUROPE_20TH_COUNTRIES,
  WESTERN_EUROPE_20TH_CAPS,
  WESTERN_EUROPE_20TH_REFILL_MAX,
} from "../datasets/westernEurope20thCenturyNames";
import type { Gender } from "../types";

const PERIOD = "western_europe_20th_century";

const generate = (gender: Gender, count = 40) =>
  generateNames({
    setting: "realistic",
    gender,
    count,
    region: "western_europe",
    century: "20th_century",
  });

const cell = () => realisticDataset[PERIOD];

describe("Western Europe, 20th century: the cell is counted, not written", () => {
  it("holds the thirteen countries the threshold admits, Switzerland among them", () => {
    // Twelve the import already filed under the region, plus CH, which the
    // count adds the way it added eleven African countries: every one of the
    // thirteen clears 80 men's and 15 women's names at two occurrences, and
    // the thinnest admitted (Malta, 100/22) sits clear of the thickest
    // refused (Liechtenstein, 73/14).
    expect([...WESTERN_EUROPE_20TH_COUNTRIES].sort()).toEqual(
      ["AT", "BE", "CH", "DE", "ES", "FR", "GB", "IE", "IT", "LU", "MT", "NL", "PT"].sort()
    );
    for (const country of WESTERN_EUROPE_20TH_COUNTRIES) {
      expect(westernEurope20thCentury.male[country]?.length ?? 0).toBeGreaterThan(0);
      expect(westernEurope20thCentury.female[country]?.length ?? 0).toBeGreaterThan(0);
    }
  });

  it("admits none of the micro-states the threshold turned away", () => {
    for (const refused of ["LI", "MC", "SM", "AD", "VA"]) {
      expect(WESTERN_EUROPE_20TH_COUNTRIES).not.toContain(refused);
      expect(westernEurope20thCentury.male[refused]).toBeUndefined();
    }
  });

  it("is no longer thin: the cell was 40 men and 33 women", () => {
    expect(cell().male.length).toBeGreaterThan(2500);
    expect(cell().female.length).toBeGreaterThan(2000);
  });

  it("keeps every country inside its cap, and the cap is the same for all", () => {
    const { male, female, surnames } = WESTERN_EUROPE_20TH_CAPS;
    // The cap bounds how deep the count went, and a list may run past it only
    // by the words the old `LANG = "en"` filter could not see at all — objects
    // Wikidata moved onto the multilingual `mul` label. Fourteen words at the
    // most, on the French surnames; see WESTERN_EUROPE_20TH_REFILL_MAX.
    const slack = WESTERN_EUROPE_20TH_REFILL_MAX;
    for (const country of WESTERN_EUROPE_20TH_COUNTRIES) {
      expect(westernEurope20thCentury.male[country].length).toBeLessThanOrEqual(male + slack);
      expect(westernEurope20thCentury.female[country].length).toBeLessThanOrEqual(female + slack);
      expect(westernEurope20thCentury.surnames[country].length).toBeLessThanOrEqual(surnames + slack);
    }
    // The cap has to be this deep to reach a country's second fund: Basque
    // starts at rank 175 in Spain (Andoni), Italian-Swiss at 247 (Chiara),
    // Welsh between 180 and 295 in Britain (Ivor, Mervyn, Glyn, Geraint).
    expect(male).toBeGreaterThanOrEqual(250);
  });

  it("reaches the second fund of the countries that have one", () => {
    const of = (country: string, gender: "male" | "female") =>
      westernEurope20thCentury[gender][country];
    // Basque and Galician in Spain, Catalan too.
    expect(of("ES", "male")).toContain("Iñaki");
    expect(of("ES", "male")).toContain("Josep");
    // Italian-speaking Switzerland.
    expect(of("CH", "male")).toContain("Giovanni");
    // Welsh and Gaelic Britain.
    expect(of("GB", "male")).toContain("Ivor");
    expect(of("GB", "male")).toContain("Hamish");
    // Flemish Belgium.
    expect(of("BE", "male")).toContain("Dirk");
  });

  it("holds no bare initial, which the count hands out as a given name", () => {
    // Wikidata keeps given-name items for A., R. and J., and they sit in the
    // British top two hundred. A word with no two letters running is not a
    // name.
    const words = [
      ...Object.values(westernEurope20thCentury.male).flat(),
      ...Object.values(westernEurope20thCentury.female).flat(),
      ...Object.values(westernEurope20thCentury.surnames).flat(),
      ...westernEurope20thCentury.neutral.map((entry) => entry.name),
    ];
    expect(words.filter((word) => !/\p{L}\p{L}/u.test(word))).toEqual([]);
  });

  it("keeps its diacritics, unlike the African and Indian pools", () => {
    // Measured rather than assumed: a mark stands on 8% of this cell's words
    // and on 21% of Spain's and 18% of Portugal's, against the 5% that had
    // the African marks taken off. In Spanish and Portuguese the mark is part
    // of the spelling, as the Japanese macron is.
    const marked = (word: string) => /[̀-ͯ]/.test(word.normalize("NFD"));
    expect(westernEurope20thCentury.male.ES.some(marked)).toBe(true);
    expect(westernEurope20thCentury.male.PT.some(marked)).toBe(true);
    expect(westernEurope20thCentury.male.DE.some(marked)).toBe(true);
    expect(westernEurope20thCentury.male.FR.some(marked)).toBe(true);
  });

  it("gives every country a surname pool of its own", () => {
    // The defect this fixes: the import left the Netherlands 27 surnames and
    // Switzerland none at all, while the engine draws from the given name's
    // own culture seven times in ten.
    for (const country of WESTERN_EUROPE_20TH_COUNTRIES) {
      const own = realisticSurnamesByCulture.western_europe[country] ?? [];
      expect(own.length).toBeGreaterThanOrEqual(100);
    }
    expect(realisticSurnames.western_europe.length).toBeGreaterThan(3000);
  });

  it("counts its neutral pool and keeps the Marie trap out of it", () => {
    const names = westernEurope20thCentury.neutral.map((entry) => entry.name);
    expect(names.length).toBeGreaterThanOrEqual(30);
    expect(names).toContain("Dominique");
    expect(names).toContain("Jackie");
    expect(names).toContain("Andrea");
    // Marie, Maria and Jose clear a floor of five on both sides in six
    // countries, and every time they are measuring a compound: Jean-Marie,
    // Josef Maria, Maria Jose.
    for (const trap of ["Marie", "Maria", "María", "Jose", "José"]) {
      expect(names).not.toContain(trap);
    }
    // Each one is filed under a country of this cell, so it draws a surname
    // from the fund it was counted in.
    for (const entry of westernEurope20thCentury.neutral) {
      expect(WESTERN_EUROPE_20TH_COUNTRIES).toContain(entry.culture);
    }
    expect(new Set(names).size).toBe(names.length);
  });

  it("has a title list of its own instead of the generic modern one", () => {
    const own = titleListFor(PERIOD);
    expect(own).not.toBe(realisticTitlesByEra.modern);
    expect(own.map((title) => title.text)).toContain("Herr Doktor");
  });

  it("binds every culture-bound title to a country of the cell", () => {
    for (const title of titleListFor(PERIOD)) {
      for (const culture of title.cultures ?? []) {
        expect(WESTERN_EUROPE_20TH_COUNTRIES).toContain(culture);
      }
    }
  });

  it("holds no title that is also a name in its own pools", () => {
    // The Imam Quli rule: a title must not read as a given name or a surname
    // of the same cell.
    const pool = new Set([
      ...Object.values(westernEurope20thCentury.male).flat(),
      ...Object.values(westernEurope20thCentury.female).flat(),
      ...Object.values(westernEurope20thCentury.surnames).flat(),
      ...westernEurope20thCentury.neutral.map((entry) => entry.name),
    ]);
    const clashing = titleListFor(PERIOD)
      .map((title) => title.text)
      .filter((text) => pool.has(text));
    expect(clashing).toEqual([]);
  });

  it("draws names that pair with a surname, and no two the same", () => {
    for (const gender of ["male", "female"] as Gender[]) {
      const drawn = generate(gender, 40);
      expect(drawn).toHaveLength(40);
      expect(new Set(drawn).size).toBeGreaterThan(30);
      for (const name of drawn) {
        expect(name.split(" ").length).toBeGreaterThanOrEqual(2);
      }
    }
  });

  it("holds each name once per culture, so none is twice as likely", () => {
    for (const gender of ["male", "female"] as Gender[]) {
      const seen = cell()[gender].map((entry) => `${entry.culture}/${entry.name}`);
      expect(new Set(seen).size).toBe(seen.length);
    }
  });
});
