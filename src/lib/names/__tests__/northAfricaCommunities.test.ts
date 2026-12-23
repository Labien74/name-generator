import { describe, expect, it } from "vitest";
import type { Gender, RealisticPeriod } from "../types";
import { generateNames } from "../generateNames";
import { realisticDataset } from "../datasets/realistic";
import { realisticSurnamesByCulture } from "../datasets/realisticSurnames";
import { realisticPeriodSurnames } from "../datasets/realisticPeriodSurnames";
import {
  COMMUNITY_SHARE,
  isCommunityName,
  isCommunitySurname,
} from "../datasets/communities";

/**
 * Европейцы, османские чиновники и еврейские общины Ливии, Алжира, Марокко,
 * Туниса и Палестины вместе — не больше 30% имён и фамилий страны. До v0.46.0
 * в Ливии XIX века чужими были все девять фамилий, а женских имён у Ливии и
 * Марокко не было вовсе.
 */
const COUNTRIES = ["LY", "DZ", "MA", "TN", "PS"];
const GENDERS: Gender[] = ["male", "female"];
const NINETEENTH: RealisticPeriod = "mena_1800_1900";
const PERIODS: RealisticPeriod[] = [
  NINETEENTH,
  "mena_20th_century",
  "mena_21st_century",
];

const namesOf = (period: RealisticPeriod, gender: Gender, country: string) =>
  realisticDataset[period][gender]
    .filter((entry) => entry.culture === country)
    .map((entry) => entry.name);

describe("чужие общины в Северной Африке и Палестине", () => {
  it("различает своё и чужое", () => {
    expect(isCommunityName("LY", "Recep")).toBe(true);
    expect(isCommunityName("LY", "Bashir")).toBe(false);
    expect(isCommunityName("DZ", "Théogène")).toBe(true);
    expect(isCommunityName("DZ", "Arezki")).toBe(false);
    expect(isCommunityName("PS", "Menashe")).toBe(true);
    // Арабы-христиане свои.
    expect(isCommunityName("PS", "Boutros")).toBe(false);
    expect(isCommunitySurname("LY", "Koloğlu")).toBe(true);
    expect(isCommunitySurname("LY", "al-Mukhtar")).toBe(false);
    expect(isCommunitySurname("DZ", "Colombani")).toBe(true);
    expect(isCommunitySurname("DZ", "Boumerdassi")).toBe(false);
    expect(isCommunitySurname("MA", "Benchimol")).toBe(true);
    expect(isCommunitySurname("TN", "Scalesi")).toBe(true);
    expect(isCommunitySurname("PS", "Yellin")).toBe(true);
    expect(isCommunitySurname("PS", "Canaan")).toBe(false);
    // Правило не выходит за пять стран.
    expect(isCommunityName("EG", "Zion")).toBe(false);
    expect(isCommunitySurname("IL", "Yellin")).toBe(false);
  });

  it("не больше 30% имён, и местных имён хватает на стол", () => {
    for (const period of PERIODS)
      for (const gender of GENDERS)
        for (const country of COUNTRIES) {
          const label = `${period} ${country} ${gender}`;
          const names = namesOf(period, gender, country);
          const foreign = names.filter((name) => isCommunityName(country, name));
          expect(names.length - foreign.length, label).toBeGreaterThanOrEqual(30);
          expect(foreign.length / names.length, label).toBeLessThanOrEqual(
            COMMUNITY_SHARE
          );
          expect(new Set(names).size, label).toBe(names.length);
        }
  });

  it("не больше 30% фамилий, и местных хватает", () => {
    for (const pool of [
      realisticSurnamesByCulture.mena,
      realisticPeriodSurnames[NINETEENTH]!,
    ])
      for (const country of COUNTRIES) {
        const foreign = pool[country].filter((s) => isCommunitySurname(country, s));
        expect(foreign.length / pool[country].length, country).toBeLessThanOrEqual(
          COMMUNITY_SHARE
        );
        expect(pool[country].length - foreign.length, country).toBeGreaterThan(60);
        expect(new Set(pool[country]).size, country).toBe(pool[country].length);
      }
  });

  it("общины остались, а местное слышно", () => {
    expect(namesOf(NINETEENTH, "male", "LY")).toEqual(
      expect.arrayContaining(["Ramadan", "Idris", "Zion"])
    );
    expect(namesOf(NINETEENTH, "female", "MA")).toEqual(
      expect.arrayContaining(["Khnata", "Mririda", "Fatima"])
    );
    const surnames = realisticPeriodSurnames[NINETEENTH]!;
    expect(surnames.LY).toEqual(expect.arrayContaining(["al-Mukhtar", "Karamanli"]));
    expect(surnames.DZ).toEqual(expect.arrayContaining(["Bencheneb", "Aboulker"]));
    expect(surnames.PS).toEqual(expect.arrayContaining(["al-Sakakini", "Navon"]));
    expect(realisticSurnamesByCulture.mena.MA).not.toContain("Morocco");
  });

  it("ливийка и марокканка XIX века получают имена своей страны", () => {
    for (const [country, code] of [["libya", "LY"], ["morocco", "MA"]] as const) {
      const own = new Set(namesOf(NINETEENTH, "female", code));
      const made = generateNames({
        setting: "realistic",
        region: "mena",
        century: "1800_1900",
        country,
        gender: "female",
        count: 20,
      });
      expect(made).toHaveLength(20);
      for (const name of made)
        expect([...own].some((word) => name.startsWith(word)), name).toBe(true);
    }
  });
});
