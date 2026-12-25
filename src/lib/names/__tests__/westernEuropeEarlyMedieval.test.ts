import { describe, expect, it } from "vitest";
import { patronymicOf } from "../compose";
import { countriesByRegion } from "../datasets/countries";
import { COMMUNITY_SHARE } from "../datasets/communities";
import { IBERIA_COMMUNITIES } from "../datasets/iberiaCommunities";
import { realisticBynames } from "../datasets/realisticBynames";
import { realisticDataset } from "../datasets/realistic";
import { realisticTitlesByEra } from "../datasets/realisticTitlesAndEpithets";
import {
  earlyMedievalNames,
  EARLY_MEDIEVAL_FROM_NEIGHBOUR,
} from "../datasets/westernEuropeEarlyMedievalNames";
import { generateNamesWithOrigin, hasRealisticPeriod } from "../generateNames";
import type { Gender, RealisticPeriod } from "../types";

/**
 * Западная Европа, 600–1100 и 1100–1300: одиннадцать стран из тринадцати
 * отвечают своими именами и своим вторым элементом. До v0.49.0 из двадцати
 * шести клеток семнадцать были пусты, остальные держали 9–24 имени на пол.
 */
const GENDERS = ["male", "female"] as const;
const EARLY = "western_europe_600_1100";
const HIGH = "western_europe_1100_1300";
const PERIODS = [EARLY, HIGH] as const;
const CENTURY = { [EARLY]: "600_1100", [HIGH]: "1100_1300" } as const;

const ENOUGH = 30;
/** Где записей не хватило даже с добором, стоит замер, а не цель. */
const THIN: Record<string, number> = {
  [`${EARLY} ireland female`]: 19,
  [`${EARLY} netherlands female`]: 16,
  [`${EARLY} portugal female`]: 21,
  [`${EARLY} switzerland female`]: 12,
};
/** Люксембург — 11 мужчин и 4 женщины до 1100 года, 8 и 3 после; Мальта — двое. */
const EMPTY = ["luxembourg", "malta"];
/** Местные культуры; мусульман и евреев Пиренеев проверяет iberiaCommunities.test.ts. */
const COUNTRIES = countriesByRegion.western_europe
  .filter(({ id }) => !EMPTY.includes(id))
  .map(({ id, cultures }) => ({
    id,
    cultures: cultures.filter((culture) => !IBERIA_COMMUNITIES.includes(culture)),
  }));

const own = (period: RealisticPeriod, gender: Gender, cultures: string[]) => [
  ...new Set(
    realisticDataset[period][gender]
      .filter(({ culture }) => culture !== undefined && cultures.includes(culture))
      .map(({ name }) => name)
  ),
];

/** Все вторые элементы, которые правила культуры могут построить. */
const bynamesOf = (period: RealisticPeriod, gender: Gender, cultures: string[]) =>
  new Set(
    cultures.flatMap((culture) =>
      (realisticBynames[period]?.[culture] ?? []).flatMap((rule) => {
        if (rule.kind === "toponymic")
          return rule.places.map((place) => `${rule.particle} ${place}`);
        if (rule.kind === "descriptive")
          return rule.epithets.map((epithet) => `${rule.particle} ${epithet}`);
        if (rule.kind !== "patronymic") return [];
        if (rule.forms) return Object.values(rule.forms);
        return own(period, "male", [culture]).map((father) =>
          patronymicOf(father, gender === "female" ? rule.female : rule.male)
        );
      })
    )
  );

/** Написания, по которым язык виден сразу; общие для соседей сюда не входят. */
const MARKERS: Record<string, string[]> = {
  en: ["William", "Henry", "Hugh", "Ralph", "Walter", "Eadric", "Wulfstan", "Alice", "Maud", "Edith", "Joan"],
  fr: ["Guillaume", "Hugues", "Raoul", "Eudes", "Étienne", "Adélaïde", "Agnès", "Mahaut", "Jeanne", "Béatrice"],
  de: ["Heinrich", "Friedrich", "Konrad", "Ulrich", "Ludwig", "Mechthild", "Adelheid", "Gertrud", "Kunigunde", "Hedwig"],
  it: ["Giovanni", "Guglielmo", "Pietro", "Enrico", "Ugo", "Giovanna", "Agnese", "Matilde", "Costanza", "Margherita"],
  es: ["Pedro", "Fernando", "Gonzalo", "Ramiro", "Juan", "Urraca", "Elvira", "Teresa", "Constanza", "Berenguela"],
  pt: ["João", "Gonçalo", "Afonso", "Fernão", "Sueiro", "Senhorinha", "Berengária", "Constança", "Mumadona", "Urraca", "Teresa", "Pedro", "Fernando", "Elvira", "Matilde"],
  nl: ["Hendrik", "Boudewijn", "Dirk", "Willem", "Jan", "Lutgardis", "Aleidis", "Aleid", "Goedele", "Margaretha", "Adelheid"],
  ga: ["Niall", "Domnall", "Cormac", "Cathal", "Diarmait", "Gormlaith", "Sadb", "Aoife", "Mór", "Eithne"],
  ar: ["Muhammad", "Abderramán", "Yusuf", "Yahya", "Hisham", "Musa", "Aisha", "Muzna", "Fátima", "Zaynab"],
};
const LANGUAGES: Record<string, string[]> = {
  austria: ["de"], belgium: ["nl", "fr"], britain: ["en"], france: ["fr"],
  germany: ["de"], ireland: ["ga", "en"], italy: ["it"], netherlands: ["nl"],
  portugal: ["pt"], spain: ["es"], switzerland: ["de"],
};

describe("Западная Европа 600–1300 по странам", () => {
  it("у каждой страны хватает имён обоих полов", () => {
    for (const period of PERIODS)
      for (const { id, cultures } of COUNTRIES)
        for (const gender of GENDERS) {
          const label = `${period} ${id} ${gender}`;
          expect(own(period, gender, cultures).length, label).toBeGreaterThanOrEqual(
            THIN[label] ?? ENOUGH
          );
        }
  });

  it("Мальта и Люксембург до 1300 года честно пусты", () => {
    for (const id of EMPTY)
      for (const period of PERIODS)
        expect(hasRealisticPeriod("western_europe", CENTURY[period], "any", id), id).toBe(false);
  });

  it("внутри культуры имя не записано дважды", () => {
    for (const period of PERIODS)
      for (const gender of GENDERS) {
        const keys = realisticDataset[period][gender].map(
          ({ culture, name }) => `${culture} ${name}`
        );
        expect(new Set(keys).size, `${period} ${gender}`).toBe(keys.length);
      }
  });

  it("добор взят у соседнего века той же страны и с подсчётом не смешан", () => {
    const neighbours: Record<(typeof PERIODS)[number], RealisticPeriod[]> = {
      [EARLY]: [HIGH],
      [HIGH]: [EARLY, "western_europe_1300_1550"],
    };
    for (const period of PERIODS)
      for (const [culture, names] of Object.entries(EARLY_MEDIEVAL_FROM_NEIGHBOUR[CENTURY[period]])) {
        const { cultures } = COUNTRIES.find((country) => country.cultures.includes(culture))!;
        const pool = neighbours[period].flatMap((near) => own(near, "female", cultures));
        const counted: string[] = earlyMedievalNames[CENTURY[period]].female[culture];
        for (const name of names) {
          expect(pool, `${period} ${culture} ${name}`).toContain(name);
          expect(counted, `${period} ${culture} ${name}`).not.toContain(name);
        }
      }
  });

  it("чужих написаний не больше 30%", () => {
    for (const period of PERIODS)
      for (const { id, cultures } of COUNTRIES)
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

  it("титул и обращение не попали в подсчитанные имена", () => {
    const titles = new Set([
      ...Object.values(realisticTitlesByEra).flatMap((list) => list.map(({ text }) => text)),
      ..."Saint Sainte Santa Santo San São Beata Beato Naomh Papa papa Antipapa antipapa Conde Contessa Comtesse Empress Keizer Priester Bischof Ibn Abu Abd Maestro Maître Meister Frei Fra Falscher".split(" "),
    ]);
    for (const century of Object.values(CENTURY))
      for (const gender of GENDERS)
        for (const name of Object.values(earlyMedievalNames[century][gender]).flat())
          expect(titles.has(name), `${century} ${name}`).toBe(false);
  });

  it("патроним стоит на отце из того же списка", () => {
    for (const period of PERIODS)
      for (const culture of ["iberia", "PT"])
        for (const rule of realisticBynames[period]![culture])
          if (rule.kind === "patronymic" && rule.forms)
            for (const father of Object.keys(rule.forms))
              expect(own(period, "male", [culture]), `${period} ${culture}`).toContain(father);
  });

  it("вторых элементов у каждой культуры не меньше пятнадцати", () => {
    for (const period of PERIODS)
      for (const { cultures } of COUNTRIES)
        for (const culture of cultures) {
          if (own(period, "male", [culture]).length === 0) continue;
          for (const gender of GENDERS)
            expect(
              bynamesOf(period, gender, [culture]).size,
              `${period} ${culture} ${gender}`
            ).toBeGreaterThanOrEqual(15);
        }
  });

  it("выбранная страна отвечает своим именем и своим вторым элементом", () => {
    const guest = (culture: string | undefined) =>
      culture !== undefined && IBERIA_COMMUNITIES.includes(culture);
    for (const period of PERIODS)
      for (const { id, cultures } of COUNTRIES)
        for (const gender of GENDERS) {
          const names = own(period, gender, cultures);
          const bynames = bynamesOf(period, gender, cultures);
          for (const { name, origin } of generateNamesWithOrigin({
            setting: "realistic", gender, count: 20,
            region: "western_europe", country: id, century: CENTURY[period],
          })) {
            if ("period" in origin && guest(origin.culture)) continue;
            const given = names.find((candidate) => name.startsWith(`${candidate} `));
            expect(given, `${period} ${id}: ${name}`).toBeDefined();
            expect(bynames, `${period} ${id}: ${name}`).toContain(name.slice(given!.length + 1));
          }
        }
  });
});
