import { describe, expect, it } from "vitest";

import {
  DWARVISH_CURATED_SURNAME_CHANCE,
  dwarvishCompoundSurname,
  dwarvishSyllables,
  dwarvishWrittenNames,
} from "../datasets/fantasyDwarvish";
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
 * Фаза 3 фэнтези, гномий регистр, вариант (б): механизмами, а не списками.
 *
 * Под тестом три разных вещи, и их стоит различать:
 *
 * 1. **Объём** — сколько слов написано и какую долю повтора они дают. Числа
 *    считает порог, а не этот файл; здесь они закреплены замером, чтобы
 *    правка данных или долей не поехала молча.
 * 2. **Проводка** — слоги и произведение словосложения обязаны реально
 *    попадать в выдачу. До фазы 3 движок под регистром брал только
 *    курированный фонд, то есть объявленный источник и источник выдачи
 *    расходились.
 * 3. **Соответствие своей же спецификации** — написанные слова проверяются
 *    правилом регистра из [FANTASY-NAMING.md](../../../../docs/FANTASY-NAMING.md):
 *    мужское 1–3 слога и не кончается гласной, женское до 4 слогов и может,
 *    у обоих обязателен смычный или стечение согласных.
 */

const CURATED_NAMES = {
  male: fantasyRealNamesByCulture.dwarvish?.male ?? [],
  female: fantasyRealNamesByCulture.dwarvish?.female ?? [],
};

const GENDERS = ["male", "female"] as const;

function latticeWords(gender: "male" | "female"): Set<string> {
  const { prefixes, suffixes } = dwarvishSyllables[gender];
  return new Set(
    prefixes.flatMap((prefix) => suffixes.map((suffix) => `${prefix}${suffix}`))
  );
}

function compoundWords(): Set<string> {
  const { stems, heads, joiner } = dwarvishCompoundSurname;
  return new Set(
    stems.flatMap((stem) => heads.map((head) => `${stem}${joiner}${head}`))
  );
}

function firstNameOf(name: string): string {
  return name.slice(0, name.indexOf(" "));
}

function surnameOf(name: string): string {
  return name.slice(name.indexOf(" ") + 1);
}

/** Групп гласных в слове — то же приближение слога, что и в спецификации. */
function syllables(word: string): number {
  return (word.match(/[aeiouy]+/gi) ?? []).length;
}

/** Смычный или стечение согласных — обязательный признак гномьего. */
function hasStopOrCluster(word: string): boolean {
  return /[bpdtkg]/i.test(word) || /[^aeiouy]{2}/i.test(word);
}

describe("объём гномьего регистра", () => {
  it("набран механизмами: решётка 20×20 на пол, произведение 12×12, по 30 имён", () => {
    // Числа варианта (б) из ROADMAP, и каждое здесь — то, что реально
    // написано, а не то, что объявлено порогу.
    for (const gender of GENDERS) {
      expect(dwarvishSyllables[gender].prefixes, gender).toHaveLength(20);
      expect(dwarvishSyllables[gender].suffixes, gender).toHaveLength(20);
      expect(CURATED_NAMES[gender], gender).toHaveLength(30);
    }
    expect(dwarvishCompoundSurname.stems).toHaveLength(12);
    expect(dwarvishCompoundSurname.heads).toHaveLength(12);
    // Слитно, а не через дефис: дефис в этом проекте занят прозвищем
    // (`Iron-Hand`), и фамилия с ним читалась бы вторым прозвищем.
    expect(dwarvishCompoundSurname.joiner).toBe("");
  });

  it("стоит 158 написанных слов против 393 списками", () => {
    const lattice = GENDERS.reduce(
      (sum, gender) =>
        sum +
        dwarvishSyllables[gender].prefixes.length +
        dwarvishSyllables[gender].suffixes.length,
      0
    );
    const compound =
      dwarvishCompoundSurname.stems.length + dwarvishCompoundSurname.heads.length;
    const written = dwarvishWrittenNames.male.length + dwarvishWrittenNames.female.length;
    expect([lattice, compound, written]).toEqual([80, 24, 54]);
    expect(lattice + compound + written).toBe(158);
  });

  it("не повторяет слов ни внутри себя, ни с тем, что уже лежало", () => {
    for (const gender of GENDERS) {
      const { prefixes, suffixes } = dwarvishSyllables[gender];
      expect(new Set(prefixes).size, gender).toBe(prefixes.length);
      expect(new Set(suffixes).size, gender).toBe(suffixes.length);
      expect(new Set(CURATED_NAMES[gender]).size, gender).toBe(
        CURATED_NAMES[gender].length
      );
      // Курированное имя, которое решётка способна собрать сама, — это
      // оплаченное дважды слово: порог считает источники различными.
      const collisions = CURATED_NAMES[gender].filter((name) =>
        latticeWords(gender).has(name)
      );
      expect(collisions, gender).toEqual([]);
    }
    // Произведение не должно воспроизводить размеченную фамилию по той же
    // причине.
    const compound = compoundWords();
    expect(
      fantasySurnamesByCulture.dwarvish.filter((surname) => compound.has(surname))
    ).toEqual([]);
    expect(compound.size).toBe(144);
  });
});

describe("порог: гномий регистр его берёт, ненабитые — нет", () => {
  it("попадает в селектор", () => {
    expect(offeredFantasyCultures).toContain("dwarvish");
  });

  it("ненабитые выдуманные регистры по-прежнему закрыты", () => {
    // Фаза 3 открывает регистры по одному, и это проверяется явно: иначе
    // ошибка в общем механизме выпустила бы в селектор тех, под кем так и
    // лежат 30 фамилий и горстка имён. Эльф из этого списка ушёл в v0.33.0,
    // полурослик в v0.34.0 — у каждого свой файл, который проверяет его так же.
    for (const culture of ["orcish", "draconic", "infernal"] as const) {
      expect(offeredFantasyCultures, culture).not.toContain(culture);
    }
    expect(offeredFantasyCultures).toEqual([
      "elvish",
      "dwarvish",
      "halfling",
      "human_north",
      "human_south",
    ]);
  });

  it("держится ниже планки с запасом, а не впритык", () => {
    const rates = fantasyCultureRepeatRates(fantasyCultureDepth("dwarvish"));
    // Имя: 0,36/400 от решётки плюс 0,16/30 от курированного фонда.
    expect(rates.firstNames.male).toBeCloseTo(0.09025, 5);
    expect(rates.firstNames.female).toBeCloseTo(0.09025, 5);
    // Фамилия: 0,64/144 от произведения плюс 0,04/30 от списка.
    expect(rates.surnames.male).toBeCloseTo(0.08387, 5);
    expect(rates.surnames.female).toBeCloseTo(0.08387, 5);
    for (const half of ["firstNames", "surnames"] as const) {
      for (const gender of GENDERS) {
        expect(rates[half][gender], `${half}/${gender}`).toBeLessThan(
          FANTASY_CULTURE_MAX_REPEAT
        );
      }
    }
  });

  it("долю размеченного списка фамилий держит там, где сумма минимальна", () => {
    expect(DWARVISH_CURATED_SURNAME_CHANCE).toBe(0.2);
    expect(fantasyCultureMechanisms.dwarvish?.curatedSurnameChance).toBe(
      DWARVISH_CURATED_SURNAME_CHANCE
    );
  });
});

describe("проводка: заявленные источники реально попадают в выдачу", () => {
  it.each(GENDERS)("имя %s приходит и из решётки, и из курированного фонда", (gender) => {
    const lattice = latticeWords(gender);
    const curated = new Set(CURATED_NAMES[gender]);
    const fromLattice = new Set<string>();
    const fromCurated = new Set<string>();

    for (let batch = 0; batch < 40; batch++) {
      for (const name of generateNames({
        setting: "fantasy",
        gender,
        count: 10,
        culture: "dwarvish",
      })) {
        const firstName = firstNameOf(name);
        if (lattice.has(firstName)) {
          fromLattice.add(firstName);
        } else if (curated.has(firstName)) {
          fromCurated.add(firstName);
        } else {
          expect.fail(`${firstName} не из решётки и не из фонда гнома`);
        }
      }
    }

    // 400 выдач при доле решётки 60% — обе половины обязаны встретиться.
    expect(fromLattice.size).toBeGreaterThan(50);
    expect(fromCurated.size).toBeGreaterThan(10);
  });

  it("фамилия приходит и из произведения, и из размеченных тридцати", () => {
    const compound = compoundWords();
    const curated = new Set(fantasySurnamesByCulture.dwarvish);
    const fromCompound = new Set<string>();
    const fromCurated = new Set<string>();

    for (let batch = 0; batch < 40; batch++) {
      for (const name of generateNames({
        setting: "fantasy",
        gender: "male",
        count: 10,
        culture: "dwarvish",
      })) {
        const surname = surnameOf(name);
        if (compound.has(surname)) {
          fromCompound.add(surname);
        } else if (curated.has(surname)) {
          fromCurated.add(surname);
        } else {
          expect.fail(`${surname} не из произведения и не из списка гнома`);
        }
      }
    }

    expect(fromCompound.size).toBeGreaterThan(50);
    expect(fromCurated.size).toBeGreaterThan(5);
  });

  it("«любой пол» под регистром не падает и третьего набора не берёт", () => {
    // Третий слоговый набор — это полурослик (замер фазы 2), и у гнома его
    // нет вовсе. До фазы 3 монета на три стороны отправляла бы треть
    // запросов в пустой пул.
    const allowed = new Set([
      ...latticeWords("male"),
      ...latticeWords("female"),
      ...CURATED_NAMES.male,
      ...CURATED_NAMES.female,
    ]);
    for (let batch = 0; batch < 20; batch++) {
      for (const name of generateNames({
        setting: "fantasy",
        gender: "any",
        count: 10,
        culture: "dwarvish",
      })) {
        expect(allowed.has(firstNameOf(name)), name).toBe(true);
      }
    }
  });
});

describe("написанные слова отвечают правилу регистра", () => {
  it("мужские — 1–3 слога, не кончаются гласной, со смычным или стечением", () => {
    for (const name of CURATED_NAMES.male) {
      expect(syllables(name), name).toBeLessThanOrEqual(3);
      expect(syllables(name), name).toBeGreaterThanOrEqual(1);
      expect(/[aeiouy]$/i.test(name), name).toBe(false);
      expect(hasStopOrCluster(name), name).toBe(true);
    }
    for (const word of latticeWords("male")) {
      expect(syllables(word), word).toBeLessThanOrEqual(3);
      expect(/[aeiouy]$/i.test(word), word).toBe(false);
      expect(hasStopOrCluster(word), word).toBe(true);
    }
  });

  it("женские — до 4 слогов, со смычным или стечением; гласная на конце разрешена", () => {
    for (const name of CURATED_NAMES.female) {
      expect(syllables(name), name).toBeLessThanOrEqual(4);
      expect(hasStopOrCluster(name), name).toBe(true);
    }
    for (const word of latticeWords("female")) {
      expect(syllables(word), word).toBeLessThanOrEqual(4);
      expect(hasStopOrCluster(word), word).toBe(true);
    }
    // Не требование, а перевес: женский набор отличается от мужского именно
    // тем, что мягкий конец ему разрешён, и он там есть.
    const soft = [...latticeWords("female")].filter((word) => /[aeiouy]$/i.test(word));
    expect(soft.length).toBeGreaterThan(100);
  });

  it("фамилии-произведения склеиваются одним словом с заглавной основой", () => {
    for (const surname of compoundWords()) {
      expect(surname, surname).toMatch(/^[A-Z][a-z]+$/);
    }
  });
});
