import { dictionary } from "./compose";
import * as words from "./frenchWords";
import { romance } from "./romance";

export const french = romance({
  ...words,
  particles: dictionary("de=де, du=дю, le=ле, la=ла"),
});
