import japaneseHistorical from "../data-import/japanese-historical-names.json";

/**
 * Japanese given names and surnames from before the present day, counted off
 * Wikidata (CC0) — see data-import/README.md for the method, the queries and
 * the measurements that decided the shape of these pools.
 *
 * Same approach as the Chinese dynastic cells, and the same reason it works
 * here while it failed for modern given names: counting notable people skews
 * towards the court, the warrior houses and the monasteries of the past,
 * which is useless for "what are babies called in 2015" and exactly right
 * for "what was a man of the Sengoku called".
 *
 * Two things came out differently from China, both measured rather than
 * assumed, and both recorded in the README:
 *
 * - The label order flips. In the pre-modern bands the English label puts the
 *   family name first (Oda Nobunaga, 3003 cases against 101 the other way),
 *   and in the 20th century it puts the given name first (Hiroshi Suzuki,
 *   41,819 against 662). Reading both the same way would have shredded both
 *   halves of both pools.
 * - Surnames do not carry across periods. Neighbouring Japanese periods share
 *   19%, 53% and 71% of their surnames, where neighbouring Chinese ones share
 *   92-99%, so each period gets its own pool instead of the one China shares.
 */
type JapanesePeriodKey =
  | "600_1100"
  | "1100_1300"
  | "1300_1550"
  | "1550_1800"
  | "20th_century";

type JapaneseHistoricalPeriodKey = Exclude<JapanesePeriodKey, "20th_century">;

const data = japaneseHistorical as {
  male: Record<JapanesePeriodKey, string[]>;
  female: Record<"historical" | "20th_century", string[]>;
  neutral: Record<"20th_century", string[]>;
  surnames: Record<JapaneseHistoricalPeriodKey, string[]>;
};

/**
 * One pool of men's names per period, because the fund really does move:
 * neighbouring periods share 6%, 20% and 48% of their male given names. The
 * Heian court names (Kiyomaro, Mototsune) and the warrior names of 1200
 * (Yoshitsune, Tokimasa) have nothing in common at all.
 */
export const japaneseMaleByPeriod = data.male;

/**
 * One pool of women's names for all four pre-modern cells, where the men get
 * a pool each.
 *
 * The data cannot carry a per-period women's pool: women are 19.8%, 14.4%,
 * 4.2% and 3.8% of the records of the four bands, which leaves 66, 47, 25 and
 * 113 names — and a 25-name pool repeats visibly at a table, which is the
 * problem this project keeps fixing rather than creating. The measurement
 * offers no seam to cut on either: the women's pools of neighbouring periods
 * share 26%, 24% and 32%, so no two of them are close enough to pair off and
 * no one of them stands apart.
 *
 * Pooling costs less here than it would in Europe, because the stock is
 * productive rather than fixed: the -ko and -shi suffixes build names across
 * the whole span, and Yoshiko, Masako, Hiroko and Shigeko are all recorded in
 * bands centuries apart. The one visible cost is recorded in the README: the
 * O- prefixed Edo names (Oharu, Osen) are reachable from a Heian cell.
 */
export const japaneseFemaleHistorical = data.female.historical;
export const japaneseFemale20thCentury = data.female["20th_century"];

/**
 * Names the source records for both men and women — Akira, Makoto, Kaoru —
 * counted rather than picked by eye.
 *
 * Only the 20th-century cell uses it. The four pre-modern cells keep an empty
 * neutral pool, as every pre-modern period does — see realistic.ts.
 */
export const japaneseNeutral20thCentury = data.neutral["20th_century"];

/**
 * A surname pool per pre-modern period, and that is the measurement rather
 * than a preference: 19%, 53% and 71% shared between neighbours. The Heian
 * uji (Fujiwara, Minamoto, Ōtomo, Ono) are not the warrior houses of 1200
 * (Hōjō, Kujō, Ashikaga), and those are not the Sengoku houses of 1500
 * (Akechi, Asakura, Azai, Chōsokabe, Date).
 *
 * Below the warrior and court classes most people had no surname at all
 * until 1870, so these pools describe the people the source records — which
 * is also who a game master is naming.
 */
export const japaneseHistoricalSurnames = data.surnames;
