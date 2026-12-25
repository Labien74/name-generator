import { describe, it, expect } from "vitest";
import { generateNames, hasRealisticPeriod, patronymicOf } from "../generateNames";
import { realisticPeriodSurnames } from "../datasets/realisticPeriodSurnames";
import { realisticDataset, realisticPeriodMeta } from "../datasets/realistic";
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
    // Одна культура `norse` до v0.55.0, пять стран после.
    expect([...culturesOf("northern_europe_600_1100")].sort()).toEqual([
      "denmark", "finland", "iceland", "norway", "sweden",
    ]);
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
      "1100_1300",
      "1300_1550",
      "1550_1800",
      "20th_century",
      "21st_century",
    ] as const) {
      expect(hasRealisticPeriod("northern_europe", century, "male"), century).toBe(true);
      expect(hasRealisticPeriod("northern_europe", century, "female"), century).toBe(true);
    }
  });

  it("merges the genitive s instead of doubling it", () => {
    expect(patronymicOf("Magnus", { suffix: "sson" })).toBe("Magnusson");
    expect(patronymicOf("Niels", { suffix: "sen" })).toBe("Nielsen");
    expect(patronymicOf("Rasmus", { suffix: "sen" })).toBe("Rasmussen");
    expect(patronymicOf("Lars", { suffix: "sdotter" })).toBe("Larsdotter");
    expect(patronymicOf("Harald", { suffix: "sson" })).toBe("Haraldsson");
    expect(patronymicOf("Niall", { prefix: "mac" })).toBe("mac Niall");
  });

  it("keeps Scandinavia patronymic until 1800, with the gentry's names mixed in", () => {
    // Danes and Swedes below the nobility carried a patronymic, not a family
    // name, until the 19th century. The nobility had family names from the
    // 15th — Sture, Trolle, Rosenkrantz — and they belong in the same cell.
    const gentry = new Set(realisticPeriodSurnames.northern_europe_1550_1800!.SE);
    const seMale = new Set(
      realisticDataset.northern_europe_1550_1800.male
        .filter((entry) => entry.culture === "SE")
        .map((entry) => entry.name)
    );
    let patronymic = 0;
    let family = 0;
    const names = generateNames({
      setting: "realistic",
      gender: "male",
      count: 300,
      region: "northern_europe",
      century: "1550_1800",
    });
    for (const name of names) {
      if (!seMale.has(firstNameOf(name))) continue;
      const second = name.slice(name.indexOf(" ") + 1);
      if (second.endsWith("son")) patronymic++;
      else if (gentry.has(second)) family++;
    }
    expect(patronymic).toBeGreaterThan(family);
    expect(family).toBeGreaterThan(0);
  });

  it("never gives an Icelander a family name before the modern centuries", () => {
    for (const period of [
      "northern_europe_1100_1300",
      "northern_europe_1300_1550",
      "northern_europe_1550_1800",
    ] as const) {
      const isIcelandic = (culture?: string) => culture === "iceland" || culture === "IS";
      // Имя, общее с другой страной (Helga — и норвежка), исландке не приписать.
      const shared = new Set(
        realisticDataset[period].female
          .filter((entry) => !isIcelandic(entry.culture))
          .map((entry) => entry.name)
      );
      const icelanders = new Set(
        realisticDataset[period].female
          .filter((entry) => isIcelandic(entry.culture) && !shared.has(entry.name))
          .map((entry) => entry.name)
      );
      expect(icelanders.size, period).toBeGreaterThan(20);
      const names = generateNames({
        setting: "realistic",
        gender: "female",
        count: 200,
        region: "northern_europe",
        century: realisticPeriodMeta[period].century,
      });
      for (const name of names.filter((n) => icelanders.has(firstNameOf(n)))) {
        // A patronymic, or "of" a place in the saga age — never a family name.
        expect(name, period).toMatch(/dóttir$| of /);
      }
      // А выбранная страна отвечает так всеми именами, включая общие.
      for (const name of generateNames({
        setting: "realistic",
        gender: "female",
        count: 100,
        region: "northern_europe",
        country: "iceland",
        century: realisticPeriodMeta[period].century,
      })) {
        expect(name, period).toMatch(/dóttir$| of /);
      }
    }
  });

  it("gives a Finnish daughter a daughter's patronymic", () => {
    const finns = new Set(
      realisticDataset.northern_europe_1550_1800.female
        .filter((entry) => entry.culture === "FI")
        .map((entry) => entry.name)
    );
    const names = generateNames({
      setting: "realistic",
      gender: "female",
      count: 300,
      region: "northern_europe",
      century: "1550_1800",
    });
    for (const name of names.filter((n) => finns.has(firstNameOf(n)))) {
      expect(name).not.toMatch(/poika$/);
    }
  });
});
