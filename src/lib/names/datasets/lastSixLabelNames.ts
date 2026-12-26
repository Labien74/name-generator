/**
 * Местные имена и фамилии Финляндии, Мальты, Уругвая, Парагвая, Пакистана и
 * Египта, добранные в v0.47.0 под потолок чужих общин (communities.ts).
 * Wikidata (CC0), 23 декабря 2026.
 *
 * Имя — первое слово **подписи** человека, фамилия — последнее. Отобрано
 * чтением: титулы (`Mian`, `Syeda`, `Pasha`), инициалы и вторые написания уже
 * посчитанных слов не взяты.
 *
 * **XIX век.** Фамилии — от людей 1750–1899 годов рождения, финские имена
 * тоже. Женские имена Мальты, Парагвая, Пакистана и Египта, а также часть
 * мужских мальтийских — в основном от рождённых в XX веке: своих записей
 * единицы. Что каждое носили именно в XIX веке, подсчётом не доказано.
 *
 * Пакистан добран ещё и в XX–XXI веках: там было ноль и десять имён.
 */
import data from "../data-import/last-six-label-names.json";
import type { RealisticRegion } from "../types";
import { withLabelNames } from "./africanLabelNames";

type ByCountry = Record<string, string[]>;
type Cell = { male: ByCountry; female: ByCountry };

const labelNames: {
  "19th_century": Cell;
  "20th_century": Cell;
  "21st_century": Cell;
  /** Современные фамилии. */
  surnames: ByCountry;
  /** Фамилии людей 1750–1899 годов рождения. */
  surnames_19th_century: ByCountry;
} = data;

/** Страны добора по регионам: в файле они лежат вместе. */
const COUNTRIES: Partial<Record<RealisticRegion, string[]>> = {
  northern_europe: ["FI"],
  western_europe: ["MT"],
  latin_america: ["UY", "PY"],
  india: ["PK"],
  mena: ["EG"],
};

const here = (region: RealisticRegion, byCountry: ByCountry): ByCountry =>
  Object.fromEntries(
    Object.entries(byCountry).filter(([country]) =>
      COUNTRIES[region]?.includes(country)
    )
  );

/** Слова, которые подсчёт принял за имя или фамилию: вандализм и целые подписи. */
const MISREAD: Record<string, string[]> = {
  // Одна испорченная карточка Wikidata разошлась по шести странам.
  ...Object.fromEntries(
    ["BR", "CR", "DO", "EC", "PE", "UY"].map((country) => [country, ["pirobo hp"]])
  ),
  EG: ["makarona", "Al dawod", "khashba", "Ismahan Black", "Mostafa Al Wadrny"],
};

export const withoutMisread = (byCountry: ByCountry): ByCountry =>
  Object.fromEntries(
    Object.entries(byCountry).map(([country, names]) => [
      country,
      names.filter((name) => !MISREAD[country]?.includes(name)),
    ])
  );

/** Подсчитанные имена региона, за ними добор его стран. */
export const withLastSixNames = (
  region: RealisticRegion,
  century: "19th_century" | "20th_century" | "21st_century",
  gender: "male" | "female",
  counted: ByCountry
): ByCountry =>
  withLabelNames(withoutMisread(counted), here(region, labelNames[century][gender]));

/** То же для современных фамилий. */
export const withLastSixSurnames = (region: RealisticRegion, counted: ByCountry) =>
  withLabelNames(withoutMisread(counted), here(region, labelNames.surnames));

/** Добранные фамилии XIX века для стран региона. */
export const lastSixSurnames19th = (region: RealisticRegion) =>
  here(region, labelNames.surnames_19th_century);
