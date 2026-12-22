import { describe, expect, it } from "vitest";

import {
  draconicCompoundSurname,
  draconicSyllables,
  draconicWrittenNames,
} from "../datasets/fantasyDraconic";
import {
  infernalCompoundSurname,
  infernalSyllables,
  infernalWrittenNames,
} from "../datasets/fantasyInfernal";
import {
  orcishCompoundSurname,
  orcishSyllables,
  orcishWrittenNames,
} from "../datasets/fantasyOrcish";
import { fantasyCultureMechanisms } from "../datasets/fantasyCultureMechanisms";
import { fantasyRealNamesByCulture } from "../datasets/fantasyRealNames";
import { fantasySurnamesByCulture } from "../datasets/fantasySurnames";
import { FANTASY_CULTURE_MAX_REPEAT } from "../cultureThreshold";
import {
  fantasyCultureDepth,
  fantasyCultureRepeatRates,
  generateNames,
  offeredFantasyCultures,
} from "../generateNames";

/**
 * Фаза 3 фэнтези, три последних регистра — орк, инферно, дракон. Файл один на
 * всех: это весь класс «выдуманных» из FANTASY-NAMING.md, у которых источника
 * нет, и слово принимается по соответствию нашей же записанной системе.
 * Объём и проводка проверяются одинаково, правила — у каждого свои.
 */

const GENDERS = ["male", "female"] as const;
type Side = (typeof GENDERS)[number];

const REGISTERS = {
  orcish: {
    syllables: orcishSyllables,
    surname: orcishCompoundSurname,
    written: orcishWrittenNames,
    // Семь мужских и два женских разметила ещё фаза 2.
    writtenSizes: [23, 28],
    cost: 155,
  },
  infernal: {
    syllables: infernalSyllables,
    surname: infernalCompoundSurname,
    written: infernalWrittenNames,
    writtenSizes: [24, 30],
    cost: 158,
  },
  draconic: {
    syllables: draconicSyllables,
    surname: draconicCompoundSurname,
    written: draconicWrittenNames,
    writtenSizes: [30, 30],
    cost: 164,
  },
} as const;

type Register = keyof typeof REGISTERS;
const NAMES = Object.keys(REGISTERS) as Register[];

const curated = (register: Register, side: Side) =>
  fantasyRealNamesByCulture[register]?.[side] ?? [];

const lattice = (register: Register, side: Side) => {
  const { prefixes, suffixes } = REGISTERS[register].syllables[side];
  return prefixes.flatMap((p) => suffixes.map((s) => `${p}${s}`));
};

const products = (register: Register) => {
  const { stems, heads, joiner } = REGISTERS[register].surname;
  return stems.flatMap((s) => heads.map((h) => `${s}${joiner}${h}`));
};

/** Групп гласных в слове — то же приближение слога, что в спецификации. */
const syllableCount = (word: string) => (word.match(/[aeiouy]+/gi) ?? []).length;
const endsVowel = (word: string) => /[aeiouy]$/i.test(word);
const share = (words: string[], test: (word: string) => boolean) =>
  words.filter(test).length / words.length;

describe.each(NAMES)("объём и порог: %s", (register) => {
  const data = REGISTERS[register];

  it("набран механизмами той же формы, что у первых трёх", () => {
    for (const side of GENDERS) {
      expect(data.syllables[side].prefixes).toHaveLength(20);
      expect(data.syllables[side].suffixes).toHaveLength(20);
      expect(curated(register, side), side).toHaveLength(30);
    }
    expect(data.surname.stems).toHaveLength(12);
    expect(data.surname.heads).toHaveLength(12);
    expect(GENDERS.map((side) => data.written[side].length)).toEqual(data.writtenSizes);
    expect(80 + 24 + data.written.male.length + data.written.female.length).toBe(
      data.cost
    );
  });

  it("не платит за одно слово дважды", () => {
    for (const side of GENDERS) {
      expect(new Set(lattice(register, side)).size, side).toBe(400);
    }
    expect(new Set(products(register)).size).toBe(144);
    const all = [
      ...lattice(register, "male"),
      ...lattice(register, "female"),
      ...curated(register, "male"),
      ...curated(register, "female"),
      ...products(register),
      ...fantasySurnamesByCulture[register],
    ];
    expect(all.filter((word, index) => all.indexOf(word) !== index)).toEqual([]);
  });

  it("склеивается одним словом, без трёх одинаковых букв подряд", () => {
    for (const word of [
      ...lattice(register, "male"),
      ...lattice(register, "female"),
      ...products(register),
    ]) {
      expect(word).toMatch(/^[A-Z][a-z]+$/);
      expect(word).not.toMatch(/(.)\1\1/i);
    }
  });

  it("проходит порог и попадает в селектор", () => {
    const rates = fantasyCultureRepeatRates(fantasyCultureDepth(register));
    for (const side of GENDERS) {
      expect(rates.firstNames[side]).toBeCloseTo(0.09025, 5);
      expect(rates.surnames[side]).toBeCloseTo(0.08387, 5);
      expect(rates.firstNames[side]).toBeLessThan(FANTASY_CULTURE_MAX_REPEAT);
    }
    expect(fantasyCultureMechanisms[register]?.curatedSurnameChance).toBe(0.2);
    expect(offeredFantasyCultures).toContain(register);
  });

  it.each([...GENDERS, "any"] as const)("выдача (%s) берётся из всех источников и только из них", (gender) => {
    const sides = gender === "any" ? GENDERS : [gender];
    const latticeSet = new Set(sides.flatMap((side) => lattice(register, side)));
    const curatedSet = new Set(sides.flatMap((side) => curated(register, side)));
    const productSet = new Set(products(register));
    const listSet = new Set(fantasySurnamesByCulture[register]);
    const seen = { lattice: 0, curated: 0, product: 0, list: 0 };

    for (let batch = 0; batch < 40; batch++) {
      for (const name of generateNames({
        setting: "fantasy",
        gender,
        count: 10,
        culture: register,
      })) {
        const [first, last] = name.split(" ");
        if (latticeSet.has(first)) seen.lattice++;
        else if (curatedSet.has(first)) seen.curated++;
        else expect.fail(`имя ${first} не из регистра ${register}`);
        if (productSet.has(last)) seen.product++;
        else if (listSet.has(last)) seen.list++;
        else expect.fail(`фамилия ${last} не из регистра ${register}`);
      }
    }
    // 400 выдач при долях 60/40 и 80/20: каждый источник обязан встретиться.
    for (const [source, count] of Object.entries(seen)) {
      expect(count, source).toBeGreaterThan(20);
    }
  });
});

describe("правило орка: пол частотой, а не формой", () => {
  it("мужское — 1–3 слога и всегда кончается согласным", () => {
    for (const name of [...lattice("orcish", "male"), ...orcishWrittenNames.male]) {
      expect(syllableCount(name), name).toBeGreaterThanOrEqual(1);
      expect(syllableCount(name), name).toBeLessThanOrEqual(3);
      expect(endsVowel(name), name).toBe(false);
    }
  });

  it("женское — до 3 слогов, гласная на конце у 39–40%, как в выборке", () => {
    for (const words of [lattice("orcish", "female"), curated("orcish", "female")]) {
      for (const name of words) {
        expect(syllableCount(name), name).toBeLessThanOrEqual(3);
      }
      expect(share(words, endsVowel)).toBeCloseTo(0.4, 2);
    }
  });
});

describe("правило инферно: три ветви окончаний", () => {
  const MALE = {
    greek: /(?:os|as|is|on|ai)$/,
    latin: /us$/,
    hebrew: /(?:el|al|ot|oth|oph|och|ech|ich|im)$/,
  };
  // Конец на -a у греческой и латинской ветви общий, различить их нечем.
  const FEMALE = { classical: /(?:a|eis)$/, hebrew: /(?:ith|el)$/ };

  it("каждое слово 2–4 слога и кончается по одной из ветвей", () => {
    for (const [side, branches] of [
      ["male", MALE],
      ["female", FEMALE],
    ] as const) {
      const words = [...lattice("infernal", side), ...curated("infernal", side)];
      for (const name of words) {
        expect(syllableCount(name), name).toBeGreaterThanOrEqual(2);
        expect(syllableCount(name), name).toBeLessThanOrEqual(4);
        const hits = Object.values(branches).filter((ending) => ending.test(name));
        expect(hits, name).toHaveLength(1);
      }
    }
  });

  it("ни одна ветвь не вытесняет остальные", () => {
    for (const ending of Object.values(MALE)) {
      expect(share(lattice("infernal", "male"), (w) => ending.test(w))).toBeGreaterThanOrEqual(0.25);
      expect(share(curated("infernal", "male"), (w) => ending.test(w))).toBeGreaterThanOrEqual(0.25);
    }
    for (const words of [lattice("infernal", "female"), curated("infernal", "female")]) {
      expect(share(words, (w) => FEMALE.hebrew.test(w))).toBeGreaterThanOrEqual(0.25);
    }
  });
});

describe("правило дракона: метка — частота, а не гейт", () => {
  /** Придыхательное стечение, удвоенная долгая или `-ash` / `-esh`. */
  const marked = (word: string) =>
    /[bgdjrt]h|dj|aa|ee|ii|oo|uu|[ae]sh$/i.test(word);

  it("личные имена — 2–3 слога", () => {
    for (const side of GENDERS) {
      for (const name of [...lattice("draconic", side), ...curated("draconic", side)]) {
        expect(syllableCount(name), name).toBeGreaterThanOrEqual(2);
        expect(syllableCount(name), name).toBeLessThanOrEqual(3);
      }
    }
  });

  it("метка стоит у 53% мужских и 24% женских, как в выборке", () => {
    for (const [side, target] of [
      ["male", 0.53],
      ["female", 0.24],
    ] as const) {
      for (const words of [lattice("draconic", side), curated("draconic", side)]) {
        expect(Math.abs(share(words, marked) - target), side).toBeLessThan(0.03);
      }
    }
  });

  it("клановое имя — 4–5 слогов, и метка у каждого: узнаваемость держит оно", () => {
    for (const clan of products("draconic")) {
      expect(syllableCount(clan), clan).toBeGreaterThanOrEqual(4);
      expect(syllableCount(clan), clan).toBeLessThanOrEqual(5);
      expect(marked(clan), clan).toBe(true);
    }
  });
});

describe("регистры различает инвентарь", () => {
  it("ни одно имя трёх регистров не собирается другим регистром", () => {
    // Правила принимают и чужое (спецификация, «Главный вывод проверки»),
    // поэтому различие обязаны держать сами слова.
    const owners = new Map<string, string>();
    for (const culture of offeredFantasyCultures) {
      const mechanisms = fantasyCultureMechanisms[culture];
      const words = new Set(
        GENDERS.flatMap((side) => [
          ...(fantasyRealNamesByCulture[culture]?.[side] ?? []),
          ...(mechanisms?.syllables?.[side]?.prefixes ?? []).flatMap((p) =>
            (mechanisms?.syllables?.[side]?.suffixes ?? []).map((s) => `${p}${s}`)
          ),
        ])
      );
      for (const word of words) {
        expect(owners.get(word), word).toBeUndefined();
        owners.set(word, culture);
      }
    }
  });
});
