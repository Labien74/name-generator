import { describe, it, expect } from "vitest";
import { generateNames, hasRealisticPeriod, titleListFor } from "../generateNames";
import { realisticDataset, realisticPeriodMeta } from "../datasets/realistic";
import { realisticPeriodSurnames } from "../datasets/realisticPeriodSurnames";
import { realisticBynames } from "../datasets/realisticBynames";
import { realisticTitlesByEra } from "../datasets/realisticTitlesAndEpithets";
import type {
  Gender,
  RealisticPeriod,
  RealisticRegion,
} from "../types";

/**
 * The 19th century: the band that was missing.
 *
 * The period grid ran 600–1100, 1100–1300, 1300–1550, 1550–1800 and then
 * jumped to the 20th century, whose cells are people born from 1900. Nobody
 * born between 1800 and 1899 was served by any cell in any region — the whole
 * century of the Wild West, the Victorians, the Risorgimento, Meiji and the
 * Tanzimat. These tests hold the column closed.
 */
const REGIONS: RealisticRegion[] = [
  "western_europe",
  "eastern_europe",
  "northern_europe",
  "north_america",
  "latin_america",
  "central_asia",
  "mena",
  "india",
  "japan",
  "china",
];

const PERIODS = REGIONS.map(
  (region) => `${region}_1800_1900` as RealisticPeriod
);

const culturesOf = (period: RealisticPeriod) =>
  new Set(
    (["male", "female", "neutral"] as Gender[])
      .flatMap((gender) => realisticDataset[period][gender])
      .map((entry) => entry.culture)
      .filter((culture): culture is string => culture !== undefined)
  );

describe("the 19th century, region by region", () => {
  it("covers every region — the column has no holes", () => {
    for (const period of PERIODS) {
      expect(realisticDataset[period], period).toBeDefined();
      expect(realisticPeriodMeta[period].century).toBe("1800_1900");
    }

    for (const region of REGIONS) {
      expect(hasRealisticPeriod(region, "1800_1900"), region).toBe(true);
    }
  });

  it("fills both genders in every cell", () => {
    for (const period of PERIODS) {
      expect(realisticDataset[period].male.length, period).toBeGreaterThanOrEqual(100);
      expect(realisticDataset[period].female.length, period).toBeGreaterThanOrEqual(40);
    }
  });

  it("gives every name a culture, and the culture is a country", () => {
    for (const period of PERIODS) {
      const cultures = culturesOf(period);
      expect(cultures.size, period).toBeGreaterThan(0);

      // Every name is tagged: an untagged name would draw its surname from
      // the whole region, which is the thing the culture tag exists to stop.
      for (const gender of ["male", "female"] as Gender[]) {
        for (const entry of realisticDataset[period][gender]) {
          expect(entry.culture, `${period} ${gender} ${entry.name}`).toBeDefined();
        }
      }

      // The counted cells are filed by country, so every culture is an ISO
      // code. Two cells are not: Central Asia, which is not counted at all and
      // inherits the khanate and steppe slugs of the 1550-1800 band, and North
      // America since v0.16.0 — Canada is counted but arrives as two funds
      // rather than one country, because under a single culture four names in
      // ten would have crossed them (canadianNames.ts).
      const SLUGGED: Partial<Record<RealisticPeriod, string[]>> = {
        central_asia_1800_1900: ["central_asia", "steppe"],
        north_america_1800_1900: ["US", "canada_en", "canada_fr"],
        // Бенгальские индусы стоят отдельно от мусульман `BD` (v0.53.0): под
        // одной культурой выходил бы `Abdul Chakraborty`.
        india_1800_1900: ["BD", "IN", "NP", "PK", "bengal_hindu"],
      };
      const expected =
        SLUGGED[period] ??
        [...cultures].filter((culture) => /^[A-Z]{2}$/.test(culture));
      expect([...cultures].sort(), period).toEqual(expected.sort());
    }
  });

  it("gives every culture a second element of its own — never the modern pool", () => {
    // The point of a period cell is that it does not borrow 2010s surname
    // statistics. Each cell has a period pool of its own, so even a culture
    // whose own list came out empty (Oman counted 47 surnames and lost them
    // to the threshold) falls back to the pooled 19th-century surnames of its
    // region rather than to the present day.
    for (const period of PERIODS) {
      const pools = realisticPeriodSurnames[period];
      expect(pools, `${period} has no period surname pool`).toBeDefined();
      // Central Asia's pool is the 23 nisbas of the band before it: its other
      // culture, the steppe, builds a one-word patronymic and needs no list.
      const floor = period === "central_asia_1800_1900" ? 20 : 50;
      expect(Object.values(pools ?? {}).flat().length, period).toBeGreaterThan(floor);

      const cultures = [...culturesOf(period)];
      const covered = cultures.filter(
        (culture) =>
          (pools?.[culture]?.length ?? 0) > 0 ||
          (realisticBynames[period]?.[culture]?.length ?? 0) > 0
      );
      // Not every single country has to have its own list, but nearly all of
      // them do: 100% of the European and American cells, and the two that
      // fall short are Gulf states with a few dozen records each.
      expect(covered.length / cultures.length, period).toBeGreaterThanOrEqual(0.9);
    }
  });

  it("builds a byname only where the law had not yet made surnames", () => {
    // Two cells, and both are measured rather than assumed.
    //
    // Central Asia was registered under Soviet rule in the 1920s, not at the
    // conquest of the 1870s, so the 19th century there is still a nisba or a
    // one-word patronymic.
    //
    // Iceland never adopted surnames: 77% of the family names recorded for
    // Icelanders born in this century are patronymic-shaped, against 35% in
    // Denmark, 26% in Norway, 21% in Sweden and 3% in Finland — which is why
    // those four take the counted pool and only Iceland builds the form.
    //
    // The Middle East is the one that might have been expected here and is
    // not: of 24,151 labels in this cohort, 672 carry a nasab and 1,870 an
    // article, against 21,609 that are a given name plus a plain family name.
    expect(realisticBynames.central_asia_1800_1900?.central_asia?.length ?? 0)
      .toBeGreaterThan(0);
    expect(realisticBynames.central_asia_1800_1900?.steppe).toEqual([
      { kind: "patronymic", male: { suffix: "uly" }, female: { suffix: "kyzy" } },
    ]);

    const icelandic = realisticBynames.northern_europe_1800_1900?.IS ?? [];
    expect(icelandic.length).toBeGreaterThan(0);
    expect(icelandic.every((rule) => rule.kind === "patronymic")).toBe(true);
    expect(realisticBynames.northern_europe_1800_1900?.SE).toBeUndefined();
    expect(
      realisticPeriodSurnames.northern_europe_1800_1900?.SE?.length ?? 0
    ).toBeGreaterThan(50);

    // Since v0.54.0 only Arabia, Jordan and Sudan have a rule here: `bin` and the
    // nisba in their own records. The Ottoman and North African cultures have none.
    expect(Object.keys(realisticBynames.mena_1800_1900 ?? {}).sort()).toEqual(
      ["AE", "BH", "JO", "KW", "OM", "QA", "SA", "SD", "YE"]
    );
    expect(realisticBynames.north_america_1800_1900).toBeUndefined();
  });

  it("marks the family name in Japan and China, as the other cells of those regions do", () => {
    expect(realisticPeriodMeta.japan_1800_1900.markFamilyName).toBe(true);
    expect(realisticPeriodMeta.china_1800_1900.markFamilyName).toBe(true);
    expect(realisticPeriodMeta.western_europe_1800_1900.markFamilyName).toBeUndefined();
  });

  it("gives each cell its own titles, and women at least four of them", () => {
    for (const period of PERIODS) {
      const own = titleListFor(period);
      expect(
        own,
        `${period} falls back to an era list`
      ).not.toBe(realisticTitlesByEra[realisticPeriodMeta[period].era]);

      const forWomen = own.filter(
        (title) => title.gender === undefined || title.gender === "female"
      );
      expect(forWomen.length, period).toBeGreaterThanOrEqual(4);
    }
  });

  it("generates two-element names for every cell, with no leftovers from another region", () => {
    for (const region of REGIONS) {
      for (const gender of ["male", "female"] as Gender[]) {
        const names = generateNames({
          setting: "realistic",
          gender,
          count: 25,
          region,
          century: "1800_1900",
        });

        expect(names.length, `${region} ${gender}`).toBe(25);
        for (const name of names) {
          expect(name.split(" ").length, name).toBeGreaterThanOrEqual(2);
          expect(name.trim(), name).toBe(name);
        }
      }
    }
  });

  it("never shouts a byname", () => {
    // markFamilyName upper-cases a real surname. A byname is not one, and
    // shouting it would state something false about it.
    for (const region of ["japan", "china", "mena", "central_asia"] as RealisticRegion[]) {
      const names = generateNames({
        setting: "realistic",
        gender: "male",
        count: 40,
        region,
        century: "1800_1900",
      });
      for (const name of names) {
        const second = name.split(" ").slice(1).join(" ");
        if (second === second.toUpperCase() && second.length > 2) {
          expect(
            realisticPeriodMeta[`${region}_1800_1900` as RealisticPeriod].markFamilyName,
            `${region}: shouted "${second}"`
          ).toBe(true);
        }
      }
    }
  });
});
