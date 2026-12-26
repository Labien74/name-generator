import { romance } from "./romance";
import * as words from "./malteseWords";

/** Мальтийский — язык семитский, но своих правил сборки здесь нет: только слова. */
export const maltese = romance({ ...words, places: new Map(), particles: new Map() });
