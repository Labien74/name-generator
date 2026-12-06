import type { CulturedName } from "../types";
import westernEurope20thData from "../data-import/western-europe-20th-names.json";

/**
 * Western Europe, 20th century: people born 1900-1970, counted off Wikidata
 * (CC0). See data-import/README.md for the queries, the cleaning and the
 * measurements that decided the shape of these pools.
 *
 * The cell used to be forty men's names and thirty-three women's, written by
 * hand on an early spike, against 174/175 in the 21st century and 1440/1076
 * in the 19th. The plan called it blocked for want of a source — open birth
 * tabulations per country — and that was the wrong source to be waiting for:
 * the birth-cohort count that closed the Middle East, Greece, Canada, the
 * United States, Latin America and sub-Saharan Africa had simply never been
 * pointed at this cell. Pointed at it, it is the richest cohort in the
 * project: 105 845 Britons, 164 625 French and 145 760 Germans born in those
 * years carry a given-name item and a sex, where the whole African region had
 * 70 920.
 *
 * **The counted lists are what a national statistic prints**, which is the
 * check that mattered: John, David, Peter, Michael, Richard for Britain; Jean,
 * Pierre, Michel, Philippe, Jacques for France; Hans, Peter, Wolfgang, Klaus,
 * Karl for Germany; Giuseppe, Giovanni, Mario, Antonio for Italy. There is no
 * footballer effect of the kind that forced South Africa's cap up: the head of
 * each list is the fund.
 *
 * **The hand-written cell is replaced, not kept.** Of its 73 names the count
 * holds 69 within the cap; the four it does not are Greta (German rank 346),
 * Margot (French 456), Gwendolyn (British 1655) and Stanley, which Wikidata
 * records for these people as a surname rather than a given name. Keeping them
 * would be an addition by hand, which this project does not do.
 *
 * **Diacritics stay**, and that is the opposite of the African and Indian
 * answer, measured the same way. A mark stands on 8% of this cell's words
 * against Africa's 5% — but the figure to read is per country, because the
 * country is the culture: 21% in Spain, 18% in Portugal, 12% in Germany, 10%
 * in Switzerland, 9% in France and Austria, against 2% in Britain, Italy and
 * Malta. Jose for José and Angel for Ángel are not plainer spellings of a
 * Spanish name, they are misspellings, the way a stripped Japanese macron
 * would be. The African marks came off because they stood on one twentieth of
 * a fund whose English labels were written plain anyway.
 *
 * **Spellings are not folded**, unlike Amharic's and unlike the Central Asian
 * pool next door. Josep beside José, Joan beside Juan, Antoni beside Antonio,
 * Francesc beside Francisco and Carme beside Carmen are Catalan and Castilian
 * forms of one name, both current, both borne by people who answer to one and
 * not the other. That is the Middle Eastern decision about Ahmad and Ahmed,
 * not the Byzantine one about Tadese and Tadesse.
 */

/**
 * The countries this cell is counted for, and the threshold that admits them.
 *
 * Twelve are the ones `importRegions.ts` leaves in the region after the Nordic
 * countries go north and Greece and Cyprus go east. The thirteenth is
 * Switzerland, which the CC0 import does not carry at all and which the count
 * adds the way it added eleven African countries.
 *
 * The threshold is Africa's, unchanged: a country enters on at least 80 men's
 * and 15 women's given names at two occurrences. Every one of the thirteen
 * clears it, and the break is the data's own. Thinnest admitted: Malta, 100
 * men's and 22 women's names. Thickest refused: Liechtenstein, 73 and 14 —
 * failing on both sides at once. Below it San Marino 49/5, Monaco 39/4,
 * Andorra 21/6, the Vatican 2/0.
 *
 * Switzerland is not a marginal entrant but the region's seventh country by
 * size, at 863/539. It had no name and no surname in this project before.
 */
export const WESTERN_EUROPE_20TH_COUNTRIES = [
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
 * How deep the count is taken per country, and why it is this deep.
 *
 * Africa's caps were 200 men's names, 150 women's and 250 surnames, raised
 * from 120/100/150 because at 120 South Africa's pool was Afrikaans and
 * English from end to end. The same probe here says the men's cap has to be
 * deeper still, because several of these countries hold a second language
 * whose fund starts well down the list:
 *
 * - Spain: Catalan is at the top (Josep 6, Joan 8, Jordi 21), but Basque
 *   begins at rank 73 (Iñaki), 87 (Xabier), 94 (Mikel), 175 (Andoni), and
 *   Galician Xosé at 105. Women: Maite 67, Arantxa 132, Nekane 173, Ainhoa 194.
 * - Switzerland: French is near the top (Pierre 10, Jean 21, François 46),
 *   Italian is not — Marco 68, Giovanni 143, Chiara 247, Luca 298.
 * - Britain: Welsh and Gaelic start at Ivor 180, Mervyn 204, Hamish 215,
 *   Glyn 222, Alasdair 250, Alun 263, Huw 268, Geraint 295.
 *
 * 250 reaches every country's second fund. It does not reach all of Welsh —
 * Rhys sits at 363, Llewellyn 382, Dafydd 395, Hywel 400 — and that is
 * recorded as a hole rather than paid for with a cap of four hundred across
 * thirteen countries.
 *
 * Luxembourg, Malta and Portugal never reach the cap; the other ten do.
 *
 * **The cap bounds how deep the count was taken, not how long a list may be**,
 * and v0.23.0 is where that distinction started to matter. The counts of this
 * project asked Wikidata for English labels, and Wikidata has since moved the
 * labels of name objects onto one multilingual label with the code `mul`,
 * which has no English label at all. Those objects were invisible to the
 * query, so a word that belonged inside the cap could be missing from the list
 * entirely: `Klein` at rank 15 of the German surnames, 241 people; `Thomas`
 * and `Roux` at ranks 8 and 9 of the French, 194 and 191.
 *
 * The refill adds them and removes nothing, so the lists now run slightly past
 * the cap. The excess is the measure of the defect, not of a loosened rule.
 */
export const WESTERN_EUROPE_20TH_CAPS = {
  male: 250,
  female: 200,
  surnames: 250,
} as const;

/**
 * The deepest a `mul` refill pushed one list past its cap: fourteen words, on
 * the French surnames. Men's and women's lists took at most five (Britain,
 * Belgium).
 *
 * Named and tested rather than left as slack, so a later refill that reached
 * further would fail the suite instead of passing quietly.
 */
export const WESTERN_EUROPE_20TH_REFILL_MAX = 14;

type Cell = {
  male: Record<string, string[]>;
  female: Record<string, string[]>;
  /**
   * One pool per country, counted on the same cohort as the given names.
   *
   * These are an addition and not a replacement, and the defect they fix is
   * not thinness of the region but thinness per culture: the engine draws the
   * surname from the given name's own culture seven times in ten, and the
   * import plus the earlier Wikidata pass left the Netherlands 27 words,
   * Germany 70, Malta 70 and Switzerland none at all. A German drawing from
   * ten surnames was the real fault in this row, and the given names only hid
   * it.
   *
   * Filed under the region rather than the cell, so the 21st-century cell
   * takes them too: a surname is inherited and does not turn over between two
   * adjacent cohorts the way a given name does. The Middle Eastern and
   * African decision, and here the sharing is not even a choice — the project
   * pools surnames per region, not per century.
   */
  surnames: Record<string, string[]>;
  /**
   * The epicene pool, counted.
   *
   * The Middle Eastern rule — five records behind each sex — does not survive
   * contact with a cohort this size. Five women are enough to admit Hans (961
   * men against 5 women) and Stéphane (723 against 7). So the floor of five
   * stays and a second test is added: neither sex may hold less than 15% of
   * the name's records. That leaves 39 names, the largest epicene pool in the
   * project, and the right ones: Dominique, Camille, Dany, Jackie, Pat,
   * Lindsay, Kim, Jan, Hilary, Evelyn, Chris, Toni, Friedel, Conny, Willy,
   * Anne, Joan, Andrea, Renée — which the count has at 165 men and 165 women.
   *
   * Marie, Maria, María, Jose and Josef clear both tests in six countries and
   * every time they are measuring a compound (Jean-Marie, Josef Maria, Maria
   * Jose) rather than an epicene first name, so they are removed by hand with
   * that reason — the trap the 19th-century and African pools already hit.
   *
   * Each name is filed under the country where it was counted most, as
   * Africa's is, so Jo does not draw a Belgian surname on a Dutch count.
   */
  neutral: CulturedName[];
};

export const westernEurope20thCentury = westernEurope20thData as Cell;

/** The counted surname pools, for `realisticSurnames`. */
export const westernEurope20thSurnames: Record<string, string[]> =
  westernEurope20thCentury.surnames;
