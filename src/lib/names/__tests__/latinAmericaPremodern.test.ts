import { describe, it, expect } from "vitest";
import { generateNames, hasRealisticPeriod, titleListFor } from "../generateNames";
import { realisticDataset, realisticPeriodMeta } from "../datasets/realistic";
import { realisticPeriodSurnames } from "../datasets/realisticPeriodSurnames";
import { realisticBynames } from "../datasets/realisticBynames";
import { realisticTitlesByPeriod } from "../datasets/realisticTitlesAndEpithets";
import type { Gender, RealisticPeriod } from "../types";

/**
 * Latin America before 1800: the two bands the region did not have.
 *
 * Decision in ROADMAP, «Латинская Америка в домодерн — закрыто в v0.19.0».
 * Two bands out of four, and that is a measurement: 600-1100 and 1100-1300
 * find 23 records for Mexico and 4 for Peru, while 1300-1550 finds 104 and 38
 * and 1550-1800 finds 796 and 602.
 *
 * The early band is taken here although North America's is not, and the
 * reason is specific: the Aztec and Inca nobility were written down by the
 * Spanish. Moctezuma, Cuauhtemoc, Nezahualcoyotl, Atahualpa and Huascar are
 * documented people with documented names.
 *
 * Cultures are polities and viceroyalties, never modern countries: neither
 * Mexico nor Peru existed then, and tagging a name `MX` would be a lie about
 * what the fund is. Same shape as `byzantium` inside eastern Europe and
 * `khanates`/`steppe` inside Central Asia.
 */
const EARLY: RealisticPeriod = "latin_america_1300_1550";
const LATE: RealisticPeriod = "latin_america_1550_1800";
const PRE_COLUMBIAN = ["aztec", "inca"];
/**
 * Two colonial funds and not three, and that is the measurement rather than
 * the shape the task expected. `new_spain` beside `peru` would be a split
 * with nothing on either side of it: the given names Mexico and Peru share
 * carry 85% and 88% of each cohort's weight, and exactly three names lean 3:1
 * either way. Brazil is the real boundary — 47% shared weight, and the words
 * themselves differ (João against Juan, Joaquim and Domingos against nothing).
 *
 * The slug is the Spanish Indies, not a country: Mexico and Peru did not
 * exist, and the fund is the same one from Santa Fe to Buenos Aires.
 */
const COLONIAL = ["spanish_america", "brazil"];

const poolOf = (period: RealisticPeriod, gender: Gender, culture: string) =>
  realisticDataset[period][gender].filter((entry) => entry.culture === culture);

/**
 * Splits a generated name into the pool entry it starts with and the rest.
 *
 * Both bands hold given names of two words — "Manco Capac" and "Tupac
 * Yupanqui" are each one name, and so is the "José María" the colonial count
 * puts third in its list — so cutting at the first space would hand back half
 * a name. The pool is what says where the first element ends.
 *
 * It returns every culture the name belongs to, not one. A word can sit in
 * two funds of the same cell — Feliciano and Miguel are counted on both sides
 * of the colonial band — and from the finished string there is no way to tell
 * which reading the generator drew. Same shape as the Central Asian byname
 * check, where Fatima is both Bukharan and Kazakh.
 */
function split(period: RealisticPeriod, gender: Gender, full: string) {
  let name: string | undefined;
  for (const candidate of realisticDataset[period][gender]) {
    if (!full.startsWith(`${candidate.name} `)) continue;
    if (!name || candidate.name.length > name.length) name = candidate.name;
  }
  if (!name) return { name: undefined, cultures: [], rest: full };
  return {
    name,
    cultures: realisticDataset[period][gender]
      .filter((entry) => entry.name === name)
      .map((entry) => entry.culture!),
    rest: full.slice(name.length + 1),
  };
}

describe("Latin America before 1800", () => {
  it("adds two bands to the region and still finds nothing before 1300", () => {
    expect(realisticPeriodMeta[EARLY]).toEqual({
      region: "latin_america",
      century: "1300_1550",
      era: "late_medieval",
    });
    expect(realisticPeriodMeta[LATE]).toEqual({
      region: "latin_america",
      century: "1550_1800",
      era: "early_modern",
    });
    for (const century of ["1300_1550", "1550_1800"] as const) {
      expect(hasRealisticPeriod("latin_america", century), century).toBe(true);
    }
    // 23 records for Mexico and 4 for Peru: the same rule by which North
    // America has no band before 1550 and Albania none before 1300.
    for (const century of ["600_1100", "1100_1300"] as const) {
      expect(hasRealisticPeriod("latin_america", century), century).toBe(false);
    }
    // The three modern cells of the region are untouched.
    for (const century of ["1800_1900", "20th_century", "21st_century"] as const) {
      expect(hasRealisticPeriod("latin_america", century), century).toBe(true);
    }
  });

  it("tags cultures by polity rather than by modern country", () => {
    for (const period of [EARLY, LATE]) {
      for (const gender of ["male", "female"] as Gender[]) {
        for (const entry of realisticDataset[period][gender]) {
          expect(entry.culture, `${entry.name} in ${period}`).toBeDefined();
          // A two-letter ISO code here would claim the fund belongs to a
          // country that did not exist yet.
          expect(entry.culture, entry.name).not.toMatch(/^[A-Z]{2}$/);
        }
      }
    }
    const early = new Set(
      (["male", "female"] as Gender[]).flatMap((g) =>
        realisticDataset[EARLY][g].map((e) => e.culture!)
      )
    );
    const late = new Set(
      (["male", "female"] as Gender[]).flatMap((g) =>
        realisticDataset[LATE][g].map((e) => e.culture!)
      )
    );
    expect([...early].sort()).toEqual([...PRE_COLUMBIAN].sort());
    expect([...late].sort()).toEqual([...COLONIAL].sort());
  });

  it("fills both cultures of the early band, women included but thin", () => {
    for (const culture of PRE_COLUMBIAN) {
      expect(poolOf(EARLY, "male", culture).length, culture).toBeGreaterThanOrEqual(25);
      // Eight and eight against the men: 12 counted women for Mexico and 8
      // for Peru is the whole record of the band. Written down as a gap with
      // its numbers rather than padded out with invention.
      expect(poolOf(EARLY, "female", culture).length, culture).toBeGreaterThanOrEqual(8);
    }
    expect(realisticDataset[EARLY].neutral).toEqual([]);
  });

  it("fills both cultures of the colonial band", () => {
    for (const culture of COLONIAL) {
      expect(poolOf(LATE, "male", culture).length, culture).toBeGreaterThanOrEqual(80);
      // Thinner than the men by an order of magnitude and counted, not
      // padded: 77 records against 769 in Mexico, 25 against 598 in Peru, 74
      // against 808 in Brazil. The Brazilian list ends at 21 names and that
      // is the record — the count holds 25 and four are the same word spelled
      // twice. Recorded as a gap with its numbers in ROADMAP.
      expect(poolOf(LATE, "female", culture).length, culture).toBeGreaterThanOrEqual(20);
    }
    expect(realisticDataset[LATE].neutral).toEqual([]);
  });

  it("gives the early band a byname and the colonial band hereditary surnames", () => {
    // Nothing to inherit: a Nahua or Quechua name has no second element, and
    // the count finds no surname pool to draw one from. The ready toponymic
    // mechanism carries the altepetl or the province instead.
    for (const culture of PRE_COLUMBIAN) {
      const rules = realisticBynames[EARLY]?.[culture];
      expect(rules?.length, culture).toBeGreaterThan(0);
      expect(rules![0].kind, culture).toBe("toponymic");
      expect(realisticPeriodSurnames[EARLY]?.[culture], culture).toBeUndefined();
    }
    // Measured, not assumed by analogy with Europe: the share of the cohort
    // carrying a family-name object (P734) is what decides this.
    for (const culture of COLONIAL) {
      expect(
        realisticPeriodSurnames[LATE]?.[culture]?.length,
        culture
      ).toBeGreaterThanOrEqual(50);
      expect(realisticBynames[LATE]?.[culture], culture).toBeUndefined();
    }
    expect(realisticBynames[LATE]).toBeUndefined();
  });

  it("keeps the Portuguese fund of Brazil out of the Spanish one", () => {
    const brazilian = new Set(realisticPeriodSurnames[LATE]!.brazil);
    const spanish = new Set(realisticPeriodSurnames[LATE]!.spanish_america);
    // 808 male records against 769 Mexican ones: a fund of its own, not a
    // tail the way the Dutch of New Netherland were. The two share no word.
    expect(brazilian.size).toBeGreaterThanOrEqual(60);
    for (const surname of brazilian) {
      expect(spanish.has(surname), surname).toBe(false);
    }
    // The given-name pools are NOT disjoint and must not be: José, Francisco,
    // Manuel, Ana and Maria are the top of both counts, and striking one of
    // them off either side would be invention. What has to hold is the other
    // direction — the words that lean 3:1 in the count stay on their own side,
    // so "João González" and "Juan Bezerra" never come out.
    const spanishNames = new Set(
      (["male", "female"] as Gender[]).flatMap((g) =>
        poolOf(LATE, g, "spanish_america").map((e) => e.name)
      )
    );
    const brazilianNames = new Set(
      (["male", "female"] as Gender[]).flatMap((g) =>
        poolOf(LATE, g, "brazil").map((e) => e.name)
      )
    );
    for (const word of ["João", "Joaquim", "Luís", "Domingos", "Antônio"]) {
      expect(brazilianNames.has(word), word).toBe(true);
      expect(spanishNames.has(word), word).toBe(false);
    }
    for (const word of ["Juan", "Diego", "Mariano", "Jesús", "Ignacio"]) {
      expect(spanishNames.has(word), word).toBe(true);
      expect(brazilianNames.has(word), word).toBe(false);
    }
    // Miguel, José, Francisco and Ana are in both, and that is the rule
    // working rather than leaking: they top both counts.
    for (const word of ["Miguel", "José", "Francisco"]) {
      expect(spanishNames.has(word), word).toBe(true);
      expect(brazilianNames.has(word), word).toBe(true);
    }
  });

  it("names a pre-Columbian figure by their polity and a colonist by a family name", () => {
    for (const full of generateNames({
      setting: "realistic",
      gender: "male",
      count: 200,
      region: "latin_america",
      century: "1300_1550",
    })) {
      const { name, rest } = split(EARLY, "male", full);
      expect(name, full).toBeDefined();
      expect(rest, full).toMatch(/^of /);
    }
    const surnames = new Set(
      COLONIAL.flatMap((culture) => realisticPeriodSurnames[LATE]![culture])
    );
    for (const full of generateNames({
      setting: "realistic",
      gender: "female",
      count: 200,
      region: "latin_america",
      century: "1550_1800",
    })) {
      const { name, rest } = split(LATE, "female", full);
      expect(name, full).toBeDefined();
      expect(surnames.has(rest), full).toBe(true);
    }
  });

  it("gives each band its own titles and never crosses a Nahua word with a friar", () => {
    for (const period of [EARLY, LATE]) {
      const own = realisticTitlesByPeriod[period];
      expect(own?.length, period).toBeGreaterThan(20);
      expect(titleListFor(period)).toBe(own);
      // Every word in both lists belongs to one fund, so every one is bound.
      // An open word would produce "Fray Moctezuma", which is the same
      // mistake as "Parson Diego".
      for (const title of own!) {
        expect(title.cultures, `${period}: ${title.text}`).toBeDefined();
      }
    }
    const bound = (period: RealisticPeriod, culture: string) =>
      new Set(
        realisticTitlesByPeriod[period]!
          .filter((title) => title.cultures!.includes(culture))
          .map((title) => title.text)
      );
    // Tlatoani is Nahua and Sapa Inca Quechua; Virrey and Fray are Spanish and
    // Frei Portuguese.
    expect(bound(EARLY, "aztec")).toContain("Tlatoani");
    expect(bound(EARLY, "inca")).not.toContain("Tlatoani");
    expect(bound(EARLY, "inca")).toContain("Sapa Inca");
    expect(bound(EARLY, "aztec")).not.toContain("Sapa Inca");
    expect(bound(LATE, "spanish_america")).toContain("Virrey");
    expect(bound(LATE, "brazil")).not.toContain("Virrey");
    expect(bound(LATE, "brazil")).toContain("Frei");
    expect(bound(LATE, "spanish_america")).not.toContain("Frei");

    // And the same through the generator: no output pairs a title with a name
    // of a culture the word does not belong to.
    for (const period of [EARLY, LATE]) {
      const own = realisticTitlesByPeriod[period]!;
      for (const gender of ["male", "female"] as Gender[]) {
        for (const full of generateNames({
          setting: "realistic",
          gender,
          count: 150,
          region: "latin_america",
          century: period === EARLY ? "1300_1550" : "1550_1800",
          includeTitle: true,
        })) {
          const title = own
            .filter((t) => full.startsWith(`${t.text} `))
            .sort((a, b) => b.text.length - a.text.length)[0];
          expect(title, full).toBeDefined();
          const { name, cultures } = split(
            period,
            gender,
            full.slice(title.text.length + 1)
          );
          expect(name, full).toBeDefined();
          expect(
            cultures.some((culture) => title.cultures!.includes(culture)),
            full
          ).toBe(true);
        }
      }
    }
  });
});
