import type { CulturedName } from "../types";
import africanModernData from "../data-import/african-modern-names.json";
import africanC19Data from "../data-import/african-c19-names.json";

/**
 * Names of Africa south of the Sahara, counted off Wikidata (CC0). See
 * data-import/README.md for the queries, the cleaning and the measurements
 * that decided the shape of these pools.
 *
 * The method is the Middle Eastern one, because the cells are the same kind:
 * modern cohorts, counted by country, with the country as the culture so the
 * engine can pair a given name with a surname of the same fund. What came out
 * differently is written up below, and all of it is measured.
 *
 * **Three cells, not seven.** The region has no pre-modern bands, and that is
 * a count rather than an omission: over 600-1800 Wikidata holds 33 people for
 * Aksum and 19 for the Mali empire, and none at all for Songhai, the
 * Ethiopian empire, Benin, Ashanti, Kongo or the Zulu kingdom. Thirty-three is
 * fewer than Albania had in the band this project refused to build.
 *
 * **The region is named for the part of the continent it holds.** North Africa
 * — Morocco, Algeria, Tunisia, Libya, Egypt, Sudan — was counted with the
 * Arabic fund in v0.9.0 and stays in `mena`. A region called `africa` would
 * say something false about the other half of the continent.
 *
 * **Diacritics come off**, as India's did and unlike Japan's macrons. Yoruba
 * and Igbo carry tone marks and under-dots and Amharic romanisation carries
 * whatever the transcriber chose, but only 1 491 of the 31 244 counted words
 * wear a mark at all (5%) — the English labels are mostly written plain
 * already, the way a Nigerian newspaper writes Olusegun Obasanjo. Keeping the
 * marks on one twentieth of the fund would read as a bug rather than as
 * precision.
 *
 * Amharic gets one step more, the spelling fold Byzantium needed: doubled
 * letters dropped and y read as i, so Tadese and Tadesse, Haile and Hayle,
 * Teklehaimanot and Teklehaymanot are one word written twice and the commoner
 * spelling wins. Arabic transliteration is deliberately not folded — Ahmad,
 * Ahmed, Mohamed, Mohammed and Muhammad are the settled forms of different
 * countries, and the Middle Eastern pools keep all of them.
 */

/**
 * The countries the count admits, and the threshold that admits them.
 *
 * A country enters if the 21st-century cohort leaves it at least 80 men's and
 * 15 women's given names **at two occurrences** — the pool that was counted,
 * rather than the one the one-occurrence fallback scrapes together. Ten
 * countries clear it; the eleventh, Ethiopia, enters by a different route and
 * for a stated reason, below.
 *
 * What the threshold turns away, with its figures, so the line can be seen:
 * Mali 74 men's names, Guinea 61, Angola 56, Burkina Faso 55, Zambia 52,
 * Rwanda 46, Benin 44, Tanzania 38, Mozambique 25, Madagascar 14. Of the
 * twenty-six countries not collected at all, none has more than 440 people
 * carrying a given-name item in that cohort (Namibia), against 1 102 for the
 * thinnest country admitted.
 *
 * Somalia and Chad were measured and fail on size (231 and 318 in the cohort),
 * which is why the question of whether their funds belong with the Arabic one
 * never had to be answered.
 */
export const AFRICAN_COUNTRIES = [
  "ZA",
  "NG",
  "GH",
  "KE",
  "SN",
  "UG",
  "CM",
  "CD",
  "CI",
  "ZW",
  "ET",
] as const;

/**
 * Ethiopia, the one country counted off labels instead of off given-name
 * items — and the reason is recording, not a thin fund.
 *
 * Of its 1 155 people in the 21st-century cohort only 271 carry a `P735` at
 * all (23%, against 69% for South Africa): Amharic names are rarely items. The
 * labels are there, though, and they are unusually clean — 1 488 of 1 751 are
 * exactly two words, 85% — so they are parsed the way every pre-modern band in
 * this project is parsed, first word to the given names and second to the
 * second-element pool.
 *
 * That parse also settles the question this region was expected to turn on.
 * "Abiy Ahmed Ali" is a patronymic, not a family name, and the labels confirm
 * it outright: 40% of the people carry a second element that is also somebody
 * else's first element, and **all ten** of the commonest second elements —
 * Bekele, Kebede, Mekonnen, Girma, Abebe, Tesfaye, Tadesse, Assefa, Hailu,
 * Worku — are first elements too. The pools are one fund.
 *
 * And still no byname rule, for the reason the Nordic cells gave in v0.10.0:
 * the counted pool already carries those words, at the rate they were
 * recorded, so a live patronymic would count the same thing twice. Here it
 * would not even buy variety — 1 010 distinct second elements against 1 112
 * distinct first ones, the same fund at the same size. So Ethiopia is a
 * culture like any other, with a counted second-element pool, and the
 * `PatronymicByname` mechanism stays unused in this region.
 *
 * Nigeria is the country that looks patronymic by the same test, not Ethiopia:
 * 43% of its people and ten of its top ten second elements (Bello, Muhammad,
 * Abubakar, Ibrahim, Usman, Yusuf) are first names, because the Muslim north
 * takes the father's name. Ghana reads 24%, South Africa 17%, Kenya 13%,
 * Congo 3%. The same argument applies: the counted pool holds them already.
 */
export const ETHIOPIA = "ET";

type ModernFile = {
  /**
   * One pool per country, at the top level rather than inside each cell,
   * because both cells draw from it. See `africanModernSurnames`.
   */
  surnames: Record<string, string[]>;
  "20th_century": ModernCell;
  "21st_century": ModernCell;
};

type ModernCell = {
  male: Record<string, string[]>;
  female: Record<string, string[]>;
  neutral: CulturedName[];
};

/**
 * The two modern cells, counted off people born 1900-1970 and 1975-2010 with
 * citizenship of one of the eleven countries.
 *
 * Citizenship and not birthplace, which is the Middle Eastern answer and for
 * the same reason: a birthplace anchor drags in the colonial population born
 * in Nairobi or Dakar, and citizenship leaves the people whose names are the
 * country's own fund — while keeping the dual nationals, who are part of it.
 *
 * **The country is the culture.** Only that lets one cell hold Thabo Mokoena,
 * Chinedu Okafor, Kwame Mensah, Mamadou Ndiaye and Tigist Bekele without
 * mixing them, because the engine draws the surname from the given name's own
 * culture. It is also the limit of this region's accuracy: see the note on
 * South Africa at `africanModernSurnames`.
 *
 * **The caps are higher here than in the 19th century** — 200 men's names, 150
 * women's, 250 surnames against that band's 120/100/150 — and the reason is
 * South Africa. At 120 its pool was Michael, David, Pieter, Jaco, Botha,
 * Steyn, Coetzee from end to end: Wikidata's South Africans are cricketers and
 * rugby players, so the head of the list is one fund. Sipho, Siyabonga, Thabo,
 * Thandi, Lerato, Ndlovu, Dlamini, Buthelezi and Mokoena sit between ranks 120
 * and 250, which is where a GM asking for a South African would never have
 * reached them.
 *
 * The cap also stopped truncating: a list whose tail is all twos is ordered by
 * spelling, so taking the first N kept the letters A to D. The tier that does
 * not fit is sampled at an even stride instead.
 */
export const africanModern = africanModernData as ModernFile;

/**
 * One surname pool per country, shared by both modern cells.
 *
 * Shared because a surname is inherited and does not turn over between two
 * adjacent cohorts the way a given name does. The two halves of the count
 * share only 15% to 55% of their words, which looks like the opposite
 * argument until the sizes are read: these are pools of 73 to 250 words drawn
 * from counts of 170 to 3 100 distinct surnames, so two halves of one sample
 * mostly miss each other. Split, Uganda would hold 46 and 50 surnames, Congo
 * 44 and 48, Zimbabwe 40 and 46 — under the project's own floor of 50 — and
 * nothing would be gained, because no surname in either half is wrong for the
 * other cell.
 *
 * The given names are not shared, and that is the same measurement read the
 * other way: per country the two cohorts share 38% to 56% of men's names and
 * 13% to 55% of women's. Read per country and never per region — the regional
 * figure is 55% and 41%, inflated by the pan-African Christian and Muslim core
 * (John, Joseph, Emmanuel, Mohamed, Ibrahim) that repeats in every country's
 * list. That is exactly the artefact the Middle East ran into.
 *
 * No gender rules: Bantu, Akan, Yoruba, Wolof and Amharic second elements do
 * not inflect for the bearer's gender, so `surnameGender.ts` has nothing to
 * say here. Stated rather than left to silence.
 *
 * **What one culture per country costs.** South Africa holds two funds in one
 * cell — Botha and Dlamini, Pieter and Sipho — so the engine will pair across
 * them, and "Pieter Dlamini" is a name this generator can produce. Canada was
 * split into two cultures for less than that. The difference is that Canada's
 * split had a marker to measure: here language is recorded on 390 of 7 618
 * South Africans once English, which everybody in the country speaks, is set
 * aside (5%), and ethnic group on 60 (0.8%). There is nothing to split by
 * except a hand-written list of names, which is the thing this project refuses
 * to maintain. Taken deliberately, like the Aztec city and the Algonquian
 * nation drawn at random.
 */
export const africanModernSurnames: Record<string, string[]> =
  africanModern.surnames;

/**
 * The 19th century: people born 1800-1899, counted on the same cohort as the
 * other ten regions but not out of the same file.
 *
 * `c19-names.json` has no African key, and import files are not edited — they
 * are counts as published, and a correction that cannot carry its reason is
 * not a correction. So this band is counted here instead, by the same anchor
 * the file used: the modern country of the birthplace (`P19` -> `P17`) or
 * citizenship (`P27`), either one.
 *
 * **The anchor is the whole filter, and that is the measurement of this cell.**
 * Three filters were tried on top of it and all three cut names people
 * actually bore:
 *
 * - The western one — a name is European if the European and American cells of
 *   this cohort hold it at least 30 times and five times more often than the
 *   cell being cleaned — removed 49 of Nigeria's 69 men's names. The 49 are
 *   John, James, Samuel, Thomas, Herbert: Samuel Ajayi Crowther and Herbert
 *   Macaulay, the mission-educated Lagos elite whose names were exactly these.
 *   Ghana lost 50 of 66 the same way.
 * - This project's own African fund, the trick that closed Serbia, returns
 *   John and Smith: the modern funds of Kenya, Uganda and Nigeria are full of
 *   English Christian names too, so the yardstick agrees with what it should
 *   be separating.
 * - Each country's own modern fund, a tighter yardstick still, drops Afua,
 *   Olumuyiwa and Ngalandou — Akan, Yoruba and Wolof names that are simply
 *   absent from a modern sample. Which is the failure every filter here has in
 *   common: it keeps what is common and drops what is rare.
 *
 * A fourth route, the birthplace anchor alone, was meant to tell a settler
 * from an official — a Boer was born there, a Belgian administrator was not —
 * and it fails on recording rather than on history: Nigeria falls from 69 men's
 * names to 31, because `P19` of a 19th-century African is a historical polity
 * whose `P17` is the Sokoto Caliphate and not Nigeria.
 *
 * **Since v0.45.0 the file is no longer the cell.** The owner's rule caps all
 * the communities that came from outside at 30% of a country's names, so the
 * settler and mission names below keep only their commonest, and local names
 * are added from labels: africanLabelNames.ts and communities.ts. What follows
 * describes the count itself, which has not changed.
 *
 * So a name borne by a person born in the country or holding its citizenship
 * is a name of that country. Whose great-grandfather he was is not something
 * this count can see, and three attempts to guess it cost real names each time.
 *
 * **South Africa is in the cell, with the Afrikaans half of its fund.**
 * Johannes, Jacobus, Stephanus, Petrus, Hendrik, Willem and Christiaan stand
 * next to John and William, and Steyn, Botha, Malan, Marais, Viljoen, Erasmus
 * and De Wet next to Smith and Murray. That is the honest record of the
 * 19th-century Cape and Transvaal: the Boers had been born there for a century
 * and a half, and a fund is restricted by language, never by what history made
 * rare. The African fund of that cell is a different matter and a real hole:
 * of 496 counted men's names exactly one, Kgosi, is African, and it is a
 * Tswana word for chief. Wikidata's 19th-century South Africans are the people
 * colonial record-keeping wrote down.
 *
 * **Five countries, and the floor is 30 men's names.** South Africa, Nigeria,
 * Ghana, Senegal and Ethiopia clear it; the break is the data's own, 34 for
 * Senegal against 17 for Uganda and Congo, 15 for Cameroon, 10 for Zimbabwe,
 * 7 for Ivory Coast and 4 for Kenya. It also turns away, without a rule that
 * has to tell a resident from a visitor, exactly the four countries whose
 * 19th-century record is the colonial administration itself: Alfons, Isidor
 * and Karl in Congo, Cecil and Tredgold in Zimbabwe, Ludwig and Rudolf in
 * Cameroon, Mackay and Tucker in Uganda.
 *
 * Ethiopia is the one country where European names are taken out by hand, and
 * the reason is stated rather than counted: it was never colonised in that
 * century and had no settler community, so Gaetano, Sebastiano and Wilhelm in
 * its labels are travellers. See DROP_C19 in the import notes for the rest of
 * the hand cleaning, Tolkien's two brothers included.
 */
export const africanNineteenthCentury = africanC19Data as {
  male: Record<string, string[]>;
  female: Record<string, string[]>;
  surnames: Record<string, string[]>;
};
