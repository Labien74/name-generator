import { describe, expect, it } from "vitest";

import { fantasyDataset } from "../datasets/fantasy";
import { fantasySurnames } from "../datasets/fantasySurnames";
import type { Gender } from "../types";

/**
 * Стражи объёма фэнтезийных пулов.
 *
 * Зачем они есть: фэнтезийные данные выдуманы, их можно дописать руками в
 * любой момент — и ровно так же молча усохнуть при чистке или слиянии.
 * У реалистичной части от усыхания сторожит `poolCensus.test.ts`, который
 * сверяет каждую ячейку с числом в ROADMAP. Здесь то же самое, только
 * порогом: числа взяты из замера уникальности выдачи (ROADMAP, «Фэнтези,
 * фаза 1»), и падение ниже порога означает, что замер больше не верен.
 */

const MIN_SURNAMES = 200;
const MIN_PREFIXES = 20;
const MIN_SUFFIXES = 20;

const GENDERS: Gender[] = ["male", "female", "neutral"];

describe("фэнтезийные фамилии", () => {
  it(`держит не меньше ${MIN_SURNAMES} фамилий`, () => {
    expect(fantasySurnames.length).toBeGreaterThanOrEqual(MIN_SURNAMES);
  });

  it("не содержит повторов", () => {
    const seen = new Map<string, string>();
    const duplicates: string[] = [];
    for (const surname of fantasySurnames) {
      const key = surname.toLocaleLowerCase();
      if (seen.has(key)) {
        duplicates.push(surname);
      }
      seen.set(key, surname);
    }
    expect(duplicates).toEqual([]);
  });

  it("не содержит пустых и обрамлённых пробелами записей", () => {
    for (const surname of fantasySurnames) {
      expect(surname).toBe(surname.trim());
      expect(surname.length).toBeGreaterThan(0);
    }
  });
});

describe("слоговая решётка фэнтези", () => {
  it.each(GENDERS)(
    `набор %s держит не меньше ${MIN_PREFIXES}×${MIN_SUFFIXES} слогов`,
    (gender) => {
      const { prefixes, suffixes } = fantasyDataset[gender];
      expect(prefixes.length).toBeGreaterThanOrEqual(MIN_PREFIXES);
      expect(suffixes.length).toBeGreaterThanOrEqual(MIN_SUFFIXES);
    }
  );

  it.each(GENDERS)("набор %s не содержит повторов внутри себя", (gender) => {
    const { prefixes, suffixes } = fantasyDataset[gender];
    expect(new Set(prefixes).size).toBe(prefixes.length);
    expect(new Set(suffixes).size).toBe(suffixes.length);
  });

  it("не делит ни одной приставки между наборами", () => {
    // На этом держится `anyGender.test.ts`: он узнаёт, из какого набора
    // пришло имя, по его приставке. Общая приставка сделала бы такое
    // определение неоднозначным, а тест — врущим, но зелёным.
    const all = GENDERS.flatMap((gender) => fantasyDataset[gender].prefixes);
    expect(new Set(all).size).toBe(all.length);
  });
});
