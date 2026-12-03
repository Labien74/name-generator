import { describe, it, expect } from "vitest";
import { generateNames, hasRealisticPeriod } from "../generateNames";
import { realisticDataset } from "../datasets/realistic";
import { realisticSurnamesByCulture } from "../datasets/realisticSurnames";
import type { RealisticPeriod } from "../types";

const NORDIC = ["DK", "FI", "IS", "NO", "SE"];

const culturesOf = (period: RealisticPeriod) =>
  new Set(
    [...realisticDataset[period].male, ...realisticDataset[period].female].map(
      (entry) => entry.culture
    )
  );

const firstNameOf = (name: string) => name.split(" ")[0];

describe("Northern Europe as a region", () => {
  it("asks for a Viking and gets a Viking", () => {
    // The point of the region: while the Norse names sat inside Western
    // Europe they came up about one time in five and could not be asked for.
    const norse = new Set(
      realisticDataset.northern_europe_600_1100.male.map((entry) => entry.name)
    );
    const names = generateNames({
      setting: "realistic",
      gender: "male",
      count: 20,
      region: "northern_europe",
      century: "600_1100",
    });
    expect(names).toHaveLength(20);
    for (const name of names) expect(norse.has(firstNameOf(name))).toBe(true);
  });

  it("takes the Norse out of Western Europe instead of copying them", () => {
    expect(culturesOf("western_europe_600_1100").has("norse")).toBe(false);
    expect([...culturesOf("northern_europe_600_1100")]).toEqual(["norse"]);
  });

  it("moves the Nordic countries out of Western Europe in the modern cells", () => {
    for (const century of ["20th_century", "21st_century"] as const) {
      const west = culturesOf(`western_europe_${century}`);
      const north = culturesOf(`northern_europe_${century}`);
      for (const country of NORDIC) {
        expect(west.has(country), `west ${century} ${country}`).toBe(false);
        expect(north.has(country), `north ${century} ${country}`).toBe(true);
      }
    }
  });

  it("does the same to the surnames, and gives Sweden its own", () => {
    for (const country of NORDIC) {
      expect(realisticSurnamesByCulture.western_europe[country]).toBeUndefined();
      expect(
        realisticSurnamesByCulture.northern_europe[country]?.length ?? 0,
        country
      ).toBeGreaterThanOrEqual(20);
    }
    expect(realisticSurnamesByCulture.northern_europe.SE.length).toBeGreaterThanOrEqual(80);
  });

  it("gives every Nordic country a real share of the 20th century", () => {
    for (const gender of ["male", "female"] as const) {
      for (const country of NORDIC) {
        const count = realisticDataset.northern_europe_20th_century[gender].filter(
          (entry) => entry.culture === country
        ).length;
        expect(count, `${gender} ${country}`).toBeGreaterThanOrEqual(6);
      }
    }
  });

  it("offers every century of the grid", () => {
    for (const century of [
      "600_1100",
      "20th_century",
      "21st_century",
    ] as const) {
      expect(hasRealisticPeriod("northern_europe", century, "male"), century).toBe(true);
      expect(hasRealisticPeriod("northern_europe", century, "female"), century).toBe(true);
    }
  });
});
