import { realisticBynames } from "./datasets/realisticBynames";
import { realisticDataset, realisticPeriodMeta } from "./datasets/realistic";
import {
  ownPeriodSurnames,
  realisticPeriodSurnames,
  periodSurnamesByGenderCulture,
} from "./datasets/realisticPeriodSurnames";
import {
  realisticSurnames,
  realisticSurnamesByCulture,
} from "./datasets/realisticSurnames";
import { buildSurnameGenderIndex } from "./datasets/surnameGender";
import { patronymicOf } from "./compose";
import type { BynameRule, Gender, RealisticPeriod } from "./types";

/**
 * Пересчёт всей сетки одной конвенцией — **различных слов**, не записей.
 *
 * Зачем отдельный модуль, а не числа в документе: таблицы в ROADMAP писались
 * по сессиям, каждая своим счётом, и к v0.23.0 половина ячеек означала разное.
 * У Западной Европы 4121 были записи, у Северной Америки 503 — различные
 * слова, у Африки 1765 — ни то, ни другое. Сравнивать их между собой было
 * нельзя, а выглядели они как один столбец.
 *
 * Конвенция здесь одна и записана в коде:
 *
 * - `entries` — длина массива, с которой работает `pickRandom`. Это то, из
 *   чего тянет движок, и то, чем мерит вероятность повтора. Одно слово может
 *   лежать под несколькими странами, иначе фамилия не возьмётся из своей
 *   страны, — поэтому записей больше, чем слов.
 * - `distinctNames` / `distinctSecondElements` — **различные слова**: то, что
 *   мастер за столом может увидеть разным.
 *
 * `distinctSecondElements` — это весь достижимый движком набор вторых
 * элементов ячейки, посчитанный перечислением, а не длина какого-то одного
 * списка. Движок берёт второй элемент тремя путями (байнейм своей культуры,
 * фамилия своей культуры, фамилия по региону), и перечисляются все три:
 * ячейка на патронимах не держит список фамилий, но различных байнеймов
 * выдаёт столько, сколько даёт правило, помноженное на мужские имена той же
 * культуры. Поэтому `byRule` рядом с числом: 799 выписанных слов и 799
 * размноженных правилом — разные вещи, хотя считаются одной конвенцией.
 */
export interface CellCensus {
  entries: number;
  distinctNames: number;
  distinctSecondElements: number;
  /** Второй элемент хотя бы одной культуры ячейки строится правилом. */
  byRule: boolean;
}

export type GridCensus = Record<RealisticPeriod, Record<Gender, CellCensus>>;

const surnameGenderIndex = buildSurnameGenderIndex({
  ...realisticSurnamesByCulture,
  ...periodSurnamesByGenderCulture,
});

/** Та же фильтрация, что в движке, включая откат к неотфильтрованному пулу. */
function surnamesFittingGender(pool: string[], gender: Gender): string[] {
  const fitting = pool.filter((surname) => {
    const required = surnameGenderIndex.get(surname);
    return required === undefined || required === gender;
  });
  return fitting.length > 0 ? fitting : pool;
}

function widePoolFor(
  period: RealisticPeriod,
  onlyCultures?: string[]
): string[] {
  const periodPools = realisticPeriodSurnames[period];
  const region = realisticPeriodMeta[period].region;
  if (onlyCultures) {
    // Тот же ограниченный широкий путь, которым ходит движок: иначе перепись
    // засчитала бы регистру фамилии, до которых он не дотягивается.
    return onlyCultures.flatMap(
      (culture) =>
        (periodPools
          ? periodPools[culture]
          : realisticSurnamesByCulture[region][culture]) ?? []
    );
  }
  return periodPools
    ? Object.values(periodPools).flat()
    : realisticSurnames[region];
}

function ownPoolFor(
  period: RealisticPeriod,
  culture: string
): string[] | undefined {
  const periodPools = realisticPeriodSurnames[period];
  const own = periodPools
    ? periodPools[culture]
    : realisticSurnamesByCulture[realisticPeriodMeta[period].region][culture];
  return own?.length ? own : undefined;
}

/** Все значения, которые одно правило байнейма может дать этой культуре. */
function bynameValues(
  rule: BynameRule,
  period: RealisticPeriod,
  culture: string,
  gender: Gender
): string[] {
  if (rule.kind === "toponymic") {
    return rule.places.map((place) => `${rule.particle} ${place}`);
  }
  if (rule.kind === "descriptive") {
    return rule.epithets.map((epithet) => `${rule.particle} ${epithet}`);
  }
  if (rule.kind === "compound") {
    // Перепись перечисляет произведение целиком, а не считает множители:
    // достижимо именно столько разных вторых элементов, и это ровно то, что
    // перепись и меряет.
    return rule.stems.flatMap((stem) =>
      rule.heads.map((head) => `${stem}${rule.joiner}${head}`)
    );
  }
  if (rule.kind === "surname") {
    const own = realisticPeriodSurnames[period]?.[culture] ?? [];
    return own.length > 0
      ? (ownPeriodSurnames(period, culture, gender) ?? surnamesFittingGender(own, gender))
      : [];
  }
  if (rule.formsByGender) {
    return Object.values(
      gender === "female" ? rule.formsByGender.female : rule.formsByGender.male
    );
  }
  if (rule.forms) {
    return Object.values(rule.forms);
  }
  const fathers = realisticDataset[period].male.filter(
    (entry) => entry.culture === culture
  );
  return fathers.map((father) =>
    patronymicOf(father.name, gender === "female" ? rule.female : rule.male)
  );
}

/**
 * Весь достижимый набор вторых элементов ячейки, с пометкой, участвовало ли в
 * нём правило.
 *
 * Перечисление повторяет развилку движка, а не складывает все списки подряд, и
 * это существенно. `buildRealisticName` сперва спрашивает байнейм, и к
 * фамильному пулу обращается только если байнейма не вышло: у культуры нет
 * правил, правило вернуло `undefined`, или у имени вообще нет культуры.
 * Поэтому в ячейке на патронимах региональный пул фамилий **недостижим**, и
 * складывать его в счёт нельзя — это и было одной из разных конвенций, из-за
 * которых таблица перестала сравниваться сама с собой.
 */
export function secondElementCensus(
  period: RealisticPeriod,
  gender: Gender,
  /**
   * Культуры, которыми ограничен счёт. Нужно человеческим регистрам фэнтези:
   * «южный» регистр — это Италия, Иберия и Византия внутри ячеек, где рядом
   * лежат Англия и Русь, и считать ему всю ячейку значило бы приписать
   * глубину, до которой он не дотягивается.
   */
  onlyCultures?: string[]
): { words: Set<string>; byRule: boolean } {
  const words = new Set<string>();
  const all = realisticDataset[period][gender];
  const names =
    onlyCultures === undefined
      ? all
      : all.filter(
          (entry) =>
            entry.culture !== undefined && onlyCultures.includes(entry.culture)
        );
  if (names.length === 0) {
    return { words, byRule: false };
  }

  const bynameRules = realisticBynames[period];
  let byRule = false;
  let wideReachable = false;

  const addWide = () => {
    if (wideReachable) {
      return;
    }
    wideReachable = true;
    for (const word of surnamesFittingGender(
      widePoolFor(period, onlyCultures),
      gender
    )) {
      words.add(word);
    }
  };

  // Имя без культуры байнейма не получает: `buildByname` выходит сразу, и
  // второй элемент берётся из регионального пула.
  if (names.some((entry) => entry.culture === undefined)) {
    addWide();
  }

  const cultures = new Set(
    names
      .map((entry) => entry.culture)
      .filter((culture): culture is string => culture !== undefined)
  );

  for (const culture of cultures) {
    const rules = bynameRules?.[culture];
    if (!rules?.length) {
      // Фамильный путь: семь раз из десяти свой список культуры, три — пул
      // всего региона. Достижимы оба.
      addWide();
      const own = ownPoolFor(period, culture);
      if (own) {
        for (const word of surnamesFittingGender(own, gender)) {
          words.add(word);
        }
      }
      continue;
    }

    byRule = true;
    for (const rule of rules) {
      const values = bynameValues(rule, period, culture, gender);
      if (values.length === 0) {
        // Правило, которому нечего дать (нет отцов этой культуры, нет своих
        // фамилий), отдаёт имя фамильному пути.
        addWide();
        const own = ownPoolFor(period, culture);
        if (own) {
          for (const word of surnamesFittingGender(own, gender)) {
            words.add(word);
          }
        }
        continue;
      }
      for (const value of values) {
        words.add(value);
      }
    }
  }

  return { words, byRule };
}

/**
 * Длина массива, из которого движок тянет фамилию на широком пути, уже
 * отфильтрованная по полу, — то есть **записи**, а не слова. Ноль, если
 * широкий путь в ячейке недостижим: там, где у всех культур есть правила
 * байнейма, региональный пул фамилий не берётся вообще.
 *
 * Нужно это для сверки со старой таблицей: половина её чисел была именно этой
 * величиной, и стояла в одном столбце с ячейками, посчитанными словами.
 */
export function wideSurnameEntries(
  period: RealisticPeriod,
  gender: Gender
): number {
  const names = realisticDataset[period][gender];
  if (names.length === 0) {
    return 0;
  }
  const bynameRules = realisticBynames[period];
  const reachable =
    names.some((entry) => entry.culture === undefined) ||
    names.some(
      (entry) =>
        entry.culture !== undefined && !bynameRules?.[entry.culture]?.length
    );
  if (!reachable) {
    return 0;
  }
  return surnamesFittingGender(widePoolFor(period), gender).length;
}

export function cellCensus(): GridCensus {
  const genders: Gender[] = ["male", "female", "neutral"];
  const census = {} as GridCensus;

  for (const period of Object.keys(realisticDataset) as RealisticPeriod[]) {
    const perGender = {} as Record<Gender, CellCensus>;
    for (const gender of genders) {
      const names = realisticDataset[period][gender];
      const second = secondElementCensus(period, gender);
      perGender[gender] = {
        entries: names.length,
        distinctNames: new Set(names.map((entry) => entry.name)).size,
        distinctSecondElements: second.words.size,
        byRule: second.byRule,
      };
    }
    census[period] = perGender;
  }

  return census;
}
