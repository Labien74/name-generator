import { exceptions } from "./chineseWords";
import { titles } from "./chineseTitles";
import type { RussianLanguage } from "./realistic";

/**
 * Китайские имена по Палладию: «Мао Цзэдун», фамилия первой. Пишутся правилом:
 * слог пиньиня складывается из начала и конца, словарь нужен только чужим словам.
 */
const INITIALS: Record<string, string> = {
  b: "б", p: "п", m: "м", f: "ф", d: "д", t: "т", n: "н", l: "л", g: "г", k: "к", h: "х",
  j: "цз", q: "ц", x: "с", zh: "чж", ch: "ч", sh: "ш", r: "ж", z: "цз", c: "ц", s: "с",
};
const FINALS: Record<string, string> = {
  a: "а", o: "о", e: "э", ai: "ай", ei: "эй", ao: "ао", ou: "оу", an: "ань", en: "энь",
  ang: "ан", eng: "эн", ong: "ун", i: "и", ia: "я", ie: "е", iao: "яо", iu: "ю", ian: "янь",
  in: "инь", iang: "ян", ing: "ин", iong: "юн", u: "у", ua: "уа", uo: "о", uai: "уай",
  ui: "уй", uan: "уань", un: "унь", uang: "уан",
};
/** После j, q, x буква `u` — это `ü`: `xu` — «сюй». */
const ROUNDED: Record<string, string> = { u: "юй", ue: "юэ", uan: "юань", un: "юнь" };
/** Слоги без начала и те, что пишутся не по частям: `hui` — «хуэй». */
const WHOLE: Record<string, string> = {
  hui: "хуэй", lü: "люй", lv: "люй", nü: "нюй", ai: "ай", an: "ань", ang: "ан", ao: "ао",
  ou: "оу", en: "энь", er: "эр", wa: "ва", wo: "во", wai: "вай", wei: "вэй", wan: "вань",
  wen: "вэнь", wang: "ван", weng: "вэн", wu: "у", ya: "я", ye: "е", yao: "яо", you: "ю",
  yan: "янь", yin: "инь", yang: "ян", ying: "ин", yong: "юн", yu: "юй", yue: "юэ",
  yuan: "юань", yun: "юнь", yi: "и",
};

function syllable(pinyin: string): string | undefined {
  if (Object.hasOwn(WHOLE, pinyin)) return WHOLE[pinyin];
  const [, initial, final] = /^([zcs]h|[bpmfdtnlgkhjqxrzcs])(.+)$/.exec(pinyin) ?? [];
  // Таких слогов в китайском нет: слово записано не пиньинем.
  if (!initial || /^(?:[gkh]i|(?:[zcs]h?|r)i.)/.test(pinyin)) return undefined;
  if (/[jqx]/.test(initial) && ROUNDED[final]) return INITIALS[initial] + ROUNDED[final];
  if (/^[zcs]$/.test(initial) && final === "i") return `${INITIALS[initial]}ы`;
  return Object.hasOwn(FINALS, final) ? INITIALS[initial] + FINALS[final] : undefined;
}

/** Слово делится на самые длинные слоги, с которых остаток ещё читается. */
function syllables(word: string): string[] | undefined {
  if (word === "") return [];
  for (let length = Math.min(6, word.length); length > 0; length--) {
    const head = syllable(word.slice(0, length));
    const tail = head && syllables(word.slice(length));
    if (tail) return [head, ...tail];
  }
}

/** `Xiaoping` — «Сяопин», `Dongan` — «Дунъань»: слоги «дун» и «ань» не сливаются. */
export function palladius(pinyin: string): string | undefined {
  // Знаки тона не нужны, а две точки над `ü` меняют чтение.
  const plain = pinyin.normalize("NFD").replace(/[̀́̄̌]/g, "").normalize("NFC");
  const word = syllables(plain.toLowerCase())?.reduce((start, next) =>
    start + (start.endsWith("н") && /^[аеиоуэюя]/.test(next) ? "ъ" : "") + next
  );
  return word && word[0].toUpperCase() + word.slice(1);
}

const spell = (latin: string) => exceptions.get(latin) ?? palladius(latin);

export const chineseTitle: RussianLanguage["title"] = (latin) => titles.get(latin);

export const chinese: RussianLanguage = {
  familyFirst: true,
  given: spell,
  surname: spell,
  byname: () => undefined,
  title: chineseTitle,
};
