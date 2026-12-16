import { fantasyCultureMechanisms } from "./fantasyCultureMechanisms";
import { fantasyRealNamesByCulture } from "./fantasyRealNames";
import { fantasySurnamesByCulture } from "./fantasySurnames";
import {
  compoundProduct,
  curatedList,
  latticeAndCurated,
} from "../cultureThreshold";
import type {
  FantasyCultureDepth,
  NameSource,
  ThresholdGender,
} from "../cultureThreshold";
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
 * У пяти из шести одно и то же: фамилии — список на 30 слов, имена —
 * курированный фонд целиком (`chance: 1`), потому что своих механизмов у них
 * нет и слоги под регистром движку взять неоткуда. Подставить чужую решётку
 * нельзя: замер фазы 2 показал, что три существующие — это гном, эльф и
 * полурослик, каждый ровно в одном поле из двух («эльфийский мужчина» взял бы
 * гномью).
 *
 * Шестой — гном, закрытый фазой 3 в v0.32.0. У него своя решётка 20×20 на
 * пол, фамилии произведением 12×12 и 30 курированных имён на пол; числа и
 * причина каждого — в [fantasyDwarvish.ts](./fantasyDwarvish.ts).
 *
 * ### Как открывается следующий регистр
 *
 * Строкой в [fantasyCultureMechanisms.ts](./fantasyCultureMechanisms.ts) и
 * словами в своём файле. Здесь не правится ничего: инвентарь выводится из
 * механизмов и из самих датасетов, поэтому объявленный источник и источник
 * выдачи физически не могут разойтись — их читает одна и та же таблица.
 *
 * Так было не всегда, и это стоило отдельного условия: до v0.32.0 решётка
 * регистра к генерации не была подключена вовсе (`fantasyFirstNamePool` брал
 * только размеченные слова), так что объявить её здесь значило соврать
 * порогу. Тест «регистр, попавший в селектор, движок умеет выдавать» ловил бы
 * расхождение, но чинить его пришлось бы движком.
 */
export type FantasyCultureInventory = Record<
  InventedFantasyCulture,
  FantasyCultureDepth
>;

function bothGenders(sources: NameSource[]) {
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

/** Из чего регистр собирает имя этого пола. */
function firstNameSources(
  culture: InventedFantasyCulture,
  gender: ThresholdGender
): NameSource[] {
  const lattice = fantasyCultureMechanisms[culture]?.syllables?.[gender];
  const curated = curatedNames(culture, gender);
  // Без своей решётки имя целиком берётся списком — состояние после фазы 2.
  return lattice
    ? latticeAndCurated(lattice.prefixes.length, lattice.suffixes.length, curated)
    : curatedList(curated);
}

/**
 * Из чего регистр собирает фамилию. Пол здесь ни на что не влияет: у
 * фэнтезийных фамилий его нет и в исходнике.
 */
function surnameSources(culture: InventedFantasyCulture): NameSource[] {
  const { compoundSurnames, curatedSurnameChance = 0 } =
    fantasyCultureMechanisms[culture] ?? {};
  const curated = surnameList(culture);
  if (!compoundSurnames) {
    return curatedList(curated);
  }
  return [
    ...compoundProduct(
      compoundSurnames.stems.length,
      compoundSurnames.heads.length,
      1 - curatedSurnameChance
    ),
    ...curatedList(curated, curatedSurnameChance),
  ];
}

/**
 * Инвентарь регистра целиком из данных: списки считаются по самим датасетам,
 * механизмы — по объявленным механизмам. Руками здесь не написано ни одного
 * числа, и это главное свойство файла: разойтись с данными нечему.
 */
function inventoryOf(culture: InventedFantasyCulture): FantasyCultureDepth {
  return {
    firstNames: {
      male: firstNameSources(culture, "male"),
      female: firstNameSources(culture, "female"),
    },
    surnames: bothGenders(surnameSources(culture)),
  };
}

export const fantasyCultureInventory: FantasyCultureInventory = {
  elvish: inventoryOf("elvish"),
  dwarvish: inventoryOf("dwarvish"),
  orcish: inventoryOf("orcish"),
  halfling: inventoryOf("halfling"),
  draconic: inventoryOf("draconic"),
  infernal: inventoryOf("infernal"),
};
