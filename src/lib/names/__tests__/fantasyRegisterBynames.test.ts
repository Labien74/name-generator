import { describe, expect, it } from "vitest";
import { generateNames, fantasyTitlesFor } from "../generateNames";
import { fantasyEpithets, fantasyTitles } from "../datasets/fantasyTitlesAndEpithets";
import {
  FANTASY_OWN_TITLE_CHANCE,
  fantasyRegisterBynames,
} from "../datasets/fantasyRegisterBynames";
import type { FantasyCulture, Gender } from "../types";

/**
 * Фаза 4: титулы и прозвища по регистру.
 *
 * До неё титулов было 20 мужских и 7 женских на всё фэнтези, и гномиха с
 * равным шансом выходила `Goddess` или `Fairy`.
 */
const registers = Object.keys(fantasyRegisterBynames) as Exclude<
  FantasyCulture,
  "human_north" | "human_south"
>[];
const genders: Gender[] = ["male", "female"];

/** Доля повтора в группе из шести по вероятности совпадения одной пары. */
const partyOfSix = (pair: number) => 1 - (1 - pair) ** 15;

describe("фэнтезийные титулы", () => {
  it("размечены все шесть выдуманных регистров", () => {
    expect([...registers].sort()).toEqual(
      ["draconic", "dwarvish", "elvish", "halfling", "infernal", "orcish"]
    );
  });

  it("общих титулов не меньше сотни на каждый пол", () => {
    for (const gender of genders) {
      expect(fantasyTitlesFor(gender, "any").length, gender).toBeGreaterThanOrEqual(100);
    }
  });

  it.each(registers)("%s: своих титулов не меньше 25 на каждый пол", (register) => {
    for (const gender of genders) {
      const own = fantasyRegisterBynames[register].titles.filter(
        (title) => title.gender === undefined || title.gender === gender
      );
      expect(own.length, gender).toBeGreaterThanOrEqual(25);
      const open = fantasyTitlesFor(gender, "any").length;
      const pair =
        FANTASY_OWN_TITLE_CHANCE ** 2 / own.length +
        (1 - FANTASY_OWN_TITLE_CHANCE) ** 2 / open;
      // Титул — должность, и два стражника в группе не ошибка, поэтому планка
      // мягче фамильной. До фазы 4 у женщин было 90%.
      expect(partyOfSix(pair), gender).toBeLessThan(0.2);
    }
  });

  it("слово написано один раз: ни повторов, ни чужого регистра", () => {
    const all = [
      ...fantasyTitles,
      ...registers.flatMap((register) => fantasyRegisterBynames[register].titles),
    ].map((title) => title.text);
    expect(all.filter((text, i) => all.indexOf(text) !== i)).toEqual([]);
  });

  it.each(registers)("%s: выдаёт свои и общие титулы и ни одного чужого", (register) => {
    for (const gender of genders) {
      const own = fantasyRegisterBynames[register].titles.map((title) => title.text);
      const allowed = fantasyTitlesFor(gender, register).map((title) => title.text);
      const names = generateNames({
        setting: "fantasy", gender, culture: register, count: 300, includeTitle: true,
      });
      const longest = (name: string) =>
        allowed
          .filter((text) => name.startsWith(`${text} `))
          .sort((a, b) => b.length - a.length)[0];
      expect(names.filter((name) => longest(name) === undefined)).toEqual([]);
      const share = names.filter((name) => own.includes(longest(name))).length / 300;
      expect(share).toBeGreaterThan(0.35);
      expect(share).toBeLessThan(0.65);
    }
  });

  it("весь фонд без регистра получает только общие титулы", () => {
    const open = fantasyTitles.map((title) => title.text);
    for (const gender of ["male", "female", "neutral"] as const) {
      expect(fantasyTitlesFor(gender, "any").every((title) => open.includes(title.text))).toBe(true);
    }
  });
});

describe("фэнтезийные прозвища", () => {
  it("общих эпитетов не меньше сотни, повторов нет ни в одном списке", () => {
    expect(fantasyEpithets.length).toBeGreaterThanOrEqual(100);
    const all = [
      ...fantasyEpithets,
      ...registers.flatMap((register) => fantasyRegisterBynames[register].epithets),
    ];
    expect(all.filter((text, i) => all.indexOf(text) !== i)).toEqual([]);
    expect(all.filter((text) => !/^the [A-Z]/.test(text))).toEqual([]);
  });

  it.each(registers)("%s: повтор прозвища ниже фамильной планки 10,08%%", (register) => {
    const { epithets, compound } = fantasyRegisterBynames[register];
    const product = compound.stems.length * compound.heads.length;
    expect(new Set(compound.stems).size).toBe(compound.stems.length);
    expect(new Set(compound.heads).size).toBe(compound.heads.length);
    const pair =
      0.25 / product + 0.0625 / epithets.length + 0.0625 / fantasyEpithets.length;
    expect(partyOfSix(pair)).toBeLessThan(0.1008);
  });

  it("основы и вершины не совпадают: `Stone-Stone` не соберётся", () => {
    for (const register of registers) {
      const { stems, heads } = fantasyRegisterBynames[register].compound;
      expect(stems.filter((stem) => heads.includes(stem)), register).toEqual([]);
    }
  });

  it.each(registers)("%s: прозвище берётся из своих списков и общих эпитетов", (register) => {
    const { epithets, compound } = fantasyRegisterBynames[register];
    const products = new Set(
      compound.stems.flatMap((stem) =>
        compound.heads.map((head) => `${stem}${compound.joiner}${head}`)
      )
    );
    const names = generateNames({
      setting: "fantasy", gender: "any", culture: register, count: 300, includeNickname: true,
    });
    let own = 0;
    for (const name of names) {
      // Имя и фамилия — по одному слову, всё после них — прозвище.
      const nickname = name.split(" ").slice(2).join(" ");
      const mine = products.has(nickname) || epithets.includes(nickname);
      if (mine) own += 1;
      expect(mine || fantasyEpithets.includes(nickname), name).toBe(true);
    }
    expect(own / 300).toBeGreaterThan(0.6);
  });
});
