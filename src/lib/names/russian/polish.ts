import { eastern, POLISH } from "./eastern";
import * as words from "./polishWords";

export const polish = eastern({ ...words, feminine: POLISH });
