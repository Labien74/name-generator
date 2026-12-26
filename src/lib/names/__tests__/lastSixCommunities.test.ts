import { describe, expect, it } from "vitest";
import type { Gender, RealisticPeriod, RealisticRegion } from "../types";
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
 * Последние шесть стран правила 30%: Финляндия, Мальта, Уругвай, Парагвай,
 * Пакистан, Египет. До v0.47.0 у финнов XIX века две фамилии из трёх были
 * шведскими, а у Пакистана не было ни одного имени XX века.
 */
const COUNTRIES: [string, RealisticRegion][] = [
  ["FI", "northern_europe"],
  ["MT", "western_europe"],
  ["UY", "latin_america"],
  ["PY", "latin_america"],
  ["PK", "india"],
  ["EG", "mena"],
];
const GENDERS: Gender[] = ["male", "female"];
const CENTURIES = ["1800_1900", "20th_century", "21st_century"] as const;

const periodOf = (region: RealisticRegion, century: string) =>
  `${region}_${century}` as RealisticPeriod;

const namesOf = (period: RealisticPeriod, gender: Gender, country: string) =>
  realisticDataset[period][gender]
    .filter((entry) => entry.culture === country)
    .map((entry) => entry.name);

describe("чужие общины в последних шести странах", () => {
  it("различает своё и чужое", () => {
    expect(isCommunityName("FI", "Gustaf")).toBe(true);
    expect(isCommunityName("FI", "Kustaa")).toBe(false);
    expect(isCommunitySurname("FI", "Lindberg")).toBe(true);
    expect(isCommunitySurname("FI", "Korhonen")).toBe(false);
    expect(isCommunitySurname("MT", "Strickland")).toBe(true);
    // Сицилийские фамилии на Мальте свои.
    expect(isCommunitySurname("MT", "Camilleri")).toBe(false);
    expect(isCommunitySurname("UY", "Pittaluga")).toBe(true);
    // Баски и каталонцы приехали из Испании, как и остальные.
    expect(isCommunitySurname("UY", "Arocena")).toBe(false);
    expect(isCommunityName("PY", "János")).toBe(true);
    expect(isCommunitySurname("PY", "Schaerer")).toBe(true);
    expect(isCommunitySurname("PY", "Estigarribia")).toBe(false);
    expect(isCommunityName("PK", "Mangharam")).toBe(true);
    expect(isCommunitySurname("PK", "Advani")).toBe(true);
    expect(isCommunitySurname("PK", "Bhutto")).toBe(false);
    expect(isCommunitySurname("EG", "Ungaretti")).toBe(true);
    // Копты и осевшие сирийцы свои.
    expect(isCommunityName("EG", "Boutros")).toBe(false);
    expect(isCommunitySurname("EG", "Wissa")).toBe(false);
    // Правило не выходит за шесть стран.
    expect(isCommunityName("SE", "Gustaf")).toBe(false);
    expect(isCommunitySurname("IN", "Advani")).toBe(false);
    expect(isCommunitySurname("AR", "Pittaluga")).toBe(false);
  });

  it("на Мальте английское имя чужое в XIX веке и своё сегодня", () => {
    expect(isCommunityName("MT", "Joseph", { nineteenth: true })).toBe(true);
    expect(isCommunityName("MT", "Joseph")).toBe(false);
    expect(isCommunityName("MT", "Giuseppe", { nineteenth: true })).toBe(false);
  });

  it("не больше 30% имён, и местных имён хватает на стол", () => {
    for (const century of CENTURIES)
      for (const gender of GENDERS)
        for (const [country, region] of COUNTRIES) {
          const label = `${century} ${country} ${gender}`;
          const names = namesOf(periodOf(region, century), gender, country);
          const foreign = names.filter((name) =>
            isCommunityName(country, name, { nineteenth: century === "1800_1900" })
          );
          expect(names.length - foreign.length, label).toBeGreaterThanOrEqual(30);
          expect(foreign.length / names.length, label).toBeLessThanOrEqual(
            COMMUNITY_SHARE
          );
          expect(new Set(names).size, label).toBe(names.length);
        }
  });

  it("не больше 30% фамилий, и местных хватает", () => {
    for (const century of CENTURIES)
      for (const [country, region] of COUNTRIES) {
        const label = `${century} ${country}`;
        // Век без своего списка фамилий берёт современный.
        const pool =
          realisticPeriodSurnames[periodOf(region, century)]?.[country] ??
          realisticSurnamesByCulture[region][country];
        const foreign = pool.filter((s) => isCommunitySurname(country, s));
        expect(foreign.length / pool.length, label).toBeLessThanOrEqual(COMMUNITY_SHARE);
        expect(pool.length - foreign.length, label).toBeGreaterThan(60);
        expect(new Set(pool).size, label).toBe(pool.length);
      }
  });

  it("общины остались, а местное слышно", () => {
    const c19 = "1800_1900";
    expect(namesOf(periodOf("northern_europe", c19), "male", "FI")).toEqual(
      expect.arrayContaining(["Taavetti", "Iivari", "Johan"])
    );
    expect(namesOf(periodOf("western_europe", c19), "female", "MT")).toEqual(
      expect.arrayContaining(["Karmni", "Ċettina", "Mabel"])
    );
    const surnames = (region: RealisticRegion, country: string) =>
      realisticPeriodSurnames[periodOf(region, c19)]![country];
    expect(surnames("northern_europe", "FI")).toEqual(
      expect.arrayContaining(["Snellman", "Kivi"])
    );
    expect(surnames("latin_america", "UY")).toEqual(
      expect.arrayContaining(["Artigas", "Capurro"])
    );
    expect(surnames("india", "PK")).toEqual(expect.arrayContaining(["Singh", "Talpur"]));
    expect(surnames("mena", "EG")).toEqual(expect.arrayContaining(["Abaza", "Adès"]));
  });

  it("испорченные записи источника не выходят наружу", () => {
    for (const [country, region] of COUNTRIES)
      for (const century of CENTURIES) {
        const period = periodOf(region, century);
        const words = [
          ...GENDERS.flatMap((gender) => namesOf(period, gender, country)),
          ...(realisticPeriodSurnames[period]?.[country] ?? []),
          ...(realisticSurnamesByCulture[region][country] ?? []),
        ];
        for (const word of ["pirobo hp", "makarona", "Al dawod", "khashba", "Ismahan Black"])
          expect(words, `${country} ${century}`).not.toContain(word);
      }
  });

  it("испанское оскорбление убрано у всей Латинской Америки", () => {
    for (const century of CENTURIES) {
      const period = periodOf("latin_america", century);
      for (const gender of ["male", "female", "neutral"] as const)
        expect(realisticDataset[period][gender].map(({ name }) => name), period).not.toContain("pirobo hp");
    }
  });

  it("пакистанцы XX века получают имена своей страны", () => {
    for (const gender of GENDERS) {
      const own = new Set(namesOf("india_20th_century", gender, "PK"));
      const made = generateNames({
        setting: "realistic",
        region: "india",
        century: "20th_century",
        country: "pakistan",
        gender,
        count: 20,
      });
      expect(made).toHaveLength(20);
      for (const name of made)
        expect([...own].some((word) => name.startsWith(word)), name).toBe(true);
    }
  });
});
