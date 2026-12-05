import { describe, it, expect } from "vitest";
import { generateNames } from "../generateNames";
import { realisticDataset } from "../datasets/realistic";
import { realisticPeriodSurnames } from "../datasets/realisticPeriodSurnames";
import { realisticSurnamesByCulture } from "../datasets/realisticSurnames";
import { c19 } from "../datasets/nineteenthCenturyNames";
import type { Gender, RealisticPeriod } from "../types";

/**
 * Greece and Cyprus moved from western Europe to eastern.
 *
 * The question was opened by the Byzantine work in v0.13.0 and is recorded in
 * ROADMAP: Byzantium is a culture of `eastern_europe`, so until this move
 * Greeks existed in two regions at once — eastern until 1550, western from
 * the 19th century on. Asking for a Greek in the eastern region got a Serb,
 * and the four pre-modern Byzantine centuries had no modern continuation in
 * their own region.
 *
 * The move is a country re-filing and nothing else: no name is added, removed
 * or rewritten. It happens at load time, not in the source files, which are
 * the CC0 counts as published — the same rule that carries Denmark, Finland,
 * Iceland and Norway out of western Europe. See importRegions.ts.
 */
const MOVED = ["GR", "CY"] as const;

const MODERN_CELLS = [
  "eastern_europe_1800_1900",
  "eastern_europe_20th_century",
  "eastern_europe_21st_century",
] as const;

const culturesIn = (period: RealisticPeriod) =>
  new Set(
    (["male", "female", "neutral"] as Gender[])
      .flatMap((gender) => realisticDataset[period][gender])
      .map((entry) => entry.culture)
  );

describe("Greece and Cyprus in eastern Europe", () => {
  it("files both countries' given names in the eastern cells", () => {
    for (const period of MODERN_CELLS) {
      const cultures = culturesIn(period);
      for (const country of MOVED) {
        expect(cultures.has(country), `${period} ${country}`).toBe(true);
      }
    }
  });

  it("leaves neither of them in the western cells", () => {
    for (const period of [
      "western_europe_1800_1900",
      "western_europe_20th_century",
      "western_europe_21st_century",
    ] as const) {
      const cultures = culturesIn(period);
      for (const country of MOVED) {
        expect(cultures.has(country), `${period} ${country}`).toBe(false);
      }
    }
  });

  it("carries the surnames across with the names", () => {
    for (const country of MOVED) {
      expect(
        realisticSurnamesByCulture.eastern_europe[country]?.length ?? 0,
        country
      ).toBeGreaterThan(0);
      expect(
        realisticSurnamesByCulture.western_europe[country],
        country
      ).toBeUndefined();
    }
    // The 19th-century cell keeps its own counted pool, so the move has to
    // reach that one too or a Greek of 1850 draws a Russian surname.
    expect(
      realisticPeriodSurnames.eastern_europe_1800_1900?.GR?.length ?? 0
    ).toBeGreaterThan(0);
    expect(realisticPeriodSurnames.western_europe_1800_1900?.GR).toBeUndefined();
  });

  it("moves them in the counted 19th-century source as well", () => {
    for (const country of MOVED) {
      expect(c19.eastern_europe.male[country], country).toBeDefined();
      expect(c19.western_europe.male[country], country).toBeUndefined();
      expect(c19.western_europe.surnames[country], country).toBeUndefined();
    }
    // And nothing else moved with them: the rest of western Europe is intact.
    expect(Object.keys(c19.western_europe.male).sort()).toEqual([
      "AT", "BE", "DE", "ES", "FR", "GB", "IE", "IT", "LU", "MT", "NL", "PT",
    ]);
  });

  it("generates Greek names when the eastern region is asked for", () => {
    const greek = new Set(
      realisticDataset.eastern_europe_21st_century.male
        .filter((entry) => entry.culture === "GR" || entry.culture === "CY")
        .map((entry) => entry.name)
    );
    expect(greek.size).toBeGreaterThan(5);

    const drawn = generateNames({
      setting: "realistic",
      gender: "male",
      count: 500,
      region: "eastern_europe",
      century: "21st_century",
    }).filter((name) => greek.has(name.split(" ")[0]));

    expect(drawn.length).toBeGreaterThan(0);
  });

  it("keeps the move out of the data files, where nothing is edited", async () => {
    // The import files still say western Europe, and that is correct: they
    // are the source as published. If this ever fails, someone edited data
    // instead of code.
    const forenames = (
      await import("../data-import/imported-forenames.json")
    ).default as Record<string, { M: { country: string }[] }>;
    const countries = new Set(forenames.western_europe.M.map((e) => e.country));
    for (const country of MOVED) {
      expect(countries.has(country), country).toBe(true);
    }
  });
});
