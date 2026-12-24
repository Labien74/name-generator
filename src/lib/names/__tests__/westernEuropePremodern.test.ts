import { describe, expect, it } from "vitest";
import { countriesByRegion } from "../datasets/countries";
import { COMMUNITY_SHARE } from "../datasets/communities";
import { realisticDataset } from "../datasets/realistic";
import { realisticPeriodSurnames } from "../datasets/realisticPeriodSurnames";
import { realisticTitlesByEra } from "../datasets/realisticTitlesAndEpithets";
import { generateNames, hasRealisticPeriod } from "../generateNames";
import type { Gender, RealisticPeriod } from "../types";

/**
 * Западная Европа, 1300–1550 и 1550–1800: каждая из тринадцати стран отвечает
 * своими именами, кроме двух клеток, где записей нет. До v0.48.0 из двадцати
 * шести клеток тринадцать были пусты, остальные держали 6–24 имени на пол.
 */
const GENDERS: Gender[] = ["male", "female"];
const LATE: RealisticPeriod = "western_europe_1300_1550";
const EARLY_MODERN: RealisticPeriod = "western_europe_1550_1800";
const PERIODS = [LATE, EARLY_MODERN];
const COUNTRIES = countriesByRegion.western_europe;

const ENOUGH = 30;
/** Где записей не хватило, стоит замер, а не цель. Рост — повод поднять число. */
const THIN: Record<string, number> = {
  // Мальта: одна местная женщина с записанным именем, остальное — добор из XIX.
  [`${EARLY_MODERN} malta female`]: 20,
};
/** 1300–1550: восемь мужчин на Мальте, девять в Люксембурге, женщина одна на двоих. */
const EMPTY = new Set(["malta", "luxembourg"]);
const lateCountries = COUNTRIES.filter(({ id }) => !EMPTY.has(id));
const countriesOf = (period: RealisticPeriod) =>
  period === LATE ? lateCountries : COUNTRIES;

const own = (period: RealisticPeriod, gender: Gender, cultures: string[]) => [
  ...new Set(
    realisticDataset[period][gender]
      .filter(({ culture }) => culture !== undefined && cultures.includes(culture))
      .map(({ name }) => name)
  ),
];
const surnamesOf = (cultures: string[]) => [
  ...new Set(
    cultures.flatMap((culture) => realisticPeriodSurnames[LATE]?.[culture] ?? [])
  ),
];

/**
 * Написания, по которым язык имени виден сразу. `Anna`, `Martin` и `Maria`
 * общие, их здесь нет: проверка ловит чужую общину, а не общего святого.
 */
const MARKERS: Record<string, string[]> = {
  en: ["John", "James", "Richard", "Henry", "Edward", "Andrew", "Mary", "Margaret", "Joan", "Alice", "Jane"],
  fr: ["Jean", "Pierre", "Jacques", "Guillaume", "Étienne", "François", "Jeanne", "Marguerite", "Françoise", "Antoinette"],
  de: ["Johann", "Hans", "Heinrich", "Friedrich", "Wolfgang", "Georg", "Katharina", "Margarethe", "Franziska", "Elsbeth"],
  it: ["Giovanni", "Francesco", "Pietro", "Giuseppe", "Domenico", "Lorenzo", "Caterina", "Francesca", "Giovanna", "Giulia"],
  es: ["Juan", "Pedro", "Diego", "Francisco", "Miguel", "Juana", "Catalina", "Francisca", "Beatriz", "Inés"],
  pt: ["João", "Afonso", "Gonçalo", "Lourenço", "Martim", "Joana", "Leonor", "Beatriz", "Inês", "Filipa"],
  nl: ["Jan", "Pieter", "Cornelis", "Willem", "Dirk", "Gerrit", "Neeltje", "Grietje", "Trijntje", "Margriet"],
};
const LANGUAGES: Record<string, string[]> = {
  austria: ["de"],
  belgium: ["nl", "fr", "de"],
  britain: ["en"],
  france: ["fr"],
  germany: ["de"],
  ireland: ["en"],
  italy: ["it"],
  luxembourg: ["fr", "de"],
  malta: ["it"],
  netherlands: ["nl"],
  portugal: ["pt"],
  spain: ["es"],
  switzerland: ["de", "fr", "it"],
};

describe("Западная Европа 1300–1800 по странам", () => {
  it("у каждой страны хватает имён обоих полов", () => {
    for (const period of PERIODS)
      for (const { id, cultures } of countriesOf(period))
        for (const gender of GENDERS) {
          const label = `${period} ${id} ${gender}`;
          expect(own(period, gender, cultures).length, label).toBeGreaterThanOrEqual(
            THIN[label] ?? ENOUGH
          );
        }
  });

  it("у каждой страны 1300–1550 свои фамилии, и их хватает", () => {
    for (const { id, cultures } of lateCountries)
      expect(surnamesOf(cultures).length, id).toBeGreaterThanOrEqual(
        THIN[`surnames ${id}`] ?? ENOUGH
      );
  });

  it("Мальта и Люксембург до 1550 года честно пусты", () => {
    for (const id of EMPTY)
      expect(hasRealisticPeriod("western_europe", "1300_1550", "any", id), id).toBe(false);
  });

  it("внутри культуры ни имя, ни фамилия не записаны дважды", () => {
    for (const period of PERIODS)
      for (const gender of GENDERS) {
        const keys = realisticDataset[period][gender].map(
          ({ culture, name }) => `${culture} ${name}`
        );
        expect(new Set(keys).size, `${period} ${gender}`).toBe(keys.length);
      }
    for (const [culture, pool] of Object.entries(realisticPeriodSurnames[LATE]!))
      expect(new Set(pool).size, culture).toBe(pool.length);
  });

  it("чужих написаний не больше 30%", () => {
    for (const period of PERIODS)
      for (const { id, cultures } of countriesOf(period))
        for (const gender of GENDERS) {
          const names = own(period, gender, cultures);
          const local = new Set(LANGUAGES[id].flatMap((language) => MARKERS[language]));
          const foreign = Object.values(MARKERS)
            .flat()
            .filter((name) => !local.has(name) && names.includes(name));
          expect(
            new Set(foreign).size / names.length,
            `${period} ${id} ${gender}: ${foreign.join(", ")}`
          ).toBeLessThanOrEqual(COMMUNITY_SHARE);
        }
  });

  it("титул и обращение не попали в имена", () => {
    const titles = new Set([
      ...Object.values(realisticTitlesByEra).flatMap((list) =>
        list.map(({ text }) => text)
      ),
      ..."Lord Princess Prince Madame Mademoiselle Veuve Sœur Meister Meester Maître Maestro Graf Erzherzogin Schwester Fra Frei Frey Fray Dom Don Dona Doña Suor Soror Mestre Infanta Beato Papa San Santa Mère Père Pater".split(" "),
    ]);
    for (const period of PERIODS)
      for (const gender of GENDERS)
        for (const { name } of realisticDataset[period][gender])
          expect(titles.has(name), `${period} ${name}`).toBe(false);
  });

  it("выбранная страна отвечает своим именем и своей фамилией", () => {
    for (const { id, cultures } of lateCountries)
      for (const gender of GENDERS) {
        const surnames = surnamesOf(cultures);
        const names = own(LATE, gender, cultures);
        for (const name of generateNames({
          setting: "realistic", gender, count: 20,
          region: "western_europe", country: id, century: "1300_1550",
        })) {
          expect(names.some((given) => name.startsWith(`${given} `)), name).toBe(true);
          expect(surnames.some((surname) => name.endsWith(` ${surname}`)), name).toBe(true);
        }
      }
  });
});
