import { eastern, EAST_PATRONYMICS, RUS_TITLES, SLAVIC } from "./eastern";
import * as words from "./russianWords";

export const russian = eastern({
  ...words,
  orthodox: true,
  shared: RUS_TITLES,
  feminine: [...SLAVIC, ...EAST_PATRONYMICS],
});
