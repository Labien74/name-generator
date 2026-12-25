import { describe, expect, it } from "vitest";
import { patronymicOf } from "../compose";
import { COMMUNITY_SHARE } from "../datasets/communities";
import { countriesByRegion } from "../datasets/countries";
import {
  NORTHERN_FROM_NEIGHBOUR,
  NORTHERN_NORSE_COMMON,
  northernPremodernSources,
} from "../datasets/northernEuropePremodernNames";
import { realisticBynames } from "../datasets/realisticBynames";
import { realisticDataset } from "../datasets/realistic";
import { realisticPeriodSurnames } from "../datasets/realisticPeriodSurnames";
import { realisticTitlesByPeriodCulture } from "../datasets/realisticTitlesAndEpithets";
import {
  fantasyCultureDepth,
  generateNamesWithOrigin,
  offeredFantasyCultures,
  titlesFor,
} from "../generateNames";
import type { Gender, RealisticPeriod } from "../types";

/**
 * Северная Европа, 600–1800: страны отвечают своими именами, вторыми
 * элементами и титулами. До v0.55.0 четыре страны 600–1100 годов делили один
 * список, Финляндия до 1300 была пуста, дальше было 10–18 имён на пол.
 */
const GENDERS = ["male", "female"] as const;
const EARLY = "northern_europe_600_1100";
const HIGH = "northern_europe_1100_1300";
const LATE = "northern_europe_1300_1550";
const MODERN = "northern_europe_1550_1800";
const XIX = "northern_europe_1800_1900";
const PERIODS = [EARLY, HIGH, LATE, MODERN] as const;
type Period = (typeof PERIODS)[number];
const CENTURY = {
  [EARLY]: "600_1100", [HIGH]: "1100_1300", [LATE]: "1300_1550", [MODERN]: "1550_1800",
} as const;
const COUNTRIES = countriesByRegion.northern_europe;

const ENOUGH = 30;
/** Финских женских имён до 1300 года источники почти не знают: замер, а не цель. */
const THIN: Record<string, number> = {
  [`${EARLY} finland female`]: 18,
  [`${HIGH} finland female`]: 18,
};

const own = (period: RealisticPeriod, gender: Gender, cultures: string[]) =>
  realisticDataset[period][gender]
    .filter(({ culture }) => culture !== undefined && cultures.includes(culture))
    .map(({ name }) => name);
const cultureOf = (period: Period, cultures: string[]) =>
  cultures.filter((culture) => own(period, "male", [culture]).length > 0);

const secondsOf = (period: Period, gender: Gender, culture: string): Set<string> =>
  new Set(
    realisticBynames[period]![culture].flatMap((rule) => {
      if (rule.kind === "toponymic") return rule.places.map((place) => `${rule.particle} ${place}`);
      if (rule.kind === "descriptive")
        return rule.epithets.map((epithet) => `${rule.particle} ${epithet}`);
      if (rule.kind === "compound")
        return rule.stems.flatMap((stem) => rule.heads.map((head) => stem + rule.joiner + head));
      if (rule.kind === "surname") return realisticPeriodSurnames[period]?.[culture] ?? [];
      if (rule.formsByGender)
        return Object.values(rule.formsByGender[gender === "female" ? "female" : "male"]);
      return own(period, "male", [culture]).map((father) =>
        patronymicOf(father, gender === "female" ? rule.female : rule.male)
      );
    })
  );

const DAUGHTER: Record<string, RegExp> = {
  denmark: /datter$/, norway: /datter$/, sweden: /dotter$/, iceland: /dóttir$/, finland: /tytär$/,
};
const SON: Record<string, RegExp> = {
  denmark: /(søn|sen)$/, norway: /(son|sen)$/, sweden: /son$/, iceland: /son$/, finland: /poika$/,
};

/**
 * Узнаваемо пришлые написания. Местными считаются все пять северных языков у
 * себя дома; немцы Ганзы, шведы в Финляндии и соседи по региону — пришлые.
 */
const FOREIGN: Record<string, RegExp> = {
  german: /^(Heinrich|Johann|Friedrich|Friderich|Wilhelm|Jürgen|Ludwig|Dietrich|Hinrich|Katharina|Elisabeth|Margarethe|Hedwig)$/,
  swedish: /^(Erik|Nils|Lars|Karl|Carl|Gustaf|Anders|Olof|Per|Bengt|Måns|Jöns|Karin|Brita|Kerstin|Märta|Ebba|Malin|Birgitta)$/,
  danish: /^(Jens|Niels|Søren|Rasmus|Jørgen|Oluf|Mads|Mette|Kirsten|Maren|Karen|Sidsel)$/,
  icelandic: /[ðþÞÐ]/,
  finnish: /^(Heikki|Matti|Pekka|Juho|Antti|Jaakko|Lauri|Liisa|Valpuri|Kaarina|Riitta)$/,
};
const HOME: Record<string, string[]> = {
  denmark: ["danish"],
  // Одна корона с 1380 года: датские написания норвежского прихода — свои.
  norway: ["danish"],
  sweden: ["swedish"],
  iceland: ["icelandic"],
  finland: ["finnish"],
};

const NOBLE_IN_FINLAND = /^(Fleming|Horn|Kurck|Creutz|Wrede|Porthan|Chydenius|Juslenius|Agricola)$/;

describe("Северная Европа 600–1800 по странам", () => {
  it("у каждой страны хватает имён обоих полов", () => {
    for (const period of PERIODS)
      for (const { id, cultures } of COUNTRIES)
        for (const gender of GENDERS) {
          const label = `${period} ${id} ${gender}`;
          expect.soft(own(period, gender, cultures).length, label)
            .toBeGreaterThanOrEqual(THIN[label] ?? ENOUGH);
        }
  });

  it("внутри культуры имя не записано дважды", () => {
    for (const period of PERIODS)
      for (const gender of GENDERS) {
        const keys = realisticDataset[period][gender].map(({ culture, name }) => `${culture} ${name}`);
        const twice = keys.filter((key, index) => keys.indexOf(key) !== index);
        expect.soft(twice, `${period} ${gender}`).toEqual([]);
      }
  });

  it("600–1100: у стран свои списки, а не один общий", () => {
    const countries = COUNTRIES.map(({ cultures }) => own(EARLY, "male", cultures));
    countries.forEach((names, i) =>
      countries.slice(i + 1).forEach((others) => {
        const shared = names.filter((name) => others.includes(name)).length;
        expect(shared / names.length).toBeLessThan(0.6);
      })
    );
    expect(realisticDataset[EARLY].male.some(({ culture }) => culture === "norse")).toBe(false);
  });

  it("добор взят у соседнего века той же страны и с подсчётом не смешан", () => {
    const near: Record<Period, RealisticPeriod[]> = {
      [EARLY]: [HIGH], [HIGH]: [EARLY, LATE], [LATE]: [HIGH, MODERN], [MODERN]: [LATE, XIX],
    };
    for (const period of PERIODS)
      for (const gender of GENDERS)
        for (const [culture, names] of Object.entries(NORTHERN_FROM_NEIGHBOUR[CENTURY[period]][gender])) {
          const { cultures } = COUNTRIES.find((row) => row.cultures.includes(culture))!;
          const pool = near[period].flatMap((other) => own(other, gender, cultures));
          const { wikidata, texts } = northernPremodernSources;
          const counted = [
            ...(wikidata[CENTURY[period]][gender][culture] ?? []),
            ...Object.keys(texts[CENTURY[period]][gender][culture] ?? {}),
          ];
          for (const name of names) {
            expect.soft(pool, `${period} ${culture} ${name}`).toContain(name);
            expect.soft(counted, `${period} ${culture} ${name}`).not.toContain(name);
          }
        }
  });

  it("общий скандинавский фонд — меньшая часть списка", () => {
    for (const gender of GENDERS)
      for (const [culture, names] of Object.entries(NORTHERN_NORSE_COMMON[gender]))
        expect(names.length / own(EARLY, gender, [culture]).length, `${culture} ${gender}`)
          .toBeLessThan(0.35);
  });

  it("все пришлые вместе — не больше 30% имён и вторых элементов", () => {
    for (const period of PERIODS)
      for (const { id, cultures } of COUNTRIES)
        for (const gender of GENDERS) {
          const strangers = Object.entries(FOREIGN)
            .filter(([language]) => !HOME[id].includes(language))
            .map(([, pattern]) => pattern);
          const names = own(period, gender, cultures);
          const foreign = names.filter((name) => strangers.some((pattern) => pattern.test(name)));
          expect.soft(foreign.length / names.length, `${period} ${id}: ${foreign.join(", ")}`)
            .toBeLessThanOrEqual(COMMUNITY_SHARE);

          const [culture] = cultureOf(period, cultures);
          const seconds = [...secondsOf(period, gender, culture)];
          const strange = seconds.filter((second) =>
            id === "finland"
              ? NOBLE_IN_FINLAND.test(second)
              : /(poika|tytär)$/.test(second) || /^(von|van|de) /i.test(second)
          );
          expect.soft(strange.length / seconds.length, `${period} ${id}: ${strange.join(", ")}`)
            .toBeLessThanOrEqual(COMMUNITY_SHARE);
        }
  });

  it("патроним верен полу и своему языку, а отец — из того же списка", () => {
    for (const period of PERIODS)
      for (const { id, cultures } of COUNTRIES) {
        const [culture] = cultureOf(period, cultures);
        const rules = realisticBynames[period]![culture].filter((rule) => rule.kind === "patronymic");
        expect(rules.length, `${period} ${id}`).toBeGreaterThan(0);
        const fathers = own(period, "male", [culture]);
        for (const rule of rules) {
          const forms = (gender: "male" | "female") =>
            rule.formsByGender
              ? Object.values(rule.formsByGender[gender])
              : fathers.map((father) => patronymicOf(father, rule[gender]));
          for (const form of forms("male")) expect.soft(form, `${period} ${id}`).toMatch(SON[id]);
          for (const form of forms("female")) expect.soft(form, `${period} ${id}`).toMatch(DAUGHTER[id]);
          for (const father of Object.keys(rule.formsByGender?.male ?? {}))
            expect.soft(fathers, `${period} ${id}`).toContain(father);
        }
      }
  });

  it("исландское отчество стоит в родительном падеже у каждого отца", () => {
    for (const period of PERIODS) {
      const [culture] = cultureOf(period, ["IS", "iceland"]);
      const rule = realisticBynames[period]![culture].find(({ kind }) => kind === "patronymic")!;
      const forms = rule.kind === "patronymic" ? rule.formsByGender!.male : {};
      expect(Object.keys(forms).sort()).toEqual(own(period, "male", [culture]).sort());
      for (const form of Object.values(forms)) expect(form).not.toMatch(/(ur|ir|nn|ll|i)son$/);
    }
  });

  it("до 1300 года фамилий нет ни у кого, у исландцев — никогда", () => {
    for (const period of PERIODS)
      for (const [culture, rules] of Object.entries(realisticBynames[period]!))
        if (period === EARLY || period === HIGH || culture === "iceland" || culture === "IS")
          expect(rules.some(({ kind }) => kind === "surname"), `${period} ${culture}`).toBe(false);
  });

  it("выбранная страна отвечает своим именем и своим вторым элементом", () => {
    for (const period of PERIODS)
      for (const { id, cultures } of COUNTRIES)
        for (const gender of GENDERS) {
          const [culture] = cultureOf(period, cultures);
          const names = new Set(own(period, gender, cultures));
          const seconds = secondsOf(period, gender, culture);
          for (const { name } of generateNamesWithOrigin({
            setting: "realistic", gender, count: 40,
            region: "northern_europe", country: id, century: CENTURY[period],
          })) {
            const space = name.indexOf(" ");
            expect(names, `${period} ${id}: ${name}`).toContain(name.slice(0, space));
            expect(seconds, `${period} ${id}: ${name}`).toContain(name.slice(space + 1));
          }
        }
  });

  it("титулы свои у каждой страны, века и пола", () => {
    const western = /^(King|Queen|Lord|Lady|Sir|Knight|Dame|Count|Countess|Baroness|Damsel|Mistress|Master|Seneschal|Squire|Reeve|Friar|Abbot|Abbess|Magistrate|Peaceweaver)$/;
    for (const period of PERIODS)
      for (const { id, cultures } of COUNTRIES) {
        const [culture] = cultureOf(period, cultures);
        expect(realisticTitlesByPeriodCulture[period]?.[culture], `${period} ${id}`).toBeDefined();
        const [men, women] = GENDERS.map((gender) =>
          titlesFor(period, gender, culture).map(({ text }) => text)
        );
        expect.soft(men.filter((text) => !women.includes(text)).length, `${period} ${id}`)
          .toBeGreaterThanOrEqual(6);
        expect.soft(women.filter((text) => !men.includes(text)).length, `${period} ${id}`)
          .toBeGreaterThanOrEqual(5);
        for (const text of [...men, ...women]) expect(text, `${period} ${id}`).not.toMatch(western);
        for (const names of GENDERS.map((gender) => own(period, gender, cultures)))
          for (const text of [...men, ...women]) expect(names).not.toContain(text);
      }
    const men = (period: Period, culture: string) =>
      titlesFor(period, "male", culture).map(({ text }) => text);
    expect(men(EARLY, "norway")).toContain("Jarl");
    expect(men(LATE, "norway")).not.toContain("Jarl");
    expect(men(HIGH, "iceland")).toContain("Goði");
    expect(men(MODERN, "IS")).not.toContain("Goði");
  });

  it("северный регистр фэнтези берёт эти ячейки и остаётся в селекторе", () => {
    expect(offeredFantasyCultures).toContain("human_north");
    const { firstNames } = fantasyCultureDepth("human_north");
    expect(firstNames.male).toBeDefined();
    expect(firstNames.female).toBeDefined();
  });
});

describe("франкоканадцы XIX века", () => {
  const PERIOD = "north_america_1800_1900";
  const texts = (gender: Gender, culture: string) =>
    titlesFor(PERIOD, gender, culture).map(({ text }) => text);

  it("получают кюре, сеньора и вояжёра, а не титулы фронтира", () => {
    expect(texts("male", "canada_fr")).toEqual(
      expect.arrayContaining(["Curé", "Seigneur", "Voyageur"])
    );
    expect(texts("female", "canada_fr")).toEqual(
      expect.arrayContaining(["Madame", "Veuve", "Sage-femme"])
    );
    const frontier = new Set([...texts("male", "US"), ...texts("female", "US")]);
    for (const gender of GENDERS)
      for (const text of texts(gender, "canada_fr")) expect(frontier, text).not.toContain(text);
  });

  it("у мужчин и женщин свои слова", () => {
    const men = texts("male", "canada_fr");
    const women = texts("female", "canada_fr");
    expect(men.filter((text) => !women.includes(text)).length).toBeGreaterThanOrEqual(8);
    expect(women.filter((text) => !men.includes(text)).length).toBeGreaterThanOrEqual(8);
  });

  it("соседи остались при своём списке", () => {
    for (const culture of ["US", "canada_en"]) expect(texts("male", culture)).toContain("Marshal");
    for (const culture of ["US", "canada_en"])
      expect(texts("male", culture)).not.toContain("Seigneur");
  });

  it("титул доходит до выдачи", () => {
    for (const gender of GENDERS) {
      const allowed = texts(gender, "canada_fr");
      for (const { name } of generateNamesWithOrigin({
        setting: "realistic", gender, count: 60, region: "north_america",
        country: "canada_french", century: "1800_1900", includeTitle: true,
      }))
        expect(allowed.some((title) => name.startsWith(`${title} `)), name).toBe(true);
    }
  });
});
