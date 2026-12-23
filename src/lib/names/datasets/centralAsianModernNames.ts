import centralAsianModernData from "../data-import/central-asian-modern-names.json";

/**
 * Central Asia, 21st century: people born 1975-2010 with citizenship of one
 * of the five republics, counted off Wikidata (CC0). See
 * data-import/README.md for the queries and the measurements.
 *
 * The cell held 24 men's and 26 women's names, the thinnest in the project.
 * Both this file and the README used to say the region had no source: open
 * frequency lists for Kazakh, Kyrgyz and Uzbek were looked for and not found,
 * and the Tajik set that exists names no licence. That was true about lists
 * and wrong as a blocker, because the birth-cohort count had never been
 * pointed at these republics.
 *
 * Pointed at them it works, though thinly and unevenly: 1 693 Kazakhstanis,
 * 609 Uzbeks, 243 Kyrgyz, 76 Tajiks and 72 Turkmens of that cohort carry a
 * given-name item and a sex. Kazakhstan is in the range of the African
 * countries the project admitted (Zimbabwe had 672, Ivory Coast 1 102);
 * Tajikistan and Turkmenistan are far below any of them.
 *
 * **The count is added to the import, not substituted for it**, and that is
 * the one decision here that nothing in the task expected. The two sources do
 * not hold the same fund. The import is a frequency list of actual births, so
 * it is where Mädina, Aruuke, Aruuzat and Aylin live. The count is the record
 * of notable people, and more than half of its words are Russian: Kazakhstan's
 * list opens Sergey, Dmitry, Aleksandr, Andrey, Aleksey, Yevgeny, and Däuren
 * is the first Kazakh name at rank 27. Replacing the import with the count
 * would have made the cell less Kazakh than it already was. Both go in,
 * de-duplicated per culture — the pass the American pool needed in v0.18.0.
 *
 * **Superseded in part in v0.44.0**: the Russian names stay, but together with
 * every other community they are capped at 30% of a country, by Labien's
 * decision — see communities.ts. The paragraph below is the older reasoning.
 *
 * Those Russian names are not a defect and are not filtered. There are
 * millions of Russians in Kazakhstan and Kyrgyzstan and a Kazakhstani Sergey
 * is a Kazakhstani; this is the Boer finding of v0.20.0 in another country,
 * and the rule it produced — a fund is restricted by language, never by what
 * history made rare — applies unchanged. What is wrong is the proportion, not
 * the membership, and the proportion is a fact about Wikidata rather than
 * about Central Asia. It is recorded as a hole.
 */

/**
 * The five republics, and why all five are in when the African threshold
 * would admit one.
 *
 * Africa's threshold — 80 men's and 15 women's names at two occurrences — was
 * choosing ten countries out of a continent's forty-eight. Here there is
 * nothing to choose: the region is these five. Applied unchanged the threshold
 * admits Kazakhstan alone (125/81), turns away Uzbekistan by six men's names
 * (74/39), Kyrgyzstan (34/9), Tajikistan (9/1) and Turkmenistan (5/1) — and
 * leaves a cell called Central Asia holding only Kazakh names, with
 * Tajikistan dropped although the project already carries a Tajik surname
 * rule. That is the error this project named when it refused to call the
 * African region `africa`.
 *
 * So the threshold that matters here is not which country enters but how deep
 * each one is counted, and the answer is **one occurrence everywhere**. That
 * is an override of the project's own rule (two occurrences wherever 40 words
 * are left, which would give Kazakhstan and Uzbekistan two), and it is a
 * measurement rather than a preference: raising the threshold does not clean
 * this pool, it removes the Kazakh fund.
 *
 * The yardstick is the Russian cohort of the same years, used to measure and
 * never to filter. The share of each pool also borne in Russia:
 *
 * | | men @1 | men @2 | women @1 | women @2 |
 * |---|---|---|---|---|
 * | Kazakhstan | 52% | 74% | 53% | **84%** |
 * | Kyrgyzstan | 64% | 79% | 65% | **100%** |
 * | Uzbekistan | 44% | 61% | 50% | 74% |
 *
 * At two occurrences Kyrgyzstan's women are Russian names without exception
 * and Kazakhstan's are five in six. The threshold keeps the common and drops
 * the rare, which is the failure all four African filters had in common.
 */
export const CENTRAL_ASIAN_COUNTRIES = ["KZ", "UZ", "KG", "TJ", "TM"] as const;

type Cell = {
  male: Record<string, string[]>;
  female: Record<string, string[]>;
  /**
   * One pool per republic, counted on the same cohort.
   *
   * The region held 33 imported Kazakh surnames, a Kyrgyz and a Tajik
   * Wikidata pool of about 60 each, and nothing at all for Uzbekistan or
   * Turkmenistan — which did not show while the given names were 24, and
   * would show in every batch now.
   *
   * The gender rule needs no work: `surnameGender.ts` has given KZ, KG, TJ,
   * UZ and TM the Soviet rule since v0.20.x, so Ivanova cannot land on a man.
   * The task expected that to be open and it was already closed; what this
   * cell adds is a pool big enough for the rule to matter, and a test that
   * draws three hundred men and checks none of them carries one.
   */
  surnames: Record<string, string[]>;
};

export const centralAsianModern = centralAsianModernData as Cell;

/**
 * One name's romanisation, reduced to a key, so two spellings of it meet.
 *
 * Soviet and post-Soviet names reach Wikidata's English labels through
 * several transliterators at once, and the count shows it: Kazakhstan's list
 * held Sergey beside Sergej, Yevgeny beside Yevgeni and Yevgeniy, Aleksandr
 * beside Alexandr, Artyom beside Artem, Nataliya beside Natalia, Natalja,
 * Nataliia and Natalija — one name written five ways. The fold takes 86 words
 * out of the five republics' 1 081 and keeps the commonest spelling of each,
 * which is the Byzantine and Amharic answer, applied by rule and not by list.
 *
 * The rules are the transliterators' own choices and nothing else: the
 * Germans' w for v (Wladimir, Pawel, Iwan), x for ks (Alexandr, Maxim),
 * j for i (Sergej, Andrej, Ilja), y for i throughout (Dmitry, Vitaly), yo
 * for e (Artyom), a leading ye for e (Yevgeny), then doubled letters and a
 * run of final i's collapsed. The collapse has to come after y and j become
 * i, or Mariya reduces to mariia and never meets Maria.
 *
 * It is not pushed any further, and that is measured too. Grouping these
 * pools by edit distance one instead throws up 218 pairs, and almost every
 * one is two different names: Marat and Murat, Anna and Inna, Alina and
 * Arina, Amir and Emir, Marina and Karina. A looser fold buys a dozen true
 * merges and costs two hundred real names.
 *
 * What it leaves is written down rather than chased: Aleksandr and Alexander
 * keep separate keys (aleksandr against aleksander), as do Mikhail and
 * Michail, Lyudmila and Ludmila, Olga and the Ukrainian Olha.
 *
 * Exported because the test checks the invariant on the shipped pools — no
 * country holds two words with one key — rather than trusting the collection
 * script that is not in this repository.
 */
export function romanisationKey(name: string): string {
  return name
    .toLowerCase()
    .replace(/^ye/, "e")
    .replace(/yo/g, "e")
    .replace(/x/g, "ks")
    .replace(/w/g, "v")
    .replace(/j/g, "i")
    .replace(/y/g, "i")
    .replace(/(.)\1+/g, "$1")
    .replace(/i+$/, "i");
}

/**
 * Three words the count ships as English labels and that are not: «Вилен»,
 * «Әнуар» and «Татяна», never romanised at the source. Dropped rather than
 * transliterated, unlike the two Kazakh surnames of v0.15.1 — those were two
 * words out of a fund of 33 and worth converting by hand, these are three out
 * of 1 081.
 *
 * What dropping costs, counted rather than waved past: Татяна is already in
 * the pool as Tatyana and Әнуар as Anouar and Anwar, so two of the three cost
 * nothing. Вилен is not there in any spelling, so one real name — the Soviet
 * name made of Vladimir Ilyich Lenin — is lost, out of 1 081.
 *
 * Two more kinds of cleaning were needed and are rules, not lists. A label
 * carrying two spellings in one string (Isayev/Isaev, Boev/Boyev,
 * Aliyeva/Alieva) is two romanisations and not a name, so the first is taken.
 * And the letters NFD will not take apart are mapped by hand — Turkish and
 * Kazakh dotless ı, Ossetian æ, the turned comma of Uzbek Latin (Oʻktamov),
 * Polish ł, Serbian đ — because without that the pool ships Bagırov next to
 * Bagirov and `latinOnly.test.ts` is the only thing that would ever notice.
 */
export const DROPPED_UNROMANISED = ["Вилен", "Әнуар", "Татяна"] as const;

/** The counted surname pools, for `realisticSurnames`. */
export const centralAsianModernSurnames: Record<string, string[]> =
  centralAsianModern.surnames;

/**
 * No epicene pool, and that is a count.
 *
 * The project's floor is five records behind each sex, three in Africa. At
 * three this cohort gives nothing at all. At one it gives three words, and
 * each is a single-sex name with one miscoded record: Darya (1 man, 13
 * women), Aigerim (1/8), Alisher (7/1).
 *
 * The four the early spike wrote by hand are not epicene either, and the
 * count says so plainly: Ayan 1 man and no women, Nurlan 9 and none, Aidos 3
 * and none, Dinara no men and 11 women. Two men's names and one woman's in a
 * list of four. They are removed and go to the pools they belong in —
 * deletion with a reason, which this project allows, unlike addition.
 */
export const CENTRAL_ASIAN_21ST_NEUTRAL: never[] = [];
