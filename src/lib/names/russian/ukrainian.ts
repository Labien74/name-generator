import { eastern, EAST_PATRONYMICS, RUS_TITLES, SLAVIC } from "./eastern";
import * as words from "./ukrainianWords";

export const ukrainian = eastern({
  ...words,
  orthodox: true,
  shared: RUS_TITLES,
  feminine: [...SLAVIC, ...EAST_PATRONYMICS],
});
