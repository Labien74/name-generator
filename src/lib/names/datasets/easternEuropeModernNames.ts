/**
 * Eastern Europe, both modern cells: eleven countries counted off Wikidata
 * (CC0).
 *
 * Counted 7 December 2026 against `https://qlever.dev/api/wikidata`. Note the
 * host: QLever moved from `qlever.cs.uni-freiburg.de`, which the older
 * sections of the import README still name. Recording the date and the
 * endpoint beside a new pool is the rule set in v0.24.0; see README.
 *
 * ## Why these cells were counted
 *
 * Reported from the table: the eastern region was answering with Serbs and
 * Albanians. That was arithmetic, not taste. Of 182 male names in the
 * 20th-century cell, 122 were Serbian or Albanian — Russia held ten, Poland
 * eight, Bohemia six — and Ukraine, Slovakia, Croatia and Lithuania were not
 * in that cell at all, though the cells on either side of it carry them. The
 * 21st-century cell had the same shape for a different reason: Serbia 79 and
 * Albania 70 against ten apiece for everyone else.
 *
 * The cause is one line of history in each cell. The 20th century was written
 * by hand, country by country, before the project had the Wikidata technique.
 * The 21st takes its countries from the CC0 popularity import, which for this
 * region is newborns of the 2010s — a true record of what these countries
 * name babies, and no use at all to someone who asks the generator for a
 * Pole. In both cells the countries that later got a pass of their own —
 * Serbia and Albania in v0.12.0, Greece and Cyprus in v0.15.0 — ended up with
 * counted pools sixty-odd words deep beside lists of six or ten, and the mix
 * follows the pool sizes.
 *
 * ## The decisions
 *
 * **The 20th century replaces its hand lists; the 21st adds to its import.**
 * The difference is what the old material was. A frequency list of real
 * births is a record, so the import is kept and merged — the same call the
 * Albanian and Tajik cells made, and merging also fixes the defect the
 * western cell had, where a name in two sources fell twice as often. A
 * hand-written list of six words is not a record of anything; it is an
 * impression of what a country sounds like, which is the one thing this
 * project's rule forbids: count, not list. Keeping it would also have put two
 * spellings of one name in one pool, since the hand lists wrote `Nikolai`,
 * `Sergei` and `Yuri` where the count writes `Nikolay`, `Sergey` and `Yury`.
 *
 * **Cap sixty per country per gender, not the project's usual 250.** The
 * complaint was about weight inside one cell, so the cap is set where the
 * cells' already-counted neighbours sit — Serbia and Albania hold 61 and 61
 * in the 20th century, 79 and 70 in the 21st. A cap of 250 would have fixed
 * the arithmetic by inverting it, leaving Serbia the thin country instead.
 *
 * **Greece and Cyprus keep their twelve and three.** Their pools are short
 * demotic forms on purpose (`Giorgos`, not `Georgios`) and Cyprus is thin by
 * measurement — 18 records against 161 for Andreas alone. Padding them to
 * sixty would mean inventing, and the thinness is already in ROADMAP.
 *
 * **Spellings folded mechanically, every merge read by eye.** `P735` points
 * at a name object in one language, so one name arrives several times:
 * `Nataliya` 419 beside `Natalia` 188 and `Nataliia` 81. These are
 * legitimately distinct Wikidata objects, not typos, so no frequency test
 * separates them — the Byzantine pass found the same thing. The grouping is
 * done by a transliteration key, the most frequent spelling of a group wins
 * and carries the group's summed count, and then every group with more than
 * one member was read. That pass earned itself twice over: the first key
 * folded Czech `Jana` into `Anna`, because a rule written for Russian "ya"
 * ate the consonant J, and the second surfaced `Aleksander` as a third
 * romanisation of Aleksandr once `Alexander` had been folded away.
 *
 * **What the key cannot group is folded by hand, and the rule is the
 * project's own: a fund is limited by language, not by what history made
 * rare.** English and French labels are folded away — there was no
 * English-speaking community in Russia whose men were called Alexander, so
 * `Alexander` there is a Wikidata label and not a name anyone bore. The
 * German forms of Bohemia and Poland (`Karl` beside `Karel`, `Hans`, `Franz`,
 * `Kurt`), the Hungarian forms of Transylvania and southern Slovakia, and the
 * Russian forms of Ukraine all stay beside the local ones, because those
 * communities lived there. That is the same call by which the 19th-century
 * cell keeps the German and Jewish fund of Austria-Hungary, and the opposite
 * of the Cypriot `Mehmet`, which was dropped because a Turkish name tagged CY
 * would draw a Greek surname.
 *
 * **Cohorts 1900–1970 and 1975–2010 by birth, anchored on the documented
 * pair** — citizenship (`P27`) or the modern country of the birthplace
 * (`P19`/`P17`), as for Greece, Canada, the United States and the Middle
 * East. The pair matters more here than anywhere else: Austria-Hungary,
 * Czechoslovakia, Yugoslavia and the USSR are deliberately not mapped to a
 * successor, so a Russian born in Moscow in 1950 carries Soviet citizenship
 * and reaches the Russian pool only through his birthplace.
 */
import easternEuropeModernData from "../data-import/eastern-europe-modern-names.json";

/**
 * The eleven counted here.
 *
 * Greece, Cyprus, Serbia and Albania are not in this list and not in this
 * file: they were counted earlier and this pass does not touch them.
 */
export const EASTERN_EUROPE_MODERN_COUNTRIES = [
  "RU",
  "PL",
  "CZ",
  "HU",
  "RO",
  "BG",
  "SI",
  "UA",
  "SK",
  "HR",
  "LT",
] as const;

/** Names per country per gender, per cell. See the cap decision above. */
export const EASTERN_EUROPE_MODERN_CAP = 60;

type Cohort = Record<"male" | "female", Record<string, string[]>>;

export const easternEuropeModernNames = easternEuropeModernData as Record<
  "20th_century" | "21st_century",
  Cohort
>;
