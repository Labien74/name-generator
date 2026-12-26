import { titles } from "./indianTitles";
import * as words from "./indianWords";
import { oriental } from "./oriental";
import type { RussianLanguage } from "./realistic";

/** Индия и соседи. Имена из нескольких слов собирает тот же разбор, что у арабских. */
export const indian: RussianLanguage = {
  ...oriental(words),
  title: (latin) => titles.get(latin),
};
