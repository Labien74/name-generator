import { beforeAll, describe, expect, it } from "vitest";
import { originLabel } from "@/app/labels";
import evidence from "../data-import/british-north-america-names.json";
import { northAmericanColonialNames, northAmericanColonialSurnames } from "../datasets/northAmericanColonialNames";
import { realisticDataset } from "../datasets/realistic";
import { realisticPeriodSurnames } from "../datasets/realisticPeriodSurnames";
import { generateNames, titlesFor } from "../generateNames";
import { dictionaries, loadDictionary } from "../russian";
import { cellsOf, gaps } from "./russianCells";

/** Англоканадцы 1550–1800: Новая Шотландия, Ньюфаундленд, лоялисты, v1.0.2. */
beforeAll(() => Promise.all(dictionaries.map(loadDictionary)));

const CELL = "north_america_1550_1800" as const;
const CULTURE = "british_north_america";
const namesOf = (gender: "male" | "female") =>
  realisticDataset[CELL][gender].filter(({ culture }) => culture === CULTURE).map(({ name }) => name);
const surnames = () => realisticPeriodSurnames[CELL]?.[CULTURE] ?? [];

describe("англоканадцы, 1550–1800", () => {
  it("от тридцати имён каждого пола и от ста фамилий, без повторов", () => {
    for (const words of [namesOf("male"), namesOf("female")]) {
      expect.soft(words.length).toBeGreaterThanOrEqual(30);
      expect.soft(new Set(words).size).toBe(words.length);
    }
    expect(surnames().length).toBeGreaterThanOrEqual(100);
    expect(new Set(surnames()).size).toBe(surnames().length);
  });

  it("у каждого слова свой канадский носитель до 1800 года", () => {
    const pools = { male: namesOf("male"), female: namesOf("female"), surnames: surnames() };
    for (const field of ["male", "female", "surnames"] as const) {
      expect([...pools[field]].sort()).toEqual(Object.keys(evidence[field]).sort());
      for (const [word, source] of Object.entries(evidence[field])) {
        expect.soft(source, word).toMatch(/^1[5-7]\d\d, .+ \((?:DCB, \w+|Q\d+|Calnek|Miller|UE)\)$|^1800, .+ \(/);
      }
    }
  });

  it("это не американский список под другим именем", () => {
    const us = northAmericanColonialNames;
    for (const gender of ["male", "female"] as const) {
      const american = new Set(us[gender].british_america);
      expect.soft(namesOf(gender).filter((name) => !american.has(name)).length).toBeGreaterThan(20);
    }
    const american = new Set(northAmericanColonialSurnames.british_america);
    expect(surnames().filter((name) => !american.has(name)).length).toBeGreaterThan(150);
  });

  it("строка «Канада (англ.)» отвечает в этом веке и говорит своей подписью", () => {
    for (const gender of ["male", "female"] as const) {
      const people = generateNames({
        setting: "realistic", gender, count: 10, region: "north_america", century: "1550_1800", country: "canada_english",
      });
      expect(people).toHaveLength(10);
      for (const full of people) {
        expect.soft(surnames().some((surname) => full.endsWith(` ${surname}`)), full).toBe(true);
      }
    }
    const origin = { period: CELL, culture: CULTURE };
    expect(originLabel(origin, "ru")).toMatch(/^Британская Северная Америка · /);
    expect(originLabel(origin, "en")).toMatch(/^British North America · /);
  });

  it("титулы есть у обоих полов, среди них свои", () => {
    const male = titlesFor(CELL, "male", CULTURE).map(({ text }) => text);
    const female = titlesFor(CELL, "female", CULTURE).map(({ text }) => text);
    expect(male.length).toBeGreaterThanOrEqual(10);
    expect(female.length).toBeGreaterThanOrEqual(10);
    expect(male).toEqual(expect.arrayContaining(["Loyalist", "Factor"]));
    expect(male).not.toContain("Selectman");
  });

  it("на русском экране нет латиницы", () => {
    expect(gaps(cellsOf([CULTURE]))).toEqual([]);
  });
});
