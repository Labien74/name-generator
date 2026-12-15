import { describe, it, expect } from "vitest";
import { generateNames } from "../generateNames";
import { realisticDataset } from "../datasets/realistic";
import { realisticPeriodSurnames } from "../datasets/realisticPeriodSurnames";
import { realisticBynames } from "../datasets/realisticBynames";
import { surnameGender } from "../datasets/surnameGender";
import type { Gender, RealisticCentury, RealisticPeriod } from "../types";

/**
 * Byzantium, as a culture inside eastern Europe rather than a region.
 *
 * The decision not to give it a region of its own is recorded in ROADMAP:
 * `mena` is built on a religious filter that threw the Byzantines out in
 * v0.9.0, while `eastern_europe` has no such filter and already carries the
 * hand-written cultures `serbia` and `albania`. So this is the same shape of
 * work as Albania in v0.12.0 — three culture entries plus a pool of houses —
 * and not seven cells.
 */
const BANDS: RealisticCentury[] = ["600_1100", "1100_1300", "1300_1550"];

const periodOf = (century: RealisticCentury) =>
  `eastern_europe_${century}` as RealisticPeriod;

const given = (period: RealisticPeriod, gender: Gender) =>
  realisticDataset[period][gender]
    .filter((entry) => entry.culture === "byzantium")
    .map((entry) => entry.name);

const houses = (period: RealisticPeriod) =>
  realisticPeriodSurnames[period]?.byzantium ?? [];

const housesOfGender = (period: RealisticPeriod, gender: Gender) =>
  houses(period).filter((house) => surnameGender("byzantium", house) === gender);

/** Given names no other culture of the same cell carries, so a drawn name can be attributed. */
const onlyByzantine = (period: RealisticPeriod, gender: Gender) => {
  const mine = new Set(given(period, gender));
  for (const entry of realisticDataset[period][gender]) {
    if (entry.culture !== "byzantium") mine.delete(entry.name);
  }
  return mine;
};

describe("Byzantium as a culture of eastern Europe", () => {
  it("fills the three bands the empire's own records cover", () => {
    for (const century of BANDS) {
      for (const gender of ["male", "female"] as Gender[]) {
        expect(given(periodOf(century), gender).length, `${century} ${gender}`)
          .toBeGreaterThan(0);
      }
    }
  });

  it("leaves 1550-1800 alone, where the empire no longer exists", () => {
    // The anchor finds 4 people in that band, and what stands on that ground
    // by then is the Ottoman empire, which the `ottoman` culture already
    // carries. A band with no records is not invented — the same rule that
    // keeps Albania out of 600-1100 and the steppe out of everything
    // before 1550.
    const cultures = new Set(
      (["male", "female", "neutral"] as Gender[])
        .flatMap((gender) => realisticDataset.eastern_europe_1550_1800[gender])
        .map((entry) => entry.culture)
    );
    expect(cultures.has("byzantium")).toBe(false);
  });

  it("adds no region and no period of its own", () => {
    const periods = Object.keys(realisticDataset) as RealisticPeriod[];
    expect(periods.filter((period) => period.includes("byzantium"))).toEqual([]);

    // And it lives nowhere but in those three eastern cells.
    const carrying = periods.filter((period) =>
      (["male", "female", "neutral"] as Gender[]).some((gender) =>
        realisticDataset[period][gender].some((e) => e.culture === "byzantium")
      )
    );
    expect(carrying.sort()).toEqual(BANDS.map(periodOf).sort());
  });

  it("gives every band a pool of houses rather than a byname rule", () => {
    // A house name is inherited and is not built from a father, so it behaves
    // as a surname — the same call made for the Albanian princely houses in
    // v0.12.0. These three periods are byname periods, so without a pool here
    // the culture would fall through to a modern regional surname, which is
    // what the guardrail in generateNames.realistic.test.ts checks.
    for (const century of BANDS) {
      const period = periodOf(century);
      expect(houses(period).length, century).toBeGreaterThanOrEqual(10);
      expect(realisticBynames[period]?.byzantium, century).toBeUndefined();
    }
  });

  it("keeps the inherited houses of each band distinct", () => {
    // Komnenos belongs to all three, Phokas and Skleros only to the first,
    // Palaiologos and Sphrantzes only to the last. One shared pool would put
    // a Palaiologos at the court of Basil II.
    const [early, high, late] = BANDS.map((century) => new Set(houses(periodOf(century))));
    expect(early.has("Phokas")).toBe(true);
    expect(late.has("Phokas")).toBe(false);
    expect(early.has("Palaiologos")).toBe(false);
    expect(late.has("Palaiologos")).toBe(true);
    expect(high.has("Komnenos")).toBe(true);
  });

  it("marks the feminine house forms, which are listed rather than derived", () => {
    // Byzantine house names agree with their bearer, and the agreement is
    // irregular: Komnenos gives Komnene but Palaiologos gives Palaiologina,
    // and Doukas gives Doukaina. No one rule produces all three, so a derived
    // form would invent words — the same reason the Arabic epithets are left
    // invariant in surnameGender.ts. The forms are typed in, and the gender
    // rule only has to tell them apart.
    for (const [masculine, feminine] of [
      ["Komnenos", "Komnene"],
      ["Doukas", "Doukaina"],
      ["Palaiologos", "Palaiologina"],
      ["Kantakouzenos", "Kantakouzene"],
    ] as const) {
      expect(surnameGender("byzantium", masculine), masculine).toBe("male");
      expect(surnameGender("byzantium", feminine), feminine).toBe("female");
    }

    // Nothing in the pools is left invariant, and both sexes have enough to
    // draw from in every band.
    for (const century of BANDS) {
      const period = periodOf(century);
      for (const house of houses(period)) {
        expect(surnameGender("byzantium", house), `${century} ${house}`).toBeDefined();
      }
      expect(housesOfGender(period, "male").length, century).toBeGreaterThanOrEqual(10);
      expect(housesOfGender(period, "female").length, century).toBeGreaterThanOrEqual(5);
    }
  });

  // Двадцать секунд вместо пяти по умолчанию: тест берёт 2000 имён на каждую
  // из трёх полос, то есть 6000 выборок, и это намеренно — несогласование рода
  // у дома редкое, на малой выборке оно не ловится. Своим ходом тест идёт
  // около 2,6 с, но в общем прогоне 36 файлов параллельно делят процессор, и
  // он случайно перебирал пятисекундный лимит. Уменьшать выборку нельзя:
  // проверка держится на её размере.
  it("never gives a Byzantine woman a man's house", () => {
    for (const century of BANDS) {
      const period = periodOf(century);
      const mine = onlyByzantine(period, "female");
      const masculine = new Set(housesOfGender(period, "male"));

      const drawn = generateNames({
        setting: "realistic",
        gender: "female",
        count: 2000,
        region: "eastern_europe",
        century,
      })
        .map((name) => name.split(" "))
        .filter(([first]) => mine.has(first));

      expect(drawn.length, `${century} drew no Byzantine women`).toBeGreaterThan(20);
      for (const [first, ...rest] of drawn) {
        expect(masculine.has(rest.join(" ")), `${first} ${rest.join(" ")}`).toBe(false);
      }
    }
  }, 20_000);

  it("keeps the houses away from the cultures that build a byname", () => {
    // Adding a surname pool to 600-1100 and 1100-1300, which had none at all,
    // changes what `surnamePoolFor` would hand out in those two cells — the
    // wide pool there is now the Byzantine houses and nothing else. It must
    // not reach the cultures that were already in them, and it does not,
    // because every one of those has a byname rule and the byname wins before
    // the pool is ever consulted. This is the test that catches it if that
    // stops being true.
    //
    // The claim is scoped to byname cultures on purpose. Poland, Bohemia,
    // Hungary and Albania draw from the surname pool of 1300-1550, and that
    // pool is shared across the cell by design: SAME_CULTURE_SURNAME_CHANCE
    // is 0.7, so three draws in ten come from the whole cell. An Albanian
    // has been able to draw a Hungarian surname there since v0.12.0, and a
    // Byzantine house is now in the same bag.
    for (const century of BANDS) {
      const period = periodOf(century);
      const byzantine = new Set(houses(period));
      const bynameCultures = new Set(
        Object.keys(realisticBynames[period] ?? {}).filter((c) => c !== "byzantium")
      );

      // Given names of a byname culture and of no other culture in the cell,
      // so a drawn name can be attributed to one.
      const theirs = new Set<string>();
      const shared = new Set<string>();
      for (const gender of ["male", "female"] as Gender[]) {
        for (const entry of realisticDataset[period][gender]) {
          if (entry.culture && bynameCultures.has(entry.culture)) theirs.add(entry.name);
          else shared.add(entry.name);
        }
      }

      const drawn = generateNames({
        setting: "realistic",
        gender: "male",
        count: 2000,
        region: "eastern_europe",
        century,
      })
        .map((name) => name.split(" "))
        .filter(([first]) => theirs.has(first) && !shared.has(first));

      expect(drawn.length, `${century} drew nobody with a byname`).toBeGreaterThan(100);
      for (const [first, ...rest] of drawn) {
        expect(byzantine.has(rest.join(" ")), `${first} ${rest.join(" ")}`).toBe(false);
      }
    }
  });
});
