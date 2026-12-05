import { describe, it, expect } from "vitest";
import { generateNames, titleListFor } from "../generateNames";
import { realisticDataset } from "../datasets/realistic";
import { realisticTitlesByEra } from "../datasets/realisticTitlesAndEpithets";
import {
  westernEurope21stCentury,
  WESTERN_EUROPE_21ST_COUNTRIES,
  WESTERN_EUROPE_21ST_CAPS,
} from "../datasets/westernEurope21stCenturyNames";
import type { Gender } from "../types";

const PERIOD = "western_europe_21st_century";

const cell = () => realisticDataset[PERIOD];

const generate = (gender: Gender, count = 40) =>
  generateNames({
    setting: "realistic",
    gender,
    count,
    region: "western_europe",
    century: "21st_century",
  });

describe("Western Europe, 21st century: the cell is counted, not a truncated import", () => {
  it("holds the same thirteen countries the 20th-century count admitted", () => {
    // The African threshold — 80 men's and 15 women's given names at two
    // occurrences — read on the younger cohort of 1975-2010, which is about a
    // third the size. The roster does not move: thinnest admitted Malta at
    // 94/73, thickest refused Liechtenstein at 43/14, failing on both sides
    // at once as it did in 1900-1970.
    expect([...WESTERN_EUROPE_21ST_COUNTRIES].sort()).toEqual(
      ["AT", "BE", "CH", "DE", "ES", "FR", "GB", "IE", "IT", "LU", "MT", "NL", "PT"].sort()
    );
    for (const country of WESTERN_EUROPE_21ST_COUNTRIES) {
      expect(westernEurope21stCentury.male[country]?.length ?? 0).toBeGreaterThan(0);
      expect(westernEurope21stCentury.female[country]?.length ?? 0).toBeGreaterThan(0);
    }
  });

  it("admits none of the micro-states the threshold turned away", () => {
    for (const refused of ["LI", "MC", "SM", "AD", "VA"]) {
      expect(WESTERN_EUROPE_21ST_COUNTRIES).not.toContain(refused);
      expect(westernEurope21stCentury.male[refused]).toBeUndefined();
    }
  });

  it("brings Switzerland into this century too, which the import has not got", () => {
    expect(westernEurope21stCentury.male.CH.length).toBeGreaterThan(200);
    expect(cell().male.some((entry) => entry.culture === "CH")).toBe(true);
    expect(cell().female.some((entry) => entry.culture === "CH")).toBe(true);
  });

  it("adds the count to the import instead of replacing it", () => {
    // The import is a frequency list of real births and holds words the
    // record of notable people does not: the Basque Oihan and Aiur, the Irish
    // Oisín, Rían and Fiadh, the Portuguese Benedita. Seven words in all,
    // which replacement would have thrown away.
    const male = new Set(cell().male.map((entry) => entry.name));
    const female = new Set(cell().female.map((entry) => entry.name));
    for (const kept of ["Oihan", "Aiur", "Oisín", "Rían", "Harris"]) {
      expect(male, kept).toContain(kept);
    }
    for (const kept of ["Fiadh", "Benedita"]) {
      expect(female, kept).toContain(kept);
    }
    // And none of them is in the counted half, which is what made this a
    // measurement rather than a preference.
    expect(Object.values(westernEurope21stCentury.male).flat()).not.toContain("Oihan");
  });

  it("holds each name once per culture, so none is twice as likely", () => {
    // Not belt-and-braces twice over. The two sources overlap by
    // construction — the count holds 157 of the import's 174 men's records
    // under the same country — and the import *by itself* carries the same
    // pair up to four times: GB/Oliver, GB/Olivia, GB/Isla, GB/Lily and
    // GB/Freya were each four times as likely as their neighbours before this
    // merge, the v0.18.0 American defect sitting in this cell unnoticed.
    for (const gender of ["male", "female"] as Gender[]) {
      const seen = cell()[gender].map((entry) => `${entry.culture}/${entry.name}`);
      expect(new Set(seen).size).toBe(seen.length);
    }
  });

  it("keeps every country inside its cap, and the cap is the 20th century's", () => {
    const { male, female } = WESTERN_EUROPE_21ST_CAPS;
    for (const country of WESTERN_EUROPE_21ST_COUNTRIES) {
      expect(westernEurope21stCentury.male[country].length).toBeLessThanOrEqual(male);
      expect(westernEurope21stCentury.female[country].length).toBeLessThanOrEqual(female);
    }
    expect(male).toBe(250);
    expect(female).toBe(200);
  });

  it("reaches the second fund of the countries that have one", () => {
    const of = (country: string, gender: "male" | "female") =>
      westernEurope21stCentury[gender][country];
    // Basque and Catalan in Spain. On this cohort Basque starts at rank 40
    // (Mikel) rather than 73, so the cap reaches deeper into it than it did
    // in 1900-1970.
    expect(of("ES", "male")).toContain("Mikel");
    expect(of("ES", "male")).toContain("Iñaki");
    expect(of("ES", "male")).toContain("Josep");
    expect(of("ES", "female")).toContain("Ainhoa");
    // Italian-speaking Switzerland, which is at the very top now: Marco 4,
    // Luca 15, Chiara 23.
    expect(of("CH", "male")).toContain("Marco");
    expect(of("CH", "female")).toContain("Chiara");
    // Welsh and Gaelic Britain. Rhys at 98 and Hamish at 201 are inside;
    // what the cap does not reach is recorded as a hole.
    expect(of("GB", "male")).toContain("Rhys");
    expect(of("GB", "male")).toContain("Hamish");
    // Irish Ireland, and here the women are the top of the list.
    expect(of("IE", "male")).toContain("Pádraig");
    expect(of("IE", "female")).toContain("Niamh");
    // Flemish Belgium.
    expect(of("BE", "male")).toContain("Bart");
  });

  it("holds no bare initial, which the count hands out as a given name", () => {
    const words = [
      ...Object.values(westernEurope21stCentury.male).flat(),
      ...Object.values(westernEurope21stCentury.female).flat(),
      ...westernEurope21stCentury.neutral.map((entry) => entry.name),
    ];
    expect(words.filter((word) => !/\p{L}\p{L}/u.test(word))).toEqual([]);
  });

  it("keeps its diacritics, as the century next door does", () => {
    // Confirmed rather than re-decided: a mark stands on 7.5% of this cell's
    // words against the 20th century's 8.1%, and per country on 21% of
    // Portugal's, 19% of Spain's and 15% of France's against 1% of Britain's
    // and Malta's. Jose for José is a misspelling, not a plainer spelling.
    const marked = (word: string) => /[̀-ͯ]/.test(word.normalize("NFD"));
    for (const country of ["ES", "PT", "FR", "DE", "CH"]) {
      expect(
        westernEurope21stCentury.male[country].some(marked),
        `${country} keeps its marks`
      ).toBe(true);
    }
  });

  it("does not fold one name's spellings into another's", () => {
    // Looked at from the other side this time, because a younger cohort's
    // English labels could have been the more anglicised ones: they are not.
    // Josep beside José, Joan beside Juan, Carme beside Carmen all survive,
    // and Michael at rank 2 in Austria and Thomas at rank 1 in Belgium are
    // those people's actual names, not English dressing on a local one.
    const es = westernEurope21stCentury.male.ES;
    for (const pair of [["Josep", "José"], ["Joan", "Juan"], ["Antoni", "Antonio"]]) {
      expect(es, pair.join("/")).toContain(pair[0]);
      expect(es, pair.join("/")).toContain(pair[1]);
    }
    expect(westernEurope21stCentury.female.ES).toContain("Carme");
    expect(westernEurope21stCentury.female.ES).toContain("Carmen");
  });

  it("counts its neutral pool by the 20th century's rule and keeps the Maria trap out", () => {
    const names = westernEurope21stCentury.neutral.map((entry) => entry.name);
    // Five records behind each sex and the smaller side no lower than 15%.
    expect(names.length).toBeGreaterThanOrEqual(20);
    expect(names).toContain("Camille");
    expect(names).toContain("Dominique");
    expect(names).toContain("Deniz");
    // Maria clears both tests in Italy on 33 men against 151 women, and what
    // those 33 men are is the compound — Gianmaria, Carlo Maria. The same
    // trap the 19th-century, African and 20th-century pools hit.
    for (const trap of ["Maria", "María", "Marie", "Jose", "José"]) {
      expect(names).not.toContain(trap);
    }
    for (const entry of westernEurope21stCentury.neutral) {
      expect(WESTERN_EUROPE_21ST_COUNTRIES).toContain(entry.culture);
    }
    expect(new Set(names).size).toBe(names.length);
  });

  it("keeps the generic modern title list, because nothing in it clashes", () => {
    // The answer the task allowed for and the measurement confirmed: Mr and
    // Dr are what 21st-century Europe actually says, and not one of the
    // sixteen modern titles is a given name or a surname of this cell. So the
    // era-list probe in generateNames.realistic.test.ts stays on this period,
    // where v0.21.0 moved it when the 20th century got a list of its own.
    expect(titleListFor(PERIOD)).toBe(realisticTitlesByEra.modern);
    const pool = new Set([
      ...cell().male.map((entry) => entry.name),
      ...cell().female.map((entry) => entry.name),
      ...cell().neutral.map((entry) => entry.name),
    ]);
    const clashing = titleListFor(PERIOD)
      .map((title) => title.text)
      .filter((text) => pool.has(text));
    expect(clashing).toEqual([]);
  });

  it("is no longer the thinnest modern cell: it was 174 records on 103 words", () => {
    // The measurement that made this a task at all: 174/175 records looked
    // respectable in the state table, but they were 103 and 92 distinct
    // words, and a batch of ten repeated a name in 52% and 57% of draws.
    expect(cell().male.length).toBeGreaterThan(2500);
    expect(cell().female.length).toBeGreaterThan(2000);
    expect(new Set(cell().male.map((entry) => entry.name)).size).toBeGreaterThan(1000);
    expect(new Set(cell().female.map((entry) => entry.name)).size).toBeGreaterThan(900);
  });

  it("spreads the draw evenly over the countries instead of giving Britain a quarter", () => {
    // Deliberate change of behaviour, the same one the 20th century went
    // through. The engine draws uniformly over the cell's array, so the
    // import's shape — GB 43 words, Switzerland none — made Britain a quarter
    // of the output and Malta a fortieth. One cap for all thirteen puts every
    // country near 8%.
    for (const gender of ["male", "female"] as const) {
      const byCountry = new Map<string, number>();
      for (const entry of cell()[gender]) {
        byCountry.set(entry.culture!, (byCountry.get(entry.culture!) ?? 0) + 1);
      }
      const total = cell()[gender].length;
      expect(byCountry.get("GB")! / total).toBeLessThan(0.12);
      expect(byCountry.get("CH")! / total).toBeGreaterThan(0.05);
    }
  });

  it("draws names that pair with a surname, and few of them repeat", () => {
    for (const gender of ["male", "female"] as Gender[]) {
      const drawn = generate(gender, 40);
      expect(drawn).toHaveLength(40);
      expect(new Set(drawn).size).toBeGreaterThan(30);
      for (const name of drawn) {
        expect(name.split(" ").length).toBeGreaterThanOrEqual(2);
      }
    }
  });
});
