import { dictionary } from "./compose";
import * as words from "./portugueseWords";
import { romance } from "./romance";

export const portuguese = romance({
  ...words,
  particles: dictionary("de=де, da=да, do=ду, dos=душ|дос, das=даш|дас, e=э"),
  variant: (culture) => (culture === "PT" ? 0 : 1),
});
