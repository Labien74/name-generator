import { describe, expect, it } from "vitest";
import type { Gender } from "../types";
import { realisticDataset } from "../datasets/realistic";
import { realisticSurnamesByCulture } from "../datasets/realisticSurnames";
import { feminineForms, surnameGender } from "../datasets/surnameGender";
import {
  COMMUNITY_SHARE,
  isCommunityName,
  isCommunitySurname,
} from "../datasets/communities";

/**
 * Русские, украинцы, немцы и корейцы Средней Азии вместе — не больше 30%
 * имён и фамилий страны. До v0.44.0 русских мужских имён у Казахстана было
 * 52%, у Киргизии 64%.
 */
const COUNTRIES = ["KG", "KZ", "TJ", "TM", "UZ"];
const GENDERS: Gender[] = ["male", "female"];

const namesOf = (gender: Gender, country: string) =>
  realisticDataset.central_asia_21st_century[gender]
    .filter((entry) => entry.culture === country)
    .map((entry) => entry.name);

describe("чужие общины в Средней Азии", () => {
  it("различает своё и чужое", () => {
    for (const country of COUNTRIES) {
      expect(isCommunityName(country, "Sergey")).toBe(true);
      expect(isCommunityName(country, "Svetlana")).toBe(true);
      expect(isCommunityName(country, "Ruslan")).toBe(false);
      expect(isCommunityName(country, "Dinara")).toBe(false);
      expect(isCommunitySurname(country, "Shevchenko")).toBe(true);
      expect(isCommunitySurname(country, "Kim")).toBe(true);
      expect(isCommunitySurname(country, "Karimov")).toBe(false);
    }
  });

  it("не больше 30% имён, и местных имён хватает на стол", () => {
    for (const gender of GENDERS)
      for (const country of COUNTRIES) {
        const names = namesOf(gender, country);
        const foreign = names.filter((name) => isCommunityName(country, name));
        expect(
          foreign.length / names.length,
          `${country} ${gender}`
        ).toBeLessThanOrEqual(COMMUNITY_SHARE);
        expect(
          names.length - foreign.length,
          `${country} ${gender}`
        ).toBeGreaterThanOrEqual(55);
      }
  });

  it("не больше 30% фамилий, у мужчин и у женщин", () => {
    for (const country of COUNTRIES) {
      const pool = realisticSurnamesByCulture.central_asia[country];
      const source = new Map(
        pool.flatMap((s) => feminineForms(country, s).map((f) => [f, s] as const))
      );
      for (const other of ["female", "male"]) {
        const fitting = pool.filter((s) => surnameGender(country, s) !== other);
        const foreign = fitting.filter((s) =>
          isCommunitySurname(country, source.get(s) ?? s)
        );
        expect(
          foreign.length / fitting.length,
          `${country}, кроме ${other}`
        ).toBeLessThanOrEqual(COMMUNITY_SHARE);
        expect(fitting.length, country).toBeGreaterThanOrEqual(40);
      }
    }
  });

  it("нет имён, записанных не тому полу, и слов, которые не имена", () => {
    expect(namesOf("female", "UZ")).not.toContain("Alisher");
    expect(namesOf("male", "KZ")).not.toContain("Aigerim");
    for (const word of ["hope", "fadil", "Arutyunyan"])
      expect(namesOf("male", "UZ")).not.toContain(word);
    expect(namesOf("male", "TJ")).not.toContain("Jusuf");
  });

  it("туркменке достаются туркменские имена, таджичке таджикские", () => {
    expect(namesOf("female", "TM")).toEqual(
      expect.arrayContaining(["Jeren", "Maral", "Ogulgerek"])
    );
    expect(namesOf("female", "TJ")).toEqual(
      expect.arrayContaining(["Nigina", "Munira", "Farzona"])
    );
    expect(namesOf("male", "KG")).toEqual(
      expect.arrayContaining(["Mirlan", "Kanybek"])
    );
  });
});
