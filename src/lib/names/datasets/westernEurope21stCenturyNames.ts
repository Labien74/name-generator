import type { CulturedName } from "../types";
import westernEurope21stData from "../data-import/western-europe-21st-names.json";

/**
 * Western Europe, 21st century: people born 1975-2010, counted off Wikidata
 * (CC0). See data-import/README.md for the queries, the cleaning and the
 * measurements that decided the shape of these pools.
 *
 * The cell was not thin in the state table — 174 records against 175 — and
 * that is exactly why it sat untouched while the thin cells were filled. The
 * uniqueness measurement taken after v0.21.0 found it the thinnest modern
 * cell in the project: 103 and 92 distinct words, and a batch of ten repeating
 * a name in 52% of men's draws and 57% of women's, level with the
 * hand-curated 1300-1550 cell and twice as bad as the century next door
 * (5,7% and 8,0%).
 *
 * The records were not the fund. The cell came whole from the CC0 import,
 * which is a truncated top-N per country: ten names each for ten countries,
 * four for Malta, forty-three for Britain, and **Switzerland not there at
 * all**. The import also carries the same country-and-name pair up to four
 * times — GB/Oliver, GB/Olivia, GB/Isla, GB/Lily, GB/Freya — so those words
 * were four times as likely as their neighbours, the v0.18.0 American defect
 * sitting here unnoticed. 174 records, 103 words.
 *
 * **The younger cohort is a third the size of 1900-1970 and still ample.**
 * Records carrying a given name and a sex: France 51 381 against 164 625,
 * Germany 50 955 against 145 760, Britain 39 748 against 105 845, Malta 835
 * against 869. For scale, the whole of sub-Saharan Africa gave 70 920 in its
 * 21st-century cohort. The negative result the task allowed for did not
 * happen: every country counts deeper than the import's ten words by two
 * orders of magnitude.
 *
 * **The count is added to the import, not put in its place** — the opposite
 * of what the 20th century did with its hand-written list, and the same
 * answer Central Asia's 21st century reached. Measured: the count holds 157
 * of the import's 174 men's records and 159 of its 175 women's under the same
 * country, 98 of 103 and 90 of 92 words somewhere in the cell. The seven it
 * does not hold are the Basque Oihan and Aiur, the Irish Oisín, Rían and
 * Fiadh, the British Harris and the Portuguese Benedita — a frequency list of
 * real births reaching names the record of notable people has not got. The
 * merge is by culture-and-name, which also ends the fourfold British
 * duplication above.
 *
 * **Diacritics stay**, confirmed rather than re-decided: a mark stands on
 * 7,5% of this cell's words against the 20th century's 8,1%, and per country
 * on 21% of Portugal's, 19% of Spain's, 15% of France's and 11% of
 * Luxembourg's against 1% of Britain's and Malta's.
 *
 * **Spellings are not folded**, and this cohort was looked at from the other
 * side, because a younger European's English label could plausibly be the
 * more anglicised one. It is not: Josep stands beside José, Joan beside Juan,
 * Carme beside Carmen, Àlex beside Álex. What does show up is English-looking
 * words high in non-English lists — Thomas at rank 1 in Belgium and Austria,
 * David at 1 in Spain, Michael at 2 in Austria and Switzerland — and those
 * are the names those people actually bear, not dressing on a local form.
 * Rule-based folding would cost what it cost Central Asia and more: 1216
 * Levenshtein-1 neighbours inside a single country here against 218 there,
 * and most of them are two names (Tom/Tim, Harry/Barry, Dan/Dean).
 */

/**
 * The countries this cell is counted for, and the threshold that admits them.
 *
 * Africa's threshold, unchanged and read again on the younger cohort: a
 * country enters on at least 80 men's and 15 women's given names at two
 * occurrences. The roster does not move. Thinnest admitted: Malta, 94 and 73
 * (its women are much better served here than in 1900-1970, where two
 * occurrences left 22). Thickest refused: Liechtenstein, 43 and 14, failing
 * on both sides at once again. Below it San Marino 51/6, Andorra 40/26,
 * Monaco 9/3, the Vatican 0/0.
 *
 * Andorra is the one that changed shape: 21/6 in the older cohort, 40/26
 * here, so it now clears the women's side and fails only the men's. Still
 * refused, and refused on the data rather than on a rounding.
 *
 * Switzerland is in for the same reason it entered the 20th century: the CC0
 * import does not carry it at all, and the count makes it the region's
 * seventh country by size at 582/544.
 */
export const WESTERN_EUROPE_21ST_COUNTRIES = [
  "GB",
  "FR",
  "DE",
  "IT",
  "ES",
  "PT",
  "NL",
  "BE",
  "AT",
  "IE",
  "LU",
  "MT",
  "CH",
] as const;

/**
 * How deep the count is taken per country: the 20th century's caps, kept.
 *
 * The probe that set them there was "where does a country's second language
 * begin", and it was re-run here because a shorter list could have put those
 * ranks past its end. It did the opposite in most places — the second fund
 * starts *earlier* in the young cohort:
 *
 * - Spain: Catalan at the top as before (Jordi 19, Joan 28, Josep 44), and
 *   Basque now starts at 40 (Mikel) and 41 (Aitor) rather than 73, with Iñaki
 *   67, Ander 71, Xabier 92, Andoni 153. Women: Ainhoa 35, Maite 69.
 * - Switzerland: Italian is no longer deep but at the very top — Marco 4,
 *   Luca 15, Chiara 23 — while French has moved down to Jean 133, Pierre 141.
 * - Ireland: Irish names are the head of the women's list (Niamh 3, Aoife 4,
 *   Caoimhe 69) and mid-list for the men (Pádraig 86, Cillian 89).
 * - Belgium: Flemish at the top, Bart 8, Jan 13, Wouter 20.
 *
 * Britain is the exception and it runs the other way. Welsh and Gaelic sat at
 * 180-295 in 1900-1970; here the modern Welsh name Rhys is at 98 and Hamish
 * 201 and Alasdair 224, but the rest has fallen past the cap — Dafydd 298,
 * Glyn 393, Alun 448, Ivor 473, Geraint 545, Hywel 550, Mervyn 571 — because
 * Ivor, Glyn and Mervyn are an older generation's names. The women's Welsh
 * tail is past the 200 cap too: Carys 225, Ffion 229, Eilidh 249, Siân 371,
 * and so is Galician Xosé at 255. Recorded as a hole rather than paid for
 * with a deeper cap across thirteen countries, which is what the 20th century
 * decided about the same words.
 *
 * What binds the lists is the cap and not the threshold, as in 1900-1970: at
 * rank 250 a men's name still carries 15 records in Britain, 22 in France, 16
 * in Germany, and only Ireland and Austria are down to 2 and 3. Portugal,
 * Luxembourg and Malta never reach the cap — the same three.
 */
export const WESTERN_EUROPE_21ST_CAPS = {
  male: 250,
  female: 200,
} as const;

type Cell = {
  male: Record<string, string[]>;
  female: Record<string, string[]>;
  /**
   * The epicene pool, counted — 22 names where the import had four written by
   * hand with no culture at all (Charlie, Alex, Sam, Noor).
   *
   * The 20th century's rule, applied unchanged: five records behind each sex
   * **and** neither sex below 15% of the name's records. Camille (56 men, 223
   * women), Dominique, Kim, Robin, Ashley, Simone, Nicola, Andrea, Deniz,
   * Janne, Marijn, Courtney, Taylor, Jamie, Alexis, Beau.
   *
   * Two removed by hand, each with its reason. Maria clears both tests in
   * Italy on 33 men against 151 women, and what those 33 men are is the
   * compound — Gianmaria, Carlo Maria — the trap the 19th-century, African
   * and 20th-century pools all hit. Ali is a second kind of defect, and the
   * multilingual label is what exposed it: the item its 19 British men and 6
   * British women sit on is the Arabic masculine name, labelled in Arabic
   * script, so the women are miscoded records and not epicene use. This
   * project's Ali lives in the Middle Eastern cells.
   *
   * Each name is filed under the country it was counted most in, so it draws
   * a surname from the fund it was measured in.
   */
  neutral: CulturedName[];
};

export const westernEurope21stCentury = westernEurope21stData as Cell;
