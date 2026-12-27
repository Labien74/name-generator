import { describe, it, expect, vi } from "vitest";
import { fantasyTitlesFor, generateNames, generateNamesWithOrigin } from "../generateNames";
import { fantasyDataset } from "../datasets/fantasy";
import { fantasyRealNames } from "../datasets/fantasyRealNames";
import { fantasySurnames } from "../datasets/fantasySurnames";
import { fantasyEpithets } from "../datasets/fantasyTitlesAndEpithets";
import {
  fantasyCompoundStems,
  fantasyCompoundHeads,
} from "../datasets/fantasyCompoundBynames";

/**
 * Составное ли прозвище в хвосте имени.
 *
 * Проверка идёт по инвентарю, а не по форме, и это не придирка: в фонде
 * фэнтезийных фамилий есть свои дефисные — `Gong-Gong`, `Hu-Ku-Mar`, —
 * четырнадцать штук из импортированных псевдоазиатских. По одному виду
 * дефиса прозвище от такой фамилии не отличить, по спискам основ и вершин —
 * отличить точно.
 */
function isCompoundNickname(name: string): boolean {
  const [stem, head, ...rest] = (name.split(" ").at(-1) ?? "").split("-");
  if (rest.length > 0) {
    return false;
  }
  return fantasyCompoundStems.includes(stem) && fantasyCompoundHeads.includes(head);
}

function firstNameOf(fullName: string): string {
  return fullName.slice(0, fullName.indexOf(" "));
}

function surnameOf(fullName: string): string {
  return fullName.slice(fullName.indexOf(" ") + 1);
}

describe("generateNames (fantasy)", () => {
  it("returns exactly 1 name when count is 1", () => {
    const names = generateNames({ setting: "fantasy", gender: "male", count: 1 });
    expect(names).toHaveLength(1);
  });

  it("returns exactly 10 names when count is 10", () => {
    const names = generateNames({ setting: "fantasy", gender: "male", count: 10 });
    expect(names).toHaveLength(10);
  });

  it("produces a different batch across consecutive calls", () => {
    const first = generateNames({ setting: "fantasy", gender: "neutral", count: 10 });
    const second = generateNames({ setting: "fantasy", gender: "neutral", count: 10 });
    expect(first).not.toEqual(second);
  });

  // The next tests read the shared pools, and only the third set still draws
  // from them: a man or a woman gets a race first and that race's own words.
  it("only returns first names built from the syllable pool or the curated real-name pool", () => {
    const gender = "neutral";
    const { prefixes, suffixes } = fantasyDataset[gender];
    const validCombos = new Set([
      ...prefixes.flatMap((prefix) => suffixes.map((suffix) => `${prefix}${suffix}`)),
      ...fantasyRealNames[gender],
    ]);

    const names = generateNames({ setting: "fantasy", gender, count: 10 });

    for (const name of names) {
      expect(validCombos.has(firstNameOf(name))).toBe(true);
    }
  });

  it("blends in curated real names alongside syllable-generated ones", () => {
    const gender = "neutral";
    const realNames = new Set(fantasyRealNames[gender]);

    const names = generateNames({ setting: "fantasy", gender, count: 20 });

    const includesARealName = names.some((name) => realNames.has(firstNameOf(name)));
    expect(includesARealName).toBe(true);
  });

  it("always includes a surname from the fantasy surname pool", () => {
    const validSurnames = new Set(fantasySurnames);

    const names = generateNames({ setting: "fantasy", gender: "neutral", count: 10 });

    for (const name of names) {
      expect(name.includes(" ")).toBe(true);
      expect(validSurnames.has(surnameOf(name))).toBe(true);
    }
  });

  it("never touches the network, even if fetch is available", () => {
    const fetchSpy = vi.fn();
    vi.stubGlobal("fetch", fetchSpy);

    const names = generateNames({ setting: "fantasy", gender: "male", count: 5 });

    expect(names).toHaveLength(5);
    expect(fetchSpy).not.toHaveBeenCalled();

    vi.unstubAllGlobals();
  });

  it("generates 10 names in under 1 second", () => {
    const start = Date.now();
    generateNames({ setting: "fantasy", gender: "male", count: 10 });
    expect(Date.now() - start).toBeLessThan(1000);
  });

  it("omits title and nickname by default", () => {
    // Read off the parts, not off the string: a given name can be spelled
    // exactly like a title (the third set has both kinds of Sage).
    for (const gender of ["male", "female", "neutral"] as const) {
      for (const { name, parts } of generateNamesWithOrigin({ setting: "fantasy", gender, count: 20 })) {
        expect(parts.title, name).toBeUndefined();
        expect(parts.nickname, name).toBeUndefined();
      }
    }
  });

  it("prepends a gender-matched title when includeTitle is true", () => {
    const gender = "neutral";
    const validTitles = fantasyTitlesFor(gender, "any").map((title) => title.text);

    const names = generateNames({
      setting: "fantasy",
      gender,
      count: 10,
      includeTitle: true,
    });

    for (const name of names) {
      expect(validTitles.some((title) => name.startsWith(`${title} `)), name).toBe(true);
    }
  });

  it("appends an epithet when includeNickname is true", () => {
    const names = generateNames({
      setting: "fantasy",
      gender: "neutral",
      count: 10,
      includeNickname: true,
    });

    // Прозвище теперь двух форм: прежний эпитет «the Wise» и словосложение
    // `Storm-Helm`. Обе идут на то же место, и проверяется то, что выпало
    // именно одна из них, а не что-то третье.
    for (const name of names) {
      const tail = name.split(" the ")[1];
      if (tail !== undefined) {
        expect(fantasyEpithets).toContain(`the ${tail}`);
        continue;
      }
      expect(isCompoundNickname(name), name).toBe(true);
    }
  });

  it("combines title and nickname together", () => {
    const gender = "neutral";
    const validTitles = fantasyTitlesFor(gender, "any").map((title) => title.text);

    const names = generateNames({
      setting: "fantasy",
      gender,
      count: 5,
      includeTitle: true,
      includeNickname: true,
    });

    for (const name of names) {
      expect(validTitles.some((title) => name.startsWith(`${title} `)), name).toBe(true);
      const tail = name.split(" the ")[1];
      if (tail !== undefined) {
        expect(fantasyEpithets).toContain(`the ${tail}`);
        continue;
      }
      expect(isCompoundNickname(name), name).toBe(true);
    }
  });
});
