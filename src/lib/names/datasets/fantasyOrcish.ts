import type { CompoundByname, SyllablePool } from "../types";

/**
 * Орочий регистр, фаза 3: механизмами, а не списками. **155 написанных слов**.
 *
 * Откуда числа 20×20, 12×12, 30 и доля 0,2 — разобрано у гнома
 * ([fantasyDwarvish.ts](./fantasyDwarvish.ts)); глубины здесь те же, поэтому
 * и доли повтора те же: имя 9,03%, фамилия 8,39% при планке 10,08%. Дешевле
 * гнома на три слова, потому что девять имён разметила фаза 2 (7 + 2), и
 * дописывать пришлось 23 мужских и 28 женских.
 *
 * ### Звуковая система
 *
 * Источника у регистра нет, поэтому система записана до слов
 * ([FANTASY-NAMING.md](../../../../docs/FANTASY-NAMING.md)):
 *
 * - мужское — 1–3 слога, всегда кончается согласным;
 * - женское — до 3 слогов, конец любой. Пол здесь **частота, а не форма**:
 *   гласная на конце у женских 39% по выборке из 762 имён. Поэтому в женской
 *   решётке ровно 8 гласных окончаний из 20, а в курированных 12 из 30.
 *
 * От гнома орка отделяет не правило (оно принимает 79% гномьих), а стык.
 * Гномья приставка кончается сонорной, окончание начинается согласной:
 * `Thran` + `grim`. Орочья кончается твёрдой или стечением, окончание
 * начинается гласной: `Drok` + `urk`. Гном звенит, орк рубит.
 *
 * Слова свои: орочьи имена The Elder Scrolls были контролем правил, а не
 * источником — они узнаются как часть своего мира.
 */

/** Доля размеченных тридцати в выдаче фамилий; расчётный минимум — 0,172. */
export const ORCISH_CURATED_SURNAME_CHANCE = 0.2;

/**
 * Фамилия — корень рода и окончание, слитно: `Skolgash`, `Hronvog`. Не
 * английское сложение: размеченные тридцать (`Gragh`, `Mokgar`) значащих
 * английских слов не содержат, а `Skull-Crusher` в проекте — прозвище.
 */
export const orcishCompoundSurname: CompoundByname = {
  kind: "compound",
  stems: [
    "Bulz", "Dzar", "Ghul", "Graz",
    "Hron", "Krul", "Moln", "Narz",
    "Skol", "Thrum", "Uzh", "Zgor",
  ],
  heads: [
    "gar", "dush", "rath", "brag",
    "vog", "nakh", "mugh", "gund",
    "tuk", "rok", "dolg", "gash",
  ],
  joiner: "",
};

export const orcishSyllables: Record<"male" | "female", SyllablePool> = {
  male: {
    prefixes: [
      "Bruz", "Dolg", "Drok", "Durb", "Ghor",
      "Grum", "Hurz", "Karz", "Krod", "Lorz",
      "Morb", "Narb", "Rukh", "Skab", "Snor",
      "Thok", "Trog", "Ulg", "Vrak", "Zol",
    ],
    // Все кончаются согласным: в мужском это не перевес, а правило.
    suffixes: [
      "ak", "ug", "og", "ash", "urk",
      "akh", "ob", "ul", "az", "ur",
      "agg", "ukk", "ord", "unt", "arg",
      "oth", "ush", "uzg", "imsh", "ench",
    ],
  },
  female: {
    prefixes: [
      "Arb", "Bolg", "Burz", "Drub", "Ghal",
      "Gorb", "Hulg", "Kharz", "Krug", "Lag",
      "Mog", "Murg", "Nurg", "Orz", "Rag",
      "Shurg", "Skel", "Ulm", "Vorl", "Zag",
    ],
    // Восемь гласных концов из двадцати — 40% против 39% в выборке.
    suffixes: [
      "a", "i", "eda", "ola", "uma",
      "ila", "osha", "era", "ukh", "orth",
      "urt", "ish", "akh", "ud", "ol",
      "egh", "ush", "orn", "im", "ath",
    ],
  },
};

/**
 * Курированные имена. Односложные (`Bragh`, `Tuzg`) живут только здесь:
 * решётка из двух частей односложного не соберёт, а в каноне они обычны.
 */
export const orcishWrittenNames: Record<"male" | "female", string[]> = {
  male: [
    "Bragh", "Dursk", "Ghint", "Gnarsh",
    "Grazhak", "Hulgar", "Jurt", "Khurn",
    "Kragg", "Lurzob", "Molgrak", "Nagrosh",
    "Ozgar", "Purzag", "Ruzhak", "Skurn",
    "Tarkh", "Tuzg", "Ugdrak", "Vorgash",
    "Wulsk", "Yazgur", "Zharb",
  ],
  female: [
    // Гласная на конце — 12 из 30 вместе с двумя размеченными.
    "Brakka", "Dorgha", "Ghulna", "Grezha",
    "Hagra", "Karsha", "Lurga", "Mazga",
    "Nuzhi", "Rokhi", "Skarda", "Zhurla",
    "Bashnag", "Dulrakh", "Emgash", "Furzish",
    "Gharn", "Glorzh", "Ikhrat", "Jazgal",
    "Khozh", "Lobrakh", "Mursk", "Nargot",
    "Othruk", "Thrugat", "Urshak", "Yotgal",
  ],
};
