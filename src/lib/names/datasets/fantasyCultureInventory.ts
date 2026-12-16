import { fantasyRealNamesByCulture } from "./fantasyRealNames";
import { fantasySurnamesByCulture } from "./fantasySurnames";
import { curatedList } from "../cultureThreshold";
import type { FantasyCultureDepth, ThresholdGender } from "../cultureThreshold";
import type { FantasyCulture } from "../types";
import type { FantasyHumanCulture } from "./fantasyHumanRegisters";

/** Регистры, которые пишутся словами, — то есть все, кроме человеческих. */
export type InventedFantasyCulture = Exclude<FantasyCulture, FantasyHumanCulture>;

/**
 * Инвентарь выдуманного регистра: из чего собирается каждая половина имени.
 *
 * ### Почему таблица лежит в данных, а не в движке
 *
 * Порог ([cultureThreshold.ts](../cultureThreshold.ts)) знает про источник
 * ровно две вещи: сколько различных значений он даёт и какую долю выдач
 * берёт. Всё остальное — список, решётка, произведение словосложения — для
 * него одно и то же. Значит регистру нужна строка в данных, а не ветка в
 * функции: до v0.31.0 каждый новый вид источника требовал новой ветки, и
 * фаза 5 такую ветку уже приделала.
 *
 * ### Что здесь сейчас
 *
 * У всех шести одно и то же: фамилии — список на 30 слов, имена —
 * курированный фонд целиком (`chance: 1`), потому что под регистром движок
 * слоги не берёт вовсе. Своей решётки нет ни у кого: замер фазы 2 показал,
 * что три существующие решётки — это гном, эльф и полурослик, каждый ровно в
 * одном поле из двух, и подставить чужую нельзя («эльфийский мужчина» взял бы
 * гномью).
 *
 * ### Как это правит фаза 3
 *
 * Одной строкой на регистр. Гном, которому написали решётку 20×20 на пол и
 * фамилии словосложением 12×12, выглядит так:
 *
 * ```ts
 * dwarvish: {
 *   firstNames: {
 *     male: [...syllableLattice(20, 20), ...curatedList(27, FANTASY_CURATED_CHANCE)],
 *     female: [...syllableLattice(20, 20), ...curatedList(27, FANTASY_CURATED_CHANCE)],
 *   },
 *   surnames: bothGenders(compoundProduct(12, 12)),
 * },
 * ```
 *
 * Условие ровно одно, и оно не про порог: заявленный здесь источник движок
 * должен уметь выдавать. Решётка регистра сейчас не подключена к генерации
 * (`fantasyFirstNamePool` берёт только размеченные слова), так что строку
 * выше фаза 3 пишет вместе с проводкой, а не вперёд неё. Тест
 * «регистр, попавший в селектор, движок умеет выдавать» ловит расхождение.
 */
export type FantasyCultureInventory = Record<
  InventedFantasyCulture,
  FantasyCultureDepth
>;

function bothGenders(sources: ReturnType<typeof curatedList>) {
  return { male: sources, female: sources };
}

/** Курированных имён под регистром — различных слов в поле пола. */
function curatedNames(
  culture: InventedFantasyCulture,
  gender: ThresholdGender
): number {
  return fantasyRealNamesByCulture[culture]?.[gender]?.length ?? 0;
}

/** Фамилий под регистром — длина списка, размеченного фазой 2. */
function surnameList(culture: InventedFantasyCulture): number {
  return fantasySurnamesByCulture[culture]?.length ?? 0;
}

/**
 * Регистр, у которого обе половины берутся списками, — состояние после фазы 2
 * и до фазы 3.
 */
function listsOnly(culture: InventedFantasyCulture): FantasyCultureDepth {
  return {
    firstNames: {
      male: curatedList(curatedNames(culture, "male")),
      female: curatedList(curatedNames(culture, "female")),
    },
    surnames: bothGenders(curatedList(surnameList(culture))),
  };
}

export const fantasyCultureInventory: FantasyCultureInventory = {
  elvish: listsOnly("elvish"),
  dwarvish: listsOnly("dwarvish"),
  orcish: listsOnly("orcish"),
  halfling: listsOnly("halfling"),
  draconic: listsOnly("draconic"),
  infernal: listsOnly("infernal"),
};
