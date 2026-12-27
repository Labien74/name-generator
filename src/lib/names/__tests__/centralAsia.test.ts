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
import { realisticTitlesByEra } from "../datasets/realisticTitlesAndEpithets";
import { centralAsian20thByCountry } from "../datasets/centralAsian20thCentury";
import {
  centralAsianMaleByPeriod,
  centralAsianSteppeMale,
  centralAsianFemaleClassical,
  centralAsianFemaleTurcoMongol,
  centralAsianFemaleSteppe,
  centralAsianNisbasByPeriod,
} from "../datasets/centralAsianHistoricalNames";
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
  "central_asia_600_1100",
  "central_asia_1100_1300",
  "central_asia_1300_1550",
  "central_asia_1550_1800",
];

const namesOf = (period: RealisticPeriod, gender: "male" | "female") =>
  new Set(realisticDataset[period][gender].map((entry) => entry.name));

const generate = (
  century: RealisticCentury,
  gender: "male" | "female",
  count = 40
) =>
  generateNames({
    setting: "realistic",
    gender,
    count,
    region: "central_asia",
    century,
  });

describe("Central Asia across the whole timeline", () => {
  it("fills every cell of the row", () => {
    for (const century of CENTURIES) {
      expect(hasRealisticPeriod("central_asia", century, "male"), century).toBe(true);
      expect(hasRealisticPeriod("central_asia", century, "female"), century).toBe(true);
    }
  });

  it("puts the given name first and never shouts the second element", () => {
    // A nasab or a nisba is not a family name, and a Soviet surname already
    // sits last, so there is nothing for the capitals to disambiguate.
    for (const period of [...PRE_MODERN, "central_asia_20th_century"] as RealisticPeriod[]) {
      expect(realisticPeriodMeta[period].markFamilyName, period).toBeUndefined();
    }
    for (const name of generate("1300_1550", "male", 30)) {
      for (const word of name.split(" ")) {
        if (word === "ibn") continue;
        expect(word, name).not.toBe(word.toUpperCase());
      }
    }
  });

  it("builds the second element from a nasab or a nisba, as the labels do", () => {
    // Before Russian rule nobody in the region carried a surname. What the
    // labels hold instead is a nasab — ibn Ahmad, bint Ahmad — or a nisba
    // naming the town: al-Bukhari, Samarqandi.
    const men = generate("600_1100", "male", 60);
    expect(men.some((name) => name.includes(" ibn "))).toBe(true);
    const nisbas = centralAsianNisbasByPeriod["600_1100"];
    expect(men.some((name) => nisbas.some((nisba) => name.endsWith(` ${nisba}`)))).toBe(true);

    const women = generate("600_1100", "female", 40);
    expect(women.some((name) => name.includes(" bint "))).toBe(true);
    expect(women.some((name) => name.includes(" ibn "))).toBe(false);
  });

  it("drops the Arabic article from the nisba after the first band", () => {
    // Measured: the labels write al- on 66% of the nisbas in 600-1100, then
    // 47%, 24% and 5% — Arabic convention giving way to Persian and Turkic.
    expect(centralAsianNisbasByPeriod["600_1100"]).toContain("al-Bukhari");
    for (const period of ["1100_1300", "1300_1550", "1550_1800"] as const) {
      expect(centralAsianNisbasByPeriod[period], period).toContain("Bukhari");
      for (const nisba of centralAsianNisbasByPeriod[period]) {
        expect(nisba, period).not.toMatch(/^al-/);
      }
    }
  });

  it("gives the steppe its own names and its own patronymic in 1550-1800", () => {
    // The Kazakh and Kyrgyz men of the last band are recorded with -uly
    // patronymics (Bogenbai Mayanbaiuly, Abylai Ualibakyuly): 49 of them,
    // against 3 Arabic nasabs in the same band. Their names are tagged apart
    // so the patronymic is built from a steppe father, and a Bukharan keeps
    // his ibn and his nisba.
    const cell = realisticDataset.central_asia_1550_1800;
    const steppe = cell.male.filter((entry) => entry.culture === "steppe");
    expect(steppe.map((entry) => entry.name)).toEqual(
      expect.arrayContaining(["Abylai", "Bogenbai", "Kabanbai"])
    );
    expect(steppe).toHaveLength(centralAsianSteppeMale.length);

    const steppeRules = realisticBynames.central_asia_1550_1800?.steppe ?? [];
    expect(steppeRules.length).toBeGreaterThan(0);
    for (const rule of steppeRules) {
      expect(rule).toMatchObject({ kind: "patronymic", male: { suffix: "uly" }, female: { suffix: "kyzy" } });
    }

    const women = cell.female.filter((entry) => entry.culture === "steppe");
    expect(women.map((entry) => entry.name)).toEqual(
      expect.arrayContaining(centralAsianFemaleSteppe)
    );

    // No steppe culture before 1550: the count finds 5 steppe names in
    // 1300-1550 and none earlier.
    for (const period of PRE_MODERN.slice(0, 3)) {
      expect(realisticDataset[period].male.some((entry) => entry.culture === "steppe"), period).toBe(false);
    }
  });

  it("keeps the Timurid women out of the Seljuk centuries", () => {
    // The women's pool is shared, because the count gives 9, 2, 8 and 6 names
    // per band. But Gulbadan was born in 1523, and in a cell that ends in 1300
    // she would be three centuries early, so the Turco-Mongol strand starts at
    // 1300 and the classical one serves every band.
    for (const period of PRE_MODERN) {
      const pool = namesOf(period, "female");
      for (const name of centralAsianFemaleClassical) expect(pool, period).toContain(name);
    }
    for (const period of PRE_MODERN.slice(0, 2)) {
      const pool = namesOf(period, "female");
      for (const name of centralAsianFemaleTurcoMongol) expect(pool, period).not.toContain(name);
    }
    for (const period of PRE_MODERN.slice(2)) {
      const pool = namesOf(period, "female");
      for (const name of centralAsianFemaleTurcoMongol) expect(pool, period).toContain(name);
    }
  });

  it("gives the men a pool per band", () => {
    // Measured: neighbouring bands share 30%, 32% and 41% of their male names.
    const pools = PRE_MODERN.map((period) => namesOf(period, "male"));
    for (let i = 0; i < pools.length - 1; i++) {
      expect(pools[i]).not.toEqual(pools[i + 1]);
    }
    for (const period of PRE_MODERN) {
      const century = realisticPeriodMeta[period].century as keyof typeof centralAsianMaleByPeriod;
      expect(centralAsianMaleByPeriod[century].length, period).toBeGreaterThanOrEqual(60);
    }
  });

  it("leaves the pre-modern neutral pools empty and fills the modern one", () => {
    for (const period of PRE_MODERN) {
      expect(periodSupportsGender(period, "neutral"), period).toBe(false);
    }
    expect(periodSupportsGender("central_asia_20th_century", "neutral")).toBe(true);
  });

  it("gives the 20th century Soviet surnames in the right gender", () => {
    // The pool stores the masculine form only; the feminine one is derived,
    // the way the Russian pools do it. Without the rule a woman came out as
    // Gulnara Karimov and a man as Rustam Karimova.
    const pools = realisticPeriodSurnames.central_asia_20th_century ?? {};
    expect(centralAsian20thByCountry.surnames.UZ).toContain("Karimov");
    expect(centralAsian20thByCountry.surnames.UZ).not.toContain("Karimova");
    expect(pools.UZ).toContain("Karimova");

    // Turkmen Latin writes the same ending with a w: Atayew and Atayewa,
    // Berdimuhamedow and Berdimuhamedowa.
    const turkmen = centralAsian20thByCountry.surnames.TM.find((surname) => surname.endsWith("ew"))!;
    expect(pools.TM).toContain(`${turkmen}a`);

    const surnameOf = (name: string) => name.split(" ").at(-1)!;
    for (const name of generate("20th_century", "female", 60)) {
      expect(surnameOf(name), name).not.toMatch(/(ov|ev|ow|ew|in)$/);
    }
    for (const name of generate("20th_century", "male", 60)) {
      expect(surnameOf(name), name).not.toMatch(/(ova|eva|owa|ewa|ina)$/);
    }
  });

  it("carries its own titles instead of the European era lists", () => {
    for (const period of [...PRE_MODERN, "central_asia_20th_century"] as RealisticPeriod[]) {
      const titles = titleListFor(period);
      const era = realisticTitlesByEra[realisticPeriodMeta[period].era];
      expect(titles, period).not.toBe(era);
      const words = titles.map((title) => title.text);
      for (const european of ["Sir", "Friar", "Goodwife", "Ealdorman"]) {
        expect(words, period).not.toContain(european);
      }
    }
    expect(titleListFor("central_asia_1300_1550").map((t) => t.text)).toContain("Mirza");
  });

  it("keeps the steppe titles on the steppe", () => {
    // Batyr and Biy belong to the Kazakh and Kyrgyz names; a Bukharan
    // scholar is not a Batyr, and a Kazakh batyr is not a Qushbegi.
    const titles = titleListFor("central_asia_1550_1800");
    const batyr = titles.find((title) => title.text === "Batyr");
    expect(batyr?.cultures).toEqual(["steppe"]);
    const qushbegi = titles.find((title) => title.text === "Qushbegi");
    expect(qushbegi?.cultures).toEqual(["central_asia"]);
  });

  it("can hand a woman a title the history books would not", () => {
    for (const period of PRE_MODERN) {
      const forWomen = titleListFor(period).filter(
        (title) => title.gender === undefined || title.gender === "female"
      );
      expect(forWomen.length, period).toBeGreaterThan(3);
    }
  });
});
