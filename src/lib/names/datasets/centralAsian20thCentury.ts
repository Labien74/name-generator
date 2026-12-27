import names from "../data-import/central-asian-20th-names.json";

/**
 * Soviet Central Asia by republic: people born 1900-1970, v1.0.2.
 *
 * The cell was one list under `SU`, and none of the five countries could
 * answer for the 20th century. The words are the same fund, sorted by the
 * people who carried them (citizenship or birthplace in the republic), plus
 * what the `SU` count had dropped — first of all women. A word stands in every
 * republic where it has a bearer: Marat is a Kazakh, a Kyrgyz and an Uzbek.
 *
 * Only the lists are bundled. The person behind each word lives in
 * data-import/central-asian-20th-evidence.json, which only the tests read.
 * Surnames are masculine; surnameGender.ts derives the feminine forms.
 */
export type CentralAsianRepublic = "KZ" | "KG" | "TJ" | "TM" | "UZ";

export const centralAsian20thByCountry: Record<
  "male" | "female" | "surnames",
  Record<CentralAsianRepublic, string[]>
> = names;
