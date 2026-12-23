import { describe, it, expect } from "vitest";
import { generateNames, hasRealisticPeriod } from "../generateNames";
import { realisticDataset, realisticPeriodMeta } from "../datasets/realistic";
import { realisticSurnamesByCulture } from "../datasets/realisticSurnames";
import { periodSurnamesByGenderCulture } from "../datasets/realisticPeriodSurnames";
import { buildSurnameGenderIndex } from "../datasets/surnameGender";
import { fantasyDataset } from "../datasets/fantasy";
import type { RealisticCentury, RealisticPeriod, RealisticRegion } from "../types";

// Surnames can contain spaces ("De Los Santos"), so the first name is
// everything up to the first space and the second element is the rest.
function firstNameOf(fullName: string): string {
  const spaceIndex = fullName.indexOf(" ");
  return spaceIndex === -1 ? fullName : fullName.slice(0, spaceIndex);
}

function secondElementOf(fullName: string): string {
  const spaceIndex = fullName.indexOf(" ");
  return spaceIndex === -1 ? "" : fullName.slice(spaceIndex + 1);
}

function poolNames(period: RealisticPeriod, gender: "male" | "female" | "neutral") {
  return new Set(realisticDataset[period][gender].map((entry) => entry.name));
}

describe("the Any gender", () => {
  it("mixes men and women inside a single request", () => {
    // The coin is flipped per name, not per request: a request-level flip
    // would hand back twenty names from one pool and read as a broken
    // filter rather than as "I don't care".
    const male = poolNames("western_europe_21st_century", "male");
    const female = poolNames("western_europe_21st_century", "female");
    const maleOnly = [...male].filter((name) => !female.has(name));
    const femaleOnly = [...female].filter((name) => !male.has(name));
    expect(maleOnly.length).toBeGreaterThan(100);
    expect(femaleOnly.length).toBeGreaterThan(100);

    const names = generateNames({
      setting: "realistic",
      gender: "any",
      count: 20,
      region: "western_europe",
      century: "21st_century",
    });

    const firstNames = names.map(firstNameOf);
    expect(firstNames.some((name) => maleOnly.includes(name))).toBe(true);
    expect(firstNames.some((name) => femaleOnly.includes(name))).toBe(true);
  });

  it("hands back nothing from outside the union of the two pools", () => {
    // Every name has to parse as one bearer: a given name from one pool with
    // a second element that fits that same gender. Catches both the neutral
    // pool leaking into the output and a surname whose grammatical gender
    // disagrees with the given name — the eastern European cell is the one
    // that shows it, its surnames being gendered.
    const index = buildSurnameGenderIndex({
      ...realisticSurnamesByCulture,
      ...periodSurnamesByGenderCulture,
    });
    const pools = {
      male: poolNames("eastern_europe_21st_century", "male"),
      female: poolNames("eastern_europe_21st_century", "female"),
    };

    for (let batch = 0; batch < 20; batch++) {
      const names = generateNames({
        setting: "realistic",
        gender: "any",
        count: 10,
        region: "eastern_europe",
        century: "21st_century",
      });

      for (const name of names) {
        const firstName = firstNameOf(name);
        const surname = secondElementOf(name);
        const fits = (["male", "female"] as const).some((gender) => {
          const required = index.get(surname);
          return (
            pools[gender].has(firstName) &&
            (required === undefined || required === gender)
          );
        });
        expect(fits, `${name} fits neither bearer`).toBe(true);
      }
    }
  });

  it("never reaches the neutral pool", () => {
    // Two hand-written words that exist in no other pool of the cell (four
    // until v0.41.0: the count put Guadalupe and Ángel in theirs). They
    // become unreachable, and that is the checkable part of the idea rather
    // than a side effect of it: "any" lifts the filter, it does not open a
    // third fund.
    const period = "latin_america_20th_century";
    const male = poolNames(period, "male");
    const female = poolNames(period, "female");
    const neutralOnly = [...poolNames(period, "neutral")].filter(
      (name) => !male.has(name) && !female.has(name)
    );
    expect(neutralOnly).toEqual(["Trinidad", "Cruz"]);

    const seen = new Set<string>();
    for (let batch = 0; batch < 200; batch++) {
      for (const name of generateNames({
        setting: "realistic",
        gender: "any",
        count: 10,
        region: "latin_america",
        century: "20th_century",
      })) {
        seen.add(firstNameOf(name));
      }
    }

    for (const name of neutralOnly) {
      expect(seen.has(name), `${name} came out of the neutral pool`).toBe(false);
    }
  });

  it("shrinks the fallback hole to nine genuinely empty cells", () => {
    // The measurement this whole change was made for. Before it, 72 of the
    // region x century x gender triples had no period at all and fell back to
    // the full mix — 54 of them "neutral", 9 male, 9 female, counted over the
    // ten real regions. The 54 are gone with the request gender, and what is
    // left is nine cells that hold no names of any gender: pre-modern North
    // America, Latin America and sub-Saharan Africa. 9 x 2 data genders = the
    // 18 triples of the measurement; "any" adds the same nine cells and no
    // others, which is what decision 8 asks for.
    const periods = Object.keys(realisticDataset) as RealisticPeriod[];
    const regions = [
      ...new Set(periods.map((period) => realisticPeriodMeta[period].region)),
    ];
    const centuries: RealisticCentury[] = [
      "600_1100",
      "1100_1300",
      "1300_1550",
      "1550_1800",
      "1800_1900",
      "20th_century",
      "21st_century",
    ];

    const broken: Record<string, string[]> = { male: [], female: [], any: [] };
    for (const region of [undefined, ...regions] as (RealisticRegion | undefined)[]) {
      for (const century of centuries) {
        for (const gender of ["male", "female", "any"] as const) {
          if (!hasRealisticPeriod(region, century, gender)) {
            broken[gender].push(`${region ?? "any"} ${century}`);
          }
        }
      }
    }

    const emptyCells = [
      "north_america 600_1100",
      "north_america 1100_1300",
      "north_america 1300_1550",
      "latin_america 600_1100",
      "latin_america 1100_1300",
      "subsaharan_africa 600_1100",
      "subsaharan_africa 1100_1300",
      "subsaharan_africa 1300_1550",
      "subsaharan_africa 1550_1800",
    ];

    expect(broken.male).toEqual(emptyCells);
    expect(broken.female).toEqual(emptyCells);
    expect(broken.male.length + broken.female.length).toBe(18);
    // "any" is dark exactly where no gender has names, and nowhere else: the
    // region-Any row contributes nothing, unlike with "neutral".
    expect(broken.any).toEqual(emptyCells);
  });

  it("reports a period for Any wherever either gender has one", () => {
    const periods = Object.keys(realisticDataset) as RealisticPeriod[];
    for (const period of periods) {
      const { region, century } = realisticPeriodMeta[period];
      const hasAny =
        realisticDataset[period].male.length > 0 ||
        realisticDataset[period].female.length > 0;
      expect(hasRealisticPeriod(region, century, "any"), period).toBe(hasAny);
    }

    expect(hasRealisticPeriod(undefined, undefined, "any")).toBe(true);
    expect(hasRealisticPeriod("eastern_europe", "600_1100", "any")).toBe(true);
    expect(hasRealisticPeriod("subsaharan_africa", "600_1100", "any")).toBe(false);
  });

  it("draws fantasy names from all three syllable sets", () => {
    // Fantasy's third set is a third sound palette rather than a count or a
    // duplicate of the other two, so "any" takes all three of them. Matched
    // on the longest prefix, because "Fenn" (third set) starts with "Fen"
    // (male).
    const prefixOwner = new Map<string, string>();
    for (const [gender, pool] of Object.entries(fantasyDataset)) {
      for (const prefix of pool.prefixes) {
        prefixOwner.set(prefix, gender);
      }
    }
    const prefixes = [...prefixOwner.keys()].sort((a, b) => b.length - a.length);

    const seen = new Set<string>();
    for (let batch = 0; batch < 100; batch++) {
      for (const name of generateNames({
        setting: "fantasy",
        gender: "any",
        count: 5,
      })) {
        const firstName = firstNameOf(name);
        const prefix = prefixes.find((candidate) => firstName.startsWith(candidate));
        if (prefix) {
          seen.add(prefixOwner.get(prefix)!);
        }
      }
    }

    expect([...seen].sort()).toEqual(["female", "male", "neutral"]);
  });
});
