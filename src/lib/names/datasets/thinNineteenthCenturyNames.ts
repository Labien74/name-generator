/**
 * Самые тонкие списки 1800–1900 годов, добранные в v1.0.0: Пуэрто-Рико
 * целиком и женские имена Ирака, Сирии, Ливана, Ирана, Израиля, Албании,
 * Эфиопии, Боливии, Доминиканы, Коста-Рики и Венесуэлы.
 *
 * У каждого слова записан человек, который его носил, и год. По умолчанию это
 * год рождения и карточка Wikidata (CC0, 27 декабря 2026); «ум.», «жена»,
 * «мать» — когда рождение не записано и век виден по смерти или по родным.
 * Чего в Wikidata не хватило, взято из работ по источникам века: вакфы Мосула,
 * регистры шариатского суда Дамаска, поэтессы восстания 1920 года в Ираке,
 * женские общества Албании 1920 года, родословная Каджаров. Подробно —
 * data-import/README.md, раздел «Тонкие списки XIX века».
 *
 * Современных имён без носителя XIX века здесь нет.
 */
import data from "../data-import/thin-c19-names.json";
import type { RealisticRegion } from "../types";
import { withLabelNames } from "./africanLabelNames";

type ByCountry = Record<string, string[]>;
/** Страна → слово → чем оно подтверждено. */
type Evidence = Record<string, Record<string, string>>;

export const thinNames19th: Partial<
  Record<RealisticRegion, Partial<Record<"male" | "female", Evidence>>>
> = data.names;
export const thinSurnames19th: Partial<Record<RealisticRegion, Evidence>> = data.surnames;

const words = (evidence: Evidence = {}): ByCountry =>
  Object.fromEntries(
    Object.entries(evidence).map(([country, byWord]) => [country, Object.keys(byWord)])
  );

/** Подсчитанные имена региона, за ними добор. */
export const withThinNames = (
  region: RealisticRegion,
  gender: "male" | "female",
  counted: ByCountry
): ByCountry => withLabelNames(counted, words(thinNames19th[region]?.[gender]));

/** То же для фамилий. */
export const withThinSurnames = (region: RealisticRegion, counted: ByCountry): ByCountry =>
  withLabelNames(counted, words(thinSurnames19th[region]));
