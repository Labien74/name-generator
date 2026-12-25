import { describe, expect, it } from "vitest";

import { cellCensus, secondElementCensus, wideSurnameEntries } from "../census";
import { realisticDataset } from "../datasets/realistic";
import type { Gender, RealisticPeriod } from "../types";

/**
 * Обе таблицы ROADMAP — «Состояние сетки» и «Состояние вторых элементов» —
 * одним списком и в одной конвенции.
 *
 * Зачем тест на числа в документе: до v0.24.0 эти таблицы писались по
 * сессиям, каждая своим счётом, и к v0.23.0 половина ячеек означала разное —
 * у Западной Европы 4121 были записи, у Северной Америки 503 различные
 * слова, у Африки 1765 ни то, ни другое. Сравнивать столбец с самим собой
 * было нельзя, а выглядел он как один столбец. Документ, числа которого не
 * проверяются, протухает молча; этот тест делает протухание красным.
 *
 * Порядок: записи имён мужские, записи имён женские, различных вторых
 * элементов мужских, различных вторых элементов женских.
 */
const GRID: Record<string, [number, number, number, number]> = {
  "northern_europe_1100_1300":         [255, 169, 558, 564],
  "northern_europe_1300_1550":         [229, 166, 282, 288],
  "northern_europe_1550_1800":         [227, 190, 288, 289],
  "western_europe_600_1100":           [552, 336, 404, 404],
  "northern_europe_600_1100":          [316, 199, 626, 636],
  "eastern_europe_600_1100":           [368, 240, 312, 304],
  "western_europe_1100_1300":          [519, 399, 546, 546],
  "eastern_europe_1100_1300":          [397, 260, 351, 345],
  "western_europe_1300_1550":          [575, 458, 563, 557],
  "eastern_europe_1300_1550":          [661, 385, 475, 484],
  "western_europe_1550_1800":          [744, 672, 2727, 2693],
  "eastern_europe_1550_1800":          [770, 582, 989, 960],
  "western_europe_20th_century":       [3060, 2364, 2727, 2693],
  "northern_europe_20th_century":      [300, 300, 601, 600],
  "eastern_europe_20th_century":       [874, 832, 989, 960],
  "north_america_20th_century":        [564, 568, 503, 490],
  "latin_america_20th_century":        [900, 882, 915, 911],
  "western_europe_21st_century":       [3003, 2385, 2727, 2693],
  "northern_europe_21st_century":      [347, 347, 601, 600],
  "eastern_europe_21st_century":       [955, 951, 989, 960],
  "north_america_21st_century":        [547, 552, 503, 490],
  "latin_america_21st_century":        [970, 940, 915, 911],
  "central_asia_21st_century":         [676, 462, 486, 522],
  "central_asia_600_1100":             [123, 44, 210, 210],
  "central_asia_1100_1300":            [73, 44, 129, 129],
  "central_asia_1300_1550":            [103, 69, 138, 138],
  "central_asia_1550_1800":            [188, 121, 211, 211],
  "central_asia_20th_century":         [400, 104, 293, 293],
  "mena_600_1100":                     [1068, 568, 812, 807],
  "mena_1100_1300":                    [734, 479, 628, 628],
  "mena_1300_1550":                    [791, 713, 816, 816],
  "mena_1550_1800":                    [842, 762, 727, 727],
  "mena_20th_century":                 [995, 893, 1689, 1677],
  "mena_21st_century":                 [1044, 930, 1689, 1677],
  "subsaharan_africa_20th_century":    [1731, 1144, 1840, 1837],
  "subsaharan_africa_21st_century":    [2015, 1251, 1840, 1837],
  "india_21st_century":                [444, 421, 311, 311],
  "india_600_1100":                    [219, 246, 87, 87],
  "india_1100_1300":                   [201, 315, 131, 131],
  "india_1300_1550":                   [352, 335, 215, 215],
  "india_1550_1800":                   [578, 360, 477, 477],
  "india_20th_century":                [634, 620, 579, 579],
  "japan_21st_century":                [169, 165, 261, 261],
  "japan_600_1100":                    [373, 214, 35, 35],
  "japan_1100_1300":                   [399, 214, 46, 46],
  "japan_1300_1550":                   [400, 214, 139, 139],
  "japan_1550_1800":                   [400, 214, 400, 400],
  "japan_20th_century":                [400, 244, 261, 261],
  "china_21st_century":                [196, 197, 161, 161],
  "china_600_1100":                    [130, 200, 178, 178],
  "china_1100_1300":                   [130, 200, 178, 178],
  "china_1300_1550":                   [130, 200, 178, 178],
  "china_1550_1800":                   [209, 357, 236, 236],
  "china_20th_century":                [190, 190, 161, 161],
  "western_europe_1800_1900":          [1469, 1127, 1609, 1567],
  "eastern_europe_1800_1900":          [1343, 940, 1636, 1589],
  "northern_europe_1800_1900":         [652, 486, 633, 629],
  "north_america_1550_1800":           [275, 163, 292, 290],
  "north_america_1800_1900":           [597, 573, 447, 442],
  "latin_america_1300_1550":           [95, 36, 55, 55],
  "latin_america_1550_1800":           [330, 101, 370, 369],
  "latin_america_1800_1900":           [1619, 793, 1267, 1260],
  "mena_1800_1900":                    [1571, 863, 2058, 2049],
  "subsaharan_africa_1800_1900":       [764, 394, 1173, 1170],
  "india_1800_1900":                   [347, 182, 261, 260],
  "japan_1800_1900":                   [120, 85, 150, 150],
  "china_1800_1900":                   [154, 255, 217, 217],
  "central_asia_1800_1900":            [210, 125, 231, 231],};

describe("перепись пулов — одна конвенция на всю сетку", () => {
  it("покрывает каждую ячейку сетки и ни одной лишней", () => {
    expect(Object.keys(cellCensus()).sort()).toEqual(
      Object.keys(realisticDataset).sort()
    );
    expect(Object.keys(GRID).sort()).toEqual(
      Object.keys(realisticDataset).sort()
    );
  });

  it("сходится с таблицами ROADMAP", () => {
    const census = cellCensus();
    const actual: Record<string, [number, number, number, number]> = {};
    for (const period of Object.keys(GRID) as RealisticPeriod[]) {
      const cell = census[period];
      actual[period] = [
        cell.male.entries,
        cell.female.entries,
        cell.male.distinctSecondElements,
        cell.female.distinctSecondElements,
      ];
    }
    expect(actual).toEqual(GRID);
  });

  it("считает различные слова, а не записи, и разница настоящая", () => {
    const census = cellCensus();
    // Одно слово лежит под несколькими странами, иначе фамилия не возьмётся
    // из своей страны. Поэтому записей всегда не меньше, чем слов.
    for (const period of Object.keys(census) as RealisticPeriod[]) {
      for (const gender of ["male", "female", "neutral"] as Gender[]) {
        const cell = census[period][gender];
        expect(cell.distinctNames).toBeLessThanOrEqual(cell.entries);
      }
    }
    expect(census.western_europe_20th_century.male.distinctNames).toBe(1595);
    expect(census.western_europe_20th_century.male.entries).toBe(3060);
  });

  it("не считает фамильный пул там, где движок до него не доходит", () => {
    // У всех культур Западной Европы 600-1100 есть правила байнейма, так что
    // региональные 3245 фамилий в этой ячейке недостижимы — и в счёт не идут.
    expect(wideSurnameEntries("western_europe_600_1100", "male")).toBe(0);
    expect(secondElementCensus("western_europe_600_1100", "male").words.size).toBe(404);
    // А в ячейке со списком фамилий — доходит, и записей там больше, чем слов.
    expect(wideSurnameEntries("western_europe_20th_century", "male")).toBe(3245);
    expect(
      secondElementCensus("western_europe_20th_century", "male").words.size
    ).toBe(2727);
  });

  it("даёт счёт по проекту целиком — объединением, а не суммой ячеек", () => {
    const names = new Set<string>();
    const seconds = new Set<string>();
    let entries = 0;
    for (const period of Object.keys(realisticDataset) as RealisticPeriod[]) {
      for (const gender of ["male", "female", "neutral"] as Gender[]) {
        for (const entry of realisticDataset[period][gender]) {
          names.add(entry.name);
          entries++;
        }
        for (const word of secondElementCensus(period, gender).words) {
          seconds.add(word);
        }
      }
    }
    expect(entries).toBe(76036);
    expect(names.size).toBe(22608);
    expect(seconds.size).toBe(25240);
  });
});
