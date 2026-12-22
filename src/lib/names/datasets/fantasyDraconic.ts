import type { CompoundByname, SyllablePool } from "../types";

/**
 * Драконий регистр, фаза 3: механизмами, а не списками. **164 написанных
 * слова** — дороже всех, потому что имён в фонде не было ни одного: 80
 * слогов, 24 части кланового имени, по 30 имён на пол. Расчёт чисел — в
 * [fantasyDwarvish.ts](./fantasyDwarvish.ts); имя 9,03%, фамилия 8,39%.
 *
 * ### Звуковая система: метка — частота, а не гейт
 *
 * Личное имя — 2–3 слога. Метка регистра
 * ([FANTASY-NAMING.md](../../../../docs/FANTASY-NAMING.md)) — придыхательное
 * стечение (`bh`, `gh`, `dh`, `jh`, `rh`, `dj`), удвоенная долгая (`aa`, `ii`)
 * или `-ash` / `-esh` на конце. В каноне она стоит у **53% мужских и 24%
 * женских**, остальные чистые, и генератор держит те же доли:
 *
 * | Решётка | Меченых приставок | Меченых окончаний | Доля меченых имён |
 * |---|---|---|---|
 * | мужская | 6 из 20 | 7 из 20 | `1 - 0,7·0,65` = 54,5% |
 * | женская | 2 из 20 | 3 из 20 | `1 - 0,9·0,85` = 23,5% |
 *
 * Курированные — 16 из 30 и 7 из 30, то есть 53% и 23%.
 *
 * Опознаётся дракон не по личному имени, а по клановому: длинному, в 4–5
 * слогов. Поэтому метка стоит у **всех** 144 произведений.
 *
 * ### Размеченные тридцать остаются, хотя правило их не писало
 *
 * Список фазы 1 (`Vaszirax`, `Myrrhazax`) стоит на `-ax` / `-ith`, которых в
 * каноне нет. Выброшен он не был: шипящее слово за столом читается драконьим,
 * а список занимает 20% выдачи и разбавляет произведение.
 */

/** Доля размеченных тридцати в выдаче фамилий; расчётный минимум — 0,172. */
export const DRACONIC_CURATED_SURNAME_CHANCE = 0.2;

/** Клановое имя: корень в два слога, окончание в два-три. */
export const draconicCompoundSurname: CompoundByname = {
  kind: "compound",
  stems: [
    "Akkrad", "Bhezzar", "Drazhen", "Ghorrim",
    "Isskar", "Jharun", "Kerrhil", "Myzzar",
    "Norrak", "Rhasgar", "Shestan", "Vershan",
  ],
  // Метка есть в каждом окончании, поэтому она есть и в каждом клане.
  heads: [
    "avaash", "eluur", "ashkaan", "azharesh",
    "ovriin", "ogharan", "undaar", "esharuuk",
    "ivendesh", "akuuran", "orjhen", "uzarash",
  ],
  joiner: "",
};

export const draconicSyllables: Record<"male" | "female", SyllablePool> = {
  male: {
    prefixes: [
      // с меткой
      "Bhar", "Dhok", "Djar", "Ghel", "Jhor", "Rhog",
      // чистые
      "Belk", "Dolv", "Drak", "Fyr", "Kav", "Kriv", "Mev",
      "Nol", "Pand", "Shed", "Tarv", "Vor", "Yar", "Zel",
    ],
    suffixes: [
      // с меткой
      "ash", "esh", "aar", "iir", "oosh", "adhar", "irghan",
      // чистые
      "asar", "en", "inn", "orin", "ek", "ukar", "ozen",
      "iven", "al", "az", "akan", "und", "eris",
    ],
  },
  female: {
    prefixes: [
      // с меткой
      "Bhir", "Rhiv",
      // чистые
      "Akr", "Cyv", "Drev", "Esk", "Fal", "Harv",
      "Kend", "Kyv", "Lirv", "Morv", "Nes", "Per",
      "Raiv", "Sorv", "Tav", "Uzr", "Vez", "Yrv",
    ],
    suffixes: [
      // с меткой
      "eesha", "udha", "aari",
      // чистые
      "a", "ann", "ava", "ina", "ora", "uri",
      "ala", "enka", "iva", "ona", "adra", "ilar",
      "uka", "ekka", "azi", "omin", "yss",
    ],
  },
};

export const draconicWrittenNames: Record<"male" | "female", string[]> = {
  male: [
    // с меткой
    "Adrhaan", "Baarund", "Bhoren", "Dazhaar",
    "Djorin", "Ghazeen", "Hezraash", "Iskaar",
    "Jhanek", "Kerdhas", "Medjor", "Noraash",
    "Oorvek", "Rhaskar", "Sirghaz", "Tuudrak",
    // чистые
    "Arvok", "Brenzar", "Corvask", "Druskan",
    "Ezrun", "Falzur", "Grenvar", "Hasken",
    "Izmar", "Kelmek", "Lorzan", "Orsek",
    "Skavrin", "Zelkun",
  ],
  female: [
    // с меткой
    "Bhessa", "Djura", "Ghavina", "Iskaara",
    "Rhezka", "Soorin", "Veshaali",
    // чистые
    "Arveka", "Brezka", "Cazra", "Delvis",
    "Erzani", "Fenzari", "Grivka", "Halveska",
    "Izkara", "Jezvin", "Kelzi", "Lorvessa",
    "Mivark", "Nezrin", "Orvanka", "Pelza",
    "Quelva", "Ravzin", "Skelvi", "Tezmin",
    "Uvrakka", "Vorsa", "Zelvara",
  ],
};
