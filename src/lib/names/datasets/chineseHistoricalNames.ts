import chineseHistorical from "../data-import/chinese-historical-names.json";

/**
 * Chinese given names and surnames from before the present day, counted off
 * Wikidata (CC0) — see data-import/README.md for the method, the queries and
 * what the counts do and do not support.
 *
 * The approach is the opposite of the one that failed for modern given names.
 * Counting notable people skews towards the officials, scholars and monastics
 * of the past, which is useless for "what are babies called in 2015" and
 * exactly right for "what was a man of the Ming called".
 */
type ChinesePeriodKey =
  | "600_1100"
  | "1100_1300"
  | "1300_1550"
  | "1550_1800"
  | "20th_century";

const data = chineseHistorical as {
  male: Record<ChinesePeriodKey, string[]>;
  female: Record<"historical" | "20th_century", string[]>;
  neutral: Record<"20th_century", string[]>;
  surnames: string[];
};

export const chineseMaleByPeriod = data.male;

/**
 * One pool of women's names for all four pre-modern cells, where the men get
 * a pool each.
 *
 * Not a shortcut — the data cannot carry a per-period women's pool. Wikidata
 * holds 13,095 men born 1300-1550 under a Chinese surname against 65 women,
 * and the four periods yield 6 to 57 names each above a count of two. Pooling
 * them costs nothing in plausibility: a Chinese given name is a chosen pair of
 * meaning-bearing characters rather than a fixed stock, so Shuzhen ("virtuous
 * and faithful") is as ordinary in 1250 as in 1450. Compare Europe, where one
 * generation separates Gertrude from Olivia and pooling would be a lie.
 */
export const chineseFemaleHistorical = data.female.historical;
export const chineseFemale20thCentury = data.female["20th_century"];

/**
 * The one neutral pool in the file that is counted rather than hand-picked:
 * names the source records for both men and women.
 *
 * Only the 20th-century cell uses it. The four pre-modern cells keep an empty
 * neutral pool, as every pre-modern period does — see realistic.ts.
 */
export const chineseNeutral20thCentury = data.neutral["20th_century"];

/**
 * Surnames borne by notable people of the dynasties, the Manchu clan names of
 * the Qing (Aixinjueluo, Guaerjia) included.
 *
 * Shared by all four pre-modern periods, and that is a measurement rather
 * than an assumption: neighbouring periods share 92-99% of their surnames.
 * China had hereditary surnames for two millennia before Europe did, and the
 * hundred-odd commonest ones barely moved in that time.
 */
export const chineseHistoricalSurnames = data.surnames;
