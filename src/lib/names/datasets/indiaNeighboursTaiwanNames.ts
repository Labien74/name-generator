/**
 * Бангладеш, Непал, Пакистан и Тайвань по векам: Wikidata (CC0), 25 декабря
 * 2026. Запросы, размер когорт и решения — в README импорта.
 *
 * - **Бенгальцы — две культуры, и обе местные.** Мусульманин и индус берут
 *   вторые элементы каждый у своих, иначе выходил бы `Abdul Chakraborty`.
 *   `BD` — мусульмане с XIX века, до него `bengal_muslim`; `bengal_hindu` —
 *   индусы и буддисты во всех веках.
 * - **Пакистан до 1800 года — `indus_hindu` и `indus_muslim`.** До 1100 года
 *   местные — первые, арабы пришлые; дальше наоборот. Пришлых не больше 30%.
 * - **Непал — одна культура**: невары, кхасы и кираты вместе. Шерпов нет: у них
 *   свои фамилии, и `Pasang Shrestha` не годится.
 * - **Тайвань — ханьцы в островной записи** (`Chih-ming CHEN`), см. wadeGiles.ts.
 *   До 1550 года записей нет ни одной, клетки пустые. Коренных народов нет: на
 *   шестнадцать языков около тридцати имён.
 * - **Санскритские имена общие с Индией.** Личчхави, Палы и Сены писались на
 *   том же языке. Общие имена лежат в `fund`, отдельно от подсчёта.
 *
 * Четыре источника не смешаны: `counted` — записано у этой страны, века и пола;
 * `neighbour` — у неё же веком раньше или позже; `fund` — исторический список
 * Индии; `byHand` — вписано вручную.
 */
import data from "../data-import/india-neighbours-taiwan-names.json";
import { chineseFemaleHistorical, chineseMaleByPeriod } from "./chineseHistoricalNames";
import type { BynameRule } from "../types";
import { wadeGiles } from "./wadeGiles";

export type NeighbourBand =
  | "600_1100"
  | "1100_1300"
  | "1300_1550"
  | "1550_1800"
  | "1800_1900"
  | "20th_century"
  | "21st_century";
type ByCulture<T> = Record<string, T>;
type Names = { male?: string[]; female?: string[] };
type Source = "counted" | "neighbour" | "fund" | "byHand";

export const NEIGHBOUR_SOURCES: Record<
  Source,
  Partial<Record<NeighbourBand, ByCulture<Names>>>
> = {
  counted: data.counted,
  neighbour: data.neighbour,
  fund: data.fund,
  byHand: data.byHand,
};

/** Вторые элементы: `modern` — общие для XX и XXI века, фамилии наследуются. */
export const NEIGHBOUR_SECONDS: Record<
  "counted" | "byHand",
  Partial<Record<NeighbourBand | "modern", ByCulture<string[]>>>
> = data.surnames;

/**
 * Из китайского списка годятся имена в два слога. Односложные на острове
 * редкость, а трёхсложные там — монгольские и маньчжурские.
 */
const fromChina = (names: string[]) =>
  names.map(wadeGiles).filter((name): name is string => name?.split("-").length === 2);

export const TAIWAN_FROM_CHINA = {
  male: fromChina(chineseMaleByPeriod["1550_1800"]),
  female: fromChina(chineseFemaleHistorical),
};

const unique = (names: string[]) => [...new Set(names)];

/** Имена полосы по культурам и полу: все источники подряд. */
export function neighbourNames(
  band: NeighbourBand,
  gender: "male" | "female"
): ByCulture<string[]> {
  const out: ByCulture<string[]> = {};
  for (const source of ["counted", "neighbour", "fund", "byHand"] as const)
    for (const [culture, names] of Object.entries(NEIGHBOUR_SOURCES[source][band] ?? {}))
      out[culture] = unique([...(out[culture] ?? []), ...(names[gender] ?? [])]);
  if (band === "1550_1800")
    out.taiwan = unique([...(out.taiwan ?? []), ...TAIWAN_FROM_CHINA[gender]]);
  return out;
}

const TAIWANESE = new Set(["TW", "taiwan"]);

/** `region` делит полосу между двумя ячейками: Тайвань лежит в Китае. */
export const inRegion = <T>(
  region: "india" | "china",
  byCulture: ByCulture<T>
): ByCulture<T> =>
  Object.fromEntries(
    Object.entries(byCulture).filter(
      ([culture]) => TAIWANESE.has(culture) === (region === "china")
    )
  );

/** Вторые элементы полосы; у XX и XXI века они общие. */
export function neighbourSeconds(band: NeighbourBand): ByCulture<string[]> {
  const key = band === "20th_century" || band === "21st_century" ? "modern" : band;
  const out: ByCulture<string[]> = {};
  for (const source of ["counted", "byHand"] as const)
    for (const [culture, names] of Object.entries(NEIGHBOUR_SECONDS[source][key] ?? {}))
      out[culture] = [...(out[culture] ?? []), ...names];
  return out;
}

/** Второй элемент всегда из своего списка, общего на ячейку пула нет. */
export const neighbourBynames = (
  region: "india" | "china",
  band: NeighbourBand
): ByCulture<BynameRule[]> =>
  Object.fromEntries(
    Object.keys(inRegion(region, neighbourSeconds(band))).map((culture) => [
      culture,
      [{ kind: "surname" }],
    ])
  );
