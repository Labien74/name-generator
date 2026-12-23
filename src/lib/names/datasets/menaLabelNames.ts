/**
 * Местные имена и фамилии Ливии, Алжира, Марокко, Туниса и Палестины,
 * добранные в v0.46.0 под потолок чужих общин (communities.ts). Wikidata
 * (CC0), 23 декабря 2026.
 *
 * Имя — первое слово **подписи** человека, фамилия — последнее. Отобрано
 * чтением: титулы (`Cheikh`, `Lalla`, `Hadj`) и обломки составных имён
 * (`Abd`, `Abou`) не взяты. Диакритика в доборе снята.
 *
 * **XIX век собран из двух частей.** Фамилии — от людей 1750–1899 годов
 * рождения. Имён того времени мало, особенно женских, поэтому большая их часть
 * взята у рождённых в XX веке, без явных новинок. Что каждое носили именно в
 * XIX веке, подсчётом не доказано.
 *
 * Ливия добрана ещё и в XX–XXI веках: женских имён там было ноль и пять.
 */
import data from "../data-import/mena-label-names.json";

type ByCountry = Record<string, string[]>;
type Cell = { male: ByCountry; female: ByCountry };

export const menaLabelNames: {
  "19th_century": Cell;
  "20th_century": Cell;
  "21st_century": Cell;
  /** Современные фамилии. */
  surnames: ByCountry;
  /** Фамилии людей 1750–1899 годов рождения. */
  surnames_19th_century: ByCountry;
} = data;

/** Слова, которые подсчёт принял за фамилию: Mohammed VI of *Morocco*. */
const NOT_SURNAMES: Record<string, string[]> = { MA: ["Morocco"] };

export const withoutMisreadSurnames = (byCountry: ByCountry): ByCountry =>
  Object.fromEntries(
    Object.entries(byCountry).map(([country, names]) => [
      country,
      names.filter((name) => !NOT_SURNAMES[country]?.includes(name)),
    ])
  );
