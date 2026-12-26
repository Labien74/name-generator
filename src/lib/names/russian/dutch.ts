import { dictionary } from "./compose";
import * as words from "./dutchWords";
import { germanic } from "./germanic";

export const dutch = germanic({
  ...words,
  particles: dictionary("van=ван, de=де, den=ден, der=дер, ten=тен"),
  patronymics: dictionary("szoon=сзон, sdochter=сдохтер"),
});
