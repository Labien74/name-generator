import { beforeAll, describe, expect, it } from "vitest";
import { countriesByRegion } from "../datasets/countries";
import { realisticDataset, realisticPeriodMeta } from "../datasets/realistic";
import { generateNamesWithOrigin, hasRealisticPeriod, offeredFantasyCultures } from "../generateNames";
import { dictionaries, hasRussianSpelling, loadDictionary, russianName } from "../russian";
import type { RealisticRegion } from "../types";
import { PERIODS, RUSSIAN } from "./russianCells";

/**
 * Кириллицей пишется всё, что умеет генератор: ни страны, ни века, ни расы
 * латиницей не осталось. Слова по одному перебирают тесты языков, а здесь
 * проверяется, что ни одно место не забыто.
 */
beforeAll(() => Promise.all(dictionaries.map(loadDictionary)));

const REGIONS = Object.keys(countriesByRegion) as RealisticRegion[];
const all = { count: 60, includeTitle: true, includeNickname: true } as const;

it("словарь есть у каждой культуры в списке стран и в данных", () => {
  const listed = Object.values(countriesByRegion).flat().flatMap(({ cultures }) => cultures);
  // Нейтральный пол генератор в реализме не отдаёт, и культура у таких имён не всегда названа.
  const held = PERIODS.flatMap((period) =>
    (["male", "female"] as const).flatMap((gender) =>
      realisticDataset[period][gender].map(({ culture }) => culture ?? period)
    )
  );
  expect([...new Set([...listed, ...held])].filter((one) => !hasRussianSpelling(one))).toEqual([]);
});

describe("латиницы нет", () => {
  it.each(REGIONS)("%s: каждая страна, каждый век, оба пола", (region) => {
    const latin: string[] = [];
    let cells = 0;
    const periods = PERIODS.filter((period) => realisticPeriodMeta[period].region === region);
    for (const country of [undefined, ...countriesByRegion[region].map(({ id }) => id)]) {
      for (const period of periods) {
        const { century } = realisticPeriodMeta[period];
        for (const gender of ["male", "female"] as const) {
          if (!hasRealisticPeriod(region, century, gender, country)) continue;
          cells++;
          for (const made of generateNamesWithOrigin({
            setting: "realistic", region, century, country, gender, ...all,
          })) {
            const name = russianName(made);
            if (!name || !RUSSIAN.test(name)) latin.push(`${country} ${century}: ${made.name} → ${name}`);
          }
        }
      }
    }
    expect(cells).toBeGreaterThan(0);
    expect(latin).toEqual([]);
  }, 30_000);

  it.each(["any", ...offeredFantasyCultures] as const)("фэнтези: %s", (culture) => {
    for (const gender of ["male", "female", "any"] as const) {
      for (const made of generateNamesWithOrigin({ setting: "fantasy", culture, gender, ...all })) {
        expect(russianName(made), made.name).toMatch(/^[А-ЯЁа-яё' -]+$/);
      }
    }
  });
});
