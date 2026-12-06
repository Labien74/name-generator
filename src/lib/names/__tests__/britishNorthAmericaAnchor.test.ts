import { describe, it, expect } from "vitest";
import {
  northAmericanColonialNames,
  northAmericanColonialSurnames,
} from "../datasets/northAmericanColonialNames";

/**
 * The second anchor of British America, and the hole v0.23.1 found on its way
 * out.
 *
 * `british_america` is documented in its own module as "the Thirteen Colonies
 * **and British North America**", but it was counted from the American cohort
 * alone (`Q30`). The Scottish and English fund of Nova Scotia, Montreal and
 * Upper Canada therefore reached neither pool of the cell: `new_france` admits
 * by the French fund, and the British one never saw those records.
 *
 * The band is now counted once over both anchors, so a person who sits in both
 * cohorts counts once. A word enters on one of two grounds, and they are kept
 * apart on purpose:
 *
 *  * **the second anchor** — the Canadian half of the band carries the word at
 *    least twice, which is the project's own occurrence threshold applied to
 *    the anchor that justifies the admission;
 *  * **a rank above the data's own gap** — the candidate list runs 34, 29, then
 *    16, 14, 13…, and the widest gap in it is 29 -> 16. Above that gap an
 *    absence cannot be explained by Wikidata having grown since v0.17.0.
 *
 * Everything below the gap that the second anchor does not justify is recorded
 * as a hole rather than admitted: without the Wikidata of v0.17.0 there is no
 * way to tell growth from omission, and the list at that depth also holds
 * misfiled surnames.
 */

const words = (list: string[] | undefined) => new Set(list ?? []);

describe("British North America as the second anchor of british_america", () => {
  it("gives the British fund the words only the Canadian half of the band carries", () => {
    // Dickson is the sixth surname of the Canadian count and was in neither
    // pool; Stuart and McLean stand 262nd and 221st in the American count
    // alone, which is why the single anchor could not reach them.
    const surnames = words(northAmericanColonialSurnames.british_america);
    for (const name of ["Dickson", "McLean", "Cutler", "Sargent", "Stuart"]) {
      expect(surnames, name).toContain(name);
    }
    expect(words(northAmericanColonialNames.male.british_america)).toContain("Duncan");
  });

  it("holds the two words whose absence the data cannot explain", () => {
    // Maria stands 8th in the band's women's count on 34 records, and its
    // bearers are the Dutch and Pennsylvania German colonists this pool keeps
    // on purpose — Lambertse, Van Schaick, Rapalje, Blauvelt, Krause — beside
    // New England families. Thomas stands 33rd among surnames on 29 records.
    expect(words(northAmericanColonialNames.female.british_america)).toContain("Maria");
    expect(words(northAmericanColonialSurnames.british_america)).toContain("Thomas");
  });

  it("keeps the Spanish fund out, which is the cell's own rule", () => {
    // The criterion of the cell is a fund, not a continent: Florida, New
    // Mexico and California belong to Latin America and are taken with it.
    // Only the accented María is Spanish here — plain Maria is not, measured
    // above — and José, Francisco, Antonio and Juan stand inside the depth.
    const male = words(northAmericanColonialNames.male.british_america);
    for (const name of ["José", "Francisco", "Antonio", "Juan"]) {
      expect(male, name).not.toContain(name);
    }
    expect(words(northAmericanColonialNames.female.british_america)).not.toContain("María");
  });

  it("applies the occurrence threshold to the new anchor too", () => {
    // Montgomery, Palmer, Felix and Herman all cross the depth line on a
    // single Canadian record. One record is not a fund, here as everywhere
    // else in the project.
    const surnames = words(northAmericanColonialSurnames.british_america);
    for (const name of ["Montgomery", "Palmer"]) expect(surnames, name).not.toContain(name);
    const male = words(northAmericanColonialNames.male.british_america);
    for (const name of ["Felix", "Herman"]) expect(male, name).not.toContain(name);
  });

  it("files no surname of the band as a woman's given name", () => {
    // Cary, Lee and Smith each stand inside the women's count on two records,
    // and each is a surname of the same band — Smith first of all, Lee tenth.
    const female = words(northAmericanColonialNames.female.british_america);
    for (const name of ["Cary", "Lee", "Smith"]) expect(female, name).not.toContain(name);
  });

  it("does not deepen the French fund, which is a separate decision", () => {
    // The Canadian count holds a French tail on two records each that
    // new_france does not carry. Admitting it would roughly double the fund,
    // and that is a decision about the fund, not about this anchor.
    const surnames = words(northAmericanColonialSurnames.new_france);
    for (const name of ["de Vaudreuil", "de Salaberry", "Hébert", "Dionne", "Duplessis"]) {
      expect(surnames, name).not.toContain(name);
    }
  });

  it("still holds everything the previous two passes put there", () => {
    expect(words(northAmericanColonialSurnames.british_america)).toContain("Henderson");
    expect(words(northAmericanColonialNames.female.british_america)).toContain("Julia");
    expect(words(northAmericanColonialSurnames.new_france)).toContain("de Villiers");
    // And the words a recount would evict are untouched, as in v0.23.1.
    expect(words(northAmericanColonialNames.male.british_america)).toContain("Peleg");
  });
});
