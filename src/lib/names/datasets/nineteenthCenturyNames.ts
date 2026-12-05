import type { CulturedName } from "../types";
import raw from "../data-import/c19-names.json";
import { regionOfImportKey } from "./importRegions";

/**
 * The 19th century: people born 1800–1899, counted off Wikidata (CC0).
 *
 * This is the band the grid was missing. It ran 600–1100, 1100–1300,
 * 1300–1550, 1550–1800 and then jumped to the 20th century, whose cells are
 * births from 1900 — so nobody born between 1800 and 1899 had a cell in any
 * region, and the century of the Wild West, the Victorians, Meiji and the
 * Tanzimat could not be generated at all.
 *
 * It is also the cheapest band in the project, which is why it closed in one
 * pass across all ten regions. The reason is coverage: of 1,582,595 people in
 * Wikidata born in that century, 1,259,131 carry a given name as an item
 * (P735, 80%), 930,409 a family name as an item (P734, 59%) and 1,527,510 a
 * gender (96%). Every earlier band had to parse labels and guess which half
 * was the name; here the name is a property, so nothing is parsed and the
 * Chinese and Japanese label order never has to be decided.
 *
 * Anchor: the modern country of the birthplace (P19 → P17), or citizenship
 * (P27), where either is one of the countries this project files under a
 * region. Both are needed — 881k have the first and 822k the second — and the
 * modern country is what the culture tag wants anyway: a person born in Prague
 * in 1860 was an Austro-Hungarian subject and a Czech, and the pool he belongs
 * in is the Czech one. Polities that no longer exist are mapped to one
 * successor where there is only one (Kingdom of Prussia → DE, Qing → CN,
 * British Raj → IN, Ottoman Empire → TR); Austria-Hungary, Yugoslavia and the
 * Soviet Union are deliberately not mapped, because their successor is a
 * choice between five and the birthplace already decides it.
 *
 * Three divergences from the earlier passes, each measured:
 *
 * 1. The Western filter is a count, not a list. The Raj and the treaty ports
 *    put Europeans into the records of the regions they ruled, and the first
 *    attempt filtered them against this project's imported name lists — which
 *    are present-day popularity tables, so Victorian Edward, Archibald,
 *    Winifred and Percy sailed straight through. The filter that works is the
 *    cohort itself: a name is European if the European and American cells of
 *    this same cohort hold it at least 30 times and at least 5 times more
 *    often than the region being cleaned. Edward is 3,000-odd against 30 in
 *    India and goes; Ali, Krishna and Muhammad are nothing against their own
 *    hundreds and stay.
 *
 * 2. No cell needs a byname rule except Iceland and Central Asia. For the
 *    Nordic cells that was a surprise, and it is the share of recorded family
 *    names that are patronymic-shaped that decides it: Sweden 21%, Norway 26%,
 *    Denmark 35%, Finland 3% — but Iceland 77%, and Iceland still is. So four
 *    of the five take the counted pool, which already carries Andersson and
 *    Hansen at the measured rate, and only Iceland builds a live patronymic.
 *    The Middle East is the same story from the other side: of 24,151 labels
 *    in this cohort 672 carry a nasab (2.8%) and 1,870 an article (7.7%),
 *    while 21,609 are a plain given name plus a family name. By 1850 the
 *    second element is recorded as a name, so the cell uses the counted pool
 *    and the article rides inside it — al-Atassi, al-Alusi, El Fassi.
 *
 * 3. Central Asia cannot be counted here at all, and that is not a hole in
 *    the method but what the records are: 26 given names and 59 surnames for
 *    the whole five-republic region, and most of them Russian settlers,
 *    Polish and Baltic deportees and German colonists — Aleksandr, Nikolay,
 *    Hołówko, Bērziņa. The names of the khanates and the steppe are in the
 *    1550–1800 band, the conquest of 1868–1876 did not change them, and the
 *    cell takes that fund plus the two dozen local names the count did find.
 *
 * What is thin, and said plainly: Chinese women (22 counted names, so the cell
 * borrows the dynastic female fund), Indian women (48), Japanese women (85).
 * Nineteenth-century women are recorded worse than men everywhere, and worst
 * where the records are colonial.
 */
interface Cell {
  male: Record<string, string[]>;
  female: Record<string, string[]>;
  surnames: Record<string, string[]>;
}

const data = raw as Record<string, Cell>;

/**
 * The counted cells, by region as this project names them. Central Asia is
 * not here — see above.
 *
 * Re-keyed on load: the file files the American cell under `usa`, the name
 * that region had when it was counted, and the file is not edited. See
 * importRegions.ts.
 */
export const c19: Record<string, Cell> = Object.fromEntries(
  Object.entries(data).map(([key, cell]) => [regionOfImportKey(key), cell])
);

/**
 * Names the count found with at least ten bearers of each gender and the
 * smaller side at least a quarter of the larger — the only counted neutral
 * pool in the project before the 20th century.
 *
 * The 19th century really does have epicene names, and these are they:
 * Marion (85 men, 136 women), Jean (51/47), Shirley (17/11), Clare, Vivian
 * and Fay in the United States; Toni and Sally in Germany, where both are
 * diminutives of a man's name and a woman's; Evelyn and Hope in Britain.
 *
 * Marie and Maria are deliberately absent, although they pass the same test
 * by a mile — 921 men against 737 women in France. They pass it because of
 * the Catholic compound name: Rainer Maria, Jean-Marie, José María. The
 * second half of a double name is not an epicene first name, and a generator
 * that handed "Maria" to a man on its own would be wrong about him.
 */
export const c19Neutral: Record<string, CulturedName[]> = {
  north_america: [
    { name: "Marion", culture: "US" },
    { name: "Jean", culture: "US" },
    { name: "Shirley", culture: "US" },
    { name: "Clare", culture: "US" },
    { name: "Vivian", culture: "US" },
    { name: "Fay", culture: "US" },
  ],
  western_europe: [
    { name: "Toni", culture: "DE" },
    { name: "Sally", culture: "DE" },
    { name: "Evelyn", culture: "GB" },
    { name: "Hope", culture: "GB" },
  ],
};

/**
 * The local names the Central Asian count did find, read by hand out of the
 * settlers and deportees around them, and filed under the same two cultures
 * the 1550–1800 cell uses: the khanates and the steppe.
 *
 * Kurmanjan is Kurmanjan Datka, who ruled the Alai Kyrgyz through the
 * conquest and into the 1900s; Jambul is Jambyl Jabayev, the akyn the Soviet
 * state later made its public poet. Both were born in this century, and
 * neither could be generated before it existed.
 */
export const c19CentralAsia = {
  steppe: {
    male: [
      "Seräli", "Baubek", "Baytik", "Beisenbai", "Esdäulet", "Jambul",
      "Äset", "Barpy", "Mambet", "Alixon",
    ],
    female: ["Azhar", "Sholpan", "Mubina", "Kurmanjan"],
  },
  khanates: {
    male: [
      "Yunus", "Abid", "Atajan", "Abd al-Ahad", "Islam", "Muhammadjon",
      "Murad", "Abdurauf", "Abdulhakim", "Abdul Ghaffar", "Ghulam",
      "Ubaydullah",
    ],
    female: [],
  },
};
