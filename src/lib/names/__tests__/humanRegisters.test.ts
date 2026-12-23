import { describe, expect, it } from "vitest";
import {
  FANTASY_CULTURE_MIN_POOL,
  fantasyCultureDepth,
  fantasyCultureIsOffered,
  generateNames,
  offeredFantasyCultures,
} from "../generateNames";
import { fantasyHumanRegisters } from "../datasets/fantasyHumanRegisters";
import { secondElementCensus } from "../census";
import { realisticDataset } from "../datasets/realistic";

/**
 * Фаза 5: человеческие регистры не пишутся словами, а переиспользуют
 * посчитанные реалистичные пулы. Проверяется именно это — что под регистром
 * лежат те же слова, что в названных ячейках, и что порог они берут данными,
 * а не поблажкой.
 */
describe("human fantasy registers", () => {
  it("both clear the same threshold every other register is held to", () => {
    for (const culture of ["human_north", "human_south"] as const) {
      const depth = fantasyCultureDepth(culture);
      // Порог — доля повтора, но у человеческого регистра каждая половина это
      // один посчитанный пул, поэтому он читается и прежним числом слов:
      // не меньше 143 на каждой половине каждого пола.
      for (const half of ["firstNames", "surnames"] as const) {
        for (const gender of ["male", "female"] as const) {
          const [source, ...rest] = depth[half][gender];
          expect(rest).toEqual([]);
          expect(source.chance).toBe(1);
          expect(source.variants).toBeGreaterThanOrEqual(
            FANTASY_CULTURE_MIN_POOL
          );
        }
      }
      expect(fantasyCultureIsOffered(depth)).toBe(true);
    }
  });

  it("puts them in the selector, so the screen stops hiding it", () => {
    expect(offeredFantasyCultures).toContain("human_north");
    expect(offeredFantasyCultures).toContain("human_south");
  });

  it("draws first names only from the cells the register names", () => {
    for (const culture of ["human_north", "human_south"] as const) {
      const register = fantasyHumanRegisters[culture];
      const allowed = new Set<string>();
      for (const period of register.periods) {
        for (const gender of ["male", "female"] as const) {
          for (const entry of realisticDataset[period][gender]) {
            if (
              register.cultures !== undefined &&
              !register.cultures.includes(entry.culture ?? "")
            ) {
              continue;
            }
            allowed.add(entry.name);
          }
        }
      }
      const names = generateNames({
        setting: "fantasy",
        gender: "any",
        count: 40,
        culture,
      });
      expect(names).toHaveLength(40);
      for (const name of names) {
        // Не первое слово: личное имя бывает и из двух.
        expect([...allowed].some((first) => name.startsWith(`${first} `)), name).toBe(true);
      }
    }
  });

  it("never gives a southerner a surname from outside the Mediterranean", () => {
    // Широкий путь движка — это пул **региона**, а юг собран фильтром внутри
    // двух регионов: без ограничения византиец три раза из десяти получал бы
    // чешскую фамилию, а итальянец английскую. Проверяется перечислением
    // достижимого, а не выдачей: выдача показала бы брак только случайно.
    const register = fantasyHumanRegisters.human_south;
    const allowed = new Set<string>();
    for (const period of register.periods) {
      for (const gender of ["male", "female"] as const) {
        for (const word of secondElementCensus(
          period,
          gender,
          register.cultures
        ).words) {
          allowed.add(word);
        }
      }
    }
    const foreign = new Set(["Sýkorová", "Zedník", "Girard", "Thatcher"]);
    for (const word of foreign) {
      expect(allowed.has(word)).toBe(false);
    }

    // Второй элемент — это хвост имени, а не всё после первого слова:
    // иберийские имена бывают двойными («María Josefa»), и слепое
    // `slice(1)` засчитало бы второе имя частью фамилии.
    const endsWithAllowed = (name: string) => {
      const words = name.split(" ");
      for (let from = 1; from < words.length; from++) {
        if (allowed.has(words.slice(from).join(" "))) {
          return true;
        }
      }
      return false;
    };
    const names = generateNames({
      setting: "fantasy",
      gender: "any",
      count: 60,
      culture: "human_south",
    });
    for (const name of names) {
      expect(endsWithAllowed(name), name).toBe(true);
    }
  });

  it("never asks a human register for a third set it has no data for", () => {
    // Фэнтезийный «любой пол» бросает монету на три набора, а реалистичные
    // ячейки филированы двумя: человеческий регистр должен бросать её на два.
    const names = generateNames({
      setting: "fantasy",
      gender: "any",
      count: 200,
      culture: "human_north",
    });
    expect(names.length).toBeGreaterThan(100);
  });
});
