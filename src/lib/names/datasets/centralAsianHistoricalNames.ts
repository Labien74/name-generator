import centralAsianHistorical from "../data-import/central-asian-historical-names.json";

/**
 * Central Asian given names, nisbas and surnames from before the present day,
 * counted off Wikidata (CC0) — see data-import/README.md for the queries, the
 * cleaning and the measurements that decided the shape of these pools.
 *
 * The method is the Indian one: an anchor built from several signals (a
 * Central Asian polity, a birth or death place in the five countries or in
 * Balkh, Herat and the rest of northern Afghanistan, a Central Asian language)
 * and any of four dating properties. Three things came out differently from
 * India, each of them measured.
 *
 * - **The label is a chain, not a pair.** "Abu Nasr Mansur ibn Ahmad
 *   al-Bukhari" is a kunya, an ism, a nasab and a nisba in one string, and only
 *   the ism belongs in the given-name pool. The father in the nasab is a name
 *   of the same fund, so it is counted too.
 * - **The second element is a nasab or a nisba, never a surname**, and both
 *   are drawn through rules the engine already has: the nasab is a patronymic
 *   with a prefix (ibn, bint), the nisba a pool drawn like a surname. Their
 *   weights are the measured ratio in the labels — see realisticBynames.ts.
 * - **The last band holds two naming systems.** The Kazakh and Kyrgyz men of
 *   1550-1800 are recorded with -uly patronymics (49 of them, against 3
 *   Arabic nasabs in the band), so they are a culture of their own — "steppe"
 *   — with a patronymic of its own, and the Bukharan keeps his ibn and his
 *   nisba.
 *
 * Diacritics come off, as in India: Bukhārī and Bukhari, Samarqandī and
 * Samarqandi are one word written twice. Kazakh, Tajik and Uzbek labels were
 * transliterated before they were read — 40% of the last band has no English
 * label at all.
 */
type PeriodKey =
  | "600_1100"
  | "1100_1300"
  | "1300_1550"
  | "1550_1800"
  | "20th_century";

type HistoricalPeriodKey = Exclude<PeriodKey, "20th_century">;

const data = centralAsianHistorical as {
  male: Record<PeriodKey, string[]>;
  steppe_male: Record<"1550_1800", string[]>;
  female: Record<
    "classical" | "turco_mongol" | "late" | "steppe" | "20th_century",
    string[]
  >;
  neutral: Record<"20th_century", string[]>;
  nisbas: Record<HistoricalPeriodKey, string[]>;
  surnames: Record<"20th_century", string[]>;
};

/**
 * One pool of men's names per band: neighbours share 30%, 32% and 41%, and
 * the pools hold 123, 73, 103 and 69 names. The Arabic conquest and the
 * Samanid court (Qutayba, Nasr, Ismail, Asad) are not the Mongol khans
 * (Kebek, Duwa, Alghu), and those are not the Timurid princes (Baysonqor,
 * Shahrukh, Pir Muhammad) or the khans of Bukhara and Khiva (Imam Quli,
 * Subhan Quli, Abu al-Ghazi).
 *
 * 1550-1800 counts the sedentary south only; the Kazakh and Kyrgyz men of the
 * same band are in centralAsianSteppeMale.
 */
export const centralAsianMaleByPeriod = data.male;

/**
 * The Kazakh and Kyrgyz men of 1550-1800: Abylai, Bogenbai, Kabanbai, Tole,
 * Aiteke, Kazybek. 119 names, most of them read off Kazakh-language labels,
 * because the English one is missing for 40% of the band.
 *
 * Tagged "steppe" rather than with the region, so the patronymic is built from
 * a steppe father (Bogenbai Mayanbaiuly) and the titles can tell a batyr from
 * a Bukharan qushbegi.
 */
export const centralAsianSteppeMale = data.steppe_male["1550_1800"];

/**
 * The women's pool, shared by the four pre-modern cells, in strands — the same
 * two decisions India took, for the same reasons.
 *
 * Shared, because the count cannot carry a pool per band: after cleaning, the
 * bands hold 9, 2, 8 and 6 women's names.
 *
 * In strands, because sharing it whole would put Gulbadan, born in 1523, in a
 * cell that ends in 1300. The classical strand — the Arabic names of the
 * Islamic world and the Persian and Turkic ones the count found early
 * (Gulnar, Terken, Altun) — serves every band. The Turco-Mongol strand of the
 * Chagatai and Timurid courts starts at 1300. The late strand (Nadira, Jahon)
 * belongs to the last band only.
 *
 * Most of the classical strand is listed by hand — 11 counted, 33 added — and
 * the condition for the added ones is that the name was in use across the
 * whole span the strand serves. README has the list.
 */
export const centralAsianFemaleClassical = data.female.classical;
export const centralAsianFemaleTurcoMongol = data.female.turco_mongol;
export const centralAsianFemaleLate = data.female.late;

/**
 * Kazakh and Kyrgyz women of 1550-1800. Two are counted (Aiganym, Sapura) and
 * three are the heroines of the epics everyone on the steppe knew — Zhibek,
 * Bayan, Kanykei. Five names is not a pool, so the steppe cell draws on the
 * classical strand as well: Kazakh women carried Fatima and Aisha too.
 */
export const centralAsianFemaleSteppe = data.female.steppe;

/**
 * The undivided Soviet list, kept under "SU" until v1.0.2. The generator draws
 * from centralAsian20thCentury.ts now; these stay for the names people saved
 * while the row was there: the tests check that each still has a Russian form.
 */
export const centralAsianMale20thCentury = data.male["20th_century"];
export const centralAsianFemale20thCentury = data.female["20th_century"];

/**
 * Names the source records for both men and women at least twice each:
 * Bakhyt, Erkin, Zhanat. The threshold is two, where India's was ten, because
 * that is the scale here — at three, one name is left.
 */
export const centralAsianNeutral20thCentury = data.neutral["20th_century"];

/**
 * The nisba, per band: the town or the region a man was known by (al-Bukhari,
 * Samarqandi, Khujandi, Heravi), a tribe of the Arab settlers (al-Tamimi) or
 * an order (Naqshbandi).
 *
 * The form follows the band, and that is measured: the labels write the Arabic
 * article on 66% of the nisbas in 600-1100, then 47%, 24% and 5%. So the first
 * band keeps al- and the rest drop it.
 *
 * Neighbours share 46%, 40% and 48%, so a pool per band. The last one counts
 * 14 and is topped up with the towns of its own khanates (Khiwaqi, Khoqandi,
 * Toshkandi) to 23.
 */
export const centralAsianNisbasByPeriod = data.nisbas;

/**
 * Soviet-era surnames of people born in the region between 1900 and 1970 —
 * Abdullayev, Karimov, Rakhimov, Yusupov, Kadyrov, Nazarbayev. Stored in the
 * masculine form; the feminine one is derived by the "SU" rule in
 * surnameGender.ts.
 */
export const centralAsianSurnames20thCentury = data.surnames["20th_century"];
