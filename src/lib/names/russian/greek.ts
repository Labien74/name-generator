import { eastern, GREEK } from "./eastern";
import * as words from "./greekWords";

const BYZANTINE = new Set(["byzantium", "anatolia_greek"]);

/** Слева от черты Византия и греки Анатолии, справа новые Греция и Кипр. */
export const greek = eastern({
  ...words,
  orthodox: true,
  feminine: GREEK,
  variant: (culture) => (BYZANTINE.has(culture) ? 0 : 1),
});
