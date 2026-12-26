import { eastern, GREEK } from "./eastern";
import * as words from "./greekWords";

/** Слева от черты Византия, справа новые Греция и Кипр. */
export const greek = eastern({
  ...words,
  orthodox: true,
  feminine: GREEK,
  variant: (culture) => (culture === "byzantium" ? 0 : 1),
});
