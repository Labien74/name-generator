import { describe, expect, it } from "vitest";
import type { Gender, RealisticPeriod } from "../types";
import { realisticDataset } from "../datasets/realistic";
import { realisticSurnamesByCulture } from "../datasets/realisticSurnames";
import { realisticPeriodSurnames } from "../datasets/realisticPeriodSurnames";
import { feminineForms, surnameGender } from "../datasets/surnameGender";
import {
  capCommunityNames,
  COMMUNITY_SHARE,
  isCommunityName,
  isCommunitySurname,
} from "../datasets/communities";

const COUNTRIES = [
  "BG", "CY", "CZ", "GR", "HR", "HU", "LT", "PL", "RO", "RU", "SI", "SK", "UA",
];
const PERIODS: RealisticPeriod[] = [
  "eastern_europe_1550_1800",
  "eastern_europe_1800_1900",
  "eastern_europe_20th_century",
  "eastern_europe_21st_century",
];
const GENDERS: Gender[] = ["male", "female"];

const namesOf = (period: RealisticPeriod, gender: Gender, country: string) =>
  realisticDataset[period][gender]
    .filter((entry) => entry.culture === country)
    .map((entry) => entry.name);

describe("чужие общины внутри страны", () => {
  it("различает своё и чужое по написанию", () => {
    expect(isCommunityName("SK", "János")).toBe(true);
    expect(isCommunityName("HU", "János")).toBe(false);
    expect(isCommunityName("SK", "Ján")).toBe(false);
    expect(isCommunityName("LT", "Stanisław")).toBe(true);
    expect(isCommunityName("UA", "Vladimir")).toBe(true);
    expect(isCommunityName("SK", "Anna")).toBe(false);
    expect(isCommunitySurname("SK", "Pálffy")).toBe(true);
    expect(isCommunitySurname("LT", "Tyszkiewicz")).toBe(true);
    expect(isCommunitySurname("PL", "Tyszkiewicz")).toBe(false);
  });

  it("срезает хвост чужих, а не местных", () => {
    const local = ["Ján", "Jozef", "Štefan", "Juraj", "Pavol", "Ondrej", "Matej"];
    expect(capCommunityNames("SK", ["János", "József", "Béla", "Géza", ...local])).toEqual([
      "János", "József", "Béla", ...local,
    ]);
  });

  it("все общины вместе — не больше 30% имён в каждой стране", () => {
    for (const period of PERIODS)
      for (const gender of GENDERS)
        for (const country of COUNTRIES) {
          const names = namesOf(period, gender, country);
          const foreign = names.filter((name) => isCommunityName(country, name));
          expect(
            foreign.length / Math.max(names.length, 1),
            `${period} ${gender} ${country}`
          ).toBeLessThanOrEqual(COMMUNITY_SHARE);
        }
  });

  it("и не больше 30% фамилий", () => {
    const pools = {
      XIX: realisticPeriodSurnames.eastern_europe_1800_1900!,
      modern: realisticSurnamesByCulture.eastern_europe,
    };
    for (const [label, pool] of Object.entries(pools))
      for (const country of [...COUNTRIES, "RS"]) {
        // Женские формы выведены из этих же слов, и по окончанию «-ska» их не
        // разделить: Levytska — от украинца Levytskyi, Zaleska — от поляка.
        const base = pool[country].filter((s) => surnameGender(country, s) !== "female");
        const foreign = base.filter((s) => isCommunitySurname(country, s));
        expect(
          foreign.length / base.length,
          `${label} ${country}`
        ).toBeLessThanOrEqual(COMMUNITY_SHARE);
        expect(base.length, `${label} ${country}`).toBeGreaterThanOrEqual(35);
      }
  });
});

describe("женские формы фамилий", () => {
  it("у литовки две формы, замужняя и девичья", () => {
    expect(feminineForms("LT", "Kazlauskas")).toEqual(["Kazlauskienė", "Kazlauskaitė"]);
    expect(feminineForms("LT", "Stankevičius")).toEqual(["Stankevičienė", "Stankevičiūtė"]);
    expect(feminineForms("LT", "Kairys")).toEqual(["Kairienė", "Kairytė"]);
    expect(feminineForms("LT", "Butkus")).toEqual(["Butkienė", "Butkutė"]);
    expect(surnameGender("LT", "Marcinkevičiūtė")).toBe("female");
  });

  it("польская фамилия склоняется и в Литве, и на Украине", () => {
    expect(feminineForms("LT", "Zawadzki")).toEqual(["Zawadzka"]);
    expect(feminineForms("UA", "Majewski")).toEqual(["Majewska"]);
  });

  it("чешские -ek и -ec теряют беглую гласную", () => {
    expect(feminineForms("CZ", "Hlaváček")).toEqual(["Hlaváčková"]);
    expect(feminineForms("CZ", "Vaněk")).toEqual(["Vaňková"]);
    expect(feminineForms("CZ", "Němec")).toEqual(["Němcová"]);
    expect(feminineForms("CZ", "Novák")).toEqual(["Nováková"]);
  });

  it("у женщин чужих фамилий тоже не больше 30%", () => {
    const pools = {
      XIX: realisticPeriodSurnames.eastern_europe_1800_1900!,
      modern: realisticSurnamesByCulture.eastern_europe,
    };
    for (const [label, byCountry] of Object.entries(pools))
      for (const country of [...COUNTRIES, "RS"]) {
        const pool = byCountry[country];
        // Чужая ли женская форма, решает мужская, от которой она образована.
        const source = new Map(
          pool.flatMap((s) => feminineForms(country, s).map((f) => [f, s] as const))
        );
        const fitting = pool.filter((s) => surnameGender(country, s) !== "male");
        const foreign = fitting.filter((s) =>
          isCommunitySurname(country, source.get(s) ?? s)
        );
        expect(
          foreign.length / fitting.length,
          `${label} ${country}`
        ).toBeLessThanOrEqual(COMMUNITY_SHARE);
      }
  });
});

describe("Восточная Европа, 1550–1800", () => {
  it("у каждой страны есть от 30 имён каждого пола", () => {
    for (const country of COUNTRIES)
      for (const gender of GENDERS) {
        const names = namesOf("eastern_europe_1550_1800", gender, country);
        expect(names.length, `${country} ${gender}`).toBeGreaterThanOrEqual(30);
        expect(new Set(names).size, `${country} ${gender}`).toBe(names.length);
      }
  });

  it("османских имён под греческой и болгарской фамилией нет", () => {
    for (const country of ["GR", "CY", "BG"])
      for (const gender of GENDERS)
        for (const name of ["Mehmet", "Ahmet", "Ayşe", "Hafız", "Ibrahim"])
          expect(namesOf("eastern_europe_1550_1800", gender, country)).not.toContain(name);
  });
});
