import type { CompoundByname, SyllablePool } from "../types";

/**
 * Инфернальный регистр, фаза 3: механизмами, а не списками. **158 написанных
 * слов**, как гном: 80 слогов, 24 части фамилии, 24 мужских имени (шесть
 * разметила фаза 2) и 30 женских. Расчёт чисел — в
 * [fantasyDwarvish.ts](./fantasyDwarvish.ts); имя 9,03%, фамилия 8,39%.
 *
 * ### Звуковая система: три ветви
 *
 * Правило ([FANTASY-NAMING.md](../../../../docs/FANTASY-NAMING.md)) — 2–4
 * слога и окончание одной из трёх традиций, на которых стояла средневековая
 * демонология:
 *
 * | Ветвь | Мужские окончания | Женские |
 * |---|---|---|
 * | греческая | `-os -as -is -on -ai` | `-a`, `-eis` |
 * | латинская | `-us` | `-a` |
 * | древнееврейская | `-el -al -oth -oph -och -ech -im` | `-ith`, `-el` |
 *
 * Фаза 2 оставила регистру одну латынь (`Aloysius`, `Quintinivius`), и он
 * читался римлянами. Поэтому доли взяты так, чтобы ни одна ветвь не вытеснила
 * остальные: в мужской решётке 8 греческих, 6 латинских и 6 древнееврейских
 * окончаний, а написанные имена добирают греческую и древнееврейскую — вместе
 * с размеченными выходит 13 / 9 / 8.
 *
 * Имена новые. «Гоетия» — public domain, но брать из неё готовых демонов
 * значило бы дать персонажу имя сущности, а генератор называет людей.
 */

/** Доля размеченных тридцати в выдаче фамилий; расчётный минимум — 0,172. */
export const INFERNAL_CURATED_SURNAME_CHANCE = 0.2;

/** Фамилия — корень и окончание, слитно: `Dantalimoth`, `Raumadech`. */
export const infernalCompoundSurname: CompoundByname = {
  kind: "compound",
  stems: [
    "Agr", "Belz", "Cimbr", "Dantal",
    "Flaur", "Glask", "Marb", "Phorn",
    "Raum", "Stolk", "Vepr", "Zagr",
  ],
  heads: [
    "ereus", "imoth", "arius", "ophon",
    "adech", "onius", "uroch", "abos",
    "emiel", "antheus", "eroph", "idas",
  ],
  joiner: "",
};

export const infernalSyllables: Record<"male" | "female", SyllablePool> = {
  male: {
    prefixes: [
      "Akr", "Balth", "Cald", "Drav", "Ereb",
      "Gord", "Hadr", "Ist", "Kalth", "Lyk",
      "Malv", "Nem", "Ors", "Phar", "Rhad",
      "Sarth", "Tark", "Vesp", "Xer", "Zeth",
    ],
    suffixes: [
      // греческая
      "amos", "athos", "emon", "erion", "iras", "ixis", "oras", "enai",
      // латинская
      "orius", "ereus", "avius", "onus", "icus", "atus",
      // древнееврейская
      "azel", "emoth", "iroch", "abal", "izoph", "elech",
    ],
  },
  female: {
    prefixes: [
      "Alk", "Brys", "Chal", "Damk", "Ebr",
      "Fulv", "Hesk", "Ishk", "Jarm", "Krel",
      "Lys", "Myrv", "Nazr", "Ophr", "Pyrg",
      "Quel", "Rhov", "Sybr", "Theb", "Umbr",
    ],
    suffixes: [
      // греческая
      "amia", "issa", "ista", "adea", "oraia", "iseis", "erea", "othea", "ixia",
      // латинская
      "avia", "enna", "illa", "oria", "onna", "ula",
      // древнееврейская
      "ith", "arith", "amith", "ezel", "aniel",
    ],
  },
};

export const infernalWrittenNames: Record<"male" | "female", string[]> = {
  male: [
    // греческая
    "Aktheros", "Brachion", "Demoskas", "Ekhidon",
    "Iskheros", "Leukanis", "Melankos", "Oreskas",
    "Pyrrhas", "Skeiramon", "Thanakis", "Xanthemos",
    "Zephyrai",
    // древнееврейская
    "Abrathel", "Gamaroth", "Hazimal", "Nachoph",
    "Razimoch", "Shebarim", "Tubalech", "Yohadim",
    // латинская
    "Cruentius", "Flagrius", "Umbratius",
  ],
  female: [
    // греческая
    "Amarissa", "Charydea", "Drakaina", "Erebia",
    "Halkista", "Iokasteis", "Kalypsia", "Nyktaia",
    "Persemeis", "Phlegaia", "Stygea", "Xanthissa",
    // латинская
    "Cinerilla", "Cruenna", "Favilla", "Furvia",
    "Ignilla", "Malivia", "Noctulla", "Pravenna",
    "Serpilla", "Tenebria",
    // древнееврейская
    "Achsarith", "Bathiel", "Dinarith", "Keturith",
    "Mahalith", "Nechaziel", "Rahabith", "Tirzith",
  ],
};
