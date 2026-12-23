import { describe, expect, it } from "vitest";
import type { Gender, RealisticPeriod } from "../types";
import { realisticDataset } from "../datasets/realistic";
import { realisticSurnamesByCulture } from "../datasets/realisticSurnames";
import { realisticPeriodSurnames } from "../datasets/realisticPeriodSurnames";
import {
  COMMUNITY_SHARE,
  isAfricanCommunityName,
  isCommunitySurname,
} from "../datasets/communities";

/**
 * Буры, англичане, миссионерские и торговые семьи Африки вместе — не больше
 * 30% имён и фамилий страны. До v0.45.0 у ЮАР XIX века местным не было ни
 * одного имени, а из современных фамилий — 7%.
 */
const GENDERS: Gender[] = ["male", "female"];
const NINETEENTH: RealisticPeriod = "subsaharan_africa_1800_1900";
const CELLS: [RealisticPeriod, string[]][] = [
  [NINETEENTH, ["GH", "NG", "SN", "ZA"]],
  ["subsaharan_africa_20th_century", ["ZA", "ZW", "NG", "GH", "SN"]],
  ["subsaharan_africa_21st_century", ["ZA", "ZW", "NG", "GH", "SN"]],
];

const namesOf = (period: RealisticPeriod, gender: Gender, country: string) =>
  realisticDataset[period][gender]
    .filter((entry) => entry.culture === country)
    .map((entry) => entry.name);

describe("чужие общины в Африке", () => {
  it("различает своё и чужое", () => {
    for (const nineteenth of [true, false]) {
      expect(isAfricanCommunityName("ZA", "Pieter", nineteenth)).toBe(true);
      expect(isAfricanCommunityName("ZA", "Sipho", nineteenth)).toBe(false);
      expect(isAfricanCommunityName("KE", "John", nineteenth)).toBe(false);
      expect(isAfricanCommunityName("ET", "Menelik", nineteenth)).toBe(false);
    }
    // В XIX веке христианское имя — примета миссии, сегодня — общее имя.
    expect(isAfricanCommunityName("NG", "John", true)).toBe(true);
    expect(isAfricanCommunityName("NG", "John", false)).toBe(false);
    expect(isAfricanCommunityName("ZA", "John", false)).toBe(false);
    expect(isCommunitySurname("ZA", "Botha")).toBe(true);
    expect(isCommunitySurname("ZA", "Naidoo")).toBe(true);
    expect(isCommunitySurname("ZA", "Dlamini")).toBe(false);
    expect(isCommunitySurname("ZW", "Moyo")).toBe(false);
    expect(isCommunitySurname("ZW", "Smith")).toBe(true);
    expect(isCommunitySurname("GH", "Christaller")).toBe(true);
    expect(isCommunitySurname("GH", "Casely-Hayford")).toBe(false);
  });

  it("не больше 30% имён, и местных имён хватает на стол", () => {
    for (const [period, countries] of CELLS)
      for (const gender of GENDERS)
        for (const country of countries) {
          const label = `${period} ${country} ${gender}`;
          const names = namesOf(period, gender, country);
          const foreign = names.filter((name) =>
            isAfricanCommunityName(country, name, period === NINETEENTH)
          );
          expect(foreign.length / names.length, label).toBeLessThanOrEqual(
            COMMUNITY_SHARE
          );
          expect(names.length - foreign.length, label).toBeGreaterThanOrEqual(40);
          expect(new Set(names).size, label).toBe(names.length);
        }
  });

  it("не больше 30% фамилий, и местных хватает", () => {
    const pools = [
      realisticSurnamesByCulture.subsaharan_africa,
      realisticPeriodSurnames[NINETEENTH]!,
    ];
    for (const [index, pool] of pools.entries())
      for (const country of ["ZA", "NG", "GH", "SN", ...(index ? [] : ["ZW"])]) {
        const foreign = pool[country].filter((s) => isCommunitySurname(country, s));
        expect(foreign.length / pool[country].length, country).toBeLessThanOrEqual(
          COMMUNITY_SHARE
        );
        expect(pool[country].length - foreign.length, country).toBeGreaterThan(60);
      }
  });

  it("у каждой страны слышны её языки", () => {
    expect(namesOf(NINETEENTH, "male", "ZA")).toEqual(
      expect.arrayContaining(["Cetshwayo", "Moshoeshoe", "Themba", "Johannes"])
    );
    expect(namesOf(NINETEENTH, "female", "SN")).toEqual(
      expect.arrayContaining(["Fatou", "Coumba", "Ndate"])
    );
    expect(namesOf("subsaharan_africa_21st_century", "male", "ZW")).toEqual(
      expect.arrayContaining(["Tawanda", "Nqobizitha"])
    );
    expect(realisticSurnamesByCulture.subsaharan_africa.ZA).toEqual(
      expect.arrayContaining(["Mkhize", "Baloyi", "Botha", "Smith"])
    );
  });
});
