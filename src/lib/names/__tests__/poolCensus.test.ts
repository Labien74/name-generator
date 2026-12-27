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
  "western_europe_600_1100":           [551, 336, 404, 404],
  "northern_europe_600_1100":          [316, 199, 626, 636],
  "eastern_europe_600_1100":           [368, 240, 312, 304],
  "western_europe_1100_1300":          [519, 399, 546, 546],
  "eastern_europe_1100_1300":          [397, 260, 351, 346],
  "western_europe_1300_1550":          [575, 458, 563, 557],
  "eastern_europe_1300_1550":          [661, 385, 475, 480],
  "western_europe_1550_1800":          [744, 672, 2712, 2679],
  "eastern_europe_1550_1800":          [849, 638, 989, 961],
  "western_europe_20th_century":       [3001, 2337, 2712, 2679],
  "northern_europe_20th_century":      [300, 300, 601, 598],
  "eastern_europe_20th_century":       [873, 832, 989, 961],
  "north_america_20th_century":        [563, 568, 502, 490],
  "latin_america_20th_century":        [900, 882, 915, 912],
  "western_europe_21st_century":       [2954, 2358, 2712, 2679],
  "northern_europe_21st_century":      [347, 347, 601, 598],
  "eastern_europe_21st_century":       [955, 950, 989, 961],
  "north_america_21st_century":        [546, 548, 502, 490],
  "latin_america_21st_century":        [970, 940, 915, 912],
  "central_asia_21st_century":         [663, 454, 478, 514],
  "central_asia_600_1100":             [122, 44, 209, 209],
  "central_asia_1100_1300":            [73, 44, 129, 129],
  "central_asia_1300_1550":            [102, 69, 137, 137],
  "central_asia_1550_1800":            [188, 121, 211, 211],
  "central_asia_20th_century":         [1082, 563, 690, 690],
  "mena_600_1100":                     [1053, 567, 793, 788],
  "mena_1100_1300":                    [729, 479, 621, 621],
  "mena_1300_1550":                    [780, 713, 797, 797],
  "mena_1550_1800":                    [828, 762, 708, 708],
  "mena_20th_century":                 [984, 888, 1680, 1668],
  "mena_21st_century":                 [1041, 928, 1680, 1668],
  "subsaharan_africa_20th_century":    [1721, 1133, 1836, 1834],
  "subsaharan_africa_21st_century":    [2009, 1250, 1836, 1834],
  "india_21st_century":                [442, 418, 311, 311],
  "india_600_1100":                    [219, 246, 86, 86],
  "india_1100_1300":                   [200, 315, 127, 127],
  "india_1300_1550":                   [349, 335, 212, 212],
  "india_1550_1800":                   [562, 360, 444, 444],
  "india_20th_century":                [633, 617, 579, 579],
  "japan_21st_century":                [169, 165, 261, 261],
  "japan_600_1100":                    [366, 208, 34, 34],
  "japan_1100_1300":                   [399, 208, 46, 46],
  "japan_1300_1550":                   [398, 208, 135, 135],
  "japan_1550_1800":                   [396, 208, 395, 395],
  "japan_20th_century":                [386, 241, 261, 261],
  "china_21st_century":                [196, 197, 161, 161],
  "china_600_1100":                    [130, 200, 178, 178],
  "china_1100_1300":                   [130, 200, 178, 178],
  "china_1300_1550":                   [130, 200, 178, 178],
  "china_1550_1800":                   [209, 357, 236, 236],
  "china_20th_century":                [190, 190, 161, 161],
  "western_europe_1800_1900":          [1437, 1104, 1598, 1557],
  "eastern_europe_1800_1900":          [1327, 973, 1623, 1575],
  "northern_europe_1800_1900":         [650, 483, 620, 616],
  "north_america_1550_1800":           [431, 271, 551, 550],
  "north_america_1800_1900":           [593, 568, 447, 443],
  "latin_america_1300_1550":           [95, 36, 55, 55],
  "latin_america_1550_1800":           [326, 100, 363, 362],
  "latin_america_1800_1900":           [1666, 855, 1282, 1275],
  "mena_1800_1900":                    [1555, 989, 2026, 2017],
  "subsaharan_africa_1800_1900":       [761, 415, 1157, 1155],
  "india_1800_1900":                   [346, 182, 261, 260],
  "japan_1800_1900":                   [120, 85, 150, 150],
  "china_1800_1900":                   [154, 255, 216, 216],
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
    expect(census.western_europe_20th_century.male.distinctNames).toBe(1574);
    expect(census.western_europe_20th_century.male.entries).toBe(3001);
  });

  it("не считает фамильный пул там, где движок до него не доходит", () => {
    // У всех культур Западной Европы 600-1100 есть правила байнейма, так что
    // региональные 3224 фамилий в этой ячейке недостижимы — и в счёт не идут.
    expect(wideSurnameEntries("western_europe_600_1100", "male")).toBe(0);
    expect(secondElementCensus("western_europe_600_1100", "male").words.size).toBe(404);
    // А в ячейке со списком фамилий — доходит, и записей там больше, чем слов.
    expect(wideSurnameEntries("western_europe_20th_century", "male")).toBe(3224);
    expect(
      secondElementCensus("western_europe_20th_century", "male").words.size
    ).toBe(2712);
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
    expect(entries).toBe(77383);
    expect(names.size).toBe(23151);
    expect(seconds.size).toBe(25922);
  });
});
