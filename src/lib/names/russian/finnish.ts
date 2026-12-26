import { dictionary } from "./compose";
import * as words from "./finnishWords";
import { germanic } from "./germanic";

export const finnish = germanic({
  ...words,
  particles: dictionary("of=из, af=аф, von=фон"),
  patronymics: dictionary("poika=пойка, tytär=тютяр"),
});
