import { eastern, CZECH } from "./eastern";
import * as words from "./czechWords";

export const czech = eastern({ ...words, feminine: CZECH });
