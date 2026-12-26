import { dictionary } from "./compose";
import { germanic } from "./germanic";
import * as words from "./nordicWords";

const DANISH = new Set(["DK", "denmark"]);

export const nordic = germanic({
  ...words,
  particles: dictionary("of=из, af=аф, von=фон, de=де, la=ла"),
  patronymics: dictionary(
    "sson=ссон, sen=сен, søn=сён, sdatter=сдаттер, sdotter=сдоттер"
  ),
  variant: (culture) => (DANISH.has(culture) ? 0 : 1),
});
