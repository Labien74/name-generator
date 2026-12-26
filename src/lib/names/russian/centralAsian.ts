import * as words from "./centralAsianWords";
import { SLAVIC, type FeminineRule } from "./eastern";
import { oriental } from "./oriental";

/** «Каримов» — «Каримова»; туркменское `Myradowa` читается так же. */
const TURKMEN: FeminineRule = [/([oe]w)a$/, ["$1"], [[/([оеё]в)$/, "$1а"]]];

export const centralAsian = oriental({ ...words, feminine: [...SLAVIC, TURKMEN] });
