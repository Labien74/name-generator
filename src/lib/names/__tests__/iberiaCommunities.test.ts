import { describe, expect, it } from "vitest";
import { originLabel } from "../../../app/labels";
import { COMMUNITY_SHARE } from "../datasets/communities";
import { countriesByRegion } from "../datasets/countries";
import { fantasyHumanRegisters } from "../datasets/fantasyHumanRegisters";
import {
  IBERIA_COMMUNITIES,
  iberiaCommunityNames,
  IBERIA_FROM_ELSEWHERE,
} from "../datasets/iberiaCommunities";
import { menaFemaleClassical } from "../datasets/menaNames";
import { realisticBynames } from "../datasets/realisticBynames";
import { realisticDataset } from "../datasets/realistic";
import { realisticPeriodSurnames } from "../datasets/realisticPeriodSurnames";
import { realisticTitlesByEra } from "../datasets/realisticTitlesAndEpithets";
import { generateNamesWithOrigin, titlesFor } from "../generateNames";
import type { Gender } from "../types";

/**
 * Мусульмане и евреи Испании и Португалии, 600–1300 (v0.50.0): у каждой общины
 * свои имена и свой второй элемент, вместе они не больше 30% клетки.
 */
const GENDERS = ["male", "female"] as const;
const BANDS = ["600_1100", "1100_1300"] as const;
type Band = (typeof BANDS)[number];
const periodOf = (band: Band) => `western_europe_${band}` as const;

const COUNTRIES = {
  spain: { local: "iberia", muslim: "andalusi", jewish: "sephardi" },
  portugal: { local: "PT", muslim: "andalusi_pt", jewish: "sephardi_pt" },
} as const;
const IDS = ["spain", "portugal"] as const;
/** Местные имена v0.49.0: от общин их не становится меньше. */
const LOCAL = {
  spain: { "600_1100": { male: 60, female: 32 }, "1100_1300": { male: 60, female: 36 } },
  portugal: { "600_1100": { male: 35, female: 21 }, "1100_1300": { male: 34, female: 30 } },
};

const own = (band: Band, gender: Gender, culture: string) =>
  realisticDataset[periodOf(band)][gender]
    .filter((entry) => entry.culture === culture)
    .map(({ name }) => name);

/** Вторые элементы, записанные списком: места, формы на -ez, нисбы, фамилии. */
const listed = (band: Band, culture: string) =>
  (realisticBynames[periodOf(band)]![culture] ?? []).flatMap((rule) =>
    rule.kind === "toponymic"
      ? rule.places
      : rule.kind === "patronymic"
        ? Object.values(rule.forms ?? {})
        : []
  ).concat(
    (realisticPeriodSurnames[periodOf(band)]?.[culture] ?? []).filter(
      (word) => !word.endsWith("iyya")
    )
  );

const drawn = (band: Band, id: string, gender: Gender, extra = {}) =>
  generateNamesWithOrigin({
    setting: "realistic", gender, count: 400,
    region: "western_europe", century: band, country: id, ...extra,
  }).map(({ name, origin }) => ({
    name,
    culture: "period" in origin ? origin.culture! : "",
  }));

describe("мусульмане и евреи Пиренеев, 600–1300", () => {
  it("обе общины видны у своей страны, и только у неё", () => {
    for (const id of IDS) {
      const { local, muslim, jewish } = COUNTRIES[id];
      for (const { id: other, cultures } of countriesByRegion.western_europe)
        for (const culture of [muslim, jewish])
          expect(cultures.includes(culture), `${other} ${culture}`).toBe(other === id);
      for (const band of BANDS)
        for (const gender of GENDERS) {
          const seen = new Set(drawn(band, id, gender).map(({ culture }) => culture));
          expect([...seen].sort(), `${band} ${id} ${gender}`).toEqual(
            [local, muslim, jewish].sort()
          );
        }
    }
  });

  it("обе общины вместе не больше 30% имён, а местных не убыло", () => {
    for (const id of IDS)
      for (const band of BANDS)
        for (const gender of GENDERS) {
          const { local, muslim, jewish } = COUNTRIES[id];
          const label = `${band} ${id} ${gender}`;
          const locals = own(band, gender, local);
          const guests = [...own(band, gender, muslim), ...own(band, gender, jewish)];
          expect(locals.length, label).toBe(LOCAL[id][band][gender]);
          expect(own(band, gender, muslim).length, label).toBeGreaterThanOrEqual(6);
          expect(own(band, gender, jewish).length, label).toBeGreaterThanOrEqual(3);
          expect(guests.length / (guests.length + locals.length), label).toBeLessThanOrEqual(
            COMMUNITY_SHARE
          );
          // Общее имя сделало бы общину неразличимой.
          expect(new Set([...locals, ...guests]).size, label).toBe(
            locals.length + guests.length
          );
        }
  });

  it("обе общины вместе не больше 30% вторых элементов, записанных списком", () => {
    for (const id of IDS)
      for (const band of BANDS) {
        const { local, muslim, jewish } = COUNTRIES[id];
        const guests = [...listed(band, muslim), ...listed(band, jewish)];
        const all = listed(band, local).length + guests.length;
        expect(guests.length, `${band} ${id}`).toBeGreaterThan(0);
        expect(guests.length / all, `${band} ${id}`).toBeLessThanOrEqual(COMMUNITY_SHARE);
      }
  });

  it("второй элемент приходит из своей общины", () => {
    for (const id of IDS)
      for (const band of BANDS)
        for (const gender of GENDERS) {
          const { local, muslim, jewish } = COUNTRIES[id];
          const pool = (culture: string) =>
            (realisticPeriodSurnames[periodOf(band)]![culture] ?? []);
          for (const { name, culture } of drawn(band, id, gender)) {
            const given = own(band, gender, culture)
              .filter((candidate) => name.startsWith(`${candidate} `))
              .sort((a, b) => b.length - a.length)[0];
            expect(given, name).toBeDefined();
            const second = name.slice(given.length + 1);
            const son = gender === "male";
            const nasab = (particle: string) =>
              second.startsWith(`${particle} `) &&
              own(band, "male", culture).includes(second.slice(particle.length + 1));
            if (culture === local) {
              expect(second, name).not.toMatch(/^(ibn|bint|ben|bat|al-\S+|Halevi)( |$)/);
            } else if (culture === muslim) {
              const nisba = pool(muslim).includes(second) && second.endsWith("iyya") === !son;
              expect(nisba || nasab(son ? "ibn" : "bint"), name).toBe(true);
            } else {
              expect(culture, name).toBe(jewish);
              expect(pool(jewish).includes(second) || nasab(son ? "ben" : "bat"), name).toBe(true);
            }
          }
        }
  });

  it("добранные имена взяты там, где сказано, и не выданы за подсчёт", () => {
    for (const band of BANDS)
      for (const gender of GENDERS)
        for (const [culture, sources] of Object.entries(IBERIA_FROM_ELSEWHERE[band][gender])) {
          const counted: string[] = iberiaCommunityNames[band][gender][culture] ?? [];
          for (const [source, names] of Object.entries(sources))
            for (const name of names) {
              const label = `${band} ${culture} ${source} ${name}`;
              expect(counted, label).not.toContain(name);
              expect(own(band, gender, culture), label).toContain(name);
              if (source === "mena") expect(menaFemaleClassical, label).toContain(name);
              if (source !== "peninsula") continue;
              const recorded = BANDS.flatMap((near) =>
                Object.values(iberiaCommunityNames[near][gender]).flat()
              );
              expect(recorded, label).toContain(name);
            }
        }
  });

  it("западных титулов у общин нет, а свои есть", () => {
    for (const band of BANDS) {
      const western = new Set(
        realisticTitlesByEra[band === "600_1100" ? "early_medieval" : "high_medieval"]
          .filter(({ gender }) => gender !== undefined)
          .map(({ text }) => text)
      );
      for (const gender of GENDERS)
        for (const culture of IBERIA_COMMUNITIES) {
          const titles = titlesFor(periodOf(band), gender, culture).map(({ text }) => text);
          expect(titles.length, `${band} ${gender} ${culture}`).toBeGreaterThanOrEqual(6);
          expect(titles.filter((text) => western.has(text))).toEqual([]);
          expect(titles.includes("Rabbi")).toBe(culture.startsWith("sephardi") && gender === "male");
          expect(titles.includes("Shaykh")).toBe(culture.startsWith("andalusi") && gender === "male");
        }
      expect(titlesFor(periodOf(band), "male", "iberia").map(({ text }) => text)).not.toContain("Rabbi");
    }
  });

  it("имя не совпало с титулом", () => {
    const titles = new Set(
      BANDS.flatMap((band) =>
        IBERIA_COMMUNITIES.flatMap((culture) =>
          GENDERS.flatMap((gender) =>
            titlesFor(periodOf(band), gender, culture).map(({ text }) => text)
          )
        )
      ).concat(Object.values(realisticTitlesByEra).flatMap((list) => list.map(({ text }) => text)))
    );
    for (const band of BANDS)
      for (const gender of GENDERS)
        for (const culture of IBERIA_COMMUNITIES)
          for (const name of own(band, gender, culture))
            expect(titles.has(name) || /^(Ibn|Abu|Al-)/.test(name), name).toBe(false);
  });

  it("подпись называет общину, а южный регистр фэнтези её не берёт", () => {
    const period = periodOf("600_1100");
    expect(originLabel({ period, culture: "andalusi" })).toBe("Al-Andalus · 600–1100");
    expect(originLabel({ period, culture: "andalusi_pt" })).toBe("Al-Andalus · 600–1100");
    expect(originLabel({ period, culture: "sephardi_pt" })).toBe("Sephardim · 600–1100");
    for (const culture of IBERIA_COMMUNITIES)
      expect(fantasyHumanRegisters.human_south.cultures).not.toContain(culture);
  });
});
