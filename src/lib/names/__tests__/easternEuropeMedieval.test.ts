import { describe, expect, it } from "vitest";
import { patronymicOf } from "../compose";
import { COMMUNITY_SHARE } from "../datasets/communities";
import { countriesByRegion } from "../datasets/countries";
import {
  easternMedievalNames,
  EASTERN_MEDIEVAL_FROM_NEIGHBOUR,
} from "../datasets/easternEuropeMedievalNames";
import { realisticBynames } from "../datasets/realisticBynames";
import { realisticDataset } from "../datasets/realistic";
import { realisticPeriodSurnames } from "../datasets/realisticPeriodSurnames";
import {
  realisticTitlesByEra,
  realisticTitlesByPeriodCulture,
} from "../datasets/realisticTitlesAndEpithets";
import { surnameGender } from "../datasets/surnameGender";
import { generateNamesWithOrigin, hasRealisticPeriod, titlesFor } from "../generateNames";
import type { Gender, RealisticPeriod } from "../types";

/**
 * Восточная Европа, 600–1550: страны отвечают своими именами, вторыми
 * элементами и титулами. До v0.51.0 из сорока пяти клеток двадцать семь были
 * пусты, остальные, кроме Византии, держали 5–18 имён на пол.
 */
const GENDERS = ["male", "female"] as const;
const EARLY = "eastern_europe_600_1100";
const HIGH = "eastern_europe_1100_1300";
const LATE = "eastern_europe_1300_1550";
const PERIODS = [EARLY, HIGH, LATE] as const;
type Period = (typeof PERIODS)[number];
const CENTURY = { [EARLY]: "600_1100", [HIGH]: "1100_1300", [LATE]: "1300_1550" } as const;

const ENOUGH = 30;
/** Где записей не хватило даже с добором, стоит замер, а не цель. */
const THIN: Record<string, number> = {
  [`${EARLY} bulgaria female`]: 17,
  [`${EARLY} croatia male`]: 19,
  [`${EARLY} croatia female`]: 14,
  [`${EARLY} czechia female`]: 29,
  [`${EARLY} hungary female`]: 27,
  [`${EARLY} russia female`]: 29,
  [`${EARLY} serbia female`]: 19,
  [`${HIGH} bulgaria female`]: 22,
  [`${HIGH} croatia female`]: 14,
  [`${HIGH} russia female`]: 27,
  [`${HIGH} serbia female`]: 25,
  [`${LATE} albania female`]: 14,
  [`${LATE} bulgaria female`]: 28,
  [`${LATE} croatia female`]: 25,
  [`${LATE} cyprus female`]: 28,
  [`${LATE} greece female`]: 28,
  [`${LATE} hungary female`]: 27,
  [`${LATE} romania female`]: 29,
  [`${LATE} serbia female`]: 28,
  [`${LATE} slovakia female`]: 20,
  [`${LATE} slovenia female`]: 21,
};
/** Клетки без записей; цифры — в easternEuropeMedievalNames.ts. */
const EMPTY: Record<Period, string[]> = {
  [EARLY]: ["albania", "lithuania", "romania", "slovakia", "slovenia"],
  [HIGH]: ["albania", "lithuania", "romania", "slovakia", "slovenia"],
  [LATE]: [],
};
const countriesOf = (period: Period) =>
  countriesByRegion.eastern_europe.filter(({ id }) => !EMPTY[period].includes(id));

/** Имён до v0.51.0, мужских и женских: меньше стать не должно. */
const BEFORE: Record<Period, Record<string, [number, number]>> = {
  [EARLY]: { czechia: [12, 8], greece: [70, 20], poland: [14, 10], russia: [18, 12], serbia: [10, 8] },
  [HIGH]: {
    czechia: [10, 8], greece: [35, 12], hungary: [10, 8], poland: [12, 9], russia: [14, 10],
    serbia: [18, 10],
  },
  [LATE]: {
    albania: [18, 10], czechia: [10, 7], greece: [41, 12], hungary: [8, 6], poland: [10, 8],
    russia: [8, 6], serbia: [6, 5],
  },
};

const own = (period: RealisticPeriod, gender: Gender, cultures: string[]) => [
  ...new Set(
    realisticDataset[period][gender]
      .filter(({ culture }) => culture !== undefined && cultures.includes(culture))
      .map(({ name }) => name)
  ),
];
const present = (period: Period, cultures: string[]) =>
  cultures.filter((culture) => own(period, "male", [culture]).length > 0);

const CODE: Record<string, string> = { poland: "PL", bohemia: "CZ" };
const surnamesOf = (period: Period, gender: Gender, culture: string) =>
  (realisticPeriodSurnames[period]?.[culture] ?? []).filter((surname) => {
    const required = surnameGender(CODE[culture] ?? culture, surname);
    return required === undefined || required === gender;
  });

/** Все вторые элементы, которые культура может построить. */
const secondsOf = (period: Period, gender: Gender, culture: string): Set<string> => {
  const rules = realisticBynames[period]?.[culture];
  if (!rules) return new Set(surnamesOf(period, gender, culture));
  return new Set(
    rules.flatMap((rule) => {
      if (rule.kind === "toponymic") return rule.places.map((place) => `${rule.particle} ${place}`);
      if (rule.kind === "descriptive")
        return rule.epithets.map((epithet) => `${rule.particle} ${epithet}`);
      if (rule.kind === "surname") return surnamesOf(period, gender, culture);
      if (rule.kind !== "patronymic") return [];
      if (rule.formsByGender)
        return Object.values(rule.formsByGender[gender === "female" ? "female" : "male"]);
      return own(period, "male", [culture]).map((father) =>
        patronymicOf(father, gender === "female" ? rule.female : rule.male)
      );
    })
  );
};

/** Написания, по которым язык виден сразу; общие для соседей сюда не входят. */
const MARKERS: Record<string, string[]> = {
  pl: ["Bolesław", "Władysław", "Jerzy", "Andrzej", "Wojciech", "Maciej", "Elżbieta", "Małgorzata", "Katarzyna", "Zofia", "Agnieszka", "Jadwiga"],
  cs: ["Jiří", "Jindřich", "Oldřich", "Václav", "Petr", "Matěj", "Kateřina", "Markéta", "Alžběta", "Žofie", "Anežka", "Eliška"],
  sk: ["Ján", "Juraj", "Matej", "Ondrej", "Štefan", "Žofia", "Alžbeta", "Zuzana", "Katarína", "Ľudmila"],
  hu: ["István", "János", "László", "György", "Péter", "Miklós", "Erzsébet", "Katalin", "Borbála", "Zsófia", "Margit", "Ilona"],
  de: ["Johann", "Hans", "Georg", "Heinrich", "Friedrich", "Wolfgang", "Christoph", "Katharina", "Margarethe", "Elisabeth", "Dorothea", "Ursula"],
  ru: ["Vladimir", "Svyatoslav", "Vasily", "Yuri", "Mikhail", "Dmitri", "Evdokia", "Agrafena", "Feodosia", "Praskovya"],
  uk: ["Volodymyr", "Sviatoslav", "Vasyl", "Yurii", "Mykhailo", "Dmytro", "Yevdokiia", "Ahrafena", "Teodosiia", "Kateryna"],
  hr: ["Krešimir", "Stjepan", "Juraj", "Matija", "Šimun", "Dujam", "Uršula", "Margita"],
  sr: ["Đurađ", "Uroš", "Stefan", "Nemanja", "Đorđe", "Vukašin", "Jerina", "Jefimija", "Olivera"],
  sl: ["Janez", "Jurij", "Matija", "Gašper", "Jernej", "Žiga", "Urška", "Neža"],
  bg: ["Asparuh", "Krum", "Georgi", "Dimitar", "Kaloyan", "Evdokiya", "Teodora", "Mariya"],
  ro: ["Ștefan", "Mircea", "Gheorghe", "Radu", "Pătrașcu", "Ruxandra", "Voichița", "Stanca"],
  lt: ["Jonas", "Mikalojus", "Vytautas", "Jurgis", "Petras", "Birutė", "Ona", "Elžbieta"],
  sq: ["Gjergj", "Gjon", "Lekë", "Nikollë", "Pjetër", "Donika", "Angjelina"],
  el: ["Ioannes", "Georgios", "Konstantinos", "Demetrios", "Eirene", "Euphrosyne", "Eudokia"],
  tr: ["Mehmed", "Ahmed", "Mustafa", "Hamza", "Sinan", "Ali", "Hasan", "Fatma", "Ayşe", "Hatice"],
  he: ["Yitzchak", "Moshe", "Izaak", "Mordechaj", "Avigdor", "Rachel", "Esther", "Rivka"],
  it: ["Giovanni", "Francesco", "Pietro", "Antonio", "Giorgio", "Isabella", "Caterina", "Ginevra"],
};
const LANGUAGE: Record<string, string> = {
  albania: "sq", bulgaria: "bg", croatia: "hr", cyprus: "el", czechia: "cs", greece: "el",
  hungary: "hu", lithuania: "lt", poland: "pl", romania: "ro", russia: "ru", serbia: "sr",
  slovakia: "sk", slovenia: "sl", ukraine: "uk",
};

describe("Восточная Европа 600–1550 по странам", () => {
  it("у каждой страны хватает имён обоих полов", () => {
    for (const period of PERIODS)
      for (const { id, cultures } of countriesOf(period))
        for (const gender of GENDERS) {
          const label = `${period} ${id} ${gender}`;
          expect
            .soft(own(period, gender, cultures).length, label)
            .toBeGreaterThanOrEqual(THIN[label] ?? ENOUGH);
        }
  });

  it("местных имён не стало меньше", () => {
    for (const period of PERIODS)
      for (const [id, counts] of Object.entries(BEFORE[period])) {
        const { cultures } = countriesByRegion.eastern_europe.find((row) => row.id === id)!;
        GENDERS.forEach((gender, index) =>
          expect(own(period, gender, cultures).length, `${period} ${id} ${gender}`)
            .toBeGreaterThanOrEqual(counts[index])
        );
      }
  });

  it("клетки без записей честно пусты", () => {
    for (const period of PERIODS)
      for (const id of EMPTY[period])
        expect(hasRealisticPeriod("eastern_europe", CENTURY[period], "any", id), `${period} ${id}`)
          .toBe(false);
  });

  it("внутри культуры имя не записано дважды", () => {
    for (const period of PERIODS)
      for (const gender of GENDERS) {
        const keys = realisticDataset[period][gender].map(({ culture, name }) => `${culture} ${name}`);
        expect(new Set(keys).size, `${period} ${gender}`).toBe(keys.length);
      }
  });

  it("добор взят у соседнего века той же страны и с подсчётом не смешан", () => {
    const neighbours: Record<Period, RealisticPeriod[]> = {
      [EARLY]: [HIGH],
      [HIGH]: [EARLY, LATE],
      [LATE]: [HIGH, "eastern_europe_1550_1800"],
    };
    for (const period of PERIODS)
      for (const gender of GENDERS)
        for (const [culture, names] of Object.entries(
          EASTERN_MEDIEVAL_FROM_NEIGHBOUR[CENTURY[period]][gender]
        )) {
          const { id, cultures } = countriesByRegion.eastern_europe.find((row) =>
            row.cultures.includes(culture)
          )!;
          // Хорватских женщин 1100–1300 годов не записано ни одной.
          const near = id === "croatia" ? [...neighbours[period], LATE] : neighbours[period];
          const pool = near.flatMap((other) => own(other as RealisticPeriod, gender, cultures));
          const counted: string[] = easternMedievalNames[CENTURY[period]][gender][culture] ?? [];
          for (const name of names) {
            expect.soft(pool, `${period} ${culture} ${name}`).toContain(name);
            expect.soft(counted, `${period} ${culture} ${name}`).not.toContain(name);
          }
        }
  });

  it("все пришлые вместе — не больше 30% имён", () => {
    for (const period of PERIODS)
      for (const { id, cultures } of countriesOf(period))
        for (const gender of GENDERS) {
          const names = own(period, gender, cultures);
          const local = new Set(MARKERS[LANGUAGE[id]]);
          const foreign = Object.values(MARKERS)
            .flat()
            .filter((name) => !local.has(name) && names.includes(name));
          expect.soft(
            new Set(foreign).size / names.length,
            `${period} ${id} ${gender}: ${foreign.join(", ")}`
          ).toBeLessThanOrEqual(COMMUNITY_SHARE);
        }
  });

  it("все пришлые вместе — не больше 30% вторых элементов", () => {
    // Окончания, по которым чужая фамилия видна сразу.
    const endings: Record<string, RegExp> = {
      pl: /(ski|ska|cki|cka|icz)$/,
      de: /(mann|berg|er|ckel|osch)$/,
      hu: /([^k]yi|gh|cs)$|^(Szabó|Kovács|Varga|Molnár|Tóth|Horváth)$/,
      ru: /(ovich|evich|ovna|evna)$/,
      el: /(os|es|ina|issa)$/,
      he: /^(ben|bat) /,
      tr: /oğlu$/,
      it: /(ini|elli|etti|io)$/,
    };
    // У соседей по языку то же окончание своё: `-ska` чешское и украинское.
    const shared: Record<string, string[]> = {
      bulgaria: ["pl"], czechia: ["pl", "de"], slovakia: ["pl"], ukraine: ["pl"], cyprus: [], hungary: ["de"],
    };
    for (const period of PERIODS)
      for (const { id, cultures } of countriesOf(period)) {
        const foreignEndings = Object.entries(endings)
          .filter(([language]) => language !== LANGUAGE[id] && !shared[id]?.includes(language))
          .map(([, pattern]) => pattern);
        for (const gender of GENDERS) {
          const seconds = present(period, cultures).flatMap((culture) => [
            ...secondsOf(period, gender, culture),
          ]);
          const foreign = seconds.filter((second) =>
            foreignEndings.some((pattern) => pattern.test(second))
          );
          expect.soft(foreign.length / seconds.length, `${period} ${id}: ${foreign.join(", ")}`)
            .toBeLessThanOrEqual(COMMUNITY_SHARE);
        }
      }
  });

  it("титул и обращение не попали в подсчитанные имена", () => {
    const titles = new Set([
      ...Object.values(realisticTitlesByEra).flatMap((list) => list.map(({ text }) => text)),
      ...Object.values(realisticTitlesByPeriodCulture).flatMap((byCulture) =>
        Object.values(byCulture!).flatMap((list) => list.map(({ text }) => text))
      ),
      ..."Saint Sveti Sveta svatý Svatý Szent Boldog Blaženi Majstor Majster Mistr Mitropolitul Doamna Agia Hosia Kralj Han Pasha Beg".split(" "),
    ]);
    for (const century of Object.values(CENTURY))
      for (const gender of GENDERS)
        for (const name of Object.values(easternMedievalNames[century][gender]).flat())
          expect(titles.has(name), `${century} ${name}`).toBe(false);
  });

  it("патроним стоит на отце из того же списка и согласован с полом", () => {
    const daughters: Record<string, RegExp> = {
      rus: /(na|ova|eva)$/, UA: /na$/, poland: /ówna$/, bohemia: /ova$/, BG: /(ova|eva)$/,
    };
    for (const period of PERIODS)
      for (const [culture, rules] of Object.entries(realisticBynames[period]!))
        for (const rule of rules) {
          if (rule.kind !== "patronymic" || !rule.formsByGender) continue;
          const fathers = own(period, "male", [culture]);
          for (const father of Object.keys(rule.formsByGender.male))
            expect.soft(fathers, `${period} ${culture}`).toContain(father);
          if (!daughters[culture]) continue;
          for (const form of Object.values(rule.formsByGender.female))
            expect(form, `${period} ${culture}`).toMatch(daughters[culture]);
          for (const form of Object.values(rule.formsByGender.male))
            expect(form, `${period} ${culture}`).not.toMatch(daughters[culture]);
        }
  });

  it("вторых элементов у каждой культуры не меньше пятнадцати", () => {
    for (const period of PERIODS)
      for (const { cultures } of countriesOf(period))
        for (const culture of present(period, cultures))
          for (const gender of GENDERS)
            expect.soft(secondsOf(period, gender, culture).size, `${period} ${culture} ${gender}`)
              .toBeGreaterThanOrEqual(15);
  });

  it("выбранная страна отвечает своим именем и своим вторым элементом", () => {
    for (const period of PERIODS)
      for (const { id, cultures } of countriesOf(period))
        for (const gender of GENDERS) {
          const names = own(period, gender, cultures);
          const seconds = new Set(
            present(period, cultures).flatMap((culture) => [...secondsOf(period, gender, culture)])
          );
          for (const { name } of generateNamesWithOrigin({
            setting: "realistic", gender, count: 20,
            region: "eastern_europe", country: id, century: CENTURY[period],
          })) {
            const given = names.find((candidate) => name.startsWith(`${candidate} `));
            expect(given, `${period} ${id}: ${name}`).toBeDefined();
            expect(seconds, `${period} ${id}: ${name}`).toContain(name.slice(given!.length + 1));
          }
        }
  });
});

describe("титулы Византии, Сербии и Албании", () => {
  const texts = (period: Period, gender: Gender, culture: string) =>
    titlesFor(period, gender, culture).map(({ text }) => text);
  const CELLS: [Period, string][] = [
    ...PERIODS.flatMap((period): [Period, string][] => [[period, "byzantium"], [period, "serbia"]]),
    [LATE, "albania"],
  ];

  it("западных рангов и обращений в них нет", () => {
    const western = /^(King|Queen|Lord|Lady|Sir|Knight|Dame|Count|Countess|Baron|Baroness|Damsel|Mistress|Master|Seneschal|Squire|Reeve|Chieftain|Friar|Abbot|Abbess)$/;
    for (const [period, culture] of CELLS)
      for (const gender of GENDERS)
        for (const text of texts(period, gender, culture))
          expect(text, `${period} ${culture}`).not.toMatch(western);
  });

  it("у каждого пола есть свои слова, и общих у них только занятия", () => {
    for (const [period, culture] of CELLS) {
      const men = texts(period, "male", culture);
      const women = texts(period, "female", culture);
      expect(men.filter((text) => !women.includes(text)).length).toBeGreaterThanOrEqual(6);
      expect(women.filter((text) => !men.includes(text)).length).toBeGreaterThanOrEqual(6);
      expect(men.filter((text) => women.includes(text))).toHaveLength(4);
    }
  });

  it("титул стоит в своём веке", () => {
    expect(texts(EARLY, "male", "byzantium")).toContain("Kouropalates");
    expect(texts(EARLY, "male", "byzantium")).not.toContain("Sebastos");
    expect(texts(HIGH, "male", "byzantium")).toContain("Sebastos");
    expect(texts(HIGH, "male", "byzantium")).not.toContain("Protospatharios");
    expect(texts(LATE, "male", "byzantium")).toContain("Despotes");
    expect(texts(HIGH, "male", "serbia")).not.toContain("Car");
    expect(texts(LATE, "male", "serbia")).toContain("Car");
    expect(texts(LATE, "female", "serbia")).toContain("Despotica");
    expect(texts(LATE, "female", "albania")).toContain("Zonja");
  });

  it("соседям по ячейке эти титулы не достаются", () => {
    for (const [period, culture] of CELLS) {
      const strangers = texts(period, "male", "poland");
      for (const text of texts(period, "male", culture))
        if (!/^(Merchant|Scribe|Healer|Pilgrim|Chronicler|Mason)$/.test(text))
          expect(strangers, text).not.toContain(text);
    }
  });
});
