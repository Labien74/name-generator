import type { CulturedName } from "../types";
import menaHistorical from "../data-import/mena-historical-names.json";
import menaModernData from "../data-import/mena-modern-names.json";

/**
 * Names of the Middle East and North Africa — Arabic, Persian, Ottoman Turkish
 * and modern Hebrew — counted off Wikidata (CC0). See data-import/README.md for
 * the queries, the cleaning and the measurements that decided the shape of
 * these pools.
 *
 * The method is the Central Asian one, because the labels are built the same
 * way: "Abu Nasr Muhammad ibn Ahmad al-Baghdadi" is a kunya, an ism, a nasab
 * and a nisba in one string, and only the ism belongs in the given-name pool.
 * Four things came out differently, each of them measured.
 *
 * - **The nasab does not fall out of use.** Central Asia's labels drop it after
 *   the Samanids (10 nasabs against 74 nisbas); here it outnumbers the nisba in
 *   the first two bands (2623 against 1369, then 978 against 719) and is still
 *   a third of the second elements in the last one. A man of the Arab heartland
 *   stayed his father's son.
 * - **The Arabic article stays on.** 83%, 72%, 62% and 56% of the Arabic nisbas
 *   across the four bands carry al-, where Central Asia went 66% to 5%. The
 *   Persian and Turkic convention never displaced it west of Iran.
 * - **The Ottoman world is a naming system of its own, and it starts where the
 *   band does.** From 1300 the Turkish records carry almost no nasab (46
 *   against 296 nisbas), write the article on 6% of them, and use a -zade
 *   patronymic or a -li toponymic instead: Mirzazade, Köprülü, Edirneli. So
 *   they are a culture of their own — "ottoman" — from 1300 on, which is also
 *   when the state begins.
 * - **The women's pool is counted, and needed no hand-written half.** India's
 *   was 73 names out of 200 written by hand and Central Asia's 54 out of 77;
 *   here the count gives 147 classical and 80 Ottoman names with none added.
 *   The Islamic world recorded its women — poets, Sufis, patrons, the Ottoman
 *   dynasty — and that shows up directly in the pools.
 *
 * Diacritics come off, as in India and Central Asia: Bagdadi and Baghdādī are
 * one word written twice.
 */
type PeriodKey = "600_1100" | "1100_1300" | "1300_1550" | "1550_1800";
type OttomanPeriodKey = "1300_1550" | "1550_1800";

const historical = menaHistorical as {
  male: Record<PeriodKey, string[]>;
  ottoman_male: Record<OttomanPeriodKey, string[]>;
  female: Record<"classical" | "ottoman", string[]>;
  nisbas: Record<PeriodKey, string[]>;
  ottoman_nisbas: Record<OttomanPeriodKey, string[]>;
};

/**
 * One pool of men's names per band: neighbours share 23%, 38% and 42%, and the
 * pools hold 400, 232, 171 and 175 names. The Arabic core holds — Muhammad,
 * Ahmad, Ali are the top three in every band — but the Umayyad and Abbasid
 * centuries (Yazid, Amr, Jafar, Harun) are not the Mamluk and Maghrebi ones,
 * and those are not the Safavid and Alawite span (Fath-Ali, Mohsen, Zaydan).
 *
 * The men of the first band are capped at 400, as Japan's are: the draw is
 * uniform, so a player cannot tell 400 names from 2800, and the file has to
 * fit in a phone that opens without a network.
 */
export const menaMaleByPeriod = historical.male;

/** The Ottoman men of 1300-1800: Mehmed, Mustafa, Osman, Bayezid, Murad. */
export const menaOttomanMaleByPeriod = historical.ottoman_male;

/**
 * The women's pool, counted, in two strands.
 *
 * Shared across the bands, because the count cannot carry a pool per band: the
 * four bands hold 88, 36, 36 and 16 Arabic women's names. Shared is honest
 * here in a way it was not for India — the Arabic women's fund is scriptural
 * and barely turns over, so Fatima, Zaynab, Aisha, Khadija and Ruqayya are as
 * ordinary in 1700 as in 700.
 *
 * In strands, because the Ottoman half is not: Hurrem, Mihrimah, Nurbanu and
 * Kösem are a dynasty with a start date, and in a cell that ends in 1300 they
 * would be two centuries early. So the Ottoman strand serves the Ottoman bands
 * and the classical one serves all four.
 */
export const menaFemaleClassical = historical.female.classical;
export const menaFemaleOttoman = historical.female.ottoman;

/**
 * The nisba, per band: the town or the region a man was known by (al-Baghdadi,
 * al-Dimashqi, al-Fasi, al-Shirazi), the Arab tribe he belonged to (al-Tamimi,
 * al-Kalbi, al-Ansari, al-Thaqafi) or the school he taught in (al-Hilli).
 *
 * A pool per band — neighbours share 16%, 20% and 24% — and the article is
 * part of the word, because the labels write it: 83%, 72%, 62% and 56% across
 * the bands. Storing it in the pool is also what keeps the engine out of it;
 * no rule has to know that Arabic glues its article to the next word.
 */
export const menaNisbasByPeriod = historical.nisbas;

/**
 * The Ottoman second element: a town (Amasi, Bursali, Edirneli, Kayserili), a
 * household (Mirzazade, Köprülü, Çandarlı, Taşköprüzade) or an order
 * (Halveti, Ussaki). No article on any of them — the labels write it on 6% and
 * 10% of these, against the Arabic 62% and 56%.
 */
export const menaOttomanNisbasByPeriod = historical.ottoman_nisbas;

/**
 * The two modern cells, counted off people born 1900-1970 and 1975-2010 with
 * citizenship or a birthplace in one of the 21 states, and filed by country —
 * because the country is the culture here, and the engine pairs a given name
 * with a surname of the same culture. That pairing is the whole reason one
 * region can hold Mehmet Yılmaz, Yitzhak Cohen, Mohammad Hosseini and Mohamed
 * Ahmed at once without mixing them.
 *
 * This is the first modern cell in the project counted off Wikidata, and
 * data-import/README.md says why the method that failed for Chinese and Indian
 * given names works here: 103 683 and 70 920 records with a birth year, which
 * is enough for the cohort filter to carry the era, and a region with no open
 * name statistics to use instead.
 */
export const menaModern = menaModernData as Record<
  "20th_century" | "21st_century",
  {
    male: Record<string, string[]>;
    female: Record<string, string[]>;
    surnames: Record<string, string[]>;
    neutral: CulturedName[];
  }
>;

/** The modern surnames of all 21 countries, as the region-wide pool wants them. */
export const menaModernSurnames: Record<string, string[]> = (() => {
  const byCountry: Record<string, string[]> = {};
  for (const cell of ["20th_century", "21st_century"] as const) {
    for (const [country, list] of Object.entries(menaModern[cell].surnames)) {
      byCountry[country] = [...new Set([...(byCountry[country] ?? []), ...list])];
    }
  }
  return byCountry;
})();
