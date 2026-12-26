import { dictionary } from "./compose";
import * as words from "./germanWords";
import { germanic } from "./germanic";

export const german = germanic({
  ...words,
  particles: dictionary("von=фон, zu=цу, der=дер, de=де, la=ла"),
});
