import { describe, it, expect } from "vitest";
import { realisticDataset } from "../datasets/realistic";
import {
  realisticSurnames,
  realisticSurnamesByCulture,
} from "../datasets/realisticSurnames";
import { realisticPeriodSurnames } from "../datasets/realisticPeriodSurnames";
import importedSurnames from "../data-import/imported-surnames.json";
import type { Gender, RealisticPeriod, RealisticRegion } from "../types";

/**
 * Every name this generator can produce is written in the Latin alphabet.
 *
 * Not a style preference — it is what makes the output usable at a table.
 * A GM reads the name aloud to the players, and the project already decided
 * the same question in the other direction twice: the Chinese pool drops its
 * pinyin tone marks so the two halves of a name agree, and the Byzantine
 * houses are romanised (Komnenos, not Κομνηνός) rather than given in Greek.
 * A Cyrillic or Greek fragment in a Latin name is not a transliteration
 * choice, it is a half-imported record.
 *
 * This holds the whole fund, not the countries whose records once went wrong,
 * so the next source that ships two unconverted rows fails here instead of
 * shipping. See the pair below for the one that did.
 */
const NON_LATIN = /[^\u0000-ɏ̀-ͯḀ-ỿ’]/u;

const offenders = (names: Iterable<[string, string]>) =>
  [...names].filter(([, name]) => NON_LATIN.test(name));

describe("the whole fund is written in Latin letters", () => {
  it("holds no non-Latin given name in any cell of any setting", () => {
    const found: [string, string][] = [];
    for (const [period, cell] of Object.entries(realisticDataset)) {
      for (const gender of ["male", "female", "neutral"] as Gender[]) {
        for (const entry of cell[gender]) {
          found.push([`${period}/${gender}/${entry.culture}`, entry.name]);
        }
      }
    }
    expect(found.length).toBeGreaterThan(5000);
    expect(offenders(found)).toEqual([]);
  });

  it("holds no non-Latin surname, in the flat pools or by culture", () => {
    const found: [string, string][] = [];
    for (const [region, list] of Object.entries(realisticSurnames)) {
      for (const surname of list) found.push([region, surname]);
    }
    for (const [region, byCulture] of Object.entries(
      realisticSurnamesByCulture
    )) {
      for (const [culture, list] of Object.entries(byCulture)) {
        for (const surname of list) found.push([`${region}/${culture}`, surname]);
      }
    }
    expect(offenders(found)).toEqual([]);
  });

  it("holds no non-Latin period surname either", () => {
    const found: [string, string][] = [];
    for (const [period, byCulture] of Object.entries(realisticPeriodSurnames)) {
      for (const [culture, list] of Object.entries(byCulture ?? {})) {
        for (const surname of list) found.push([`${period}/${culture}`, surname]);
      }
    }
    expect(offenders(found)).toEqual([]);
  });
});

/**
 * The two records that failed the rule, and the shape of the correction.
 *
 * Kazakhstan's slice of the CC0 surname count holds 33 names, and two of them
 * were never converted from Cyrillic: «Серик» and «Серикбай». They are not
 * strays — the same slice already carries Amangeldy, Bolat, Marat and Murat,
 * the modern Kazakh practice of taking the father's given name as a surname
 * with no suffix. Those four arrived in Latin letters and these two did not.
 *
 * So the fix is transliteration, not deletion: dropping them would lose two
 * real surnames out of a fund of 33.
 */
describe("the two Kazakh records that arrived in Cyrillic", () => {
  const kz = () => realisticSurnamesByCulture.central_asia.KZ ?? [];

  it("carries both in Latin letters", () => {
    expect(kz()).toContain("Serik");
    expect(kz()).toContain("Serikbai");
  });

  it("drops neither: every counted name arrives, two of them converted", () => {
    const inSource = (
      importedSurnames as Record<string, { country: string; name: string }[]>
    ).central_asia
      .filter((entry) => entry.country === "KZ")
      .map((entry) => entry.name);
    expect(inSource).toHaveLength(33);

    // The pool is larger than the count — 56 against 33 — because Kazakhstan
    // inherited the Soviet -ov/-ova pair and the feminine halves are derived
    // (surnameGender.ts, SOVIET_CENTRAL_ASIA). So the claim is not a count,
    // it is that nothing was lost: each of the 33 is in the pool, with the
    // two Cyrillic ones standing in their Latin form.
    const pool = new Set(kz());
    const converted: Record<string, string> = {
      Серик: "Serik",
      Серикбай: "Serikbai",
    };
    for (const name of inSource) {
      expect(pool.has(converted[name] ?? name), name).toBe(true);
    }
    // And the Cyrillic forms themselves do not also linger alongside.
    for (const name of Object.keys(converted)) {
      expect(pool.has(name), name).toBe(false);
    }
  });

  it("leaves the source file alone, where nothing is edited", () => {
    // The CC0 count still says «Серик», and that is correct: it is the data as
    // published. If this ever fails, someone edited the file instead of
    // writing the correction in code. Same rule as the Nordic and Greek
    // moves — see importRegions.ts.
    const names = (
      importedSurnames as Record<string, { country: string; name: string }[]>
    ).central_asia.map((entry) => entry.name);
    expect(names).toContain("Серик");
    expect(names).toContain("Серикбай");
  });
});

/**
 * And the pair does not quietly become a region-wide rule: the regional pool
 * is the per-country pools flattened, so the Latin forms have to be in both.
 */
describe("the correction reaches the flat regional pool too", () => {
  it("has the Latin forms in central Asia's flat list", () => {
    const flat = realisticSurnames.central_asia;
    expect(flat).toContain("Serik");
    expect(flat).toContain("Serikbai");
  });

  it("still pairs a Kazakh given name with a Kazakh surname", () => {
    // The correction runs before the pools are built, so Kazakhstan still has
    // both halves of a name and the two converted surnames sit in the half a
    // Kazakh given name draws from.
    const period = "central_asia_21st_century" as RealisticPeriod;
    const region = "central_asia" as RealisticRegion;
    expect(
      realisticDataset[period].male.some((entry) => entry.culture === "KZ")
    ).toBe(true);
    expect(realisticSurnamesByCulture[region].KZ).toContain("Serik");
    expect(realisticSurnamesByCulture[region].KZ).toContain("Serikbai");
  });
});
