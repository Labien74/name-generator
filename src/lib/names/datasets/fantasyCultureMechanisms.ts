import {
  DRACONIC_CURATED_SURNAME_CHANCE,
  draconicCompoundSurname,
  draconicSyllables,
} from "./fantasyDraconic";
import {
  DWARVISH_CURATED_SURNAME_CHANCE,
  dwarvishCompoundSurname,
  dwarvishSyllables,
} from "./fantasyDwarvish";
import {
  ELVISH_CURATED_SURNAME_CHANCE,
  elvishCompoundSurname,
  elvishSyllables,
} from "./fantasyElvish";
import {
  HALFLING_CURATED_SURNAME_CHANCE,
  halflingCompoundSurname,
  halflingSyllables,
} from "./fantasyHalfling";
import {
  INFERNAL_CURATED_SURNAME_CHANCE,
  infernalCompoundSurname,
  infernalSyllables,
} from "./fantasyInfernal";
import {
  ORCISH_CURATED_SURNAME_CHANCE,
  orcishCompoundSurname,
  orcishSyllables,
} from "./fantasyOrcish";
import type { CompoundByname, FantasyCulture, Gender, SyllablePool } from "../types";

/**
 * Механизмы регистра — то, чем регистр собирает слова вместо того, чтобы их
 * перечислять.
 *
 * ### Зачем отдельная таблица
 *
 * Фаза 3 закрывает регистры произведением и решёткой, а не списками: гном
 * стоит 158 написанных слов механизмами против 393 списками. Но механизм
 * должен быть виден **двоим** — порогу, который считает долю повтора по
 * источникам, и движку, который из этих источников тянет. Пока он был виден
 * одному, объявленный источник и источник выдачи расходились молча: порог
 * узнавал про решётку из инвентаря, а `fantasyFirstNamePool` брал только
 * курированные слова.
 *
 * Поэтому механизмы лежат здесь, а инвентарь
 * ([fantasyCultureInventory.ts](./fantasyCultureInventory.ts)) и движок
 * читают одну и ту же таблицу. Регистр без строки в ней — это регистр,
 * который собирается списками, то есть состояние после фазы 2.
 *
 * ### Что нужно, чтобы открыть следующий регистр
 *
 * Строку здесь и слова в своём файле. Ни движок, ни экран, ни порог при этом
 * не правятся: список селектора считается из данных
 * (`offeredFantasyCultures`), а доля повтора — из объявленных источников.
 */
export interface FantasyCultureMechanisms {
  /**
   * Своя слоговая решётка, по полам. Пол, которого здесь нет, регистр
   * собирать не умеет, и движок его не спрашивает: подставить чужую решётку
   * нельзя — замер фазы 2 показал, что три общие решётки звучат гномом,
   * эльфом и полуросликом, каждая ровно в одном поле из двух.
   */
  syllables?: Partial<Record<Gender, SyllablePool>>;
  /** Произведение словосложения вместо списка фамилий. */
  compoundSurnames?: CompoundByname;
  /**
   * Доля выдач, в которой фамилия всё-таки берётся из размеченного списка.
   * Не ноль, потому что два источника сопоставимой глубины разбавляют друг
   * друга: смесь повторяется реже, чем произведение в одиночку. Число и его
   * расчёт — у самих данных регистра.
   */
  curatedSurnameChance?: number;
}

/**
 * Ключ — любой регистр, а не только выдуманный, потому что спрашивает эту
 * таблицу движок, и спрашивает до того, как узнал, выдуманный регистр перед
 * ним или человеческий. У человеческих механизмов нет и быть не может: за
 * ними стоят посчитанные реалистичные ячейки, а не выдуманные слова, — ровно
 * как в `fantasySurnamesByCulture`, где их тоже нет.
 */
export const fantasyCultureMechanisms: Partial<
  Record<FantasyCulture, FantasyCultureMechanisms>
> = {
  elvish: {
    // Женская решётка здесь — общий набор, а не свой: замер профиля лежит в
    // [fantasyElvish.ts](./fantasyElvish.ts). Это единственный регистр,
    // который написал решётку на один пол из двух, и обошёлся на 43 слова
    // дешевле гнома.
    syllables: elvishSyllables,
    compoundSurnames: elvishCompoundSurname,
    curatedSurnameChance: ELVISH_CURATED_SURNAME_CHANCE,
  },
  dwarvish: {
    syllables: dwarvishSyllables,
    compoundSurnames: dwarvishCompoundSurname,
    curatedSurnameChance: DWARVISH_CURATED_SURNAME_CHANCE,
  },
  halfling: {
    // Решётки свои на оба пола: эльфийской экономии здесь нет. Общая мужская
    // звучит гномом, общая женская отдана эльфу, а третья — та, что по замеру
    // фазы 2 звучит полуросликом, — собирает фамилии, а не имена. Разбор с
    // числами лежит в [fantasyHalfling.ts](./fantasyHalfling.ts).
    syllables: halflingSyllables,
    // Вершины произведения предметные, а не топонимические, и это выбор по
    // замеру: из топонимических получается настоящая английская фамилия.
    compoundSurnames: halflingCompoundSurname,
    curatedSurnameChance: HALFLING_CURATED_SURNAME_CHANCE,
  },
  // Три выдуманных регистра (v0.35.0). Решётки у всех свои на оба пола: ни
  // орочьей, ни драконьей, ни инфернальной среди общих наборов нет.
  orcish: {
    syllables: orcishSyllables,
    compoundSurnames: orcishCompoundSurname,
    curatedSurnameChance: ORCISH_CURATED_SURNAME_CHANCE,
  },
  draconic: {
    syllables: draconicSyllables,
    compoundSurnames: draconicCompoundSurname,
    curatedSurnameChance: DRACONIC_CURATED_SURNAME_CHANCE,
  },
  infernal: {
    syllables: infernalSyllables,
    compoundSurnames: infernalCompoundSurname,
    curatedSurnameChance: INFERNAL_CURATED_SURNAME_CHANCE,
  },
};
