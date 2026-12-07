import { describe, it, expect } from "vitest";
import { generateNames } from "../generateNames";
import { realisticDataset } from "../datasets/realistic";
import { realisticPeriodSurnames } from "../datasets/realisticPeriodSurnames";
import { realisticSurnamesByCulture } from "../datasets/realisticSurnames";
import { surnameGender } from "../datasets/surnameGender";
import type { Gender, RealisticCentury, RealisticPeriod } from "../types";

/**
 * Serbia and Albania, added across the whole column.
 *
 * Both were missing from the grid entirely. Serbia existed only as the
 * hand-written pre-modern culture `serbia`, and only in two of the four
 * pre-modern bands; Albania was nowhere at all, in any century. A country has
 * to appear in every band at once or its names exist in 1850 and not in 2020,
 * which is the rule these tests hold.
 */
const CENTURIES: RealisticCentury[] = [
  "600_1100",
  "1100_1300",
  "1300_1550",
  "1550_1800",
  "1800_1900",
  "20th_century",
  "21st_century",
];

const periodOf = (century: RealisticCentury) =>
  `eastern_europe_${century}` as RealisticPeriod;

const culturesOf = (period: RealisticPeriod) =>
  new Set(
    (["male", "female", "neutral"] as Gender[])
      .flatMap((gender) => realisticDataset[period][gender])
      .map((entry) => entry.culture)
  );

// The two oldest bands file names under a hand-written culture; from
// 1550 on this region's cells are filed by country code.
const BY_CODE: RealisticCentury[] = [
  "1550_1800",
  "1800_1900",
  "20th_century",
  "21st_century",
];

const serbianCulture = (century: RealisticCentury) =>
  BY_CODE.includes(century) ? "RS" : "serbia";

const albanianCulture = (century: RealisticCentury) =>
  BY_CODE.includes(century) ? "AL" : "albania";

/**
 * Albania starts at 1300, and that is measured, not assumed: the anchor finds
 * 3 people born in that territory before 1100 and 7 in 1100-1300, against 47
 * and 69 in the two bands after. The ethnonym itself is first recorded in
 * 1079, and what the record of that land holds in the earlier bands is
 * Byzantine, not Albanian. Same shape of decision as the Ottoman culture,
 * which this project starts at 1300 for the same kind of reason, and the
 * Byzantine fund is its own piece of work.
 */
const ALBANIAN_CENTURIES: RealisticCentury[] = CENTURIES.filter(
  (century) => century !== "600_1100" && century !== "1100_1300"
);

describe("Serbia and Albania across the column", () => {
  it("puts a Serbian culture in every band", () => {
    for (const century of CENTURIES) {
      const cultures = culturesOf(periodOf(century));
      expect(cultures.has(serbianCulture(century)), century).toBe(true);
    }
  });

  it("puts an Albanian culture in every band from 1300 on", () => {
    for (const century of ALBANIAN_CENTURIES) {
      const cultures = culturesOf(periodOf(century));
      expect(cultures.has(albanianCulture(century)), century).toBe(true);
    }
  });

  it("leaves Albania out of the two bands where its record does not exist", () => {
    for (const century of ["600_1100", "1100_1300"] as RealisticCentury[]) {
      expect(culturesOf(periodOf(century)).has("albania"), century).toBe(false);
    }
  });

  it("fills both genders in both, in every band", () => {
    for (const century of CENTURIES) {
      const period = periodOf(century);
      const pairs = [["serbian", serbianCulture(century)]] as [string, string][];
      if (ALBANIAN_CENTURIES.includes(century))
        pairs.push(["albanian", albanianCulture(century)]);
      for (const [label, culture] of pairs) {
        for (const gender of ["male", "female"] as Gender[]) {
          const pool = realisticDataset[period][gender].filter(
            (entry) => entry.culture === culture
          );
          expect(pool.length, `${period} ${label} ${gender}`).toBeGreaterThan(0);
        }
      }
    }
  });

  it("gives both countries their own surnames in the modern cells", () => {
    for (const country of ["RS", "AL"]) {
      expect(
        realisticSurnamesByCulture.eastern_europe[country]?.length ?? 0,
        country
      ).toBeGreaterThanOrEqual(50);
    }
  });

  it("keeps Serbian and Albanian surnames open to both genders", () => {
    // -ić and -a do not change for sons and daughters, unlike the Russian
    // -ov/-ova and the Bulgarian -ov/-ova next door. A rule copied from the
    // neighbours would invent Jovanovića.
    for (const [culture, surname] of [
      ["RS", "Jovanović"],
      ["RS", "Đorđević"],
      ["AL", "Hoxha"],
      ["AL", "Berisha"],
    ] as const) {
      expect(surnameGender(culture, surname), `${culture} ${surname}`).toBeUndefined();
    }
  });

  it("does not let Vojvodina put Hungarian and German names in the Serbian pool", () => {
    // The anchor is the modern country of birth, so people born in northern
    // Serbia in the 19th century arrive Hungarian and German — that land was
    // Hungarian until 1918. They belong in the cell, under their own flags,
    // not under RS: tagged RS they would draw a Serbian surname and generate
    // József Jovanović.
    const serbian = new Set(
      (["male", "female"] as Gender[])
        .flatMap((gender) => realisticDataset.eastern_europe_1800_1900[gender])
        .filter((entry) => entry.culture === "RS")
        .map((entry) => entry.name)
    );
    for (const foreign of [
      "József", "István", "Ferenc", "Károly", "János", "Sándor", "László",
      "Karl", "Franz", "Johann", "Josef", "Rudolf", "Otto", "Ludwig",
      "Erzsébet", "Margit", "Ilona", "Therese", "Josefine",
    ]) {
      expect(serbian.has(foreign), foreign).toBe(false);
    }
    // And the names the same count found and kept are Serbian.
    for (const own of ["Milan", "Jovan", "Dušan", "Stefan", "Milica"]) {
      expect(serbian.has(own), own).toBe(true);
    }
  });

  it("draws a Serbian surname for a Serbian given name far more often than chance", () => {
    // Not always, and that is the engine's own decision, not a gap here:
    // SAME_CULTURE_SURNAME_CHANCE is 0.7, because strict pairing reads as
    // more authentic but some countries contribute only ten surnames and a
    // GM tool wants variety. So the property to hold is the rate, not every
    // single draw — and the rate has to be far above what the cell's
    // thirteen countries would give by chance.
    const serbianGiven = new Set(
      realisticDataset.eastern_europe_1800_1900.male
        .filter((entry) => entry.culture === "RS")
        .map((entry) => entry.name)
    );
    const serbianSurnames = new Set(
      realisticPeriodSurnames.eastern_europe_1800_1900!.RS
    );

    const names = generateNames({
      setting: "realistic",
      gender: "male",
      count: 3000,
      region: "eastern_europe",
      century: "1800_1900",
    });

    // Counted only over the names no other country in the cell carries.
    // Sharing is the normal state here — 256 of the cell's 641 men's names
    // sit in more than one pool, Ivan in nine of them — and a drawn "Ivan"
    // may be the Russian one, whose surname is Russian by design. Including
    // those measures the overlap, not the pairing: it reads 0.42.
    const shared = new Set(
      (["male", "female"] as Gender[])
        .flatMap((gender) => realisticDataset.eastern_europe_1800_1900[gender])
        .filter((entry) => entry.culture !== "RS" && serbianGiven.has(entry.name))
        .map((entry) => entry.name)
    );
    const serbian = names
      .map((name) => name.split(" "))
      .filter(([given]) => serbianGiven.has(given) && !shared.has(given));

    // 3000 draws, not a few hundred: at 600 the Serbian-only names number
    // about two dozen and the rate ranged 0.44 to 1.00 over twenty trials,
    // which fails a threshold at random. At 3000 it stayed inside
    // 0.589-0.793, so 0.5 holds with room.
    //
    // The sample guard is 30, and the number has now been moved twice for
    // the same reason: it only has to say the rate was measured on more than
    // a handful, so putting it anywhere near the distribution turns it into a
    // coin toss paid for in CI minutes. It was 50 until v0.13.0 (twenty
    // trials ran 49 to 77, so it went red about one run in twenty) and 40
    // until v0.25.0, where CI drew 37 on a branch that does not touch this
    // cell. Sixty trials measured afterwards ran 43 to 80, median 59, which
    // puts 40 just outside the tail rather than clear of it. The sample is
    // bounded above by the data, not by the draw count: generateNames
    // deduplicates, and 31 Serbian-only given names against this cell's
    // surnames plateau near 60 distinct pairs however many draws are asked
    // for. The rate itself is the test, and it held 0.638-0.818.
    expect(serbian.length).toBeGreaterThan(30);
    const own = serbian.filter(([, ...rest]) => serbianSurnames.has(rest.join(" ")));
    expect(own.length / serbian.length).toBeGreaterThan(0.5);
  });
});
