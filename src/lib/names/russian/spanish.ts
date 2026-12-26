import { dictionary } from "./compose";
import { romance } from "./romance";
import * as words from "./spanishWords";

export const spanish = romance({
  ...words,
  givenByCulture: { aztec: words.indigenous, inca: words.indigenous },
  particles: dictionary("de=де, del=дель, la=ла, las=лас, los=лос"),
});
