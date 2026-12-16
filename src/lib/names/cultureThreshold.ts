/**
 * Порог, по которому регистр попадает в селектор, — **доля повтора**, а не
 * длина массива.
 *
 * ### Почему переписано
 *
 * До v0.31.0 порог сравнивал число 143 с длиной массива: отдельно фамилии,
 * отдельно минимум по мужскому и женскому фонду курированных имён. Это верно
 * ровно для одного случая — когда обе половины имени берутся списком. Ни одна
 * часть фазы 3 так не устроена:
 *
 * - своя слоговая решётка регистра — это 20×20 = 400 комбинаций из 40
 *   написанных слогов, и длины у неё нет;
 * - фамилии словосложением — 12×12 = 144 из 24 написанных слов, тоже без
 *   длины;
 * - за человеческим регистром стоят посчитанные реалистичные ячейки, и фаза 5
 *   уже приделала ради них отдельную ветку.
 *
 * Четвёртый источник потребовал бы четвёртой ветки. При этом числа фазы 3 и
 * раньше обосновывались долей повтора (`0,36/400 + 0,16/40`), а не
 * количеством слов: порог мерил не то, чем был обоснован.
 *
 * ### Что считается
 *
 * Та же задача о днях рождения, которой фаза 1 выбирала 212 фамилий, но
 * вероятность совпадения пары берётся из источников, а не из одной длины.
 * Два персонажа получают одну и ту же половину имени, если оба раза она
 * пришла из одного источника и оказалась одним словом:
 *
 * ```
 * q = Σ chance² / variants
 * повтор в группе = 1 - ∏(1 - i·q),  i = 1 … group-1
 * ```
 *
 * При одном источнике на всю половину (`chance = 1`) это ровно прежняя
 * формула `1 - ∏(1 - i/N)`, то есть планка не сдвинулась — сменился способ
 * счёта. Слова разных источников считаются различными: слог-комбинация и
 * курированное имя совпасть могут, но это единицы случаев против сотен, и
 * знак неравенства от них не зависит.
 *
 * ### Почему источник описан парой «сколько значений / какая доля выдач»
 *
 * Потому что это всё, что порогу нужно знать, и потому что так новый источник
 * — это новая строка в данных, а не новая ветка здесь. Список, решётка,
 * произведение словосложения и посчитанная реалистичная ячейка различаются
 * только этими двумя числами; функции `curatedList`, `syllableLattice`,
 * `compoundProduct`, `countedPool` ниже существуют ради читаемости вызова, а
 * расчёт между ними не различает ничего.
 */

/** Один источник половины имени. */
export interface NameSource {
  /** Сколько различных значений источник может выдать. */
  variants: number;
  /** Доля выдач, в которых половина берётся именно из него. */
  chance: number;
}

/**
 * Группа персонажей, на которой меряется повтор. Шесть — партия за столом:
 * то число, ради которого порог и существует. Одиночная выдача повторов почти
 * не даёт, поэтому мерить по ней бессмысленно.
 */
export const FANTASY_GROUP_SIZE = 6;

/** Половина берётся целиком из одного списка слов. */
export function curatedList(words: number, chance = 1): NameSource[] {
  return [{ variants: words, chance }];
}

/** Посчитанная реалистичная ячейка — тот же список, только считанный переписью. */
export const countedPool = curatedList;

/** Слоговая решётка: приставки × окончания. */
export function syllableLattice(
  prefixes: number,
  suffixes: number,
  chance = 1 - FANTASY_CURATED_CHANCE
): NameSource[] {
  return [{ variants: prefixes * suffixes, chance }];
}

/**
 * Имя регистра, у которого есть своя решётка: слоги берутся в 60% выдач,
 * курированный фонд в 40%. Та самая смесь, ради которой порог и переписан, —
 * длины у неё нет, а доля есть.
 */
export function latticeAndCurated(
  prefixes: number,
  suffixes: number,
  curated: number
): NameSource[] {
  return [
    ...syllableLattice(prefixes, suffixes, 1 - FANTASY_CURATED_CHANCE),
    ...curatedList(curated, FANTASY_CURATED_CHANCE),
  ];
}

/** Прозвище-словосложение: основы × вершины (механизм v0.29.0). */
export function compoundProduct(
  stems: number,
  heads: number,
  chance = 1
): NameSource[] {
  return [{ variants: stems * heads, chance }];
}

/**
 * Доля выдач, в которых фэнтезийное имя берётся из курированного фонда, а не
 * строится слогами. Живёт здесь же, потому что это доля источника, и порогу
 * она нужна ровно за тем же, зачем движку.
 */
export const FANTASY_CURATED_CHANCE = 0.4;

/**
 * Вероятность, что у двух персонажей эта половина имени совпала.
 *
 * Источник, заявленный без единого слова, означает, что половина не
 * собирается вовсе, — это возвращает 1, то есть «повторяется всегда».
 */
export function halfCollisionChance(sources: NameSource[]): number {
  let chance = 0;
  for (const source of sources) {
    if (source.chance <= 0) {
      continue;
    }
    if (source.variants <= 0) {
      return 1;
    }
    chance += (source.chance * source.chance) / source.variants;
  }
  return chance;
}

/**
 * Доля выдач, где в группе из `group` персонажей эта половина имени
 * повторилась хотя бы у двоих.
 */
export function groupRepeatRate(
  sources: NameSource[],
  group = FANTASY_GROUP_SIZE
): number {
  const collision = halfCollisionChance(sources);
  if (collision <= 0) {
    // Ни одного источника: половины нет, выдавать нечего.
    return 1;
  }
  let distinct = 1;
  for (let taken = 1; taken < group; taken += 1) {
    distinct *= Math.max(0, 1 - taken * collision);
  }
  return 1 - distinct;
}

/**
 * Сколько слов нужно половине, которая целиком берётся одним списком, чтобы
 * уложиться в долю `maxRepeat`. Обратная сторона порога: именно это число
 * фазы 1, 2 и 5 писали руками как 143.
 */
export function minimumUniformPool(
  maxRepeat: number,
  group = FANTASY_GROUP_SIZE
): number {
  for (let words = 1; words <= 100_000; words += 1) {
    if (groupRepeatRate(curatedList(words), group) <= maxRepeat) {
      return words;
    }
  }
  throw new Error(`No pool size under ${100_000} reaches ${maxRepeat}`);
}

/**
 * Пол, по которому меряется порог. Третий набор в счёт не идёт: из селектора
 * пола он не спрашивается с v0.26.0.
 */
export type ThresholdGender = "male" | "female";

export const THRESHOLD_GENDERS: ThresholdGender[] = ["male", "female"];

export const NAME_HALVES = ["firstNames", "surnames"] as const;

export type NameHalf = (typeof NAME_HALVES)[number];

/**
 * Из чего у регистра собирается каждая половина имени, по полам.
 *
 * По полам, а не минимумом из двух: минимум прежней версии был способом
 * свести две величины к одной длине, а когда сравнивается доля, сводить
 * нечего — порог просто проверяет обе. Повторяется та половина, которая
 * мельче, поэтому проверяются все четыре клетки.
 */
export type FantasyCultureDepth = Record<NameHalf, Record<ThresholdGender, NameSource[]>>;

/**
 * Планка осталась ровно там, где её поставила фаза 1 и подтвердила фаза 2:
 * список из 143 слов. Само число здесь — якорь, а доля считается из него,
 * а не наоборот, именно чтобы правка способа счёта не двигала планку.
 *
 * Точное значение — 10,08%; «ниже 10%» в записях это оно же, округлённое.
 * Поэтому сравнение нестрогое: 143 проходит, 142 нет — как и было.
 */
export const FANTASY_CULTURE_MIN_POOL = 143;

export const FANTASY_CULTURE_MAX_REPEAT = groupRepeatRate(
  curatedList(FANTASY_CULTURE_MIN_POOL)
);

/** Доля повтора по каждой половине и каждому полу — то, что решает порог. */
export function fantasyCultureRepeatRates(
  depth: FantasyCultureDepth
): Record<NameHalf, Record<ThresholdGender, number>> {
  return {
    firstNames: {
      male: groupRepeatRate(depth.firstNames.male),
      female: groupRepeatRate(depth.firstNames.female),
    },
    surnames: {
      male: groupRepeatRate(depth.surnames.male),
      female: groupRepeatRate(depth.surnames.female),
    },
  };
}

/**
 * Регистр показывается в селекторе, если ни одна половина ни у одного пола не
 * повторяется в группе из шести чаще планки.
 *
 * Почему порог вообще есть: регистр, под которым лежит горстка слов, в
 * выпадающем списке хуже, чем его отсутствие — мастер выберет «гнома» и
 * получит одно и то же имя через раз.
 */
export function fantasyCultureIsOffered(depth: FantasyCultureDepth): boolean {
  const rates = fantasyCultureRepeatRates(depth);
  return NAME_HALVES.every((half) =>
    THRESHOLD_GENDERS.every(
      // Допуск на машинную точность: планка — результат такого же расчёта.
      (gender) => rates[half][gender] <= FANTASY_CULTURE_MAX_REPEAT + 1e-12
    )
  );
}
