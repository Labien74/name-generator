import { titles } from "./africanTitles";
import { dictionary } from "./compose";
import type { RussianLanguage } from "./realistic";
import { romance, type RomanceWords } from "./romance";

/**
 * Общие правила Африки южнее Сахары: имя и фамилия собираются из кусков, как у
 * романских языков («Овусу-Дартей»), титулы одни на всех. Словарь у каждой записи
 * латиницей свой: французской, английской, южной и эфиопской.
 */
export const african = (words: Pick<RomanceWords, "given" | "surnames">): RussianLanguage =>
  romance({ ...words, places: new Map(), titles, particles: dictionary("") });
