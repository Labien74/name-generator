import { dictionary } from "./compose";
import { germanic } from "./germanic";
import * as words from "./icelandicWords";

export const icelandic = germanic({
  ...words,
  particles: dictionary("of=из"),
  patronymics: dictionary("son=сон, dóttir=доттир"),
  variant: (culture) => (culture === "iceland" ? 0 : 1),
});
