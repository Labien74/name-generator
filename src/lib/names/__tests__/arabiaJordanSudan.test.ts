import { describe, expect, it } from "vitest";
import { generateNames, titlesFor } from "../generateNames";
import {
  ARABIA_COUNTRIES,
  ARABIA_NAME_SOURCES,
  ARABIA_NASAB,
} from "../datasets/arabiaNames";
import {
  COMMUNITY_SHARE,
  isCommunityName,
  isCommunitySurname,
} from "../datasets/communities";
import { countriesByRegion } from "../datasets/countries";
import { menaModern } from "../datasets/menaNames";
import { realisticDataset } from "../datasets/realistic";
import { ownPeriodSurnames, realisticPeriodSurnames } from "../datasets/realisticPeriodSurnames";
import { realisticSurnamesByCulture } from "../datasets/realisticSurnames";
import type { RealisticPeriod } from "../types";

/** Аравия, Иордания и Судан в XIX–XXI веках, v0.54.0. */
const CENTURIES = ["1800_1900", "20th_century", "21st_century"] as const;
type Century = (typeof CENTURIES)[number];
const GENDERS = ["male", "female"] as const;
type G = (typeof GENDERS)[number];

const periodOf = (century: Century) => `mena_${century}` as RealisticPeriod;
const idOf = (code: string) =>
  countriesByRegion.mena.find(({ cultures }) => cultures.includes(code))!.id;
const namesOf = (century: Century, gender: G, code: string) =>
  realisticDataset[periodOf(century)][gender]
    .filter(({ culture }) => culture === code)
    .map(({ name }) => name);
const secondsOf = (century: Century, gender: G, code: string) =>
  century === "1800_1900"
    ? (ownPeriodSurnames(periodOf(century), code, gender) ??
      realisticPeriodSurnames[periodOf(century)]![code])
    : realisticSurnamesByCulture.mena[code];
const draw = (century: Century, gender: G, code: string, count = 60, includeTitle = false) =>
  generateNames({
    setting: "realistic", region: "mena", century, country: idOf(code), gender, count, includeTitle,
  });
const eachCell = (check: (century: Century, code: string, gender: G, label: string) => void) => {
  for (const century of CENTURIES)
    for (const code of ARABIA_COUNTRIES)
      for (const gender of GENDERS) check(century, code, gender, `${century} ${code} ${gender}`);
};

/** Было до v0.54.0, муж/жен: XIX, XX, XXI. */
const BEFORE: Record<string, number[][]> = {
  SA: [[40, 1], [45, 20], [45, 37]], YE: [[8, 0], [45, 5], [36, 0]],
  OM: [[0, 0], [8, 0], [43, 0]], AE: [[0, 0], [33, 6], [45, 21]],
  QA: [[0, 0], [20, 0], [45, 0]], BH: [[0, 0], [27, 0], [46, 17]],
  KW: [[12, 0], [45, 5], [45, 9]], JO: [[13, 0], [45, 19], [46, 38]],
  SD: [[4, 1], [45, 11], [32, 14]],
};

describe("Аравия, Иордания и Судан", () => {
  it("девять стран", () => {
    expect([...ARABIA_COUNTRIES].sort()).toEqual(
      ["AE", "BH", "JO", "KW", "OM", "QA", "SA", "SD", "YE"]
    );
  });

  it("не меньше тридцати местных имён на пол, без повторов, и не меньше прежнего", () => {
    eachCell((century, code, gender, label) => {
      const names = namesOf(century, gender, code);
      const local = names.filter((name) => !isCommunityName(code, name));
      expect.soft(local.length, label).toBeGreaterThanOrEqual(30);
      expect.soft(new Set(names).size, label).toBe(names.length);
      const before = BEFORE[code][CENTURIES.indexOf(century)][GENDERS.indexOf(gender)];
      expect.soft(names.length, label).toBeGreaterThanOrEqual(before);
    });
  });

  it("из прежних имён ушли только титулы, обломки и чужое", () => {
    const GONE = [
      "Abd", "Abdul", "Abdel", "Abdh", "Abu", "ihii", "makarona", "Prince", "Princess", "Queen",
      "Chalifa", "Al-Sayed", "Mah",
    ];
    for (const century of ["20th_century", "21st_century"] as const)
      for (const code of ARABIA_COUNTRIES)
        for (const gender of GENDERS) {
          const now = namesOf(century, gender, code);
          for (const name of menaModern[century][gender][code] ?? [])
            if (!GONE.includes(name) && !(code === "BH" && name === "Sayed"))
              expect.soft(now, `${century} ${code}`).toContain(name);
          for (const name of GONE) expect.soft(now, `${century} ${code}`).not.toContain(name);
        }
  });

  it("все пришлые вместе — не больше 30% имён и вторых элементов", () => {
    eachCell((century, code, gender, label) => {
      const names = namesOf(century, gender, code);
      expect.soft(names.filter((name) => isCommunityName(code, name)).length / names.length, label)
        .toBeLessThanOrEqual(COMMUNITY_SHARE);
      const seconds = secondsOf(century, gender, code);
      expect.soft(
        seconds.filter((word) => isCommunitySurname(code, word)).length / seconds.length, label
      ).toBeLessThanOrEqual(COMMUNITY_SHARE);
      expect.soft(
        seconds.filter((word) => !isCommunitySurname(code, word)).length, label
      ).toBeGreaterThanOrEqual(30);
      expect.soft(new Set(seconds).size, label).toBe(seconds.length);
    });
  });

  it("различает своё и чужое", () => {
    expect(isCommunityName("BH", "Eunice")).toBe(true);
    expect(isCommunityName("SD", "Deng")).toBe(true);
    expect(isCommunityName("SD", "Bakhita")).toBe(false);
    expect(isCommunityName("SA", "Celalettin")).toBe(true);
    expect(isCommunitySurname("KW", "Dashti")).toBe(true);
    expect(isCommunitySurname("OM", "Al-Balushi")).toBe(true);
    expect(isCommunitySurname("QA", "Ndao")).toBe(true);
    expect(isCommunitySurname("AE", "Al-Nahyan")).toBe(false);
    expect(isCommunitySurname("JO", "Al-Majali")).toBe(false);
  });

  it("доборы разложены по источникам и не повторяются", () => {
    eachCell((century, code, gender, label) => {
      const all = Object.values(ARABIA_NAME_SOURCES).flatMap(
        (bands) => bands[century]?.[gender]?.[code] ?? []
      );
      expect.soft(new Set(all).size, label).toBe(all.length);
      // Общих с другими странами — не больше шестой части.
      const shared = ARABIA_NAME_SOURCES.shared[century]?.[gender]?.[code] ?? [];
      expect.soft(shared.length / namesOf(century, gender, code).length, label).toBeLessThan(1 / 6);
    });
  });

  it("второй элемент свой: ни сирийцев, ни израильтян", () => {
    eachCell((century, code, gender, label) => {
      const own = new Set(secondsOf(century, gender, code));
      const fathers = namesOf(century, "male", code);
      for (const name of draw(century, gender, code)) {
        const given = namesOf(century, gender, code).filter((one) => name.startsWith(`${one} `));
        const fits = given.some((one) => {
          const second = name.slice(one.length + 1);
          return own.has(second) || fathers.includes(second.replace(/^(bin|bint) /, ""));
        });
        expect(fits, `${label}: ${name}`).toBe(true);
      }
    });
  });

  it("bin и bint — там и тогда, где их пишут подписи", () => {
    for (const century of CENTURIES)
      for (const code of ARABIA_COUNTRIES) {
        const men = draw(century, "male", code, 120);
        const women = draw(century, "female", code, 120);
        const written = century === "1800_1900" && code in ARABIA_NASAB;
        expect(men.some((name) => / bin /.test(name)), `${century} ${code}`).toBe(written);
        expect(women.some((name) => / bint /.test(name)), `${century} ${code}`).toBe(written);
        expect(men.some((name) => / bint /.test(name))).toBe(false);
        expect(women.some((name) => / bin /.test(name))).toBe(false);
      }
    for (const code of ["JO", "SD"]) expect(ARABIA_NASAB[code]).toBeUndefined();
  });

  it("нисба XIX века меняется по родам, современная фамилия — нет", () => {
    for (const code of ["SA", "YE", "OM", "AE", "QA", "BH", "KW"]) {
      const women = secondsOf("1800_1900", "female", code);
      expect(women.some((word) => word.endsWith("iyya")), code).toBe(true);
      expect(women.filter((word) => /^al-(?!(Qadi|Meshari)$).*i$/.test(word)), code).toEqual([]);
      expect(secondsOf("1800_1900", "male", code).some((word) => word.endsWith("iyya"))).toBe(false);
      expect(realisticSurnamesByCulture.mena[code].some((word) => word.endsWith("iyya"))).toBe(false);
    }
    expect(secondsOf("1800_1900", "female", "OM")).toContain("al-Busaidiyya");
    // Судья остаётся судьёй, а Мишари — личное имя: это не нисбы.
    expect(secondsOf("1800_1900", "female", "SA")).toContain("al-Qadi");
    // Женщины XXI века по-прежнему берут фамилию на -i.
    expect(draw("21st_century", "female", "SA", 120).some((name) => /Al-\w+i$/.test(name))).toBe(true);
  });

  it("суданец носит имя отца, а не фамилию залива", () => {
    const fathers = new Set(namesOf("1800_1900", "male", "SD"));
    const men = draw("1800_1900", "male", "SD", 100);
    const byFather = men.filter((name) =>
      [...fathers].some((father) => name.endsWith(` ${father}`))
    );
    expect(byFather.length / men.length).toBeGreaterThan(0.4);
    for (const century of CENTURIES)
      for (const word of ["Al-Otaibi", "Al-Harbi", "Al-Mutairi", "Al-Thani", "Al-Balushi"])
        for (const spelling of [word, word.replace("Al-", "al-")])
          expect(secondsOf(century, "male", "SD")).not.toContain(spelling);
  });

  it("страны и мусор не стоят фамилиями", () => {
    for (const code of ARABIA_COUNTRIES)
      for (const word of [
        "Jordan", "Qatar", "Bahrain", "Arabia", "Allah", "House of Thani", "House of Khalifa",
        "Din", "Laden", "Alif", "Alghamdi", "Almutairi",
      ])
        for (const century of CENTURIES)
          expect.soft(secondsOf(century, "male", code), code).not.toContain(word);
  });
});

describe("титулы Аравии, Иордании и Судана", () => {
  const texts = (century: Century, gender: G, code: string) =>
    titlesFor(periodOf(century), gender, code).map(({ text }) => text);

  it("у каждого пола не меньше восьми, и титул не совпадает с именем", () => {
    eachCell((century, code, gender, label) => {
      const own = texts(century, gender, code);
      expect.soft(own.length, label).toBeGreaterThanOrEqual(8);
      expect.soft(new Set(own).size, label).toBe(own.length);
      for (const name of namesOf(century, gender, code)) expect.soft(own, label).not.toContain(name);
    });
  });

  it("стоят в своей стране и своём веке", () => {
    eachCell((century, code, gender, label) => {
      const own = texts(century, gender, code);
      for (const word of ["Lalla", "Dey", "Khedive", "Mirza"])
        expect.soft(own, label).not.toContain(word);
      if (code !== "JO")
        for (const word of ["Pasha", "Bey", "Hanim"]) expect.soft(own, label).not.toContain(word);
    });
    expect(texts("1800_1900", "male", "SD")).toContain("Omda");
    expect(texts("1800_1900", "male", "SA")).not.toContain("Omda");
    expect(texts("1800_1900", "male", "KW")).toContain("Nakhoda");
    expect(texts("1800_1900", "male", "JO")).not.toContain("Nakhoda");
    expect(texts("1800_1900", "male", "YE")).toContain("Imam");
    expect(texts("20th_century", "female", "SA")).toContain("Princess");
    expect(texts("20th_century", "female", "YE")).not.toContain("Princess");
  });

  it("титул печатается вместе с именем", () => {
    eachCell((century, code, gender, label) => {
      const own = texts(century, gender, code);
      for (const name of draw(century, gender, code, 15, true))
        expect(own.some((title) => name.startsWith(`${title} `)), `${label}: ${name}`).toBe(true);
    });
  });
});
