import { chineseTitle } from "./chinese";
import type { RussianLanguage } from "./realistic";
import { given, surnames } from "./taiwaneseWords";

/** Тайвань: слова записаны по Уэйду — Джайлзу, а по-русски те же, что в Китае. */
export const taiwanese: RussianLanguage = {
  familyFirst: true,
  given: (latin) => given.get(latin),
  surname: (latin) => surnames.get(latin),
  byname: () => undefined,
  title: chineseTitle,
};
