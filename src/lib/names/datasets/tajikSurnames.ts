import { realisticDataset } from "./realistic";
import type { RealisticPeriod } from "../types";

/**
 * The present-day Tajik surname, derived from the Soviet one.
 *
 * The counted TJ fund is almost entirely Russian-ended — 57 of 59 surnames in
 * -ov or -ev — because Wikidata records the notable, and the notable in
 * Tajikistan are the Soviet generation. The country has been leaving those
 * endings since 2007, when the president dropped his own (Rahmonov → Rahmon)
 * and registration of newborns moved off -ov/-ev. The main new form is
 * -zoda, Persian "born of": Rahimzoda, Jalilzoda, Abdullozoda.
 *
 * Two decisions, both recorded in the ROADMAP so they are not reopened:
 *
 * 1. The modern form is ADDED ALONGSIDE the Soviet one, never substituted.
 *    The 21st-century cell is everyone alive now, and the adults in it are
 *    still Karimov — migrants in Russia most of all, who keep the ending for
 *    the sake of their papers. Replacing the fund would pretend the older
 *    generations do not exist.
 *
 * 2. Only -zoda, never the truncation. Rahmonov → Rahmon is just as real a
 *    form, but out of Karimov, Safarov and Nazarov it makes Karim, Safar and
 *    Nazar, which are given names. A surname pool full of given names reads
 *    as a bug, and here it would be one.
 *
 * The rule is the same trick as the feminine forms in surnameGender.ts and
 * the patronymics: one rule multiplies the data instead of adding to it.
 */

/**
 * The Russian endings the fund is written with. A stem of at least three
 * letters is required so that nothing is built out of a two-letter remainder.
 */
const SOVIET_ENDING = /^(.{3,}?)(yev|aev|ov|ev)$/i;

/**
 * The pool is transliterated the Russian way and the modern form is written
 * the Tajik way: Rakhimov is Rahimzoda, Dzhalilov is Jalilzoda. Only these
 * two digraphs differ in practice — Russian х and ҷ have no single-letter
 * Russian spelling, and everything else transfers unchanged.
 */
function tajikSpelling(stem: string): string {
  return stem
    .replace(/Dzh/g, "J")
    .replace(/dzh/g, "j")
    .replace(/Kh/g, "H")
    .replace(/kh/g, "h");
}

const fold = (name: string) =>
  name.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();

/**
 * The given names a Tajik surname can be built on: the project's own Central
 * Asian and Middle Eastern funds, every period, both genders.
 *
 * This is what keeps the rule off the Russian settlers in the same pool.
 * -zoda means "born of X", so X has to be a name; Panfil, Matve and Syso are
 * not, and nothing is built from them. A hand-written stop list would have
 * done the same job and gone stale — this one grows when the funds do.
 *
 * Measured: 23 of the 59 counted TJ surnames have a stem the funds know.
 * India is deliberately out of scope, though adding it would raise that to
 * 24 (Rabiev): a Tajik surname built on an Indian name is a coincidence, not
 * a rule.
 */
function knownGivenNames(): Set<string> {
  const names = new Set<string>();
  for (const period of Object.keys(realisticDataset) as RealisticPeriod[]) {
    if (!/^(central_asia|mena)_/.test(period)) continue;
    for (const gender of ["male", "female"] as const) {
      for (const entry of realisticDataset[period][gender]) {
        names.add(fold(tajikSpelling(entry.name)));
      }
    }
  }
  return names;
}

let cachedNames: Set<string> | undefined;

/**
 * The modern form of one surname, or undefined where the rule does not apply.
 * The second argument exists for the tests; callers pass nothing.
 */
export function tajikZodaForm(
  surname: string,
  givenNames?: Iterable<string>
): string | undefined {
  const match = SOVIET_ENDING.exec(surname);
  if (!match) return undefined;
  const stem = tajikSpelling(match[1]);
  const known = givenNames
    ? new Set([...givenNames].map((name) => fold(tajikSpelling(name))))
    : (cachedNames ??= knownGivenNames());
  if (!known.has(fold(stem))) return undefined;
  return `${stem}zoda`;
}

/** The modern forms missing from a TJ pool, for the caller to append. */
export function tajikModernSurnames(surnames: string[]): string[] {
  const known = new Set(surnames);
  const added = new Set<string>();
  for (const surname of surnames) {
    const modern = tajikZodaForm(surname);
    if (modern && !known.has(modern)) added.add(modern);
  }
  return [...added];
}
