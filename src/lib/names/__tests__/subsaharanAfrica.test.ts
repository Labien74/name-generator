import { describe, it, expect } from "vitest";
import {
  generateNames,
  hasRealisticPeriod,
  periodSupportsGender,
  titleListFor,
} from "../generateNames";
import { realisticDataset, realisticPeriodMeta } from "../datasets/realistic";
import { realisticPeriodSurnames } from "../datasets/realisticPeriodSurnames";
import { realisticBynames } from "../datasets/realisticBynames";
import {
  realisticSurnames,
  realisticSurnamesByCulture,
} from "../datasets/realisticSurnames";
import { realisticTitlesByEra } from "../datasets/realisticTitlesAndEpithets";
import {
  africanModern,
  africanModernSurnames,
  africanNineteenthCentury,
  AFRICAN_COUNTRIES,
  ETHIOPIA,
} from "../datasets/africanNames";
import type { Gender, RealisticCentury, RealisticPeriod } from "../types";

const CENTURIES: RealisticCentury[] = [
  "1800_1900",
  "20th_century",
  "21st_century",
];

const PRE_MODERN: RealisticCentury[] = [
  "600_1100",
  "1100_1300",
  "1300_1550",
  "1550_1800",
];

const PERIODS: RealisticPeriod[] = [
  "subsaharan_africa_1800_1900",
  "subsaharan_africa_20th_century",
  "subsaharan_africa_21st_century",
];

const MODERN: RealisticPeriod[] = [
  "subsaharan_africa_20th_century",
  "subsaharan_africa_21st_century",
];

const generate = (century: RealisticCentury, gender: Gender, count = 40) =>
  generateNames({
    setting: "realistic",
    gender,
    count,
    region: "subsaharan_africa",
    century,
  });

const firstNameOf = (name: string) => name.split(" ")[0];
const secondElementOf = (name: string) => name.split(" ").slice(1).join(" ");

describe("sub-Saharan Africa as the eleventh region", () => {
  it("fills the three cells it claims and none of the four it does not", () => {
    // The pre-modern bands are a measurement, not a gap: 33 records for Aksum
    // and 19 for the Mali empire across 600-1800, and zero for Songhai, the
    // Ethiopian empire, Benin, Ashanti, Kongo and the Zulu kingdom.
    for (const century of CENTURIES) {
      for (const gender of ["male", "female"] as const) {
        expect(
          hasRealisticPeriod("subsaharan_africa", century, gender),
          `${century}/${gender}`
        ).toBe(true);
      }
    }
    for (const century of PRE_MODERN) {
      expect(
        hasRealisticPeriod("subsaharan_africa", century, "male"),
        century
      ).toBe(false);
    }
  });

  it("is named for the part of the continent it holds", () => {
    // North Africa was counted with the Arabic fund in v0.9.0 and stays in
    // `mena`, so a region called `africa` would be a false claim about the
    // other half of the continent.
    for (const northern of ["MA", "EG", "DZ", "TN", "LY", "SD"]) {
      expect(AFRICAN_COUNTRIES, northern).not.toContain(northern);
      expect(realisticSurnamesByCulture.mena[northern], northern).toBeDefined();
    }
    for (const code of AFRICAN_COUNTRIES) {
      expect(realisticSurnamesByCulture.mena[code], code).toBeUndefined();
    }
  });

  it("puts the given name first and never shouts the second element", () => {
    for (const period of PERIODS) {
      expect(realisticPeriodMeta[period].markFamilyName, period).toBeUndefined();
    }
    for (const name of generate("21st_century", "male", 30)) {
      for (const word of name.split(" ")) {
        expect(word, name).not.toBe(word.toUpperCase());
      }
    }
  });

  it("tags every modern name with the country it was counted in", () => {
    // The country is the culture, as in the Middle East, and that is what
    // keeps Thabo Mokoena, Chinedu Okafor, Kwame Mensah and Tigist Bekele out
    // of each other's surnames inside one cell.
    for (const period of MODERN) {
      for (const gender of ["male", "female", "neutral"] as const) {
        for (const entry of realisticDataset[period][gender]) {
          expect(entry.culture, `${entry.name} in ${period}`).toMatch(
            /^[A-Z]{2}$/
          );
          expect(AFRICAN_COUNTRIES, entry.name).toContain(entry.culture);
        }
      }
    }
  });

  it("keeps the two modern cells apart, read per country", () => {
    // Per country the cohorts share 38-56% of men's names. The regional
    // figure is 55%, inflated by the pan-African Christian and Muslim core
    // (John, Joseph, Emmanuel, Mohamed, Ibrahim) that repeats in every
    // country's list — the same artefact the Middle East ran into, which is
    // why this is never read region-wide.
    for (const country of ["ZA", "NG", "KE", "CM"]) {
      const earlier = new Set(africanModern["20th_century"].male[country]);
      const fresh = africanModern["21st_century"].male[country].filter(
        (name) => !earlier.has(name)
      );
      expect(fresh.length, country).toBeGreaterThan(
        africanModern["21st_century"].male[country].length / 3
      );
    }
  });

  it("gives each country one surname pool and lets both modern cells share it", () => {
    // Shared because a surname is inherited and does not turn over between two
    // adjacent cohorts. Split, Uganda, Congo and Zimbabwe would all fall under
    // the project's fifty-surname floor.
    // One pool, named once in the file rather than copied into each cell.
    expect(africanModern.surnames).toBe(africanModernSurnames);
    for (const country of AFRICAN_COUNTRIES) {
      expect(africanModernSurnames[country]?.length, country).toBeGreaterThan(50);
      expect(
        realisticSurnamesByCulture.subsaharan_africa[country]?.length,
        country
      ).toBeGreaterThan(50);
    }
    expect(realisticSurnames.subsaharan_africa.length).toBeGreaterThanOrEqual(1000);
    // Drawn from the regional pool by culture, not from a period pool: there
    // is no 20th-century surname that stops being one in the 21st.
    for (const period of MODERN) {
      expect(realisticPeriodSurnames[period], period).toBeUndefined();
    }
  });

  it("builds no byname anywhere in the region", () => {
    // The second element is recorded as a name in every one of the three
    // cells, so there is nothing to build. Where it is a father's name —
    // Nigeria at 43% of its people, Ethiopia at 40% — the counted pool already
    // carries those words at the rate they were recorded, and a live
    // patronymic on top would count the same thing twice. That is the answer
    // the Nordic cells reached in v0.10.0, for the same reason.
    for (const period of PERIODS) {
      expect(realisticBynames[period], period).toBeUndefined();
    }
  });

  it("gives Ethiopia a second-element pool drawn from the fund of first names", () => {
    // "Abiy Ahmed Ali" is a patronymic, and the labels say so outright: all
    // ten of the commonest second elements are first elements too. So the pool
    // is a counted one like every other country's, and it holds given names.
    const given = new Set([
      ...africanModern["20th_century"].male[ETHIOPIA],
      ...africanModern["21st_century"].male[ETHIOPIA],
    ]);
    const second = africanModernSurnames[ETHIOPIA];
    const both = second.filter((word) => given.has(word));
    expect(both.length).toBeGreaterThan(50);
    for (const word of ["Bekele", "Kebede", "Mekonnen", "Girma", "Abebe"]) {
      expect(second, word).toContain(word);
      expect(given, word).toContain(word);
    }
  });

  it("counts the neutral pools instead of picking them by eye", () => {
    // Three records a side, not the Middle East's five: at five the
    // 20th-century cell came out empty.
    for (const period of MODERN) {
      expect(periodSupportsGender(period, "neutral"), period).toBe(true);
    }
    expect(
      africanModern["21st_century"].neutral.map((entry) => entry.name)
    ).toEqual(expect.arrayContaining(["Blessing", "Kehinde", "Favour"]));
    expect(
      africanModern["20th_century"].neutral.map((entry) => entry.name)
    ).toEqual(expect.arrayContaining(["Taiwo", "Abiola"]));
    // And the 19th-century cell has none: its era is not modern, and nothing
    // was counted there.
    expect(
      periodSupportsGender("subsaharan_africa_1800_1900", "neutral")
    ).toBe(false);
  });

  it("carries the South African fund in both its halves", () => {
    // At a cap of 120 the pool was Michael, David, Pieter, Botha, Steyn,
    // Coetzee end to end — Wikidata's South Africans are cricketers and rugby
    // players, so the head of the list is one fund. The Bantu half sits
    // between ranks 120 and 250.
    const cell = africanModern["21st_century"];
    for (const name of ["Sipho", "Siyabonga", "Thabo", "Pieter", "Michael"]) {
      expect(cell.male.ZA, name).toContain(name);
    }
    for (const name of ["Thandi", "Lerato", "Jessica"]) {
      expect(cell.female.ZA, name).toContain(name);
    }
    for (const surname of ["Dlamini", "Ndlovu", "Mokoena", "Botha", "Smith"]) {
      expect(africanModernSurnames.ZA, surname).toContain(surname);
    }
  });

  it("takes the 19th century where the count reaches, South Africa included", () => {
    // The cell cannot come out of c19-names.json: that file has no African key
    // and import files are not edited. It is counted in africanNames.ts
    // instead, on the same 1800-1899 cohort as the other ten cells.
    expect(Object.keys(africanNineteenthCentury.male).sort()).toEqual([
      "ET",
      "GH",
      "NG",
      "SN",
      "ZA",
    ]);
    for (const country of Object.keys(africanNineteenthCentury.male)) {
      expect(AFRICAN_COUNTRIES, country).toContain(country);
    }
    // The floor is 30 men's names, and the break is the data's own: 34 for
    // Senegal against 17 for Uganda and Congo, 10 for Zimbabwe, 4 for Kenya.
    for (const country of ["UG", "CD", "CM", "ZW", "KE", "CI"]) {
      expect(
        africanNineteenthCentury.male[country],
        country
      ).toBeUndefined();
    }
    // South Africa carries the Afrikaans half of its fund, and that is the
    // point of this cell rather than a leak in it: the Boers had been born
    // there for a century and a half, so the fund is restricted by language
    // and not by what history made rare. Three filters were tried on top of
    // the anchor and each cut names people bore — the western one took 49 of
    // Nigeria's 69 men's names, John and Samuel among them.
    for (const afrikaans of ["Johannes", "Jacobus", "Stephanus", "Petrus"]) {
      expect(africanNineteenthCentury.male.ZA, afrikaans).toContain(afrikaans);
    }
    for (const surname of ["Steyn", "Botha", "Malan", "Viljoen", "De Wet"]) {
      expect(africanNineteenthCentury.surnames.ZA, surname).toContain(surname);
    }
    // And the mission-educated coast keeps the names the western filter used
    // to take: Samuel Ajayi Crowther and Herbert Macaulay were Nigerians.
    for (const mission of ["Samuel", "Herbert", "John"]) {
      expect(africanNineteenthCentury.male.NG, mission).toContain(mission);
    }
    // While the African names of the same cohorts are still there — the filter
    // that would have protected them is the one that removed them.
    expect(africanNineteenthCentury.male.GH).toContain("Kwame");
    expect(africanNineteenthCentury.male.SN).toContain("Amadou");
    expect(africanNineteenthCentury.male.ET).toContain("Menelik");
    expect(africanNineteenthCentury.female.GH).toContain("Afua");
    // And the band has a surname pool of its own, not the modern regional one:
    // Casely-Hayford and Ofori-Atta belong to the Gold Coast of that century.
    const band = realisticPeriodSurnames.subsaharan_africa_1800_1900;
    expect(band?.GH).toContain("Casely-Hayford");
    expect(band?.NG).toContain("Tinubu");
  });

  it("does not hand an Afrikaner an African court title, or the reverse", () => {
    // The only cell of the region with two funds under one century, so the
    // generic titles are bound here as well: a diviner is not a Boer office
    // and a veldkornet is not an Ashanti one.
    const titles = titleListFor("subsaharan_africa_1800_1900");
    const cultures = (word: string) =>
      titles.find((t) => t.text === word)?.cultures;
    for (const african of ["Chief", "Diviner", "Askari", "Caravan Leader"]) {
      expect(cultures(african), african).toEqual(["NG", "GH", "SN", "ET"]);
    }
    for (const boer of ["Veldkornet", "Kommandant", "Landdrost", "Dominee"]) {
      expect(cultures(boer), boer).toEqual(["ZA"]);
    }
    // The words a mission or a trading post gave every coast stay open.
    for (const shared of ["Catechist", "Interpreter", "Trader", "Teacher"]) {
      expect(cultures(shared), shared).toBeUndefined();
    }
  });

  it("carries its own titles instead of the European era lists", () => {
    for (const period of PERIODS) {
      const titles = titleListFor(period);
      expect(titles, period).not.toBe(
        realisticTitlesByEra[realisticPeriodMeta[period].era]
      );
      const words = titles.map((title) => title.text);
      for (const european of ["Sir", "Friar", "Goodwife", "Ealdorman"]) {
        expect(words, period).not.toContain(european);
      }
    }
  });

  it("keeps a title that belongs to one fund off the others", () => {
    // "Alhaji Inkosi" is the same mistake as "Fray Moctezuma": Alhaji is what
    // northern Nigeria calls a man back from the hajj, and Inkosi is Zulu.
    const titles = titleListFor("subsaharan_africa_21st_century");
    const of = (text: string) =>
      titles.find((title) => title.text === text)?.cultures;
    expect(of("Alhaji")).toEqual(["NG"]);
    expect(of("Oba")).toEqual(["NG"]);
    expect(of("Inkosi")).toEqual(["ZA"]);
    expect(of("Queen Mother")).toEqual(["GH"]);
    expect(of("Abuna")).toEqual([ETHIOPIA]);
    expect(of("Mzee")).toEqual(["KE"]);
    // And the open ones stay open.
    expect(of("Doctor")).toBeUndefined();
  });

  it("never makes a given name or a surname look like a title", () => {
    // The Imam Quli rule. Nine words were counted out of the title lists
    // because the pools carry them: Nana, Serigne, Thierno, Papa, Abba, Mama,
    // Almamy are given names here, Nkosi and Clerk are surnames.
    const pools = new Set<string>();
    for (const period of PERIODS) {
      for (const gender of ["male", "female", "neutral"] as const) {
        for (const entry of realisticDataset[period][gender]) pools.add(entry.name);
      }
    }
    for (const list of Object.values(
      realisticSurnamesByCulture.subsaharan_africa
    )) {
      for (const surname of list) pools.add(surname);
    }
    for (const byCulture of [realisticPeriodSurnames.subsaharan_africa_1800_1900]) {
      for (const list of Object.values(byCulture ?? {})) {
        for (const surname of list) pools.add(surname);
      }
    }
    const clashes: string[] = [];
    for (const period of PERIODS) {
      for (const title of titleListFor(period)) {
        if (pools.has(title.text)) clashes.push(`${period}: ${title.text}`);
      }
    }
    expect(clashes).toEqual([]);
  });

  it("can hand a woman a title the history books would not", () => {
    for (const period of PERIODS) {
      const forWomen = titleListFor(period).filter(
        (title) => title.gender === undefined || title.gender === "female"
      );
      expect(forWomen.length, period).toBeGreaterThan(3);
    }
  });

  it("pairs a given name with a surname of its own country most of the time", () => {
    for (const century of ["20th_century", "21st_century"] as const) {
      const period = `subsaharan_africa_${century}` as RealisticPeriod;
      // Counted only over the names no other country of the cell carries.
      // John belongs to Kenya, Uganda, Zimbabwe, Nigeria and South Africa at
      // once, so a drawn "John" has no one culture to check the surname
      // against; including him would measure the overlap of the funds rather
      // than the pairing. Same reasoning as the Russian patronymic test.
      const cultureOf = new Map<string, string | undefined>();
      const shared = new Set<string>();
      for (const entry of realisticDataset[period].male) {
        if (cultureOf.has(entry.name) && cultureOf.get(entry.name) !== entry.culture) {
          shared.add(entry.name);
        }
        cultureOf.set(entry.name, entry.culture);
      }
      let matched = 0;
      let total = 0;
      for (const name of generate(century, "male", 400)) {
        const given = firstNameOf(name);
        if (shared.has(given)) continue;
        const culture = cultureOf.get(given);
        if (!culture) continue;
        total += 1;
        if (
          realisticSurnamesByCulture.subsaharan_africa[culture]?.includes(
            secondElementOf(name)
          )
        ) {
          matched += 1;
        }
      }
      expect(total, century).toBeGreaterThan(100);
      expect(matched / total, century).toBeGreaterThan(0.5);
    }
  });
});
