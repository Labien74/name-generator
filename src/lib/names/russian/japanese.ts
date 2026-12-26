import { dictionary } from "./compose";
import { titles } from "./japaneseTitles";
import type { RussianLanguage } from "./realistic";

/**
 * Японские имена по Поливанову: «Синдзи», «Тиба», «Ёсико». Пишутся правилом, а
 * не словарём: у японского слога одно чтение, и новое имя словаря не требует.
 * Долгота не передаётся: `Gorō` — «Горо».
 */
const VOWELS: Record<string, string> = { a: "а", i: "и", u: "у", e: "э", o: "о" };
/** После мягкой согласной: `kyo` — «кё», `sha` — «ся», `ju` — «дзю». */
const SOFT: Record<string, string> = { a: "я", i: "и", u: "ю", e: "э", o: "ё" };
const CONSONANTS: Record<string, string> = {
  k: "к", g: "г", s: "с", z: "дз", t: "т", d: "д", n: "н", h: "х", b: "б", p: "п", m: "м",
  r: "р", w: "в", f: "ф", ts: "ц", sh: "с", ch: "т", j: "дз",
};
const SYLLABLE = /^(sh|ch|ts|j|[kgsztdnhbpmrwf])?(y)?([aiueoāīūēō])/;
const LONG: Record<string, string> = { ā: "a", ī: "i", ū: "u", ē: "e", ō: "o" };

/**
 * Где границу слогов по латинице не видно или имя не японское. «Аи», «Маи» и
 * «Эи» пишутся с «и», чтобы не выходили русские «ай», «май» и «эй».
 */
const exceptions = dictionary(`
  Baien=Байэн, Shunei=Сюнъэй, Umakai=Умакаи, Ushikai=Усикаи
  Ai=Аи, Mai=Маи, Maika=Маика, Ei=Эи
  Honinbo=Хонъимбо, Reizei=Рэйдзэй, Rai=Рай, Kugai=Кугай, Fūgai=Фугай, Teisai=Тэйсай
  Adams=Адамс, James=Джеймс, Mancio=Мансио, Buyeo=Пуё, Seongwang=Сонван
  Xuanjian=Сюаньцзянь
`);

function polivanov(latin: string, family: boolean): string | undefined {
  // Числительное «ити» — отдельный слог: `Junichi` — «Дзюнъити».
  let rest = latin.toLowerCase().replace(/n(?=ichi$)/, "n'");
  let russian = "";
  let before = "";
  while (rest) {
    // «Н» в конце слога: перед б, п, м — «м», перед гласной — с твёрдым знаком.
    const nasal = /^[nm](?=['bpmkgsztdnhrwjfc]|$)'?/.exec(rest)?.[0];
    if (nasal) {
      rest = rest.slice(nasal.length);
      russian += nasal.endsWith("'") ? "нъ" : /^[bpm]/.test(rest) ? "м" : "н";
      before = "";
      continue;
    }
    if (/^([kstp])\1/.test(rest)) {
      russian += CONSONANTS[rest[0]];
      rest = rest.slice(1);
      continue;
    }
    const [syllable, consonant, y, sound] = SYLLABLE.exec(rest) ?? /^()(y)([auoūō])/.exec(rest) ?? [];
    if (!syllable) return undefined;
    rest = rest.slice(syllable.length);
    const vowel = LONG[sound] ?? sound;
    const soft = y || consonant === "sh" || consonant === "ch" || consonant === "j";
    // «Дайго», «Кэйдзи», но «Наоиэ», «Коити» и фамилии «Араи», «Накаи».
    const short =
      syllable === "i" && /[ae]/.test(before) && (rest ? /^(?:i|[^aeuoūō])/.test(rest) : !family);
    russian += (consonant ? CONSONANTS[consonant] : "") + (short ? "й" : (soft ? SOFT : VOWELS)[vowel]);
    before = short ? "" : sound;
  }
  return russian && russian[0].toUpperCase() + russian.slice(1);
}

const spell = (latin: string, family: boolean) => exceptions.get(latin) ?? polivanov(latin, family);

export const japanese: RussianLanguage = {
  given: (latin) => spell(latin, false),
  surname: (latin) => spell(latin, true),
  byname: () => undefined,
  title: (latin) => titles.get(latin),
};
export { exceptions };
