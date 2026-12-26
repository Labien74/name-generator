import { eastern, LITHUANIAN } from "./eastern";
import * as words from "./lithuanianWords";

export const lithuanian = eastern({ ...words, feminine: LITHUANIAN });
