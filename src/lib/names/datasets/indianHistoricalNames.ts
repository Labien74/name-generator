import indianHistorical from "../data-import/indian-historical-names.json";

/**
 * Indian given names, clan words and surnames from before the present day,
 * counted off Wikidata (CC0) — see data-import/README.md for the queries, the
 * cleaning and the measurements that decided the shape of these pools.
 *
 * The approach is the Chinese and Japanese one, and the ROADMAP warned it
 * would work less well here. It did: three things came out differently, all
 * three measured rather than assumed.
 *
 * - **The anchor is not citizenship.** Wikidata records country of citizenship
 *   for almost no pre-modern Indian figure: 40, 31, 105 and 257 people across
 *   the four bands, against Japan's 683 / 709 / 1128 / 6040. Widening it to
 *   "an Indian polity, or a birth or death place in the subcontinent, or an
 *   Indic language" and accepting any of four dating properties takes 600-1100
 *   from 40 records to 134.
 * - **The personal name comes first**, the opposite of a Chinese or a
 *   pre-modern Japanese label, so nothing is upper-cased here — see
 *   markFamilyName in types.ts.
 * - **The second element is not a family name.** Below the courts most people
 *   carried no surname at all; what the second slot holds is a clan, a
 *   community marker or a Persian nisba ("Dehlavi", "Bada'uni"). It is still
 *   drawn through realisticPeriodSurnames, because the engine's byname rules
 *   model something else — a patronymic or a toponymic built per culture —
 *   while these words are drawn from a pool exactly as a surname is.
 *
 * One more difference worth knowing: the IAST diacritics come off here, where
 * Japanese macrons stay on. Bhaskara, Shankara and Dandin are how these names
 * are written in English, and the dotted forms are a transliteration of the
 * same word — so Bhaṭṭa and Bhatta were one word written twice, and merging
 * them is what the pools want. Satō and Sato really are different words, which
 * is why Japan keeps its macrons.
 */
type IndianPeriodKey =
  | "600_1100"
  | "1100_1300"
  | "1300_1550"
  | "1550_1800"
  | "20th_century";

type IndianHistoricalPeriodKey = Exclude<IndianPeriodKey, "20th_century">;

const data = indianHistorical as {
  male: Record<IndianPeriodKey, string[]>;
  female: Record<"classical" | "indo_persian" | "20th_century", string[]>;
  neutral: Record<"20th_century", string[]>;
  clans: Record<IndianHistoricalPeriodKey, string[]>;
  surnames: Record<"20th_century", string[]>;
};

/**
 * One pool of men's names per band, because the fund moves: neighbouring bands
 * share 19%, 32% and 28% of their male given names, and the pools hold 103,
 * 84, 205 and 392 of them. The Sanskrit court and temple names of 800
 * (Bhaskara, Dandin, Utpaladeva) are not the names of the sultanates and the
 * Deccan (Firuz, Krishnadevaraya, Bairam).
 *
 * The Indo-Persian fund arrives with the band rather than being added to it:
 * 600-1100 holds 2 records the measurement calls Indo-Persian against 181 in
 * 1550-1800, so each band already carries the right mix and no strand split is
 * needed on the men's side.
 */
export const indianMaleByPeriod = data.male;

/**
 * The women's pool, shared by all four pre-modern cells and split into two
 * strands. Both halves of that need saying, because they are different
 * decisions.
 *
 * Shared, because the count cannot carry a pool per band: after cleaning, the
 * four bands hold 3, 9, 16 and 44 women's names. Wikidata records Indian women
 * of these centuries barely at all, and 3 names is not a pool.
 *
 * Split, because sharing it whole would be a worse lie than Japan's. Japan
 * pooled its women and paid for it with Edo O- names reachable from a Heian
 * cell — a few decades out of place. Here the late bands are Mughal, and
 * Mumtaz or Jahanara in a cell that ends in 1100 would be four centuries
 * early, before Islam reached northern India at all. So the Indo-Persian
 * strand starts at 1100 and the classical strand serves every band.
 *
 * The classical strand is the one place in this dataset where hand work does
 * more than the count: it ends at 140 names, 67 of them counted and the rest a
 * listed pan-Indian stock — the
 * epic and puranic names, the heroines of Sanskrit drama, the women of the
 * inscriptions and the bhakti poets. All of them are attested across the whole
 * span, which is the condition for being in a pool four bands share; the
 * Marathi -bai names and the Mughal ones are deliberately not listed there.
 */
export const indianFemaleClassical = data.female.classical;
export const indianFemaleIndoPersian = data.female.indo_persian;
export const indianFemale20thCentury = data.female["20th_century"];

/**
 * Names the source records for both men and women at least ten times each:
 * Kiran, Krishna, Lakshmi, Radha, Rama, Tara, Vidya — counted, not picked by
 * eye. Seven, where Japan gave 31 and China 35.
 *
 * Only the 20th-century cell uses it. The four pre-modern cells keep an empty
 * neutral pool, as every pre-modern period does — see realistic.ts.
 */
export const indianNeutral20thCentury = data.neutral["20th_century"];

/**
 * The second element, per band: clans and dynasties (Chola, Chauhan, Pandyan,
 * Bhosale), community markers (Bhatta, Misra, Das, Gowda, Nayak) and Persian
 * nisbas (Dehlavi, Bada'uni, Kashmiri, Bijapuri).
 *
 * A pool per band, like Japan's surnames and unlike China's single pool:
 * neighbours share 12%, 48% and 40%. No frequency threshold is applied, and
 * that is a measurement too — the Indian bands are a tenth the size of the
 * Japanese ones, and requiring two occurrences leaves 600-1100 with two words.
 * The reciprocal rule does the cleaning instead: a word the given-name slot
 * owns is not a clan word.
 *
 * The two early bands are topped up by hand with the ruling houses and the
 * community markers of the bands themselves, which took them from 17 and 48
 * words to 40 and 66. The late bands count 137 and 385 of their own.
 */
export const indianClansByPeriod = data.clans;

/**
 * Surnames of people born in India in the 20th century — Singh, Rao, Reddy,
 * Das, Sharma, Gupta, Mishra, Yadav — counted off the same source.
 *
 * The Chinese and Japanese 20th-century cells fall back to the modern
 * region-wide pool; this one does not, because India's imported pool holds 34
 * surnames in all. The two overlap on 44% of that smaller pool, so the counted
 * one is both larger and no less modern.
 */
export const indianSurnames20thCentury = data.surnames["20th_century"];
