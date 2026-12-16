import { describe, expect, it } from "vitest";

import {
  ELVISH_CURATED_SURNAME_CHANCE,
  elvishCompoundSurname,
  elvishSyllables,
  elvishWrittenNames,
} from "../datasets/fantasyElvish";
import { fantasyDataset } from "../datasets/fantasy";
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
 * Фаза 3 фэнтези, эльфийский регистр, вариант (б): механизмами, а не
 * списками. Под тестом то же, что у гнома, — объём, проводка и соответствие
 * своей же спецификации, — плюс четвёртое, чего у гнома не было:
 *
 * 4. **Переиспользование общей женской решётки.** Эльф пишет решётку только
 *    на мужское поле; женское берёт существующую. Это держится не на
 *    договорённости, а на замере: общая женская решётка не даёт ни одного
 *    стечения со смычным и стоит на 47% гласных, то есть ровно на профиле
 *    эльфийских данных. Тест пинит профиль, чтобы правка общего набора не
 *    сломала регистр молча.
 */

const CURATED_NAMES = {
  male: fantasyRealNamesByCulture.elvish?.male ?? [],
  female: fantasyRealNamesByCulture.elvish?.female ?? [],
};

const GENDERS = ["male", "female"] as const;

function latticeWords(gender: "male" | "female"): Set<string> {
  const { prefixes, suffixes } = elvishSyllables[gender];
  return new Set(
    prefixes.flatMap((prefix) => suffixes.map((suffix) => `${prefix}${suffix}`))
  );
}

function compoundWords(): Set<string> {
  const { stems, heads, joiner } = elvishCompoundSurname;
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

/** Групп гласных в слове — то же приближение слога, что и у гнома. */
function syllables(word: string): number {
  return (word.match(/[aeiouy]+/gi) ?? []).length;
}

/**
 * Правило эльфийского из спецификации, переведённое в латиницу: конец — гласная,
 * сонорная `l n r s m` или фрикативный диграф `th`.
 */
function endsSoft(word: string): boolean {
  return /(?:[aeiouy]|[lnrsm]|th)$/i.test(word);
}

/**
 * Запрет не на смычный вообще, а на смычный в конце слога: смычный годится
 * перед гласной, перед плавной (`dr`, `kl`) и в составе диграфа (`th`, `ch`),
 * но не в конце слова и не перед прочими согласными.
 */
function hasCodaStop(word: string): boolean {
  const letters = word.toLowerCase();
  for (let index = 0; index < letters.length; index += 1) {
    if (!"bpdtkgc".includes(letters[index])) {
      continue;
    }
    const next = letters[index + 1];
    if (next === undefined) {
      return true;
    }
    if (/[aeiouy]/.test(next) || "lrhw".includes(next)) {
      continue;
    }
    return true;
  }
  return false;
}

function isElvish(word: string): boolean {
  return (
    syllables(word) >= 2 &&
    syllables(word) <= 5 &&
    endsSoft(word) &&
    !hasCodaStop(word)
  );
}

/** Стечение со смычным — признак гномьего, то есть того, чем эльф не является. */
function hasStopCluster(word: string): boolean {
  return /(?:[bpdtkg][^aeiouylrhw]|[^aeiouy][bpdtkg](?![aeiouylrhw]))/i.test(word);
}

function vowelShare(words: string[]): number {
  const total = words.reduce((sum, word) => sum + word.length, 0);
  const vowels = words.reduce(
    (sum, word) => sum + (word.match(/[aeiouy]/gi) ?? []).length,
    0
  );
  return vowels / total;
}

describe("объём эльфийского регистра", () => {
  it("набран механизмами: своя решётка 20×20 на мужское, произведение 12×12, по 30 имён", () => {
    expect(elvishSyllables.male.prefixes).toHaveLength(20);
    expect(elvishSyllables.male.suffixes).toHaveLength(20);
    // Женская решётка не написана, а взята: это та же ссылка, а не копия.
    expect(elvishSyllables.female).toBe(fantasyDataset.female);
    for (const gender of GENDERS) {
      expect(CURATED_NAMES[gender], gender).toHaveLength(30);
    }
    expect(elvishCompoundSurname.stems).toHaveLength(12);
    expect(elvishCompoundSurname.heads).toHaveLength(12);
    expect(elvishCompoundSurname.joiner).toBe("");
  });

  it("стоит 115 написанных слов против 390 списками — на 40 меньше гнома", () => {
    // Решётка написана на один пол, а не на два: сорок слов, которых гному
    // пришлось написать, эльфу писать не надо.
    const lattice =
      elvishSyllables.male.prefixes.length + elvishSyllables.male.suffixes.length;
    const compound =
      elvishCompoundSurname.stems.length + elvishCompoundSurname.heads.length;
    const written =
      elvishWrittenNames.male.length + elvishWrittenNames.female.length;
    expect([lattice, compound, written]).toEqual([40, 24, 51]);
    expect(lattice + compound + written).toBe(115);
  });

  it("не повторяет слов ни внутри себя, ни с тем, что уже лежало", () => {
    for (const gender of GENDERS) {
      const { prefixes, suffixes } = elvishSyllables[gender];
      expect(new Set(prefixes).size, gender).toBe(prefixes.length);
      expect(new Set(suffixes).size, gender).toBe(suffixes.length);
      expect(new Set(CURATED_NAMES[gender]).size, gender).toBe(
        CURATED_NAMES[gender].length
      );
      // Слово, которое решётка собирает сама, было бы оплачено дважды.
      expect(
        CURATED_NAMES[gender].filter((name) => latticeWords(gender).has(name)),
        gender
      ).toEqual([]);
    }
    const compound = compoundWords();
    expect(
      fantasySurnamesByCulture.elvish.filter((surname) => compound.has(surname))
    ).toEqual([]);
    expect(compound.size).toBe(144);
    expect(latticeWords("male").size).toBe(400);
  });
});

describe("порог: эльфийский регистр его берёт, остальные четыре — нет", () => {
  it("попадает в селектор", () => {
    expect(offeredFantasyCultures).toContain("elvish");
  });

  it("остальные три выдуманных регистра по-прежнему закрыты", () => {
    // Полурослик из этого списка ушёл в v0.34.0 — механизмами, как гном.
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
    const rates = fantasyCultureRepeatRates(fantasyCultureDepth("elvish"));
    // Имя: 0,36/400 от решётки плюс 0,16/30 от курированного фонда — то же
    // число, что у гнома, потому что та же структура источников.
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
    expect(ELVISH_CURATED_SURNAME_CHANCE).toBe(0.2);
    expect(fantasyCultureMechanisms.elvish?.curatedSurnameChance).toBe(
      ELVISH_CURATED_SURNAME_CHANCE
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
        culture: "elvish",
      })) {
        const firstName = firstNameOf(name);
        if (lattice.has(firstName)) {
          fromLattice.add(firstName);
        } else if (curated.has(firstName)) {
          fromCurated.add(firstName);
        } else {
          expect.fail(`${firstName} не из решётки и не из фонда эльфа`);
        }
      }
    }

    expect(fromLattice.size).toBeGreaterThan(50);
    expect(fromCurated.size).toBeGreaterThan(10);
  });

  it("фамилия приходит и из произведения, и из размеченных тридцати", () => {
    const compound = compoundWords();
    const curated = new Set(fantasySurnamesByCulture.elvish);
    const fromCompound = new Set<string>();
    const fromCurated = new Set<string>();

    for (let batch = 0; batch < 40; batch++) {
      for (const name of generateNames({
        setting: "fantasy",
        gender: "female",
        count: 10,
        culture: "elvish",
      })) {
        const surname = surnameOf(name);
        if (compound.has(surname)) {
          fromCompound.add(surname);
        } else if (curated.has(surname)) {
          fromCurated.add(surname);
        } else {
          expect.fail(`${surname} не из произведения и не из списка эльфа`);
        }
      }
    }

    expect(fromCompound.size).toBeGreaterThan(50);
    expect(fromCurated.size).toBeGreaterThan(5);
  });

  it("«любой пол» под регистром не падает и третьего набора не берёт", () => {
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
        culture: "elvish",
      })) {
        expect(allowed.has(firstNameOf(name)), name).toBe(true);
      }
    }
  });
});

describe("написанные слова отвечают правилу регистра", () => {
  it.each(GENDERS)("курированные имена %s — 2–5 слогов, мягкий конец, без смычного в коде", (gender) => {
    for (const name of CURATED_NAMES[gender]) {
      expect(syllables(name), name).toBeGreaterThanOrEqual(2);
      expect(syllables(name), name).toBeLessThanOrEqual(5);
      expect(endsSoft(name), name).toBe(true);
      expect(hasCodaStop(name), name).toBe(false);
    }
  });

  it("все 400 комбинаций мужской решётки проходят правило механически", () => {
    // Как у гнома: правило выполняется по построению, а не по проверке
    // каждого слова. Приставка кончается гласной, окончание начинается
    // сонорной из непересекающегося набора — стечения не возникает вовсе.
    for (const word of latticeWords("male")) {
      expect(isElvish(word), word).toBe(true);
      expect(hasStopCluster(word), word).toBe(false);
    }
  });

  it("все 144 фамилии-произведения проходят правило и склеиваются одним словом", () => {
    for (const surname of compoundWords()) {
      expect(isElvish(surname), surname).toBe(true);
      expect(surname, surname).toMatch(/^[A-Z][a-z]+$/);
    }
  });

  it("стечений со смычным нет ни в одном написанном слове", () => {
    const written = [
      ...elvishWrittenNames.male,
      ...elvishWrittenNames.female,
      ...elvishCompoundSurname.stems,
      ...elvishCompoundSurname.heads,
      ...elvishSyllables.male.prefixes,
      ...elvishSyllables.male.suffixes,
    ];
    for (const word of written) {
      expect(hasStopCluster(word), word).toBe(false);
    }
  });
});

describe("общая женская решётка годится эльфу — замер, а не аналогия", () => {
  it("правило регистра её не различает, и потому решает не оно", () => {
    // Контроль, ради которого замер и делался: эльфийское правило принимает
    // 90% гномьей женской решётки. Доля прохождения гейта регистр не
    // различает — спецификация это и говорит («правило валидирует, но не
    // различает»), поэтому гипотеза проверяется не ею.
    const female = [...latticeWords("female")];
    expect(female.filter(isElvish).length / female.length).toBeGreaterThan(0.95);
  });

  it("ни одного стечения со смычным и почти половина букв — гласные", () => {
    // Вот это и различает. Общая женская решётка: 0 стечений, 47% гласных.
    // Гномья женская для сравнения: 10% стечений, 31% гласных.
    const female = [...latticeWords("female")];
    expect(female.filter(hasStopCluster)).toEqual([]);
    expect(vowelShare(female)).toBeGreaterThan(0.45);
    // Тот же профиль у эльфийских данных фазы 2 — на нём гипотеза и стоит.
    expect(vowelShare(fantasySurnamesByCulture.elvish)).toBeGreaterThan(0.44);
  });

  it("мужская решётка профилю отвечает, а общая мужская — нет", () => {
    // Почему мужское поле всё-таки пришлось написать: общая мужская решётка
    // даёт 30% стечений со смычным и 32% гласных, то есть звучит гномом.
    const sharedMale = fantasyDataset.male.prefixes.flatMap((prefix) =>
      fantasyDataset.male.suffixes.map((suffix) => `${prefix}${suffix}`)
    );
    expect(sharedMale.filter(hasStopCluster).length).toBeGreaterThan(100);
    expect(vowelShare(sharedMale)).toBeLessThan(0.35);

    const own = [...latticeWords("male")];
    expect(own.filter(hasStopCluster)).toEqual([]);
    expect(vowelShare(own)).toBeGreaterThan(0.45);
  });
});
