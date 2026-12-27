import { describe, expect, it } from "vitest";
import { countriesByRegion } from "../datasets/countries";
import { realisticDataset } from "../datasets/realistic";
import type { RealisticPeriod } from "../types";

/** Сербия и Албания, 1550–1800, добраны из соседних веков, v1.0.3. */
const namesOf = (period: RealisticPeriod, gender: "male" | "female", country: string) => {
  const { cultures } = countriesByRegion.eastern_europe.find(({ id }) => id === country)!;
  return realisticDataset[period][gender]
    .filter(({ culture }) => cultures.includes(culture!))
    .map(({ name }) => name);
};
const CELL = "eastern_europe_1550_1800" as const;
const GENDERS = ["male", "female"] as const;
const fold = (name: string) =>
  name.replace(/Dj/g, "Đ").replace(/dj/g, "đ").replace(/[đĐ]/g, "d").normalize("NFD").replace(/\p{M}/gu, "").toLowerCase();

describe.each(["serbia", "albania"])("%s, 1550–1800", (country) => {
  it("от тридцати имён каждого пола, и одно имя не записано дважды", () => {
    for (const gender of GENDERS) {
      const names = namesOf(CELL, gender, country);
      expect.soft(names.length, gender).toBeGreaterThanOrEqual(30);
      expect.soft(new Set(names.map(fold)).size, gender).toBe(names.length);
    }
  });

  it("добранное стоит в соседнем веке той же страны", () => {
    // Свои имена списка, которых у соседей нет, перечислены поимённо.
    const own = {
      serbia:
        "Arsenije Maksim Stanoje Novak Grujica Radivoje Vasilije Gavrilo Milutin Dositej Jovana Smiljana Ruža Stanija",
      albania: "Mahmud Kurt Frang Veli Hatixhe Emine Ajshe Drande Tereze Sofia Vangjelia",
    }[country]!.split(" ");
    for (const gender of GENDERS) {
      const near = new Set([
        ...own,
        ...namesOf("eastern_europe_1300_1550", gender, country),
        ...namesOf("eastern_europe_1800_1900", gender, country),
      ]);
      expect(namesOf(CELL, gender, country).filter((name) => !near.has(name)), gender).toEqual([]);
    }
  });

  it("иностранцы и греческие написания из XIX века не взяты", () => {
    const names = GENDERS.flatMap((gender) => namesOf(CELL, gender, country));
    for (const name of ["Carl", "Friedrich", "Ioannis", "Konstantinos", "Evangelos", "Vassilios"])
      expect(names).not.toContain(name);
  });
});
