import { dictionary } from "./compose";
import * as words from "./italianWords";
import { romance } from "./romance";

export const italian = romance({
  ...words,
  particles: dictionary("de=де, di=ди, da=да, della=делла"),
});
