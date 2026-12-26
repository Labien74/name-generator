import type { NameParts } from "../types";
import { agree, genitive } from "./compose";
import {
  gaelicEpithets,
  given,
  givenByCulture,
  places,
  surnames,
  trades,
} from "./englishWords";
import type { RussianLanguage } from "./realistic";

const PARTICLES: Record<string, string> = { of: "из", de: "де" };
const GAELIC: Record<string, string> = { mac: "мак", ua: "уа", ingen: "инген" };

function givenName(latin: string, culture: string): string | undefined {
  return givenByCulture[culture]?.get(latin) ?? given.get(latin);
}

/**
 * «son of» переводится, и имя отца стоит в родительном падеже. Нормандское
 * `fitz` пишется с заглавной через дефис, гэльские частицы — строчными, а имя
 * отца при них не меняется: так пишут в русских книгах по истории Ирландии.
 */
function patronymic(father: string, latin: string, name: string): string | undefined {
  const particle = latin.slice(0, -father.length).trim();
  if (particle === "son of") return `сын ${genitive(name)}`;
  if (particle === "daughter of") return `дочь ${genitive(name)}`;
  if (particle === "fitz") return `Фиц-${name}`;
  return Object.hasOwn(GAELIC, particle) ? `${GAELIC[particle]} ${name}` : undefined;
}

export const english: RussianLanguage = {
  given: (latin, culture, bearer) => {
    const [masculine, feminine] = givenName(latin, culture)?.split("/") ?? [];
    return bearer === "f" ? (feminine ?? masculine) : masculine;
  },

  surname: (latin) => surnames.get(latin) ?? given.get(latin),

  byname: (rule: NameParts["rule"], [first, second], culture, bearer) => {
    if (rule === "patronymic") {
      const father = givenName(first, culture);
      return father && patronymic(first, second, father);
    }
    if (rule === "toponymic") {
      const place = places.get(second);
      return place && Object.hasOwn(PARTICLES, first) ? `${PARTICLES[first]} ${place}` : undefined;
    }
    const own = culture === "gaelic" ? gaelicEpithets : trades;
    const word = own.get(second);
    return word && agree(word, bearer);
  },
};
