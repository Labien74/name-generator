import { describe, expect, it } from "vitest";
import { generateNamesWithOrigin } from "../generateNames";
import { realisticDataset } from "../datasets/realistic";
import { realisticSurnamesByCulture } from "../datasets/realisticSurnames";
import type { NameOrigin } from "../types";
import { feminineForm, surnameGender } from "../datasets/surnameGender";
import { FEW_NAMES } from "../datasets/countries";

/** Северные страны, Греция и Кипр в обеих современных ячейках, посчитаны по Wikidata. */
const COUNTRIES = [
  ["northern_europe", "DK"], ["northern_europe", "FI"], ["northern_europe", "IS"],
  ["northern_europe", "NO"], ["northern_europe", "SE"],
  ["eastern_europe", "GR"], ["eastern_europe", "CY"],
] as const;
const CENTURIES = ["20th_century", "21st_century"] as const;
const GENDERS = ["male", "female"] as const;

const namesOf = (region: string, century: string, gender: "male" | "female", code: string) =>
  realisticDataset[`${region}_${century}` as "northern_europe_20th_century"][gender]
    .filter(({ culture }) => culture === code)
    .map(({ name }) => name);

const cultureOf = (origin: NameOrigin | undefined) =>
  origin && "culture" in origin ? origin.culture : undefined;

describe("Северная Европа, Греция и Кипр, XX и XXI век", () => {
  it("ни одна страна не помечена «few names»", () => {
    for (const [region, code] of COUNTRIES)
      for (const century of CENTURIES)
        for (const gender of GENDERS)
          expect(
            new Set(namesOf(region, century, gender, code)).size,
            `${code} ${century} ${gender}`
          ).toBeGreaterThanOrEqual(FEW_NAMES);
  });

  it("имя записано в стране один раз", () => {
    for (const [region, code] of COUNTRIES)
      for (const century of CENTURIES)
        for (const gender of GENDERS) {
          const names = namesOf(region, century, gender, code);
          expect(new Set(names).size, `${code} ${century} ${gender}`).toBe(names.length);
        }
  });

  it("грек XX века зовётся по-домашнему: Giorgos, а не Georgios", () => {
    for (const code of ["GR", "CY"]) {
      const men = namesOf("eastern_europe", "20th_century", "male", code);
      for (const formal of ["Georgios", "Ioannis", "Konstantinos", "Dimitrios", "Nikolaos"])
        expect(men, `${code} ${formal}`).not.toContain(formal);
      expect(men).toContain("Giorgos");
    }
  });
});

describe("фамильные пулы", () => {
  it("ни в одной стране фамилия не записана дважды", () => {
    for (const [region, byCountry] of Object.entries(realisticSurnamesByCulture))
      for (const [country, names] of Object.entries(byCountry))
        expect(new Set(names).size, `${region} ${country}`).toBe(names.length);
  });

  it("чистка повторов не возвращает Perez на место Pérez", () => {
    const cuban = realisticSurnamesByCulture.latin_america.CU;
    expect(cuban).toContain("Pérez");
    expect(cuban).not.toContain("Perez");
  });
});

describe("греческая фамилия согласуется с полом", () => {
  it("женская форма — родительный падеж", () => {
    for (const [man, woman] of [
      ["Papadopoulos", "Papadopoulou"], ["Ioannidis", "Ioannidou"],
      ["Georgiadis", "Georgiadou"], ["Papadakis", "Papadaki"],
      ["Michaelides", "Michaelidou"],
    ]) {
      expect(feminineForm("GR", man), man).toBe(woman);
      expect(surnameGender("GR", woman), woman).toBe("female");
    }
  });

  it("Samaras — только мужская, и женская форма не выдумывается", () => {
    expect(surnameGender("GR", "Samaras")).toBe("male");
    expect(feminineForm("GR", "Samaras")).toBeUndefined();
  });

  it("Georgiou и кипрское Savva носят оба", () => {
    for (const name of ["Georgiou", "Papanikolaou", "Christodoulou", "Savva", "Louka", "Elia"]) {
      expect(surnameGender("GR", name), name).toBeUndefined();
      expect(surnameGender("CY", name), name).toBeUndefined();
    }
  });

  it("гречанка не получает мужскую фамилию из своей страны, и наоборот", () => {
    for (const country of ["greece", "cyprus"] as const)
      for (const gender of GENDERS) {
        const wrong = gender === "female" ? "male" : "female";
        for (const { name, origin } of generateNamesWithOrigin({
          setting: "realistic", gender, count: 200,
          region: "eastern_europe", country, century: "20th_century",
        })) {
          const own = realisticSurnamesByCulture.eastern_europe[cultureOf(origin)!];
          const surname = own.find((word) => name.endsWith(` ${word}`));
          if (surname) expect(surnameGender(cultureOf(origin), surname), name).not.toBe(wrong);
        }
      }
  });
});
