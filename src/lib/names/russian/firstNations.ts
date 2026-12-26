import { dictionary } from "./compose";
import * as words from "./firstNationsWords";
import { romance } from "./romance";

/** Алгонкины и ирокезы: имя и народ, «Текумсе из Шауни». */
export const firstNations = romance({
  ...words,
  surnames: new Map(),
  particles: dictionary("of the=из"),
});
