import { describe, expect, it } from "vitest";

import {
  HALFLING_CURATED_SURNAME_CHANCE,
  HALFLING_HABITATIONAL_HEADS,
  halflingCompoundSurname,
  halflingSyllables,
  halflingWrittenNames,
} from "../datasets/fantasyHalfling";
import { fantasyDataset } from "../datasets/fantasy";
import { fantasyCultureMechanisms } from "../datasets/fantasyCultureMechanisms";
import { fantasyRealNamesByCulture } from "../datasets/fantasyRealNames";
import { fantasySurnamesByCulture } from "../datasets/fantasySurnames";
import { realisticDataset } from "../datasets/realistic";
import { secondElementCensus } from "../census";
import { FANTASY_CULTURE_MAX_REPEAT } from "../cultureThreshold";
import {
  fantasyCultureDepth,
  fantasyCultureRepeatRates,
  generateNames,
  offeredFantasyCultures,
} from "../generateNames";
import type { RealisticPeriod } from "../types";

/**
 * Фаза 3 фэнтези, полуросличий регистр, вариант (б): механизмами, а не
 * списками. Под тестом то же, что у гнома и эльфа, — объём, проводка и
 * соответствие своей же спецификации, — плюс два замера, которых не было ни у
 * того, ни у другого:
 *
 * 1. **Шесть размеченных имён лежали в третьем наборе** (`neutral`), которого
 *    селектор пола не спрашивает с v0.26.0, то есть в зачёт регистру не шли.
 *    Замер по собственному посчитанному английскому фонду проекта показывает,
 *    в какое поле их переложить: все шесть ложатся на мужскую сторону
 *    признака. Признак при этом даёт шансы, а не доказательство, поэтому
 *    раскладка вышла 4 + 2 — `Wren` и `Briar` лежат в женском поле решением
 *    владельца, и тест держит цену этого решения, а не его вкус.
 * 2. **Фамилия полурослика рискует читаться настоящей английской.** Риск
 *    измерен по тому же фонду и снят выбором вершин: предметные вершины
 *    (`barrel`, `kettle`, `whistle`) в английских фамилиях не встречаются ни
 *    разу, топонимические (`-ton`, `-ley`, `-ford`) встречаются постоянно.
 */

const CURATED_NAMES = {
  male: fantasyRealNamesByCulture.halfling?.male ?? [],
  female: fantasyRealNamesByCulture.halfling?.female ?? [],
};

const GENDERS = ["male", "female"] as const;

/** Шесть имён разметки фазы 2 — те, что лежали в третьем наборе. */
const PHASE_2_SIX = ["Robin", "Rowan", "Ashwyn", "Sage", "Wren", "Briar"];

const PERIODS = Object.keys(realisticDataset) as RealisticPeriod[];

/**
 * Культуры английского ономастикона в реалистичном фонде проекта. Ими
 * меряется профиль, по которому полуросличьи имена делятся на поля: регистр
 * выведен из английских деревенских слов, поэтому эталон у него не выдуманный,
 * а посчитанный — тот же, что у реалистичной половины приложения.
 */
const ENGLISH_CULTURES = [
  "england",
  "anglo_saxon",
  "british_america",
  "canada_en",
  "GB",
  "US",
  "IE",
];

function latticeWords(gender: "male" | "female"): Set<string> {
  const { prefixes, suffixes } = halflingSyllables[gender];
  return new Set(
    prefixes.flatMap((prefix) => suffixes.map((suffix) => `${prefix}${suffix}`))
  );
}

function compoundWords(): Set<string> {
  const { stems, heads, joiner } = halflingCompoundSurname;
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

/** Групп гласных в слове — то же приближение слога, что у гнома и эльфа. */
function syllables(word: string): number {
  return (word.match(/[aeiouy]+/gi) ?? []).length;
}

/**
 * Правило полуросличьего из спецификации, переведённое в латиницу: до четырёх
 * слогов, конец — гласная или `n r l t d k s y m`, никаких придыхательных
 * диграфов.
 */
function endsSoft(word: string): boolean {
  return /[aeiouynrltdksm]$/i.test(word);
}

/**
 * Придыхательные диграфы — те, которыми спецификация метит чужие регистры:
 * `th` у эльфа и гнома, `bh` / `jh` / `dh` у дракона, `kh` / `zh` у инферно.
 * `ch` сюда входит по контрольной выборке: `Эррих` — единственное из 34
 * канонических полуросличьих имён, которое правилу не отвечает.
 *
 * `sh`, `gh` и `ph` из списка **убраны**: в английском они не придыхательные,
 * а обычные — `Ash`, `Marsh`, `High`, и `Ashwyn` из разметки фазы 2 стоит
 * ровно на этом. Шире список был бы запретом на английские слова в регистре,
 * выведенном из английских слов.
 */
function hasAspirate(word: string): boolean {
  return /(?:th|ch|kh|zh|bh|dh|jh)/i.test(word);
}

function isHalfling(word: string): boolean {
  return (
    syllables(word) >= 1 &&
    syllables(word) <= 4 &&
    endsSoft(word) &&
    !hasAspirate(word)
  );
}

/**
 * Конец на **произносимую** гласную — признак, по которому английский фонд
 * делит пол. Немое финальное `-e` (`Sage`, `bottle`) гласной не считается:
 * иначе признак мерил бы орфографию, а не звучание.
 */
function endsVowel(word: string): boolean {
  const letters = word.toLowerCase();
  return /[aiouy]$/.test(letters) || /[aeiou]e$/.test(letters);
}

/** Кончается ли слово топонимической вершиной — одно определение на три замера. */
function endsWithHabitationalHead(word: string): boolean {
  const letters = word.toLowerCase();
  return HALFLING_HABITATIONAL_HEADS.some(
    (head) => letters.endsWith(head) && letters.length > head.length + 1
  );
}

function vowelEndShare(words: string[]): number {
  return words.filter(endsVowel).length / words.length;
}

/** Английские имена реалистичного фонда — эталон профиля, а не выдумка. */
function englishForenames(gender: "male" | "female"): string[] {
  const names = new Set<string>();
  for (const period of PERIODS) {
    for (const entry of realisticDataset[period][gender]) {
      if (entry.culture !== undefined && ENGLISH_CULTURES.includes(entry.culture)) {
        names.add(entry.name);
      }
    }
  }
  return [...names];
}

/** Английские вторые элементы реалистичного фонда — эталон «настоящей фамилии». */
function englishSurnames(): string[] {
  const words = new Set<string>();
  for (const period of PERIODS) {
    if (!/western_europe|north_america/.test(period)) {
      continue;
    }
    for (const gender of ["male", "female", "neutral"] as const) {
      for (const word of secondElementCensus(period, gender, ENGLISH_CULTURES).words) {
        words.add(word.toLowerCase());
      }
    }
  }
  return [...words];
}

describe("объём полуросличьего регистра", () => {
  it("набран механизмами: решётка 20×20 на пол, произведение 12×12, 28 и 32 имени", () => {
    for (const gender of GENDERS) {
      expect(halflingSyllables[gender].prefixes, gender).toHaveLength(20);
      expect(halflingSyllables[gender].suffixes, gender).toHaveLength(20);
    }
    // Поля неравны: шесть размеченных имён легли 4 + 2, а не 6 + 0, —
    // см. блок про третий набор.
    expect(CURATED_NAMES.male).toHaveLength(28);
    expect(CURATED_NAMES.female).toHaveLength(32);
    expect(halflingCompoundSurname.stems).toHaveLength(12);
    expect(halflingCompoundSurname.heads).toHaveLength(12);
    expect(halflingCompoundSurname.joiner).toBe("");
  });

  it("стоит 158 написанных слов против 393 списками — ровно как гном", () => {
    // Эльфийской экономии здесь нет и быть не может: общая женская решётка
    // уже отдана эльфу, общая мужская звучит гномом, а третья — та самая, что
    // звучит полуросликом, — в зачёт не идёт (см. блок про третий набор).
    const lattice = GENDERS.reduce(
      (sum, gender) =>
        sum +
        halflingSyllables[gender].prefixes.length +
        halflingSyllables[gender].suffixes.length,
      0
    );
    const compound =
      halflingCompoundSurname.stems.length + halflingCompoundSurname.heads.length;
    const written =
      halflingWrittenNames.male.length + halflingWrittenNames.female.length;
    expect([lattice, compound, written]).toEqual([80, 24, 54]);
    expect(lattice + compound + written).toBe(158);
  });

  it("шесть размеченных имён зачтены, а не написаны заново", () => {
    // Ровно те шесть слов, которые фаза 2 разметила полуросличьими. Они не
    // написаны фазой 3 и в счёт 158 не входят: 24 + 4 = 28 мужских,
    // 30 + 2 = 32 женских.
    expect(halflingWrittenNames.male).toHaveLength(24);
    expect(halflingWrittenNames.female).toHaveLength(30);
    for (const name of PHASE_2_SIX) {
      expect(
        [...CURATED_NAMES.male, ...CURATED_NAMES.female],
        name
      ).toContain(name);
    }
    expect(PHASE_2_SIX.filter((name) => CURATED_NAMES.male.includes(name)))
      .toEqual(["Robin", "Rowan", "Ashwyn", "Sage"]);
    expect(PHASE_2_SIX.filter((name) => CURATED_NAMES.female.includes(name)))
      .toEqual(["Wren", "Briar"]);
  });

  it("не повторяет слов ни внутри себя, ни с тем, что уже лежало", () => {
    for (const gender of GENDERS) {
      const { prefixes, suffixes } = halflingSyllables[gender];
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
    // Приставки мужского и женского наборов не пересекаются — как у гнома.
    expect(
      halflingSyllables.male.prefixes.filter((prefix) =>
        halflingSyllables.female.prefixes.includes(prefix)
      )
    ).toEqual([]);
    const compound = compoundWords();
    expect(
      fantasySurnamesByCulture.halfling.filter((surname) => compound.has(surname))
    ).toEqual([]);
    expect(compound.size).toBe(144);
    expect(latticeWords("male").size).toBe(400);
    expect(latticeWords("female").size).toBe(400);
  });
});

describe("порог: полуросличий регистр его берёт, остальные три — нет", () => {
  it("попадает в селектор", () => {
    expect(offeredFantasyCultures).toContain("halfling");
  });

  it("остальные три выдуманных регистра по-прежнему закрыты", () => {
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
    const rates = fantasyCultureRepeatRates(fantasyCultureDepth("halfling"));
    // Имя: 0,36/400 от решётки плюс 0,16/N от курированного фонда. У гнома и
    // эльфа N = 30 в обоих полях и число одно; здесь поля неравны (28 и 32),
    // поэтому и повторы разные — и порог смотрит на худшее из двух.
    expect(rates.firstNames.male).toBeCloseTo(0.09556, 5);
    expect(rates.firstNames.female).toBeCloseTo(0.08559, 5);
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
    // Оптимум пересчитан, а не скопирован: `30(1-p) = 144p` → p ≈ 0,172.
    // Совпал с гномьим и эльфийским потому, что совпали обе глубины.
    expect(HALFLING_CURATED_SURNAME_CHANCE).toBe(0.2);
    expect(fantasyCultureMechanisms.halfling?.curatedSurnameChance).toBe(
      HALFLING_CURATED_SURNAME_CHANCE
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
        culture: "halfling",
      })) {
        const firstName = firstNameOf(name);
        if (lattice.has(firstName)) {
          fromLattice.add(firstName);
        } else if (curated.has(firstName)) {
          fromCurated.add(firstName);
        } else {
          expect.fail(`${firstName} не из решётки и не из фонда полурослика`);
        }
      }
    }

    expect(fromLattice.size).toBeGreaterThan(50);
    expect(fromCurated.size).toBeGreaterThan(10);
  });

  it("фамилия приходит и из произведения, и из размеченных тридцати", () => {
    const compound = compoundWords();
    const curated = new Set(fantasySurnamesByCulture.halfling);
    const fromCompound = new Set<string>();
    const fromCurated = new Set<string>();

    for (let batch = 0; batch < 40; batch++) {
      for (const name of generateNames({
        setting: "fantasy",
        gender: "male",
        count: 10,
        culture: "halfling",
      })) {
        const surname = surnameOf(name);
        if (compound.has(surname)) {
          fromCompound.add(surname);
        } else if (curated.has(surname)) {
          fromCurated.add(surname);
        } else {
          expect.fail(`${surname} не из произведения и не из списка полурослика`);
        }
      }
    }

    expect(fromCompound.size).toBeGreaterThan(50);
    expect(fromCurated.size).toBeGreaterThan(5);
  });

  it("«любой пол» под регистром не падает и третьего набора не берёт", () => {
    // Третий набор регистру больше не принадлежит вовсе: шесть его имён
    // переложены в поля пола (4 + 2), и `fantasyCultureGenders` спрашивает у
    // полурослика ровно два поля, а не три.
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
        culture: "halfling",
      })) {
        expect(allowed.has(firstNameOf(name)), name).toBe(true);
      }
    }
    expect(fantasyRealNamesByCulture.halfling?.neutral).toBeUndefined();
  });
});

describe("написанные слова отвечают правилу регистра", () => {
  it.each(GENDERS)("курированные имена %s — до 4 слогов, мягкий конец, без придыхания", (gender) => {
    for (const name of CURATED_NAMES[gender]) {
      expect(syllables(name), name).toBeLessThanOrEqual(4);
      expect(endsSoft(name), name).toBe(true);
      expect(hasAspirate(name), name).toBe(false);
    }
  });

  it.each(GENDERS)("все 400 комбинаций решётки %s проходят правило механически", (gender) => {
    // Как у гнома и эльфа: правило выполняется по построению. Приставка
    // кончается согласной, окончание начинается гласной — слог на стыке
    // открывается, стечения не возникает ни одного на 400.
    for (const word of latticeWords(gender)) {
      expect(isHalfling(word), word).toBe(true);
    }
  });

  it("все 144 фамилии-произведения проходят правило и склеиваются одним словом", () => {
    for (const surname of compoundWords()) {
      expect(isHalfling(surname), surname).toBe(true);
      expect(surname, surname).toMatch(/^[A-Z][a-z]+$/);
    }
  });
});

describe("шесть имён третьего набора — замер показал, в какое поле их класть", () => {
  it("английский фонд делит пол концом слова, и делит сильно", () => {
    // Эталон не выдуман: 903 мужских и 920 женских английских имени,
    // посчитанных реалистичной половиной проекта. Конец на произносимую
    // гласную — 17,9% у мужских против 57,4% у женских, разрыв в 3,2 раза.
    const male = englishForenames("male");
    const female = englishForenames("female");
    expect(male.length).toBeGreaterThan(800);
    expect(female.length).toBeGreaterThan(800);
    expect(vowelEndShare(male)).toBeLessThan(0.25);
    expect(vowelEndShare(female)).toBeGreaterThan(0.5);
    expect(vowelEndShare(female) / vowelEndShare(male)).toBeGreaterThan(2.5);
  });

  it("все шесть ложатся на мужскую сторону этого признака, но раскладка 4 + 2", () => {
    // Ни одно из шести не кончается произносимой гласной — то есть по
    // признаку, которым английский фонд делит пол, все шесть мужские.
    expect(PHASE_2_SIX.filter(endsVowel)).toEqual([]);
    // Признак даёт шансы, а не доказательство: 17,9% против 57,4% — это «вдвое
    // чаще у мужских», а не «мужской». Собственные данные проекта держат часть
    // шестёрки на женской стороне: `Robin` лежит и в американских женских
    // списках, `Robin` с `Rowan` — в третьем ведре реалистичного фонда.
    // Поэтому `Wren` и `Briar` положены в женское поле решением владельца, и
    // экономия вышла 4 + 2, а не 6 + 0.
    expect(PHASE_2_SIX.filter((name) => CURATED_NAMES.female.includes(name)))
      .toEqual(["Wren", "Briar"]);
  });

  it("дальше двух имён перенести нельзя — третье закрывает регистр", () => {
    // Цена раскладки считается, а не прикидывается: курированный фонд входит
    // в повтор как 0,16/N, и мужское поле упирается в планку между 27 и 26.
    const depth = fantasyCultureDepth("halfling");
    const withCuratedMale = (variants: number) => ({
      ...depth,
      firstNames: {
        ...depth.firstNames,
        male: depth.firstNames.male.map((source) =>
          source.variants === CURATED_NAMES.male.length
            ? { ...source, variants }
            : source
        ),
      },
    });
    expect(
      fantasyCultureRepeatRates(withCuratedMale(27)).firstNames.male
    ).toBeLessThan(FANTASY_CULTURE_MAX_REPEAT);
    expect(
      fantasyCultureRepeatRates(withCuratedMale(26)).firstNames.male
    ).toBeGreaterThan(FANTASY_CULTURE_MAX_REPEAT);
  });

  it("решётки держат тот же признак и ту же сторону", () => {
    // Мужская решётка кончается согласной во всех 400 комбинациях, женская
    // гласной во всех 400. Признак английского фонда генератор сохраняет по
    // направлению и обостряет по силе — так же, как гном, у которого мужское
    // не кончается гласной вовсе.
    expect([...latticeWords("male")].filter(endsVowel)).toEqual([]);
    expect([...latticeWords("female")].filter((word) => !endsVowel(word))).toEqual([]);
    // Меньшинство живёт в курированных списках, чтобы регистр не был строже
    // фонда, из которого выведен: `Mibo` у мужских, `Marigold` у женских.
    expect(vowelEndShare(CURATED_NAMES.male)).toBeGreaterThan(0.1);
    expect(vowelEndShare(CURATED_NAMES.female)).toBeLessThan(0.9);
  });

  it("третий набор как решётка полурослику не годится — это решётка фамилий", () => {
    // Замер фазы 2 звал третий набор полуросличьим (139 комбинаций из 400), и
    // отсюда в ROADMAP лежала надежда переиспользовать его, как эльф
    // переиспользовал женский. Замер говорит «нет», и причина не в поле пола:
    // 14 из 20 его окончаний — топонимические вершины (`-brook`, `-field`,
    // `-dale`), и 70% комбинаций кончаются именно ими.
    const { prefixes, suffixes } = fantasyDataset.neutral;
    const combos = prefixes.flatMap((prefix) =>
      suffixes.map((suffix) => `${prefix}${suffix}`)
    );
    const habitational = combos.filter((word) =>
      endsWithHabitationalHead(word)
    );
    expect(habitational.length / combos.length).toBeGreaterThan(0.6);
  });

  it("в данных самого регистра этот класс вершин — словарь фамилий, а не имён", () => {
    // Решающее доказательство лежит не в английском фонде, а здесь: из 30
    // размеченных полуросличьих фамилий топонимической вершиной кончаются 19,
    // а из 60 курированных имён — ни одно. То есть третий набор собирал бы
    // `Ashbrook` там, где регистру нужно имя, и пара выходила бы из двух
    // фамилий подряд.
    const surnames = fantasySurnamesByCulture.halfling;
    expect(surnames.filter(endsWithHabitationalHead).length).toBeGreaterThanOrEqual(15);
    const names = [...CURATED_NAMES.male, ...CURATED_NAMES.female];
    expect(names).toHaveLength(60);
    expect(names.filter(endsWithHabitationalHead)).toEqual([]);
  });

  it("в посчитанном английском фонде этот класс вершин тоже тянет к фамилии", () => {
    // Подтверждение со стороны реалистичной половины, и оно слабее
    // предыдущего, поэтому записано числом, а не нулём: топонимический конец у
    // 6,2% английских фамилий против 2,5% английских имён — разрыв в 2,5 раза.
    // Попадания среди имён при этом сами фамилии, ставшие именами в
    // американском обиходе XX века (`Ashley`, `Preston`, `Clayton`), то есть
    // исключение подтверждает, откуда класс родом.
    const forenames = [...englishForenames("male"), ...englishForenames("female")];
    const foreShare =
      forenames.filter(endsWithHabitationalHead).length / forenames.length;
    const surnames = englishSurnames();
    const surnameShare =
      surnames.filter(endsWithHabitationalHead).length / surnames.length;
    expect(foreShare).toBeLessThan(0.04);
    expect(surnameShare).toBeGreaterThan(0.05);
    expect(surnameShare / foreShare).toBeGreaterThan(2);
  });
});

describe("фамилия полурослика не читается настоящей английской — замер, а не вкус", () => {
  it("предметные вершины в английских фамилиях не встречаются ни разу", () => {
    // Риск был реальный и он измерен: топонимические вершины в посчитанном
    // английском фонде встречаются постоянно (`-ton` 24 раза, `-ley` 13,
    // `-ford` 5, `-well` 4, `-ham` 4), то есть фамилия из них читалась бы
    // настоящей. Предметные вершины — ноль на 881 фамилию.
    const real = englishSurnames();
    expect(real.length).toBeGreaterThan(800);
    expect(real.filter(endsWithHabitationalHead).length).toBeGreaterThan(40);
    for (const head of halflingCompoundSurname.heads) {
      expect(
        real.filter((surname) => surname.endsWith(head)),
        head
      ).toEqual([]);
    }
  });

  it("ни одна вершина произведения не топонимическая", () => {
    for (const head of halflingCompoundSurname.heads) {
      expect(HALFLING_HABITATIONAL_HEADS, head).not.toContain(head);
    }
  });

  it("ни одна из 144 не совпадает с настоящей английской фамилией или именем", () => {
    const real = new Set(englishSurnames());
    const forenames = new Set(
      [...englishForenames("male"), ...englishForenames("female")].map((name) =>
        name.toLowerCase()
      )
    );
    for (const surname of compoundWords()) {
      expect(real.has(surname.toLowerCase()), surname).toBe(false);
      expect(forenames.has(surname.toLowerCase()), surname).toBe(false);
    }
  });
});
