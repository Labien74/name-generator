import { agree, dictionary } from "./compose";
import type { RussianLanguage } from "./realistic";

type Words = Map<string, string>;

/** Титулы, которые во Франции, Испании, Италии и Португалии значат не то, что в Англии. */
export const ROMANCE_TITLES = dictionary("Constable=Полицейский, Burgher=Горожанин/Горожанка");
/** До 1800 года коннетабль командовал войском, а не стоял на посту. */
const CONSTABLE_BEFORE_POLICE = "Коннетабль";

/** У этих народов место стоит после «из»: их частицы по-русски непонятны. */
const FROM = new Set(["frankish", "aztec", "inca"]);

export interface RomanceWords {
  given: Words;
  /** Написание, которое у культуры своё: ищется первым. */
  givenByCulture?: Record<string, Words>;
  surnames: Words;
  places: Words;
  /** Описательные прозвища языка. Нет слова — оно ищется среди общих. */
  trades?: Words;
  titles: Words;
  /** «de=де»: частицы имён, фамилий и мест, строчными. */
  particles: Words;
  /** Какую форму брать из «Карлуш|Карлос»: левую или правую. Без черты форма одна. */
  variant?: (culture: string) => 0 | 1;
}

/**
 * Составное имя или фамилия по кускам: в словаре лежат «Мария» и «Хосе», а не
 * каждое их сочетание. Имя, которое целиком пишется иначе, — отдельная запись, и
 * она важнее кусков. Частица сохраняет свою букву: «де Кастро», но «Де Лука».
 */
function spell(
  latin: string,
  find: (word: string) => string | undefined,
  particleOf: (word: string) => string | undefined
): string | undefined {
  const whole = find(latin);
  if (whole) return whole;
  const pieces = latin.split(/([ -])/);
  if (pieces.length === 1) return undefined;
  const spelled = pieces.map((piece, index) => {
    if (index % 2 === 1) return piece;
    const found = find(piece);
    if (found) return found;
    const particle = particleOf(piece.toLowerCase());
    return particle && piece !== piece.toLowerCase()
      ? particle[0].toUpperCase() + particle.slice(1)
      : particle;
  });
  return spelled.every(Boolean) ? spelled.join("") : undefined;
}

/** Общие правила четырёх романских языков; различаются у них словари и частицы. */
export function romance(words: RomanceWords): RussianLanguage {
  const form = (word: string | undefined, culture: string, bearer: "m" | "f") => {
    const variants = word?.split("|");
    const own = variants?.[variants.length > 1 ? (words.variant?.(culture) ?? 0) : 0];
    const [masculine, feminine] = own?.split("/") ?? [];
    return bearer === "f" ? (feminine ?? masculine) : masculine;
  };
  const givenWord = (word: string, culture: string) =>
    words.givenByCulture?.[culture]?.get(word) ?? words.given.get(word);

  const particleOf = (culture: string) => (word: string) =>
    form(words.particles.get(word), culture, "m");

  const given: RussianLanguage["given"] = (latin, culture, bearer) =>
    spell(latin, (word) => form(givenWord(word, culture), culture, bearer), particleOf(culture));

  return {
    given,

    surname: (latin, culture, bearer) =>
      spell(
        latin,
        (word) => form(words.surnames.get(word) ?? words.given.get(word), culture, bearer),
        particleOf(culture)
      ),

    byname: (rule, [first, second], culture, bearer) => {
      if (rule === "patronymic") {
        // «di Pietro»: имя отца после частицы не склоняется.
        const particle = particleOf(culture)(second.slice(0, -first.length).trim());
        const father = given(first, culture, "m");
        return particle && father && `${particle} ${father}`;
      }
      if (rule === "toponymic") {
        const place = words.places.get(second);
        const particle = FROM.has(culture) ? "из" : particleOf(culture)(first);
        return place && particle && `${particle} ${place}`;
      }
      const word = words.trades?.get(second);
      return word && agree(word, bearer);
    },

    title: (latin, modern) =>
      words.titles.get(latin) ??
      (latin === "Constable" && !modern ? CONSTABLE_BEFORE_POLICE : ROMANCE_TITLES.get(latin)),
  };
}
