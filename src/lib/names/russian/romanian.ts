import { eastern } from "./eastern";
import * as words from "./romanianWords";

export const romanian = eastern({ ...words, orthodox: true });
