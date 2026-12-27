import { describe, it, expect, vi } from "vitest";
import {
  generateNames,
  generateNamesWithOrigin,
  hasRealisticPeriod,
  patronymicOf,
} from "../generateNames";
import { realisticDataset, realisticPeriodMeta } from "../datasets/realistic";
import { realisticSurnames, realisticSurnamesByCulture } from "../datasets/realisticSurnames";
import { realisticPeriodSurnames } from "../datasets/realisticPeriodSurnames";
import { realisticBynames } from "../datasets/realisticBynames";
import { japaneseSurnames } from "../datasets/japaneseSurnames";
import {
  surnameGender,
  buildSurnameGenderIndex,
  feminineForm,
} from "../datasets/surnameGender";
import { wikidataSurnames } from "../datasets/wikidataSurnames";
import {
  realisticTitlesByCulture,
  realisticTitlesByEra,
  realisticTitlesByPeriod,
  realisticTitlesByPeriodCulture,
} from "../datasets/realisticTitlesAndEpithets";
import { realisticNicknames } from "../datasets/realisticNicknames";

// Era lists plus the per-period overrides: a title that exists anywhere in
// the realistic settings belongs in here, or the "no title by default" check
// below stops noticing half of them.
const allRealisticTitles = [
  ...Object.values(realisticTitlesByEra).flat(),
  ...Object.values(realisticTitlesByPeriod).flat(),
  ...Object.values(realisticTitlesByCulture).flat(),
  ...Object.values(realisticTitlesByPeriodCulture).flatMap((byCulture) =>
    Object.values(byCulture!).flat()
  ),
].map((title) => title.text);

const titleTexts = (era: NameEra) =>
  realisticTitlesByEra[era].map((title) => title.text);

// Every given name the realistic settings can draw. Needed because a few
// titles are also real given names — Amir in the central Asian pool, Raja and
// Rani in the Indian one — so "Raja Sharma" starts with a title word without
// any title having been added. The same collision between two vocabularies
// that the nickname check below had to account for.
const allRealisticGivenNames = new Set(
  Object.values(realisticDataset).flatMap((pool) =>
    [...pool.male, ...pool.female, ...pool.neutral].map((entry) => entry.name)
  )
);

const startsWithAddedTitle = (name: string) =>
  allRealisticTitles.some((title) => name.startsWith(`${title} `)) &&
  !allRealisticGivenNames.has(name.split(" ")[0]);
import type {
  CulturedName,
  NameEra,
  RealisticCentury,
  RealisticPeriod,
} from "../types";

// Surnames can themselves contain spaces (e.g. "De Los Santos"), so split
// only on the first space to separate the first name from the surname.
function firstNameOf(fullName: string): string {
  const spaceIndex = fullName.indexOf(" ");
  return spaceIndex === -1 ? fullName : fullName.slice(0, spaceIndex);
}

// Whether a full name opens with one of these given names. Matched on any
// leading run of words, not on the first word alone: hundreds of given names
// hold a space — the Spanish and Portuguese compounds (José María, Ana Maria),
// the Arabic ones (Umm Kulthum, Abd al-Aziz) — and drawing one of those read
// as "Umm" and failed, now and then, a test that was about something else.
function opensWithOneOf(given: Set<string>, fullName: string): boolean {
  const words = fullName.split(" ");
  return words.some((_, index) => given.has(words.slice(0, index + 1).join(" ")));
}

function namesIn(pool: CulturedName[]): string[] {
  return pool.map((entry) => entry.name);
}

// Chinese and Japanese periods upper-case the family name to show which half
// of a given-name-first pair it is (markFamilyName in types.ts), so a surname
// taken out of a generated name is compared against the pool case-blind.
function upperSet(pool: Iterable<string>): Set<string> {
  return new Set([...pool].map((entry) => entry.toUpperCase()));
}

function surnameOf(fullName: string): string {
  const spaceIndex = fullName.indexOf(" ");
  return spaceIndex === -1 ? "" : fullName.slice(spaceIndex + 1);
}

const EXPECTED_PERIODS = [
  "western_europe_1550_1800",
  "western_europe_1800_1900",
  "eastern_europe_1550_1800",
  "eastern_europe_1800_1900",
  "western_europe_1100_1300",
  "eastern_europe_1100_1300",
  "eastern_europe_600_1100",
  "northern_europe_600_1100",
  "northern_europe_1100_1300",
  "northern_europe_1300_1550",
  "northern_europe_1550_1800",
  "northern_europe_1800_1900",
  "northern_europe_20th_century",
  "northern_europe_21st_century",
  "western_europe_600_1100",
  "western_europe_1300_1550",
  "eastern_europe_1300_1550",
  "western_europe_20th_century",
  "eastern_europe_20th_century",
  "north_america_1550_1800",
  "north_america_1800_1900",
  "north_america_20th_century",
  "latin_america_1300_1550",
  "latin_america_1550_1800",
  "latin_america_1800_1900",
  "latin_america_20th_century",
  "western_europe_21st_century",
  "eastern_europe_21st_century",
  "north_america_21st_century",
  "latin_america_21st_century",
  "central_asia_21st_century",
  "central_asia_600_1100",
  "central_asia_1100_1300",
  "central_asia_1300_1550",
  "central_asia_1550_1800",
  "central_asia_1800_1900",
  "central_asia_20th_century",
  "mena_600_1100",
  "mena_1100_1300",
  "mena_1300_1550",
  "mena_1550_1800",
  "mena_1800_1900",
  "mena_20th_century",
  "mena_21st_century",
  "india_21st_century",
  "india_600_1100",
  "india_1100_1300",
  "india_1300_1550",
  "india_1550_1800",
  "india_1800_1900",
  "india_20th_century",
  "japan_21st_century",
  "japan_600_1100",
  "japan_1100_1300",
  "japan_1300_1550",
  "japan_1550_1800",
  "japan_1800_1900",
  "japan_20th_century",
  "china_21st_century",
  "china_600_1100",
  "china_1100_1300",
  "china_1300_1550",
  "china_1550_1800",
  "china_1800_1900",
  "china_20th_century",
  "subsaharan_africa_1800_1900",
  "subsaharan_africa_20th_century",
  "subsaharan_africa_21st_century",
].sort();

describe("realisticDataset", () => {
  it("covers every sub-period/region with gendered names", () => {
    const periods = Object.keys(realisticDataset).sort();
    expect(periods).toEqual(EXPECTED_PERIODS);

    for (const period of periods) {
      const pool = realisticDataset[period as keyof typeof realisticDataset];
      expect(pool.male.length).toBeGreaterThan(0);
      expect(pool.female.length).toBeGreaterThan(0);
    }
  });

  it("offers neutral names only where they are not invented", () => {
    // Modern periods have a hand-picked neutral pool. Pre-modern European
    // name stocks had no epicene pool, so theirs stay empty on purpose.
    //
    // Two 19th-century cells are the exception, and they are the opposite of
    // invented: the count found names carried by at least ten men and ten
    // women each, with the smaller side at least a quarter of the larger.
    // Marion (85 men, 136 women), Jean, Shirley, Clare, Vivian and Fay in the
    // United States; Toni and Sally in Germany and Evelyn and Hope in Britain.
    // Marie and Maria pass the same test by a mile and are left out, because
    // what they measure is the Catholic compound name — Rainer Maria.
    const COUNTED_NEUTRAL: RealisticPeriod[] = [
      "north_america_1800_1900",
      "western_europe_1800_1900",
    ];
    // And one modern cell that has none, which is the same rule read the
    // other way. Central Asia's 21st century gives nothing at the project's
    // floor of five records behind each sex, nothing at Africa's three, and
    // at one it gives three single-sex names with one miscoded record each:
    // Darya (1 man, 13 women), Aigerim (1/8), Alisher (7/1). The four the
    // early spike wrote by hand were not epicene either — Ayan 1 man and no
    // women, Nurlan 9/0, Aidos 3/0, Dinara 0/11 — so they went to the pools
    // they belong in. See centralAsianModernNames.ts.
    const NO_NEUTRAL_COUNTED: RealisticPeriod[] = ["central_asia_21st_century"];
    for (const period of Object.keys(realisticDataset) as RealisticPeriod[]) {
      const expected =
        !NO_NEUTRAL_COUNTED.includes(period) &&
        (realisticPeriodMeta[period].era === "modern" ||
          COUNTED_NEUTRAL.includes(period));
      expect(
        realisticDataset[period].neutral.length > 0,
        `${period} neutral pool`
      ).toBe(expected);
    }
  });
});

describe("generateNames (realistic)", () => {
  it("returns exactly 1 name when count is 1", () => {
    const names = generateNames({ setting: "realistic", gender: "male", count: 1 });
    expect(names).toHaveLength(1);
  });

  it("returns exactly 10 names when count is 10", () => {
    const names = generateNames({ setting: "realistic", gender: "male", count: 10 });
    expect(names).toHaveLength(10);
  });

  it("produces a different batch across consecutive calls", () => {
    const first = generateNames({ setting: "realistic", gender: "female", count: 10 });
    const second = generateNames({ setting: "realistic", gender: "female", count: 10 });
    expect(first).not.toEqual(second);
  });

  it("only returns names present in the requested gender's pool across all periods", () => {
    const gender = "female";
    const validNames = new Set(
      Object.values(realisticDataset).flatMap((period) => namesIn(period[gender]))
    );

    const names = generateNames({ setting: "realistic", gender, count: 10 });

    for (const name of names) {
      expect(opensWithOneOf(validNames, name), name).toBe(true);
    }
  });

  it("never touches the network, even if fetch is available", () => {
    const fetchSpy = vi.fn();
    vi.stubGlobal("fetch", fetchSpy);

    const names = generateNames({ setting: "realistic", gender: "male", count: 5 });

    expect(names).toHaveLength(5);
    expect(fetchSpy).not.toHaveBeenCalled();

    vi.unstubAllGlobals();
  });

  it("generates 10 names in under 1 second", () => {
    const start = Date.now();
    generateNames({ setting: "realistic", gender: "male", count: 10 });
    expect(Date.now() - start).toBeLessThan(1000);
  });

  it("restricts to a single region's periods when a region is given", () => {
    const gender = "male";
    const validNames = new Set(
      (Object.keys(realisticDataset) as (keyof typeof realisticDataset)[])
        .filter((period) => realisticPeriodMeta[period].region === "western_europe")
        .flatMap((period) => namesIn(realisticDataset[period][gender]))
    );

    const names = generateNames({
      setting: "realistic",
      gender,
      count: 5,
      region: "western_europe",
    });

    expect(names).toHaveLength(5);
    for (const name of names) {
      expect(opensWithOneOf(validNames, name), name).toBe(true);
    }
  });

  it("restricts to a single century's periods when a century is given", () => {
    const gender = "female";
    const validNames = new Set(
      (Object.keys(realisticDataset) as (keyof typeof realisticDataset)[])
        .filter((period) => realisticPeriodMeta[period].century === "20th_century")
        .flatMap((period) => namesIn(realisticDataset[period][gender]))
    );

    const names = generateNames({
      setting: "realistic",
      gender,
      count: 5,
      century: "20th_century",
    });

    expect(names).toHaveLength(5);
    for (const name of names) {
      expect(opensWithOneOf(validNames, name), name).toBe(true);
    }
  });

  it("combines region and century to a single matching period", () => {
    const gender = "male";
    const validNames = new Set(namesIn(realisticDataset.north_america_20th_century[gender]));

    const names = generateNames({
      setting: "realistic",
      gender,
      count: 5,
      region: "north_america",
      century: "20th_century",
    });

    expect(names).toHaveLength(5);
    for (const name of names) {
      expect(opensWithOneOf(validNames, name), name).toBe(true);
    }
  });

  it("falls back to the full mix when region+century match no period, instead of throwing", () => {
    expect(() =>
      generateNames({
        setting: "realistic",
        gender: "male",
        count: 5,
        region: "north_america",
        century: "1300_1550",
      })
    ).not.toThrow();

    const names = generateNames({
      setting: "realistic",
      gender: "male",
      count: 5,
      region: "north_america",
      century: "1300_1550",
    });
    expect(names).toHaveLength(5);
  });

  it("restricts to Latin America's 20th-century period", () => {
    const gender = "female";
    const validNames = new Set(namesIn(realisticDataset.latin_america_20th_century[gender]));

    const names = generateNames({
      setting: "realistic",
      gender,
      count: 5,
      region: "latin_america",
      century: "20th_century",
    });

    expect(names).toHaveLength(5);
    for (const name of names) {
      expect(opensWithOneOf(validNames, name), name).toBe(true);
    }
  });

  it("restricts to Japan's 21st-century period", () => {
    // The century has to be named now that Japan has six cells rather than
    // the one it was added with.
    const gender = "male";
    const validNames = new Set(namesIn(realisticDataset.japan_21st_century[gender]));

    const names = generateNames({
      setting: "realistic",
      gender,
      count: 5,
      region: "japan",
      century: "21st_century",
    });

    expect(names).toHaveLength(5);
    for (const name of names) {
      expect(opensWithOneOf(validNames, name), name).toBe(true);
    }
  });

  it("restricts to the 21st century across all regions when only century is given", () => {
    const gender = "female";
    const validNames = new Set(
      (Object.keys(realisticDataset) as (keyof typeof realisticDataset)[])
        .filter((period) => realisticPeriodMeta[period].century === "21st_century")
        .flatMap((period) => namesIn(realisticDataset[period][gender]))
    );

    const names = generateNames({
      setting: "realistic",
      gender,
      count: 10,
      century: "21st_century",
    });

    expect(names).toHaveLength(10);
    for (const name of names) {
      expect(opensWithOneOf(validNames, name), name).toBe(true);
    }
  });

  it("always includes a surname alongside the first name", () => {
    const names = generateNames({ setting: "realistic", gender: "male", count: 10 });

    for (const name of names) {
      expect(name.includes(" ")).toBe(true);
      expect(surnameOf(name).length).toBeGreaterThan(0);
    }
  });

  it("pairs a first name and surname from the same region", () => {
    const gender = "male";
    const validFirstNames = new Set(namesIn(realisticDataset.japan_21st_century[gender]));
    const validSurnames = upperSet(realisticSurnames.japan);

    const names = generateNames({
      setting: "realistic",
      gender,
      count: 10,
      region: "japan",
      century: "21st_century",
    });

    for (const name of names) {
      expect(opensWithOneOf(validFirstNames, name), name).toBe(true);
      expect(validSurnames.has(surnameOf(name).toUpperCase())).toBe(true);
    }
  });

  it("omits title and nickname by default", () => {
    // Pinned to a surname-era period. A descriptive byname is built from the
    // same vocabulary as the nicknames - Bold, Wise, Elder, Younger, Great
    // and Fair appear in both lists - so "Eadric the Bold" in a pre-surname
    // period legitimately ends in what looks like an appended epithet, and
    // this assertion failed at random about one run in five.
    const names = generateNames({
      setting: "realistic",
      gender: "male",
      count: 10,
      century: "21st_century",
    });

    const nicknames = Object.values(realisticNicknames).flat();
    for (const name of names) {
      expect(startsWithAddedTitle(name), name).toBe(false);
      expect(nicknames.some(({ text }) => name.endsWith(` ${text}`)), name).toBe(false);
    }
  });

  it("prepends a title when includeTitle is true", () => {
    const names = generateNames({
      setting: "realistic",
      gender: "male",
      count: 10,
      includeTitle: true,
    });

    for (const name of names) {
      expect(allRealisticTitles.some((title: string) => name.startsWith(`${title} `))).toBe(true);
    }
  });

  it("appends a nickname of its era when includeNickname is true", () => {
    // Pinned to a surname-era period: in the pre-surname periods a
    // descriptive byname already is a nickname, and the engine deliberately
    // does not stack a second one on top (see the 600-1100 suite).
    const names = generateNames({
      setting: "realistic",
      gender: "male",
      count: 10,
      century: "21st_century",
      includeNickname: true,
    });

    for (const name of names) {
      expect(
        realisticNicknames.contemporary.some(({ text }) => name.endsWith(` ${text}`)),
        name
      ).toBe(true);
    }
  });

  it("reports which region+century combinations have data", () => {
    expect(hasRealisticPeriod(undefined, undefined)).toBe(true);
    expect(hasRealisticPeriod("japan", undefined)).toBe(true);
    expect(hasRealisticPeriod(undefined, "1300_1550")).toBe(true);
    expect(hasRealisticPeriod("western_europe", "1300_1550")).toBe(true);
    expect(hasRealisticPeriod("japan", "21st_century")).toBe(true);
    expect(hasRealisticPeriod("india", "1300_1550")).toBe(true);
    expect(hasRealisticPeriod("north_america", "1300_1550")).toBe(false);
    expect(hasRealisticPeriod("india", "20th_century")).toBe(true);
    // Central Asia was the last region that existed in the 21st century only.
    expect(hasRealisticPeriod("central_asia", "1300_1550")).toBe(true);
    expect(hasRealisticPeriod("central_asia", "20th_century")).toBe(true);
  });
});

describe("western_europe_1300_1550 (late medieval spike cell)", () => {
  it("has a pool large enough to be representative, not a token sample", () => {
    const pool = realisticDataset.western_europe_1300_1550;

    expect(pool.male.length).toBeGreaterThanOrEqual(40);
    expect(pool.female.length).toBeGreaterThanOrEqual(35);
  });

  it("has no duplicate entries in either gender pool", () => {
    const pool = realisticDataset.western_europe_1300_1550;

    // Once per culture: Thomas is English and Irish, Francisco Castilian and
    // Portuguese, and each has to find the surnames of its own country.
    for (const gender of ["male", "female"] as const) {
      const keys = pool[gender].map(({ culture, name }) => `${culture}/${name}`);
      expect(new Set(keys).size).toBe(keys.length);
    }
  });

  it("pairs given names with period surnames, not the modern regional pool", () => {
    const periodSurnames = realisticPeriodSurnames.western_europe_1300_1550;
    expect(periodSurnames).toBeDefined();
    const everySurname = Object.values(periodSurnames!).flat();

    const names = generateNames({
      setting: "realistic",
      gender: "male",
      count: 10,
      region: "western_europe",
      century: "1300_1550",
    });

    for (const name of names) {
      expect(everySurname).toContain(surnameOf(name));
    }
  });

  it("draws most surnames from the culture of the given name itself", () => {
    const periodSurnames = realisticPeriodSurnames.western_europe_1300_1550!;
    // Only the names that belong to one culture: for Thomas the culture cannot
    // be told from the name.
    const pool = realisticDataset.western_europe_1300_1550.male;
    const cultureOf = new Map(
      pool
        .filter(({ name }) => pool.filter((entry) => entry.name === name).length === 1)
        .map((entry) => [entry.name, entry.culture])
    );

    let sameCulture = 0;
    let total = 0;

    for (let batch = 0; batch < 40; batch++) {
      const names = generateNames({
        setting: "realistic",
        gender: "male",
        count: 10,
        region: "western_europe",
        century: "1300_1550",
      });

      for (const name of names) {
        const culture = cultureOf.get(firstNameOf(name));
        if (!culture) continue;
        total += 1;
        if (periodSurnames[culture]?.includes(surnameOf(name))) {
          sameCulture += 1;
        }
      }
    }

    // Eleven culture blocks, so picking blindly would land on the matching one
    // roughly 10% of the time. The engine aims for SAME_CULTURE_SURNAME_CHANCE
    // (0.7) plus incidental hits, so anything above 0.5 proves the pairing is
    // deliberate rather than accidental.
    expect(total).toBeGreaterThan(100);
    expect(sameCulture / total).toBeGreaterThan(0.5);
  });

  it("still falls back to the regional surname pool for periods without their own", () => {
    expect(realisticPeriodSurnames.north_america_20th_century).toBeUndefined();

    const names = generateNames({
      setting: "realistic",
      gender: "male",
      count: 10,
      region: "north_america",
      century: "20th_century",
    });

    for (const name of names) {
      expect(realisticSurnames.north_america).toContain(surnameOf(name));
    }
  });
});

describe("eastern_europe_1300_1550 (the mixed cell)", () => {
  const PERIOD = "eastern_europe_1300_1550";
  const SURNAME_CULTURES = ["poland", "bohemia", "hungary"] as const;
  const BYNAME_CULTURES = ["rus", "serbia"] as const;

  function batch(gender: "male" | "female", count = 10) {
    return generateNames({
      setting: "realistic",
      gender,
      count,
      region: "eastern_europe",
      century: "1300_1550",
    });
  }

  it("splits the period between hereditary surnames and bynames", () => {
    // The west had surnames everywhere by 1300-1550; the east did not. A
    // hereditary surname was a privilege of rank in Rus and Serbia well past
    // 1550 — Russian peasants largely had none until the 19th century — while
    // Polish gentry, Bohemian burghers and Hungarian townsmen carried one by
    // now. The engine needs no special case for this: a culture listed in the
    // bynames gets a byname, and one that is not drops through to the surname
    // pool.
    for (const culture of SURNAME_CULTURES) {
      expect(realisticPeriodSurnames[PERIOD]?.[culture]?.length).toBeGreaterThan(
        0
      );
      expect(realisticBynames[PERIOD]?.[culture]).toBeUndefined();
    }

    for (const culture of BYNAME_CULTURES) {
      expect(realisticBynames[PERIOD]?.[culture]?.length).toBeGreaterThan(0);
      expect(realisticPeriodSurnames[PERIOD]?.[culture]).toBeUndefined();
    }
  });

  it("keeps the period surnames out of the modern regional pool", () => {
    // The point of the cell: a 15th-century Pole must not be handed a surname
    // off a 2010s frequency list.
    const periodSurnames = new Set(
      Object.values(realisticPeriodSurnames[PERIOD]!).flat()
    );
    // Benedykt is Polish and Ukrainian alike, and the Ukrainian is rightly
    // "Benedykt Bernardovych". Only a name no byname culture shares can tell.
    const cultures = new Map<string, string[]>();
    for (const { name, culture } of realisticDataset[PERIOD].male) {
      cultures.set(name, [...(cultures.get(name) ?? []), culture ?? ""]);
    }

    let checked = 0;
    for (const name of Array.from({ length: 20 }, () => batch("male", 20)).flat()) {
      const owners = cultures.get(firstNameOf(name)) ?? [""];
      if (!owners.every((one) => SURNAME_CULTURES.includes(one as never))) continue;
      checked += 1;
      expect(periodSurnames, name).toContain(surnameOf(name));
    }
    expect(checked).toBeGreaterThan(20);
  });

  it("agrees the Polish and Czech surnames with the gender of the bearer", () => {
    // Without this a woman came out as "Jadwiga Tarnowski" or "Anežka Novák":
    // both languages inflect the surname, and the lists are written in the
    // masculine.
    //
    // The check asks the rules rather than matching endings by hand, because
    // endings lie across languages: Hungarian Deák ends like Czech Novák and
    // is invariant, Polish Cieśla ends in -a and is not feminine.
    const pools = { PL: "poland", CZ: "bohemia" } as const;

    for (const gender of ["male", "female"] as const) {
      for (const name of batch(gender, 30)) {
        const surname = surnameOf(name);
        for (const [code, slug] of Object.entries(pools)) {
          if (!realisticPeriodSurnames[PERIOD]![slug].includes(surname)) continue;
          const required = surnameGender(code, surname);
          if (required) expect(required, name).toBe(gender);
        }
      }
    }
  });

  it("leaves women a Polish or Czech surname to wear at all", () => {
    // Filtering alone would have left them with the invariant trade names:
    // the derivation is what keeps the gentry names available.
    const feminine = Object.values(realisticPeriodSurnames[PERIOD]!)
      .flat()
      .filter((surname) => /(ska|cka|ová)$/.test(surname));
    expect(feminine.length).toBeGreaterThan(20);
  });

  it("builds Russian patronymics that agree with the bearer", () => {
    // -ov/-ovich for a son, -ova/-ovna for a daughter, and the stem is
    // irregular besides: Andrei gives Andreyev, not Andreiov.
    //
    // Counted only over the names no other culture of the cell carries. Maria
    // and Anastasia are shared with Byzantium, which arrived in this cell in
    // v0.13.0 and draws a house name, so a drawn "Anastasia" may be a
    // Kantakouzene and including her would measure the overlap rather than
    // the patronymic. Same reasoning as the Serbian pairing test next door.
    const rus = new Set(
      realisticDataset[PERIOD].female
        .filter((entry) => entry.culture === "rus")
        .map((entry) => entry.name)
    );
    for (const entry of realisticDataset[PERIOD].female) {
      if (entry.culture !== "rus") rus.delete(entry.name);
    }

    // 400 draws and not 40, because the set above is four names — Evdokia,
    // Agrafena, Vasilisa and Praskovya — against the cell's fifty-odd. At 40
    // the chance of drawing none of them is about one run in twenty, which
    // is what it started doing once Byzantium took Maria and Anastasia out
    // of the Russian-only set in v0.13.0. The assertion inside the loop is
    // the point of the test; `seen` only guards against measuring nothing.
    let seen = 0;
    for (const name of batch("female", 400)) {
      if (!rus.has(firstNameOf(name))) continue;
      seen += 1;
      expect(surnameOf(name), name).toMatch(/(ova|eva|ovna|yevna)$/);
    }
    expect(seen).toBeGreaterThan(0);
  });
});

describe("culture tagging", () => {
  it("tags every imported 21st-century name with an ISO country code", () => {
    const periods = (Object.keys(realisticDataset) as RealisticPeriod[]).filter(
      (period) => realisticPeriodMeta[period].century === "21st_century"
    );

    expect(periods).toHaveLength(11);

    // Canada is the one exception, and it is not an imported name: the import
    // has no Canada at all, and the counted fund comes in two halves rather
    // than one country — `canada_en` and `canada_fr`, measured apart because
    // under one culture four names in ten would have crossed the two funds.
    // See canadianNames.ts. Every other modern culture is still a country.
    // Bengali Hindus are the other: they stand apart from the Muslims of `BD`,
    // so that nobody is called "Abdul Chakraborty".
    const CANADA = ["canada_en", "canada_fr", "bengal_hindu"];
    for (const period of periods) {
      for (const gender of ["male", "female"] as const) {
        for (const entry of realisticDataset[period][gender]) {
          if (CANADA.includes(entry.culture ?? "")) continue;
          expect(entry.culture).toMatch(/^[A-Z]{2}$/);
        }
      }
    }
  });

  it("groups imported surnames by country without losing any", () => {
    for (const region of Object.keys(realisticSurnames) as (keyof typeof realisticSurnames)[]) {
      const grouped = Object.values(realisticSurnamesByCulture[region]).flat();
      expect(grouped).toHaveLength(realisticSurnames[region].length);
    }
  });

  it("still fills the batch for countries that have names but no surnames", () => {
    // central_asia keeps surnames only for KZ, india only for BD/IN/NP — the
    // rest have to fall back to the regional pool rather than come up empty.
    for (const region of ["central_asia", "india"] as const) {
      const names = generateNamesWithOrigin({
        setting: "realistic",
        gender: "male",
        count: 10,
        region,
        century: "21st_century",
      });

      expect(names).toHaveLength(10);
      // The surname comes from the engine's own parts: "Abdul Malek" is one
      // given name, so cutting the text at its first space would hand back
      // "Malek Khandaker", which is nobody's surname.
      for (const { name, parts } of names) {
        const { given, second } = parts!;
        expect(realisticSurnames[region], name).toContain(second);
        expect(name).toBe(`${given} ${second}`);
      }
    }
  });
});

describe("western_europe_600_1100 (pre-surname era)", () => {
  const PERIOD = "western_europe_600_1100";

  function cultureMap(gender: "male" | "female") {
    // Имя бывает у нескольких культур сразу: Адальберт есть и в Германии, и в
    // Швейцарии (v0.49.0). Подходит второй элемент любой из них, и только их.
    const cultures = new Map<string, string[]>();
    for (const { name, culture } of realisticDataset[PERIOD][gender]) {
      cultures.set(name, [...(cultures.get(name) ?? []), culture!]);
    }
    return cultures;
  }

  // Every byname the rules of a culture can possibly produce, expanded.
  function possibleBynames(
    culture: string,
    gender: "male" | "female",
    period: RealisticPeriod = PERIOD
  ): Set<string> {
    const rules = realisticBynames[period]![culture];
    const fathers = realisticDataset[period].male
      .filter((entry) => entry.culture === culture)
      .map((entry) => entry.name);

    const out = new Set<string>();
    for (const rule of rules) {
      if (rule.kind === "surname") {
        for (const surname of realisticPeriodSurnames[period]?.[culture] ?? []) out.add(surname);
      } else if (rule.kind === "toponymic") {
        for (const place of rule.places) out.add(`${rule.particle} ${place}`);
      } else if (rule.kind === "descriptive") {
        for (const epithet of rule.epithets) out.add(`${rule.particle} ${epithet}`);
      } else if (rule.kind === "compound") {
        for (const stem of rule.stems) {
          for (const head of rule.heads) out.add(`${stem}${rule.joiner}${head}`);
        }
      } else if (rule.forms) {
        for (const form of Object.values(rule.forms)) out.add(form);
      } else {
        const parts = gender === "female" ? rule.female : rule.male;
        for (const father of fathers) out.add(patronymicOf(father, parts));
      }
    }
    return out;
  }

  it("builds a byname instead of a surname", () => {
    for (const gender of ["male", "female"] as const) {
      const cultures = cultureMap(gender);

      const names = generateNames({
        setting: "realistic",
        gender,
        count: 10,
        region: "western_europe",
        century: "600_1100",
      });

      expect(names).toHaveLength(10);

      for (const name of names) {
        // Имя бывает из нескольких слов (Abd al-Rahman, Umm al-Kiram), поэтому
        // ищется самое длинное, с которого строка начинается.
        const given = [...cultures.keys()]
          .filter((candidate) => name.startsWith(`${candidate} `))
          .sort((a, b) => b.length - a.length)[0];
        expect(given, name).toBeDefined();
        const possible = cultures.get(given)!.flatMap((culture) => [
          ...possibleBynames(culture, gender),
        ]);
        expect(possible).toContain(name.slice(given.length + 1));
      }
    }
  });

  // A test used to sit here asserting that a pre-surname period never emits a
  // string from the modern surname pool. It was false for Spain and it is
  // false again for Scandinavia: Haraldsson, Sigurdsson and Gunnarsson are
  // 9th-century patronymics that froze into Icelandic and Norwegian surnames,
  // and in Iceland the patronymic is still live. The overlap is the history,
  // not a leak. The test above already covers the real risk, since a surname
  // that leaked in would not be in the set of possible bynames.

  it("builds patronymics from given names of the same culture", () => {
    // The Norse moved to a region of their own, and they are still the
    // clearest case of a patronymic built from the father's name.
    const NORTH = "northern_europe_600_1100";
    // Since v0.55.0 it is five countries; Norway and Sweden build -sson.
    for (const culture of ["norway", "sweden"]) {
      const fathers = realisticDataset[NORTH].male
        .filter((entry) => entry.culture === culture)
        .map((entry) => entry.name);

      const patronymics = [...possibleBynames(culture, "male", NORTH)].filter((byname) =>
        byname.endsWith("sson")
      );

      expect(fathers.length).toBeGreaterThan(30);
      expect(patronymics.length).toBe(fathers.length);
      for (const father of fathers) {
        // Magnus gives Magnusson: the two s's meet and one is written.
        expect(patronymics).toContain(`${father.replace(/s$/, "")}sson`);
      }
    }
  });

  it("does not stack a nickname on top of a descriptive byname", () => {
    for (let batch = 0; batch < 20; batch++) {
      const names = generateNames({
        setting: "realistic",
        gender: "male",
        count: 10,
        region: "western_europe",
        century: "600_1100",
        includeNickname: true,
      });

      for (const name of names) {
        // "Eadric the Red the Wise" would mean two epithets in one name.
        const theCount = name.split(" the ").length - 1;
        expect(theCount).toBeLessThanOrEqual(1);
      }
    }
  });
});

describe("titles by era", () => {
  it("gives every period an era", () => {
    for (const period of Object.keys(realisticDataset) as RealisticPeriod[]) {
      expect(realisticTitlesByEra[realisticPeriodMeta[period].era]).toBeDefined();
    }
  });

  it("never puts a modern title on a pre-modern name", () => {
    for (const century of ["600_1100", "1300_1550"] as const) {
      const names = generateNames({
        setting: "realistic",
        gender: "male",
        count: 10,
        region: "western_europe",
        century,
        includeTitle: true,
      });

      for (const name of names) {
        for (const modernTitle of titleTexts("modern")) {
          expect(name.startsWith(`${modernTitle} `)).toBe(false);
        }
      }
    }
  });

  it("uses the era-appropriate title list for each century", () => {
    // The modern probe is the 21st century and not the 20th, because since
    // v0.21.0 the 20th-century cell carries a list of its own — Herr Doktor,
    // Monsieur l'abbé, Signora — the way the Chinese and African modern cells
    // do. The era list is still what every western European cell without an
    // override takes, which is what this checks.
    const expected = {
      // Мусульмане и евреи Пиренеев носят свои титулы, а не список эпохи.
      "600_1100": [
        ...titleTexts("early_medieval"),
        ...Object.values(realisticTitlesByCulture).flat().map(({ text }) => text),
      ],
      "1300_1550": titleTexts("late_medieval"),
      "21st_century": titleTexts("modern"),
    } as const;

    for (const [century, titles] of Object.entries(expected)) {
      const names = generateNames({
        setting: "realistic",
        gender: "male",
        count: 10,
        region: "western_europe",
        century: century as keyof typeof expected,
        includeTitle: true,
      });

      for (const name of names) {
        expect(titles.some((title) => name.startsWith(`${title} `))).toBe(true);
      }
    }
  });
});

describe("pool sizes", () => {
  // The hand-written cells used to hold eight names per gender, which made a
  // batch of ten repeat itself. This locks the expansion in: a new period
  // cannot land as a token sample.
  const MINIMUM_PER_GENDER = 15;

  it("gives every period a usable pool for both genders", () => {
    for (const period of Object.keys(realisticDataset) as RealisticPeriod[]) {
      for (const gender of ["male", "female"] as const) {
        expect(
          realisticDataset[period][gender].length,
          `${period}.${gender} is too small`
        ).toBeGreaterThanOrEqual(MINIMUM_PER_GENDER);
      }
    }
  });

  it("gives every culture of a byname period a byname rule or a period surname", () => {
    // Without a culture there is nothing to match on, so such a name would
    // silently fall back to a modern regional surname.
    //
    // Having a culture is not enough either: it needs somewhere period-correct
    // to draw its second element from. A byname rule is one answer; a surname
    // pool for the period is the other. Eastern Europe 1300-1550 is mixed and
    // uses both — Polish gentry and Hungarian townsmen carried hereditary
    // surnames by then while Rus and Serbia still built patronymics.
    for (const period of Object.keys(realisticBynames) as RealisticPeriod[]) {
      for (const gender of ["male", "female"] as const) {
        for (const entry of realisticDataset[period][gender]) {
          expect(entry.culture, `${entry.name} in ${period}`).toBeDefined();
          const hasRule = Boolean(realisticBynames[period]![entry.culture!]);
          const hasSurnames = Boolean(
            realisticPeriodSurnames[period]?.[entry.culture!]?.length
          );
          expect(
            hasRule || hasSurnames,
            `${entry.culture} in ${period} has neither bynames nor period surnames`
          ).toBe(true);
        }
      }
    }
  });
});

describe("neutral gender on pre-modern periods", () => {
  it("reports that pre-modern centuries have no neutral names", () => {
    expect(hasRealisticPeriod(undefined, "600_1100", "male")).toBe(true);
    expect(hasRealisticPeriod(undefined, "600_1100", "female")).toBe(true);
    expect(hasRealisticPeriod(undefined, "600_1100", "neutral")).toBe(false);

    expect(hasRealisticPeriod(undefined, "1300_1550", "neutral")).toBe(false);
    expect(hasRealisticPeriod(undefined, "21st_century", "neutral")).toBe(true);
    expect(hasRealisticPeriod("western_europe", "600_1100", "neutral")).toBe(false);
  });

  it("stays backwards compatible when no gender is passed", () => {
    expect(hasRealisticPeriod(undefined, "600_1100")).toBe(true);
    expect(hasRealisticPeriod("north_america", "600_1100")).toBe(false);
    // India, Japan and Central Asia all have a 600-1100 cell now, and no
    // neutral pool on any, as no pre-modern period has one.
    expect(hasRealisticPeriod("central_asia", "600_1100")).toBe(true);
    expect(hasRealisticPeriod("central_asia", "600_1100", "neutral")).toBe(false);
    expect(hasRealisticPeriod("india", "600_1100")).toBe(true);
    expect(hasRealisticPeriod("india", "600_1100", "neutral")).toBe(false);
    expect(hasRealisticPeriod("japan", "600_1100")).toBe(true);
    expect(hasRealisticPeriod("japan", "600_1100", "neutral")).toBe(false);
  });

  it("never draws a neutral name from a period that has none", () => {
    // Every period that has a neutral pool at all, which is the modern ones
    // plus the two 19th-century cells where the count found epicene names —
    // Marion and Shirley in the United States, Toni and Evelyn in Europe.
    const offered = new Set(
      (Object.keys(realisticDataset) as RealisticPeriod[])
        .filter((period) => realisticDataset[period].neutral.length > 0)
        .flatMap((period) => namesIn(realisticDataset[period].neutral))
    );

    const names = generateNames({
      setting: "realistic",
      gender: "neutral",
      count: 10,
    });

    expect(names).toHaveLength(10);
    for (const name of names) {
      expect(opensWithOneOf(offered, name), name).toBe(true);
    }
  });

  it("falls back to modern periods instead of throwing on an impossible combination", () => {
    // The UI disables this, but the API still has to survive it.
    expect(() =>
      generateNames({
        setting: "realistic",
        gender: "neutral",
        count: 5,
        region: "western_europe",
        century: "600_1100",
      })
    ).not.toThrow();

    const names = generateNames({
      setting: "realistic",
      gender: "neutral",
      count: 5,
      region: "western_europe",
      century: "600_1100",
    });

    expect(names).toHaveLength(5);
  });
});

describe("every pre-surname period", () => {
  const bynamePeriods = Object.keys(realisticBynames) as RealisticPeriod[];

  // Every byname the rules of one culture can possibly produce, expanded.
  function possibleBynamesFor(
    period: RealisticPeriod,
    culture: string,
    gender: "male" | "female"
  ): Set<string> {
    const fathers = realisticDataset[period].male
      .filter((entry) => entry.culture === culture)
      .map((entry) => entry.name);

    const out = new Set<string>();
    for (const rule of realisticBynames[period]![culture]) {
      if (rule.kind === "surname") {
        for (const surname of realisticPeriodSurnames[period]?.[culture] ?? []) out.add(surname);
      } else if (rule.kind === "toponymic") {
        for (const place of rule.places) out.add(`${rule.particle} ${place}`);
      } else if (rule.kind === "descriptive") {
        for (const epithet of rule.epithets) out.add(`${rule.particle} ${epithet}`);
      } else if (rule.kind === "compound") {
        for (const stem of rule.stems) {
          for (const head of rule.heads) out.add(`${stem}${rule.joiner}${head}`);
        }
      } else if (rule.formsByGender) {
        const forms =
          gender === "female"
            ? rule.formsByGender.female
            : rule.formsByGender.male;
        for (const form of Object.values(forms)) out.add(form);
      } else if (rule.forms) {
        for (const form of Object.values(rule.forms)) out.add(form);
      } else {
        const parts = gender === "female" ? rule.female : rule.male;
        for (const father of fathers) out.add(patronymicOf(father, parts));
      }
    }
    return out;
  }

  it("covers every period that builds bynames", () => {
    // Nine European periods, the four pre-modern Central Asian ones and the
    // four pre-modern Middle Eastern and North African ones — two from
    // the 19th century, where only Iceland and Central Asia still had no
    // hereditary surname — and the North American colonial band, which is
    // here for only two of its four cultures: the Algonquian and Iroquoian
    // names have no second element, while the colonists already carry
    // hereditary family names (measured: 83% of the records). See
    // nineteenthCenturyNames.ts for the measurement that keeps the other
    // eight 19th-century cells out of this list — plus the Latin American
    // band of 1300-1550, both of whose cultures are here for the same reason
    // the indigenous North American ones are: a Nahua or Quechua name has no
    // second element, and the band above it already carries hereditary
    // Spanish and Portuguese surnames.
    //
    // Eleven more since v0.53.0: the seven Indian bands and four Chinese ones,
    // where Bangladesh, Nepal, early Pakistan and Taiwan draw a surname from
    // their own list only. India and China themselves have no rule there.
    //
    // And one since v0.54.0: the Middle East of the 19th century, where Arabia and
    // Sudan still name a man by his father.
    expect(bynamePeriods).toHaveLength(33);
  });

  it.each(bynamePeriods)("builds only valid bynames for %s", (period) => {
    const { region, century } = realisticPeriodMeta[period];

    for (const gender of ["male", "female"] as const) {
      // A name can belong to more than one culture of a cell: Central Asian
      // steppe women draw on the classical strand as well, so Fatima is both
      // a Bukharan and a Kazakh name in 1550-1800. Each reading is checked.
      const cultures = new Map<string, string[]>();
      for (const entry of realisticDataset[period][gender]) {
        cultures.set(entry.name, [...(cultures.get(entry.name) ?? []), entry.culture!]);
      }

      const names = generateNames({
        setting: "realistic",
        gender,
        count: 10,
        region,
        century,
      });

      expect(names).toHaveLength(10);

      for (const name of names) {
        // Central Asian given names can run to several words (Abd al-Aziz,
        // Pir Muhammad, Gawhar Shad), so the given name is the longest one in
        // the pool the string starts with, not its first word.
        const given = [...cultures.keys()]
          .filter((candidate) => name.startsWith(`${candidate} `))
          .sort((a, b) => b.length - a.length)[0];
        const readings = given === undefined ? undefined : cultures.get(given);
        expect(readings, `${name} in ${period}`).toBeDefined();
        const second = name.slice(given!.length + 1);

        // A culture with no byname rule in a mixed period already carried a
        // hereditary surname, so its second element comes from the period
        // pool — and from any culture of it, since the engine pairs across the
        // region some of the time.
        const possible = new Set<string>();
        for (const culture of readings!) {
          if (!realisticBynames[period]![culture]) {
            for (const surname of Object.values(realisticPeriodSurnames[period] ?? {}).flat()) {
              possible.add(surname);
            }
          } else {
            for (const byname of possibleBynamesFor(period, culture, gender)) possible.add(byname);
          }
        }
        // Chinese cells print the family name in capitals.
        const marked = realisticPeriodMeta[period].markFamilyName === true;
        const forms = marked ? [...possible].map((word) => word.toUpperCase()) : [...possible];
        expect(forms, `${name} in ${period}`).toContain(second);
      }
    }
  });

  // There used to be a test here asserting that a pre-surname period never
  // produces a string from the modern regional surname pool. It encoded a
  // false assumption: the Spanish -ez patronymic froze into the modern
  // Spanish surname, so "Gonzalez" is legitimately both a 12th-century
  // byname and a present-day surname. The overlap is the historical point,
  // not a leak. The preceding test already covers the real concern, because
  // a surname that leaked in would not be in the set of possible bynames.
});

describe("1550-1800 (early modern)", () => {
  it("uses hereditary surnames, not bynames", () => {
    expect(realisticBynames.western_europe_1550_1800).toBeUndefined();
    expect(realisticBynames.eastern_europe_1550_1800).toBeUndefined();

    for (const region of ["western_europe", "eastern_europe"] as const) {
      const names = generateNames({
        setting: "realistic",
        gender: "male",
        count: 10,
        region,
        century: "1550_1800",
      });

      expect(names).toHaveLength(10);
      for (const name of names) {
        expect(realisticSurnames[region]).toContain(surnameOf(name));
      }
    }
  });

  it("carries both halves of the confessional split", () => {
    const pool = realisticDataset.western_europe_1550_1800;
    const male = namesIn(pool.male);
    const female = namesIn(pool.female);

    // Protestant: Old Testament and virtue names, the reason 1550 is a
    // boundary at all.
    expect(male).toEqual(expect.arrayContaining(["Ezekiel", "Obadiah"]));
    expect(female).toEqual(
      expect.arrayContaining(["Patience", "Prudence", "Mercy"])
    );

    // Catholic: the saints carry on.
    expect(male).toEqual(expect.arrayContaining(["Giuseppe", "José"]));
    expect(female).toEqual(expect.arrayContaining(["Josefa", "Marie"]));
  });

  it("gets early modern titles rather than medieval or modern ones", () => {
    const names = generateNames({
      setting: "realistic",
      gender: "male",
      count: 10,
      region: "western_europe",
      century: "1550_1800",
      includeTitle: true,
    });

    for (const name of names) {
      expect(
        titleTexts("early_modern").some((title) =>
          name.startsWith(`${title} `)
        )
      ).toBe(true);
    }
  });
});

describe("the European period grid", () => {
  it("is complete: every historical century has a western and an eastern cell", () => {
    const historical = ["600_1100", "1100_1300", "1300_1550", "1550_1800"] as const;

    for (const century of historical) {
      for (const region of ["western_europe", "eastern_europe", "northern_europe"] as const) {
        expect(
          hasRealisticPeriod(region, century, "male"),
          `${region} ${century}`
        ).toBe(true);
      }
    }
  });

  it("gives each historical century its own era", () => {
    // One era per century, however many regions sit in it — China added a
    // third period to each of these rows, and the era has to stay a property
    // of the century rather than of a particular region.
    const erasOf = (century: RealisticCentury) => [
      ...new Set(
        (Object.keys(realisticDataset) as RealisticPeriod[])
          .filter((period) => realisticPeriodMeta[period].century === century)
          .map((period) => realisticPeriodMeta[period].era)
      ),
    ];

    expect(erasOf("600_1100")).toEqual(["early_medieval"]);
    expect(erasOf("1100_1300")).toEqual(["high_medieval"]);
    expect(erasOf("1300_1550")).toEqual(["late_medieval"]);
    expect(erasOf("1550_1800")).toEqual(["early_modern"]);
  });
});

describe("irregular patronymics", () => {
  it("never concatenates the Spanish -ez patronymic", () => {
    const iberian = realisticBynames.western_europe_1100_1300!.iberia;
    const patronymic = iberian.find((rule) => rule.kind === "patronymic");

    expect(patronymic).toBeDefined();
    expect(patronymic!.kind).toBe("patronymic");
    const forms = (patronymic as { forms?: Record<string, string> }).forms;
    expect(forms).toBeDefined();

    // The real forms change the stem, so the father name is never simply
    // suffixed: Rodrigo gives Rodriguez, not Rodrigoez.
    // Martín is the one regular father: Martínez is the attested form.
    for (const [father, form] of Object.entries(forms!)) {
      if (father === "Martín") continue;
      expect(form).not.toBe(`${father}ez`);
    }
    expect(Object.values(forms!)).toEqual(
      expect.arrayContaining(["Rodríguez", "González", "Díaz"])
    );
  });

  it("produces no concatenated form through the generator", () => {
    const fathers = realisticDataset.western_europe_1100_1300.male
      .filter((entry) => entry.culture === "iberia" && entry.name !== "Martín")
      .map((entry) => entry.name);

    for (let batch = 0; batch < 20; batch++) {
      const names = generateNames({
        setting: "realistic",
        gender: "male",
        count: 10,
        region: "western_europe",
        century: "1100_1300",
      });

      for (const name of names) {
        for (const father of fathers) {
          expect(surnameOf(name)).not.toBe(`${father}ez`);
        }
      }
    }
  });
});

describe("sourced name pools", () => {
  // These cells were the thinnest in the set: twenty names per gender from
  // the CC0 dataset, which made a batch of ten repeat itself. Locks in the
  // sourced expansion so a later edit cannot quietly shrink them again.
  const EXPECTED_MINIMUM = {
    north_america_21st_century: 70,
    north_america_20th_century: 70,
    japan_21st_century: 150,
    latin_america_20th_century: 55,
  } as const;

  it.each(Object.entries(EXPECTED_MINIMUM))(
    "%s keeps a pool of at least %i per gender",
    (period, minimum) => {
      const pool = realisticDataset[period as RealisticPeriod];
      expect(pool.male.length).toBeGreaterThanOrEqual(minimum);
      expect(pool.female.length).toBeGreaterThanOrEqual(minimum);
    }
  );

  it("tags the sourced US and Japanese names with their country", () => {
    // The two American cells held one culture until v0.16.0 and now hold
    // three: the sourced American pool plus Canada's two counted funds. The
    // claim worth keeping is that the sourced names are tagged at all and that
    // nothing untagged crept in, since an untagged name draws its surname from
    // the whole region.
    const AMERICAN = ["US", "canada_en", "canada_fr"];
    for (const period of ["north_america_21st_century", "north_america_20th_century"] as const) {
      for (const entry of realisticDataset[period].male) {
        expect(AMERICAN, entry.name).toContain(entry.culture);
      }
      expect(
        realisticDataset[period].male.filter((entry) => entry.culture === "US").length
      ).toBeGreaterThan(60);
    }

    const japanCultures = new Set(
      realisticDataset.japan_21st_century.male.map((entry) => entry.culture)
    );
    expect([...japanCultures]).toEqual(["JP"]);
  });
});

describe("sourced surname pools", () => {
  it("gives Japan a surname pool worth drawing from", () => {
    // 112 from the CC0 import, plus the 250 most common from the MIT dataset:
    // 261 words, a hundred and one of them in both and counted once since v0.42.0.
    expect(realisticSurnames.japan.length).toBeGreaterThanOrEqual(260);
    expect(realisticSurnamesByCulture.japan.JP.length).toBe(
      realisticSurnames.japan.length
    );
  });

  it("draws Japanese names with surnames from the extended pool", () => {
    const surnames = upperSet(realisticSurnames.japan);
    const added = upperSet(japaneseSurnames);

    let fromAdded = 0;
    for (let batch = 0; batch < 20; batch++) {
      const names = generateNames({
        setting: "realistic",
        gender: "male",
        count: 10,
        region: "japan",
        century: "21st_century",
      });

      for (const name of names) {
        expect(surnames).toContain(surnameOf(name).toUpperCase());
        if (added.has(surnameOf(name).toUpperCase())) fromAdded += 1;
      }
    }

    // The added pool is the larger half, so it has to show up.
    expect(fromAdded).toBeGreaterThan(0);
  });
});

describe("Wikidata surname pools", () => {
  it("fills the countries that had almost nothing", () => {
    const byCulture = realisticSurnamesByCulture;

    // Were 10, 7, 10 and 7 respectively; CY, PK, KG and TJ had none at all.
    // Greece and Cyprus are read under eastern Europe since v0.15.0, where
    // the move put them; the pools themselves are the same ones.
    expect(byCulture.western_europe.DE.length).toBeGreaterThanOrEqual(60);
    expect(byCulture.eastern_europe.GR.length).toBeGreaterThanOrEqual(60);
    expect(byCulture.western_europe.MT.length).toBeGreaterThanOrEqual(60);
    expect(byCulture.eastern_europe.CY.length).toBeGreaterThanOrEqual(50);
    expect(byCulture.india.IN.length).toBeGreaterThanOrEqual(60);
    expect(byCulture.india.PK.length).toBeGreaterThanOrEqual(50);
    expect(byCulture.central_asia.KG.length).toBeGreaterThanOrEqual(50);
    expect(byCulture.central_asia.TJ.length).toBeGreaterThanOrEqual(50);
  });

  it("reproduces the published German frequency ranking", () => {
    // The check that counting notable people measures what it claims to: the
    // top of the Wikidata-derived list has to match the surnames everyone
    // publishes as the most common German ones.
    const top = wikidataSurnames.western_europe!.DE.slice(0, 6);
    expect(top).toEqual(
      expect.arrayContaining(["Müller", "Schmidt", "Fischer", "Schneider"])
    );
    expect(top[0]).toBe("Müller");
  });

  it("leaves no country with forenames but no surnames of its own", () => {
    // PR is the one still missing, and it is listed so the gap is explicit.
    const known = realisticSurnamesByCulture;
    for (const [region, codes] of [
      ["western_europe", ["DE", "MT"]],
      // Greece and Cyprus moved east in v0.15.0; see greeceCyprus.test.ts.
      ["eastern_europe", ["GR", "CY"]],
      ["india", ["IN", "PK"]],
      ["central_asia", ["KG", "TJ"]],
      ["latin_america", ["BO", "EC", "UY", "VE"]],
    ] as const) {
      for (const code of codes) {
        expect(known[region][code]?.length, `${region}.${code}`).toBeGreaterThan(0);
      }
    }
  });
});

describe("surname coverage after the Wikidata pass", () => {
  // Countries that stayed thin, each for a stated reason. Anything else
  // dropping below the threshold means a pool was lost.
  const KNOWN_THIN: Record<string, string> = {
    DK: "query returns partial results for Denmark",
    NL: "query returns no rows for the Netherlands",
    KZ: "only the CC0 import, no Wikidata pass",
    US: "CC0 import plus SSA given names; census surnames unreachable",
    LY: "Libya: 463 records in the 21st-century cohort, the thinnest in the region",
    OM: "Oman: 373 records in the 21st-century cohort",
  };

  it("leaves no country below 50 surnames except the documented ones", () => {
    const thin: string[] = [];
    for (const [region, byCulture] of Object.entries(realisticSurnamesByCulture)) {
      for (const [code, list] of Object.entries(byCulture)) {
        if (list.length < 50 && !(code in KNOWN_THIN)) {
          thin.push(`${region}.${code}=${list.length}`);
        }
      }
    }
    expect(thin).toEqual([]);
  });

  it("covers every region with a sizeable pool", () => {
    // Was 1300 before Denmark, Finland, Iceland and Norway moved north, and
    // 1100 before Greece and Cyprus moved east in v0.15.0 — that move took
    // 127 surnames with it, so the west reads 1018 and the east 1397.
    expect(realisticSurnames.western_europe.length).toBeGreaterThanOrEqual(1000);
    expect(realisticSurnames.northern_europe.length).toBeGreaterThanOrEqual(380);
    expect(realisticSurnames.eastern_europe.length).toBeGreaterThanOrEqual(1300);
    expect(realisticSurnames.latin_america.length).toBeGreaterThanOrEqual(1000);
    expect(realisticSurnames.india.length).toBeGreaterThanOrEqual(250);
    // 242 records until v0.42.0, fifty of them repeats.
    expect(realisticSurnames.china.length).toBeGreaterThanOrEqual(190);
    // Counted off Wikidata for all 21 countries; the CC0 import covers none.
    expect(realisticSurnames.mena.length).toBeGreaterThanOrEqual(1000);
  });

  it("drops pinyin tone marks so Chinese names read consistently", () => {
    const chinese = [
      ...realisticDataset.china_21st_century.male.map((e) => e.name),
      ...realisticSurnames.china,
    ];
    expect(chinese).toContain("Muchen");
    for (const name of chinese) {
      expect(name.normalize("NFD")).not.toMatch(/[̀-ͯ]/);
    }

    // The Japanese macrons use the same combining marks and must survive.
    const japanese = realisticDataset.japan_21st_century.male.map((e) => e.name);
    expect(japanese).toContain("Sō");
  });
});

describe("gender agreement", () => {
  function titlesOf(names: string[]): string[] {
    return names.map((name) => name.split(" ")[0]);
  }

  it("never gives a woman a masculine title or the reverse", () => {
    const eras = [
      ["600_1100", "early_medieval"],
      ["1300_1550", "late_medieval"],
      ["1550_1800", "early_modern"],
    ] as const;

    for (const [century, era] of eras) {
      for (const gender of ["male", "female"] as const) {
        const wrong = realisticTitlesByEra[era]
          .filter((title) => title.gender && title.gender !== gender)
          .map((title) => title.text);

        const names = generateNames({
          setting: "realistic",
          gender,
          count: 10,
          region: "western_europe",
          century,
          includeTitle: true,
        });

        for (const title of titlesOf(names)) {
          expect(wrong, `${era}/${gender}`).not.toContain(title);
        }
      }
    }
  });

  it("gives every pre-modern era titles for both genders", () => {
    // Before this, the only feminine titles in the file were Mistress and
    // Goodwife, so a medieval woman could only ever be Sir or Jarl.
    for (const era of ["early_medieval", "high_medieval", "late_medieval", "early_modern"] as const) {
      for (const gender of ["male", "female"] as const) {
        const fitting = realisticTitlesByEra[era].filter(
          (title) => title.gender === gender
        );
        expect(fitting.length, `${era}/${gender}`).toBeGreaterThanOrEqual(6);
      }
    }
  });

  it("gives a title a gender only when the word has one", () => {
    // The gendering exists to stop "Mistress John", not to decide who
    // history let hold an office. A woman captain is a character worth
    // playing — Ching Shih, Grace O'Malley, Anne Bonny — and this tool is
    // for handing a game master characters, not for enforcing the ordinary
    // case.
    const openToAnybody = ["Captain", "Doctor", "Reverend", "Steward", "Clerk"];

    for (const title of Object.values(realisticTitlesByEra).flat()) {
      if (openToAnybody.includes(title.text)) {
        expect(title.gender, `${title.text} should fit anybody`).toBeUndefined();
      }
    }
  });

  it("keeps the trades and callings available", () => {
    // These were briefly removed for not being forms of address: strictly a
    // 15th-century Londoner said Master Giles, not "Apothecary Giles".
    //
    // The reasoning was wrong for this tool. A game master naming somebody
    // on the spot needs one word that says who the person is, and a commoner
    // has no rank to reach for — the trade is who they are. The same list
    // carries the fantasy settings later, where what a Londoner said does
    // not arise at all.
    //
    // Named here so the strict reading cannot quietly win a second time.
    const callings = [
      "Apothecary", "Printer", "Notary", "Surveyor", "Schoolmaster",
      "Governess", "Scribe", "Chronicler", "Merchant", "Healer",
      "Wanderer", "Pilgrim", "Peaceweaver",
    ];

    const everyTitle = Object.values(realisticTitlesByEra)
      .flat()
      .map((title) => title.text);

    for (const calling of callings) {
      expect(everyTitle, `${calling} should be available`).toContain(calling);
    }

    // The one exception, and not for being a trade: at a table it reads as a
    // modern scientific word and lands wrong.
    expect(everyTitle).not.toContain("Physician");
  });

  it("knows which surnames carry grammatical gender", () => {
    expect(surnameGender("IS", "Pétursdóttir")).toBe("female");
    expect(surnameGender("IS", "Jónsson")).toBe("male");
    expect(surnameGender("BG", "Hristova")).toBe("female");
    expect(surnameGender("BG", "Hristov")).toBe("male");
    expect(surnameGender("PL", "Kowalska")).toBe("female");
    expect(surnameGender("PL", "Kowalski")).toBe("male");
    expect(surnameGender("CZ", "Nováková")).toBe("female");
    expect(surnameGender("RU", "Ivanova")).toBe("female");

    // Invariant surnames stay available to everyone.
    expect(surnameGender("PL", "Nowak")).toBeUndefined();
    expect(surnameGender("UA", "Shevchenko")).toBeUndefined();

    // Rules are scoped per culture: a Spanish or Greek name ending in -a is
    // not a Slavic feminine.
    expect(surnameGender("ES", "Ojeda")).toBeUndefined();
    expect(surnameGender("GR", "Savva")).toBeUndefined();
    expect(surnameGender(undefined, "Hristova")).toBeUndefined();
  });

  it("never puts a feminine surname on a man", () => {
    // Checked against the same index the engine uses: a surname is judged by
    // the rules of the culture it came from, not by every rule at once. The
    // rules themselves are covered by the unit test above.
    const index = buildSurnameGenderIndex(realisticSurnamesByCulture);
    expect(index.size).toBeGreaterThan(200);

    for (const region of ["eastern_europe", "western_europe"] as const) {
      for (const gender of ["male", "female"] as const) {
        for (let batch = 0; batch < 10; batch++) {
          const names = generateNames({
            setting: "realistic",
            gender,
            count: 10,
            region,
            century: "21st_century",
          });

          for (const name of names) {
            const required = index.get(surnameOf(name));
            if (required !== undefined) {
              expect(required, `${name} (${gender})`).toBe(gender);
            }
          }
        }
      }
    }
  });

  it("agrees Central Asian 21st-century surnames with the bearer", () => {
    // The 20th-century cell had a rule under SU; the 21st-century pools are
    // filed by country (KZ, KG, TJ, …) and had none, so a man could come out
    // as "Andreyeva" or "Hasanova" straight from the Kyrgyz and Tajik lists.
    const feminine = /(ova|eva|owa|ewa|ina)$/;
    const masculine = /(ov|ev|ow|ew|in)$/;

    for (const gender of ["male", "female"] as const) {
      for (let batch = 0; batch < 30; batch++) {
        const names = generateNames({
          setting: "realistic",
          gender,
          count: 10,
          region: "central_asia",
          century: "21st_century",
        });

        for (const name of names) {
          const surname = surnameOf(name);
          if (gender === "male") expect(surname, name).not.toMatch(feminine);
          else expect(surname, name).not.toMatch(masculine);
        }
      }
    }
  });

  it("applies the Soviet rule to every Central Asian country code", () => {
    for (const code of ["KZ", "KG", "TJ", "UZ", "TM"]) {
      expect(surnameGender(code, "Karimova"), code).toBe("female");
      expect(surnameGender(code, "Karimov"), code).toBe("male");
      expect(feminineForm(code, "Karimov"), code).toBe("Karimova");
      expect(feminineForm(code, "Musin"), code).toBe("Musina");
    }
    expect(feminineForm("TM", "Atayew")).toBe("Atayewa");
    expect(surnameGender("TJ", "Mirzo")).toBeUndefined();
  });
});

describe("derived feminine surnames", () => {
  it("builds the feminine form from the masculine one", () => {
    expect(feminineForm("RU", "Ivanov")).toBe("Ivanova");
    expect(feminineForm("RU", "Sorokin")).toBe("Sorokina");
    expect(feminineForm("UA", "Petrov")).toBe("Petrova");
    expect(feminineForm("BG", "Hristov")).toBe("Hristova");
    expect(feminineForm("PL", "Kowalski")).toBe("Kowalska");
    expect(feminineForm("IS", "Jónsson")).toBe("Jónsdóttir");

    // Czech and Slovak gender almost every surname, including the ones with
    // no distinctive masculine ending.
    expect(feminineForm("CZ", "Novák")).toBe("Nováková");
    expect(feminineForm("CZ", "Novotný")).toBe("Novotná");
    expect(feminineForm("CZ", "Kučera")).toBe("Kučerová");
    expect(feminineForm("SK", "Gallo")).toBe("Gallová");

    // Already feminine, and invariant ones, produce nothing.
    expect(feminineForm("RU", "Ivanova")).toBeUndefined();
    expect(feminineForm("UA", "Shevchenko")).toBeUndefined();
  });

  // Имя отца уже стоит в родительном падеже. «s» у дочери есть, только если она
  // есть в самом падеже: Jóns + dóttir, но Bjarna + dóttir и Sigurðar + dóttir.
  it.each([
    ["Bjarnason", "Bjarnadóttir"], ["Gíslason", "Gísladóttir"], ["Árnason", "Árnadóttir"],
    ["Sturluson", "Sturludóttir"], ["Ólason", "Óladóttir"], ["Sigurðarson", "Sigurðardóttir"],
    ["Arnarson", "Arnardóttir"], ["Þórðarson", "Þórðardóttir"],
    ["Jónsson", "Jónsdóttir"], ["Jónasson", "Jónasdóttir"], ["Birgisson", "Birgisdóttir"],
    ["Ragnarsson", "Ragnarsdóttir"], ["Magnússon", "Magnúsdóttir"],
    // Запись эмигрантов: «s» падежа потеряна, у дочери она на месте.
    ["Eyolfson", "Eyolfsdóttir"], ["Thorsteinson", "Thorsteinsdóttir"], ["Bjornson", "Bjornsdóttir"],
  ])("Исландия: %s — %s", (son, daughter) => {
    expect(feminineForm("IS", son)).toBe(daughter);
  });

  it("Johnson в Исландии — фамилия, а не отчество, и подходит всем", () => {
    expect(surnameGender("IS", "Johnson")).toBeUndefined();
    expect(feminineForm("IS", "Johnson")).toBeUndefined();
  });

  it("в исландских пулах нет лишней «s» перед dóttir", () => {
    const pools = [...Object.values(realisticSurnamesByCulture), ...Object.values(realisticPeriodSurnames)];
    const wrong = pools.flatMap((pool) => pool.IS ?? []).filter((name) => {
      const father = /^(.+)sdóttir$/.exec(name)?.[1];
      return father && pools.some((pool) => pool.IS?.includes(`${father}son`)) &&
        !pools.some((pool) => pool.IS?.includes(`${father}sson`)) && /(?:[aiu]|ar)$/.test(father);
    });
    expect(wrong).toEqual([]);
  });

  it("never doubles the suffix", () => {
    // "Gallo" plus "ová" would give "Galloová" if the final vowel were kept.
    const index = buildSurnameGenderIndex(realisticSurnamesByCulture);
    for (const surname of index.keys()) {
      expect(surname).not.toMatch(/[aoe]ová$/);
    }
  });

  it("gives women a real pool rather than the invariant leftovers", () => {
    // The published lists are almost all masculine: Russian had 3 feminine
    // forms against 76 masculine before deriving them.
    for (const culture of ["RU", "PL", "CZ", "IS"] as const) {
      const region = culture === "IS" ? "northern_europe" : "eastern_europe";
      const pool = realisticSurnamesByCulture[region][culture];
      const feminine = pool.filter(
        (surname) => surnameGender(culture, surname) === "female"
      );
      expect(feminine.length, culture).toBeGreaterThanOrEqual(30);
    }
  });
});

describe("family name marking", () => {
  // Chinese and Japanese names put the family name first in their own
  // languages — Li Bai, Mao Zedong, Yamada Taro — so a European reader has no
  // way to tell which half of "Bai Li" is which. The order stays given-name
  // first, because that is what most people using this read fastest; the
  // family name is upper-cased instead, the passport and bibliography
  // convention.
  const marked = (
    Object.keys(realisticPeriodMeta) as RealisticPeriod[]
  ).filter((period) => realisticPeriodMeta[period].markFamilyName);

  it("marks the family name in Chinese and Japanese periods", () => {
    expect(marked.length).toBeGreaterThan(0);

    for (const period of marked) {
      const { region, century } = realisticPeriodMeta[period];
      const names = generateNames({
        setting: "realistic",
        gender: "male",
        count: 25,
        region,
        century,
      });

      for (const full of names) {
        const surname = surnameOf(full);
        expect(surname, full).not.toBe("");
        expect(surname, full).toBe(surname.toUpperCase());
        // The given name keeps its ordinary casing, so the two halves stay
        // visually distinct.
        expect(firstNameOf(full), full).not.toBe(firstNameOf(full).toUpperCase());
      }
    }
  });

  it("leaves every other region alone", () => {
    for (const region of ["western_europe", "eastern_europe", "north_america"] as const) {
      const names = generateNames({
        setting: "realistic",
        gender: "male",
        count: 20,
        region,
        century: "21st_century",
      });
      const shouting = names.filter(
        (full) => surnameOf(full) === surnameOf(full).toUpperCase()
      );
      expect(shouting, region).toEqual([]);
    }
  });
});

describe("per-period title lists", () => {
  // Titles were picked by era alone, which is a European clock: the era list
  // for 1300-1550 holds Sir, Friar and Goodwife, and handing those to a cell
  // of Ming China produces "Sir Anshi WANG". A period can now bring its own
  // list and use it instead of the era default.
  const overridden = Object.keys(realisticTitlesByPeriod) as RealisticPeriod[];

  it("covers every Chinese period", () => {
    const chinese = (Object.keys(realisticPeriodMeta) as RealisticPeriod[])
      .filter((period) => realisticPeriodMeta[period].region === "china")
      .sort();
    expect(overridden.filter((p) => chinese.includes(p)).sort()).toEqual(chinese);
  });

  it("covers every Japanese period", () => {
    // Same reason as China: the era lists are a European clock, and a Heian
    // cell drawing from early_medieval hands out Ealdorman and Peaceweaver.
    const japanese = (Object.keys(realisticPeriodMeta) as RealisticPeriod[])
      .filter((period) => realisticPeriodMeta[period].region === "japan")
      .sort();
    expect(overridden.filter((p) => japanese.includes(p)).sort()).toEqual(japanese);
  });

  it("draws titles only from a period's own list where it has one", () => {
    for (const period of overridden) {
      const { region, century } = realisticPeriodMeta[period];
      // С v0.52.0 у стран Ближнего Востока списки свои; они тоже этого периода.
      const own = [
        realisticTitlesByPeriod[period]!,
        ...Object.values(realisticTitlesByPeriodCulture[period] ?? {}),
      ].flatMap((list) => list.map((title) => title.text));

      for (const gender of ["male", "female"] as const) {
        const names = generateNames({
          setting: "realistic",
          gender,
          count: 20,
          region,
          century,
          includeTitle: true,
        });

        for (const name of names) {
          expect(
            own.some((title) => name.startsWith(`${title} `)),
            `${period}: ${name}`
          ).toBe(true);
        }
      }
    }
  });

  it("keeps a woman out of masculine titles and the reverse", () => {
    for (const period of overridden) {
      const { region, century } = realisticPeriodMeta[period];

      for (const gender of ["male", "female"] as const) {
        const wrong = realisticTitlesByPeriod[period]!
          .filter((title) => title.gender && title.gender !== gender)
          .map((title) => title.text);

        const names = generateNames({
          setting: "realistic",
          gender,
          count: 20,
          region,
          century,
          includeTitle: true,
        });

        for (const name of names) {
          for (const title of wrong) {
            expect(name.startsWith(`${title} `), `${period}/${gender}`).toBe(false);
          }
        }
      }
    }
  });

  it("gives both genders something to draw from in every period list", () => {
    for (const [period, titles] of Object.entries(realisticTitlesByPeriod)) {
      for (const gender of ["male", "female"] as const) {
        const fitting = titles!.filter(
          (title) => title.gender === undefined || title.gender === gender
        );
        expect(fitting.length, `${period}/${gender}`).toBeGreaterThanOrEqual(6);
      }
    }
  });
});

describe("Japan through history", () => {
  const PREMODERN = [
    "japan_600_1100",
    "japan_1100_1300",
    "japan_1300_1550",
    "japan_1550_1800",
  ] as const;

  it("gives each pre-modern cell its own surname pool", () => {
    // Not one shared pool as China has, and the difference is a measurement
    // rather than a choice: neighbouring Japanese periods share 19%, 53% and
    // 71% of their surnames, where neighbouring Chinese ones share 92-99%.
    // The Heian uji (Fujiwara, Minamoto, Ōtomo) are not the warrior houses of
    // 1200 (Hōjō, Ashikaga), and neither are the Sengoku ones of 1500.
    for (const period of PREMODERN) {
      const pool = realisticPeriodSurnames[period]?.japan;
      expect(pool, period).toBeDefined();
      expect(pool!.length, period).toBeGreaterThanOrEqual(30);
    }

    const early = new Set(realisticPeriodSurnames.japan_600_1100!.japan);
    const high = realisticPeriodSurnames.japan_1100_1300!.japan;
    const shared = high.filter((surname) => early.has(surname)).length;
    expect(shared / Math.min(early.size, high.length)).toBeLessThan(0.5);
  });

  it("draws a pre-modern surname only from that period's pool", () => {
    for (const period of PREMODERN) {
      const { century } = realisticPeriodMeta[period];
      const pool = upperSet(realisticPeriodSurnames[period]!.japan);
      const names = generateNames({
        setting: "realistic",
        gender: "male",
        count: 25,
        region: "japan",
        century,
      });

      for (const full of names) {
        expect(pool.has(surnameOf(full)), `${period}: ${full}`).toBe(true);
      }
    }
  });

  it("keeps the macrons that carry vowel length", () => {
    // Pinyin tone marks are stripped for the Chinese pools; Japanese length
    // is part of the name, so Satō and Tōru must survive the import.
    const pools = [
      ...PREMODERN.flatMap((period) => namesIn(realisticDataset[period].male)),
      ...namesIn(realisticDataset.japan_20th_century.male),
      ...PREMODERN.flatMap((period) => realisticPeriodSurnames[period]!.japan),
    ];
    expect(pools.some((name) => /[āēīōū]/.test(name))).toBe(true);
  });

  it("fills the 20th-century cell with names of that century", () => {
    const male = namesIn(realisticDataset.japan_20th_century.male);
    const female = namesIn(realisticDataset.japan_20th_century.female);
    expect(male).toContain("Hiroshi");
    expect(female).toContain("Keiko");

    // And the pre-war stock is not the 2010s stock: the pools have to differ,
    // the same way the European 20th and 21st centuries do.
    const modern = new Set(namesIn(realisticDataset.japan_21st_century.male));
    const shared = male.filter((name) => modern.has(name)).length;
    expect(shared / male.length).toBeLessThan(0.5);
  });

  it("counts the 20th-century neutral pool instead of picking it by eye", () => {
    // Names the source records for both men and women — Akira, Makoto, Kaoru.
    // The four pre-modern cells keep an empty neutral pool, as every
    // pre-modern period does; the generic check above holds that.
    const neutral = namesIn(realisticDataset.japan_20th_century.neutral);
    expect(neutral.length).toBeGreaterThanOrEqual(20);
    expect(neutral).toContain("Akira");
    expect(neutral).toContain("Makoto");
  });
});
