/**
 * Пиньинь в запись, принятую на Тайване: `Zhiming` — `Chih-ming`. Это
 * Уэйд — Джайлз без апострофов, слоги через дефис, второй со строчной буквы.
 * Так подписаны сами тайваньцы: 1248 мужчин, рождённых на острове в 1900–1969
 * годах, несут имя с дефисом. Апостроф (`Ch'en`) в паспортах не пишут.
 *
 * Нужно для одного: имена 1550–1800 годов у Тайваня общие с Китаем, а китайский
 * список хранится на пиньине.
 */
const SYLLABLE =
  /^(?:(zh|ch|sh|[bpmfdtnlgkhjqxrzcsyw])(iang|iong|uang|ang|eng|ing|ong|ian|iao|uai|uan|ai|ei|ao|ou|an|en|in|un|ia|ie|iu|ua|ui|uo|ue|a|o|e|i|u)|(ang|eng|ai|ei|ao|ou|an|en|er|a|o|e))$/;

const INITIALS: Record<string, string> = {
  b: "p", d: "t", g: "k", j: "ch", q: "ch", x: "hs", zh: "ch", r: "j", z: "ts", c: "ts",
};

const WHOLE: Record<string, string> = {
  zhi: "chih", chi: "chih", shi: "shih", ri: "jih", zi: "tzu", ci: "tzu", si: "szu",
  ge: "ko", ke: "ko", he: "ho", er: "erh", ye: "yeh", yan: "yen", you: "yu", yong: "yung",
  yue: "yueh", guo: "kuo", kuo: "kuo", huo: "huo", shuo: "shuo", gui: "kuei", kui: "kuei",
};

const FINALS: Record<string, string> = {
  ong: "ung", iong: "iung", ian: "ien", ie: "ieh", ue: "ueh", uo: "o",
};

function syllablesOf(word: string): string[] | undefined {
  if (word === "") return [];
  for (let length = Math.min(6, word.length); length > 0; length--) {
    const head = word.slice(0, length);
    if (!SYLLABLE.test(head)) continue;
    const rest = syllablesOf(word.slice(length));
    if (rest) return [head, ...rest];
  }
  return undefined;
}

function syllable(pinyin: string): string {
  if (WHOLE[pinyin]) return WHOLE[pinyin];
  const [, initial = "", inner, bare] = SYLLABLE.exec(pinyin)!;
  const final = inner ?? bare;
  return `${INITIALS[initial] ?? initial}${FINALS[final] ?? final}`;
}

/** undefined — слово не раскладывается на слоги пиньиня. */
export function wadeGiles(pinyin: string): string | undefined {
  const parts = syllablesOf(pinyin.toLowerCase())?.map(syllable);
  if (!parts?.length) return undefined;
  const joined = parts.join("-");
  return joined[0].toUpperCase() + joined.slice(1);
}
