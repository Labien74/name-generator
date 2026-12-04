import { describe, it, expect } from "vitest";
import {
  generateNames,
  hasRealisticPeriod,
  periodSupportsGender,
  titleListFor,
} from "../generateNames";
import { realisticDataset, realisticPeriodMeta } from "../datasets/realistic";
import { realisticPeriodSurnames } from "../datasets/realisticPeriodSurnames";
import { realisticBynames } from "../datasets/realisticBynames";
import { realisticSurnamesByCulture } from "../datasets/realisticSurnames";
import { realisticTitlesByEra } from "../datasets/realisticTitlesAndEpithets";
import {
  menaMaleByPeriod,
  menaOttomanMaleByPeriod,
  menaFemaleClassical,
  menaFemaleOttoman,
  menaNisbasByPeriod,
  menaOttomanNisbasByPeriod,
  menaModern,
} from "../datasets/menaNames";
import type { Gender, RealisticCentury, RealisticPeriod } from "../types";

const CENTURIES: RealisticCentury[] = [
  "600_1100",
  "1100_1300",
  "1300_1550",
  "1550_1800",
  "20th_century",
  "21st_century",
];

const PRE_MODERN: RealisticPeriod[] = [
  "mena_600_1100",
  "mena_1100_1300",
  "mena_1300_1550",
  "mena_1550_1800",
];

const OTTOMAN_BANDS: RealisticPeriod[] = ["mena_1300_1550", "mena_1550_1800"];

const namesOf = (period: RealisticPeriod, gender: Gender) =>
  new Set(realisticDataset[period][gender].map((entry) => entry.name));

const generate = (century: RealisticCentury, gender: Gender, count = 40) =>
  generateNames({ setting: "realistic", gender, count, region: "mena", century });

describe("the Middle East and North Africa across the whole timeline", () => {
  it("fills every cell of the row", () => {
    for (const century of CENTURIES) {
      expect(hasRealisticPeriod("mena", century, "male"), century).toBe(true);
      expect(hasRealisticPeriod("mena", century, "female"), century).toBe(true);
    }
  });

  it("puts the given name first and never shouts the second element", () => {
    // A nasab or a nisba is not a family name, and the modern surname already
    // sits last, so there is nothing for the capitals to disambiguate.
    for (const century of CENTURIES) {
      const period = `mena_${century}` as RealisticPeriod;
      expect(realisticPeriodMeta[period].markFamilyName, period).toBeUndefined();
    }
    for (const name of generate("1300_1550", "male", 30)) {
      for (const word of name.split(" ")) {
        if (word === "ibn" || word.startsWith("al-")) continue;
        expect(word, name).not.toBe(word.toUpperCase());
      }
    }
  });

  it("builds the second element from a nasab or a nisba, as the labels do", () => {
    // Nobody in the region carried a surname before the 19th century. The
    // labels hold a nasab — ibn Ahmad, bint Ahmad — or a nisba naming the town
    // or the tribe: al-Baghdadi, al-Tamimi.
    const men = generate("600_1100", "male", 60);
    expect(men.some((name) => name.includes(" ibn "))).toBe(true);
    const nisbas = menaNisbasByPeriod["600_1100"];
    expect(men.some((name) => nisbas.some((nisba) => name.endsWith(` ${nisba}`)))).toBe(true);

    const women = generate("600_1100", "female", 40);
    expect(women.some((name) => name.includes(" bint "))).toBe(true);
    expect(women.some((name) => name.includes(" ibn "))).toBe(false);
  });

  it("keeps the Arabic article on the nisba and keeps it off the Ottoman one", () => {
    // Measured: the labels write al- on 83%, 72%, 62% and 56% of the Arabic
    // nisbas across the four bands, and on 6% and 10% of the Ottoman ones.
    // This is where the region parts company with Central Asia, where the
    // article fell away after the first band.
    for (const band of ["600_1100", "1100_1300", "1300_1550", "1550_1800"] as const) {
      for (const nisba of menaNisbasByPeriod[band]) {
        expect(nisba, band).toMatch(/^al-/);
      }
    }
    for (const band of ["1300_1550", "1550_1800"] as const) {
      for (const nisba of menaOttomanNisbasByPeriod[band]) {
        expect(nisba, band).not.toMatch(/^al-/);
      }
    }
  });

  it("gives the Ottoman world its own names from 1300, and not before", () => {
    // The Ottoman label carries no nasab worth the name — 46 against 296
    // nisbas in 1300-1550 — and writes a -zade patronymic or a -li toponymic
    // instead, so Ottoman names are tagged apart and get rules of their own.
    for (const period of OTTOMAN_BANDS) {
      const ottoman = realisticDataset[period].male.filter((entry) => entry.culture === "ottoman");
      expect(ottoman.length, period).toBeGreaterThan(40);
      const rules = realisticBynames[period]?.ottoman ?? [];
      expect(rules.length, period).toBeGreaterThan(0);
      expect(rules.some((rule) => rule.kind === "patronymic"), period).toBe(true);
    }
    expect(menaOttomanMaleByPeriod["1550_1800"]).toEqual(
      expect.arrayContaining(["Mehmed", "Mustafa", "Osman"])
    );
    // No Ottoman culture before 1300: the count finds 123 and 164
    // Turkish-marked records against 4262 and 1870 Arabic ones, and the state
    // itself starts in 1299.
    for (const period of PRE_MODERN.slice(0, 2)) {
      expect(
        realisticDataset[period].male.some((entry) => entry.culture === "ottoman"),
        period
      ).toBe(false);
    }
  });

  it("gives the women a counted pool, shared across the bands it fits", () => {
    // After cleaning the bands hold 88, 36, 36 and 16 Arabic women's names, so
    // the pool is shared — but unlike India's and Central Asia's it needed no
    // hand-written half: the Islamic world recorded its women.
    for (const period of PRE_MODERN) {
      const pool = namesOf(period, "female");
      for (const name of menaFemaleClassical.slice(0, 20)) expect(pool, period).toContain(name);
    }
    // The Ottoman strand belongs to the Ottoman bands only: Hurrem was born
    // around 1502, and in a cell that ends in 1300 she would be two centuries
    // early.
    for (const period of PRE_MODERN.slice(0, 2)) {
      const pool = namesOf(period, "female");
      for (const name of menaFemaleOttoman) expect(pool, period).not.toContain(name);
    }
    for (const period of OTTOMAN_BANDS) {
      const pool = namesOf(period, "female");
      expect(pool, period).toContain("Hurrem");
    }
  });

  it("gives the men a pool per band", () => {
    // Measured: neighbouring bands share 23%, 38% and 42% of their male names.
    const pools = PRE_MODERN.map((period) => namesOf(period, "male"));
    for (let i = 0; i < pools.length - 1; i++) expect(pools[i]).not.toEqual(pools[i + 1]);
    for (const band of ["600_1100", "1100_1300", "1300_1550", "1550_1800"] as const) {
      expect(menaMaleByPeriod[band].length, band).toBeGreaterThanOrEqual(100);
    }
  });

  it("leaves the pre-modern neutral pools empty and fills both modern ones", () => {
    for (const period of PRE_MODERN) {
      expect(periodSupportsGender(period, "neutral"), period).toBe(false);
    }
    expect(periodSupportsGender("mena_20th_century", "neutral")).toBe(true);
    expect(periodSupportsGender("mena_21st_century", "neutral")).toBe(true);
  });

  it("keeps the two modern cells apart and pairs each name with its own country", () => {
    // Per country the two cohorts share 29% of Turkish men's names, 22% of
    // Israeli ones and 14% of Saudi women's — the fund turns over here as it
    // does everywhere else. The regional figure looks higher (64%) only
    // because the Arabic core repeats in every country's list.
    const male20 = new Set(menaModern["20th_century"].male.TR);
    expect(menaModern["21st_century"].male.TR.filter((name) => !male20.has(name)).length)
      .toBeGreaterThan(menaModern["21st_century"].male.TR.length / 2);

    // A given name draws a surname of its own country: the engine's culture
    // pairing is what keeps Yitzhak Cohen and Mehmet Yilmaz apart, and it is
    // the whole reason this region can hold Hebrew, Turkish, Persian and
    // Arabic at once.
    for (const country of ["TR", "IL", "IR", "EG"]) {
      expect(realisticSurnamesByCulture.mena[country]?.length, country).toBeGreaterThan(10);
    }
    expect(realisticSurnamesByCulture.mena.IL).toContain("Cohen");
    expect(realisticSurnamesByCulture.mena.TR).toContain("Yilmaz");
  });

  it("carries its own titles instead of the European era lists", () => {
    for (const century of CENTURIES) {
      const period = `mena_${century}` as RealisticPeriod;
      const titles = titleListFor(period);
      expect(titles, period).not.toBe(realisticTitlesByEra[realisticPeriodMeta[period].era]);
      const words = titles.map((title) => title.text);
      for (const european of ["Sir", "Friar", "Goodwife", "Ealdorman"]) {
        expect(words, period).not.toContain(european);
      }
    }
    expect(titleListFor("mena_600_1100").map((title) => title.text)).toContain("Vizier");
  });

  it("keeps the Ottoman titles on the Ottoman names", () => {
    // A Mamluk qadi in Cairo is not an Efendi, and an Ottoman kadi in Bursa is
    // not a Dey of Algiers. Same mechanism as the Central Asian steppe.
    const titles = titleListFor("mena_1550_1800");
    expect(titles.find((title) => title.text === "Efendi")?.cultures).toEqual(["ottoman"]);
    expect(titles.find((title) => title.text === "Dey")?.cultures).toEqual(["mena"]);
  });

  it("can hand a woman a title the history books would not", () => {
    for (const century of CENTURIES) {
      const period = `mena_${century}` as RealisticPeriod;
      const forWomen = titleListFor(period).filter(
        (title) => title.gender === undefined || title.gender === "female"
      );
      expect(forWomen.length, period).toBeGreaterThan(3);
    }
  });

  it("never writes the nisba pool into the modern surname pool", () => {
    // The nisbas are the second element of a pre-modern name, not surnames:
    // they live in realisticPeriodSurnames under the band, and the modern
    // cells use the counted country pools instead.
    for (const period of PRE_MODERN) {
      expect(realisticPeriodSurnames[period]?.mena?.length, period).toBeGreaterThan(50);
    }
    expect(realisticPeriodSurnames.mena_21st_century).toBeUndefined();
  });
});
