import { eastern, SHORT_PATRONYMICS } from "./eastern";
import * as words from "./southSlavicWords";

/** Сербы, хорваты и словенцы. */
export const southSlavic = eastern({ ...words, feminine: SHORT_PATRONYMICS });
