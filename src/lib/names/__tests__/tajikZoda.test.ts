import { describe, it, expect } from "vitest";
import { tajikZodaForm, tajikModernSurnames } from "../datasets/tajikSurnames";
import { realisticSurnamesByCulture } from "../datasets/realisticSurnames";
import { realisticDataset } from "../datasets/realistic";
import { surnameGender } from "../datasets/surnameGender";
import { generateNames } from "../generateNames";

/**
 * Tajikistan is leaving the Russian endings behind, and the counted pool had
 * not caught up: of 59 surnames in the TJ fund, 57 end in -ov or -ev, because
 * Wikidata records the notable, and the notable there are the Soviet
 * generation. The present-day form is -zoda (Rahmon-zoda, "born of Rahmon"),
 * registered for newborns since the 2007 decree.
 *
 * The decision recorded in the ROADMAP and not to be reopened: the modern
 * form is DERIVED BY RULE AND ADDED ALONGSIDE, never substituted. The
 * 21st-century cell is everyone alive now, and the adults in it are still
 * Karimov — migrants in Russia above all, who keep the ending for the sake of
 * their papers. Replacing the fund would pretend the older generations are
 * not there.
 */
const NAMES = ["Rahim", "Jalil", "Karim", "Nazar"];

describe("the Tajik -zoda form", () => {
  it("derives the modern form and transliterates the stem", () => {
    // kh -> h and dzh -> j: the pool is spelled the Russian way (Rakhimov,
    // Dzhalilov), the modern form is spelled the Tajik way.
    expect(tajikZodaForm("Rakhimov", NAMES)).toBe("Rahimzoda");
    expect(tajikZodaForm("Dzhalilov", NAMES)).toBe("Jalilzoda");
    expect(tajikZodaForm("Karimov", NAMES)).toBe("Karimzoda");
    expect(tajikZodaForm("Nazarov", NAMES)).toBe("Nazarzoda");
  });

  it("only fires where the stem is a name the project already counts", () => {
    // The TJ fund carries Russian settlers too, and -zoda on a Russian stem
    // is a non-word. The test is not a hand-written stop list but the
    // project's own Central Asian and Middle Eastern given-name funds: -zoda
    // means "born of X", so X has to be a name.
    expect(tajikZodaForm("Panfilov", NAMES)).toBeUndefined();
    expect(tajikZodaForm("Matveyev", NAMES)).toBeUndefined();
    expect(tajikZodaForm("Sysoyev", NAMES)).toBeUndefined();
    // Nor from a surname that is not a Soviet one to begin with.
    expect(tajikZodaForm("Rahmonzoda", NAMES)).toBeUndefined();
    expect(tajikZodaForm("Frank", NAMES)).toBeUndefined();
  });

  it("does not truncate — Karimov never becomes Karim", () => {
    // The other live Tajik form is the bare stem: Rahmonov dropped his ending
    // in 2007 and became Rahmon. Deliberately not derived: out of Karimov,
    // Safarov and Nazarov it makes Karim, Safar and Nazar, which are given
    // names, and a surname pool full of given names reads as a bug.
    //
    // This used to be checked the short way round — no TJ surname may also be
    // a given name of the cell — and that proxy died in v0.21.0, when the
    // counted pool took the cell from 24 given names to 585 and Sultan turned
    // out to be both. Not a defect but the region's practice, which this
    // project already records for Kazakh: a father's given name becomes the
    // son's surname with no suffix at all, which is where Bolat, Ali and
    // Anvar come from in the counted surname pools.
    //
    // So the test says what it meant: no -ov or -ev surname in the pool has
    // its own bare stem sitting beside it.
    const tj = realisticSurnamesByCulture.central_asia.TJ ?? [];
    const pool = new Set(tj);
    for (const surname of tj) {
      const stem = surname.replace(/(ova|eva|ov|ev)$/, "");
      if (stem === surname) continue;
      expect(pool.has(stem), `${surname} -> ${stem}`).toBe(false);
    }
    // And the derived forms are -zoda, never a stem.
    for (const derived of tajikModernSurnames(tj)) {
      expect(derived.endsWith("zoda")).toBe(true);
    }
  });

  it("adds the modern form without taking the Soviet one away", () => {
    const tj = realisticSurnamesByCulture.central_asia.TJ ?? [];
    expect(tj).toContain("Rakhimov");
    expect(tj).toContain("Rahimzoda");
    expect(tj).toContain("Karimov");
    expect(tj).toContain("Karimzoda");
    // The count is the measurement: 23 of the 59 counted surnames have a stem
    // the funds know. Asking the rule again on the finished pool returns
    // nothing, which is the point — it adds each form once.
    expect(tj.filter((s) => s.endsWith("zoda")).length).toBeGreaterThanOrEqual(23);
    expect(tajikModernSurnames(tj)).toEqual([]);
  });

  it("gives the new form to both genders", () => {
    // -zoda carries no grammatical gender, unlike -ov/-ova. If the gender
    // index claimed it, half the country would lose it.
    const forms = (realisticSurnamesByCulture.central_asia.TJ ?? []).filter(
      (s) => s.endsWith("zoda")
    );
    expect(forms.length).toBeGreaterThan(0);
    for (const form of forms) {
      expect(surnameGender("TJ", form), form).toBeUndefined();
    }
  });

  it("drops the two labels in the Tajik female pool that are not names", () => {
    // Googoosh is the stage name of an Iranian singer; Anohito is not a name
    // at all. Both came in with the CC0 import, which is never edited in
    // place — the drop happens at load time, like the Nordic regrouping.
    const female = realisticDataset.central_asia_21st_century.female.map(
      (e) => e.name
    );
    expect(female).not.toContain("Googoosh");
    expect(female).not.toContain("Anohito");
    expect(female).toContain("Sumayah");
  });

  it("still generates Tajik names", () => {
    const names = generateNames({
      setting: "realistic",
      gender: "female",
      count: 20,
      region: "central_asia",
      century: "21st_century",
    });
    expect(names.length).toBe(20);
    for (const name of names) {
      expect(name.split(" ").length, name).toBeGreaterThanOrEqual(2);
    }
  });
});
