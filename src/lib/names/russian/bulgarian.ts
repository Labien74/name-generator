import { eastern, SLAVIC } from "./eastern";
import * as words from "./bulgarianWords";

export const bulgarian = eastern({ ...words, orthodox: true, feminine: SLAVIC });
