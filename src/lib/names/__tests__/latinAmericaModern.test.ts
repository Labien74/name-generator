import { describe, expect, it } from "vitest";
import { generateNamesWithOrigin, hasRealisticPeriod, realisticNameCount } from "../generateNames";
import { countriesByRegion, FEW_NAMES } from "../datasets/countries";
import { realisticDataset } from "../datasets/realistic";
import { realisticSurnamesByCulture } from "../datasets/realisticSurnames";

/** Обе современные ячейки Латинской Америки: пятнадцать стран, посчитанных по Wikidata. */
const COUNTRIES = countriesByRegion.latin_america.filter(
  ({ id }) => id !== "aztec" && id !== "inca"
);
const CENTURIES = ["20th_century", "21st_century"] as const;
const GENDERS = ["male", "female"] as const;

/** Без ударений, но ñ — отдельная буква. */
const plain = (word: string) =>
  word.replace(/ñ/g, "\u0001").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();

describe("Латинская Америка, XX и XXI век", () => {
  it("каждая страна горит в обоих веках и ни одна не помечена «few names»", () => {
    expect(COUNTRIES).toHaveLength(15);
    for (const century of CENTURIES) {
      for (const gender of GENDERS) {
        for (const { id } of COUNTRIES) {
          expect(hasRealisticPeriod("latin_america", century, gender, id), `${id} ${century}`).toBe(true);
          expect(
            realisticNameCount("latin_america", century, gender, id),
            `${id} ${century} ${gender}`
          ).toBeGreaterThanOrEqual(FEW_NAMES);
        }
      }
    }
  });

  it("ни одно имя не осталось без страны", () => {
    for (const century of CENTURIES) {
      for (const gender of GENDERS) {
        for (const { name, culture } of realisticDataset[`latin_america_${century}`][gender]) {
          expect(culture, name).toMatch(/^[A-Z]{2}$/);
        }
      }
    }
  });

  it("ни одна страна не перевешивает ячейку", () => {
    for (const century of CENTURIES) {
      for (const gender of GENDERS) {
        const pool = realisticDataset[`latin_america_${century}`][gender];
        const sizes = new Map<string, number>();
        for (const { culture } of pool) sizes.set(culture!, (sizes.get(culture!) ?? 0) + 1);
        expect(Math.max(...sizes.values()) / pool.length).toBeLessThan(0.12);
      }
    }
  });

  it("у страны нет двух написаний одного имени", () => {
    for (const century of CENTURIES) {
      for (const gender of GENDERS) {
        const seen = new Set<string>();
        for (const { name, culture } of realisticDataset[`latin_america_${century}`][gender]) {
          const key = `${culture}/${plain(name)}`;
          expect(seen.has(key), `${century} ${key}`).toBe(false);
          seen.add(key);
        }
      }
    }
  });

  it("исправляет три имени, которые импорт потерял по дороге", () => {
    const pool = realisticDataset.latin_america_21st_century.male;
    for (const [culture, broken, whole] of [
      ["BO", "Ferndo", "Fernando"],
      ["BR", "Berrdo", "Bernardo"],
      ["MX", "Leordo", "Leonardo"],
    ]) {
      expect(pool.some(({ name }) => name === broken), broken).toBe(false);
      expect(pool.some((e) => e.name === whole && e.culture === culture), whole).toBe(true);
    }
  });

  it("у каждой страны свои фамилии, и бразильские приписки — не фамилии", () => {
    const own = realisticSurnamesByCulture.latin_america;
    for (const { id, cultures } of COUNTRIES) {
      expect(own[cultures[0]]?.length ?? 0, id).toBeGreaterThanOrEqual(140);
      expect(new Set(own[cultures[0]].map(plain)).size, id).toBe(own[cultures[0]].length);
    }
    expect(own.BO).toContain("Mamani");
    expect(own.PR).toContain("Irizarry");
    for (const suffix of ["Neto", "Filho", "Júnior"]) expect(own.BR).not.toContain(suffix);
  });

  it("пуэрториканец получает пуэрто-риканскую фамилию", () => {
    const own = realisticSurnamesByCulture.latin_america.PR;
    for (const { name, origin } of generateNamesWithOrigin({
      setting: "realistic", gender: "any", count: 40,
      region: "latin_america", country: "puerto_rico", century: "20th_century",
    })) {
      expect(origin).toEqual({ period: "latin_america_20th_century", culture: "PR" });
      expect(own.some((surname) => name.endsWith(` ${surname}`)), name).toBe(true);
    }
  });
});

describe("Австрия 1550–1800", () => {
  // До v0.48.0 она брала список Германии вместе с протестантскими Traugott и
  // Ehrenfried. Теперь у неё свой подсчёт.
  it("отвечает своими именами, а не немецким списком", () => {
    const pool = realisticDataset.western_europe_1550_1800;
    const of = (gender: "male" | "female", code: string) =>
      pool[gender].filter(({ culture }) => culture === code).map(({ name }) => name);
    expect(of("male", "AT")).toEqual(expect.arrayContaining(["Leopold", "Alois"]));
    expect(of("male", "AT")).not.toContain("Traugott");
    expect(of("female", "AT")).toEqual(expect.arrayContaining(["Josepha", "Theresia"]));
    expect(hasRealisticPeriod("western_europe", "1550_1800", "any", "austria")).toBe(true);
  });
});
