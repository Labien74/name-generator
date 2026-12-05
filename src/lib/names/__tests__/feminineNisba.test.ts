import { describe, it, expect } from "vitest";
import { surnameGender, feminineForm } from "../datasets/surnameGender";
import { realisticPeriodSurnames } from "../datasets/realisticPeriodSurnames";
import { generateNames } from "../generateNames";
import type { RealisticPeriod } from "../types";

/**
 * The Arabic nisba inflects: a man of Damascus is al-Dimashqi, a woman
 * al-Dimashqiyya. The pools store the masculine form, as the labels write it,
 * so every woman in the four pre-modern Middle Eastern cells was carrying a
 * man's nisba.
 *
 * What decides whether a nisba inflects is not the region but the article.
 * `al-` is Arabic, and in Arabic the nisba agrees; a bare Bukhari or Bursali
 * is being written in Persian or Turkish, where it does not. The pools divide
 * on that line without a remainder: 100% articled in all four Middle Eastern
 * bands and in Central Asia 600-1100, 0% in the Ottoman pools and in Central
 * Asia after 1100.
 */
const ARABIC_CELLS: RealisticPeriod[] = [
  "mena_600_1100",
  "mena_1100_1300",
  "mena_1300_1550",
  "mena_1550_1800",
];

const lastWord = (name: string) => name.split(" ").slice(-1)[0];

describe("the feminine nisba", () => {
  it("inflects an articled nisba and leaves a bare one alone", () => {
    expect(surnameGender("arabic", "al-Dimashqi")).toBe("male");
    expect(feminineForm("arabic", "al-Dimashqi")).toBe("al-Dimashqiyya");
    expect(feminineForm("arabic", "al-Bukhari")).toBe("al-Bukhariyya");

    // Bare: Persian and Turkish write the nisba without the article and do
    // not inflect it. Bukhari and Bursali fit anybody.
    expect(surnameGender("arabic", "Bukhari")).toBeUndefined();
    expect(surnameGender("arabic", "Bursali")).toBeUndefined();

    // Already feminine, and left where it is.
    expect(surnameGender("arabic", "al-Maqdisiyya")).toBe("female");
  });

  it("leaves the epithets that are not nisbas invariant", () => {
    // al-Attar the druggist, al-Sadiq the truthful, al-Kabir the elder. These
    // inflect too in Arabic, but not by this rule — and the rule that would
    // catch them is not "ends in -i".
    for (const word of ["al-Attar", "al-Sadiq", "al-Kabir", "al-Abidin"]) {
      expect(surnameGender("arabic", word), word).toBeUndefined();
    }
  });

  it("puts the feminine form in every Arabic pool", () => {
    let derived = 0;
    for (const period of ARABIC_CELLS) {
      const pool = realisticPeriodSurnames[period]?.mena ?? [];
      const feminine = pool.filter((word) => word.endsWith("iyya"));
      expect(feminine.length, period).toBeGreaterThan(50);
      derived += feminine.length;
    }
    // Measured: 173 + 88 + 78 + 99 articled nisbas across the four bands.
    expect(derived).toBeGreaterThanOrEqual(400);

    // Central Asia 600-1100 is written in Arabic too — al-Bukhari, al-Balkhi,
    // al-Samarqandi — and 32 of its nisbas are the very same words.
    const early = realisticPeriodSurnames.central_asia_600_1100?.central_asia ?? [];
    expect(early.filter((w) => w.endsWith("iyya")).length).toBeGreaterThan(50);
  });

  it("leaves Persian and Turkish pools untouched", () => {
    // After the Samanids the nisba is written in Persian, bare. The Ottoman
    // pool is Turkish throughout. Neither inflects, and neither gains a form.
    for (const pool of [
      realisticPeriodSurnames.central_asia_1100_1300?.central_asia,
      realisticPeriodSurnames.central_asia_1300_1550?.central_asia,
      realisticPeriodSurnames.central_asia_1550_1800?.central_asia,
      realisticPeriodSurnames.mena_1300_1550?.ottoman,
      realisticPeriodSurnames.mena_1550_1800?.ottoman,
    ]) {
      expect(pool?.some((w) => w.endsWith("iyya"))).toBe(false);
    }
  });

  it("never gives a woman a man's nisba, nor a man a woman's", () => {
    for (const period of [...ARABIC_CELLS, "central_asia_600_1100" as RealisticPeriod]) {
      const [region, ...rest] = period.split("_");
      const century = period.startsWith("central_asia")
        ? "600_1100"
        : rest.join("_");
      void region;

      const women = generateNames({
        setting: "realistic",
        gender: "female",
        count: 80,
        region: period.startsWith("central_asia") ? "central_asia" : "mena",
        century: century as never,
      });
      // Only where the second element is a nisba. A nasab carries the
      // father's name, and a father can be Abd al-Hadi or Abd al-Ali, so
      // "Buthaina bint Abd al-Hadi" ends in something nisba-shaped while
      // containing no nisba at all. Checking every name made this test fail
      // about one run in six, on whether that father was drawn.
      for (const name of women.filter((n) => !n.includes(" bint "))) {
        expect(/^al-.*i$/.test(lastWord(name)), `${period}: ${name}`).toBe(false);
      }

      const men = generateNames({
        setting: "realistic",
        gender: "male",
        count: 80,
        region: period.startsWith("central_asia") ? "central_asia" : "mena",
        century: century as never,
      });
      for (const name of men.filter((n) => !n.includes(" ibn "))) {
        expect(lastWord(name).endsWith("iyya"), `${period}: ${name}`).toBe(false);
      }
    }
  });
});
