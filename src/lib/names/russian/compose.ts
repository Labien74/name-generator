/** Грамматический род русского слова или его множественное число. */
export type Form = "m" | "f" | "n" | "pl";

/**
 * «Rowan=Роуэн, Van Tahl=Ван Таль»: словарь строкой короче и легче объекта.
 * Слово, записанное дважды, — ошибка: второе молча затёрло бы первое.
 */
export function dictionary(text: string): Map<string, string> {
  const entries = new Map<string, string>();
  for (const line of text.split(/[,\n]/)) {
    const [latin, russian] = line.trim().split("=");
    if (!latin) continue;
    if (!russian || entries.has(latin)) throw new Error(`Bad dictionary entry: ${line}`);
    entries.set(latin, russian);
  }
  return entries;
}

const VOWEL = /[аеёиоуыэюя]/i;
const isVowel = (letter: string) => VOWEL.test(letter);

/**
 * Склейка русских частей слова. Латинские части складываются как есть, а
 * русским нужны правила на стыке:
 *
 * - после гласной пишется «э», а не «е»: `Mira` + `eth` — «Мираэт»;
 * - одинаковые гласные сливаются: `Soli` + `ith` — «Солит»;
 * - мягкий знак перед гласной и второй «л» уходит: `Ael` + `ara` — «Аэлара»;
 * - удвоенная согласная не стоит рядом с третьей: `Fenn` + `wick` — «Фенвик».
 */
export function joinRussian(start: string, end: string): string {
  let left = start;
  let right = end;
  if (left.endsWith("ь") && (isVowel(right[0]) || right[0] === "л")) left = left.slice(0, -1);
  const last = left.at(-1)!.toLowerCase();
  if (isVowel(last)) {
    if (right[0] === "е") right = `э${right.slice(1)}`;
    if (last === right[0]) right = right.slice(1);
    return left + right;
  }
  if (isVowel(right[0])) return left + right;
  const before = left.at(-2)?.toLowerCase();
  if (before === last) return left.slice(0, -1) + right;
  // «Альд» + «дун»: перед удвоением уже стоит согласная.
  if (last === right[0] && before && !isVowel(before)) return left + right.slice(1);
  return left + right;
}

/** Прилагательное в нужном роде по мужской форме; остальные слова не трогает. */
function adjective(word: string, form: Form): string {
  if (form === "m") return word;
  if (word.endsWith("ся")) return `${adjective(word.slice(0, -2), form)}ся`;
  const [, stem, ending] = /^(.+)(ый|ий|ой)$/.exec(word) ?? [];
  if (!stem) return word;
  const last = stem.at(-1)!;
  if (ending === "ий" && last === "н") return stem + { f: "яя", n: "ее", pl: "ие" }[form];
  const hissing = /[жшщч]/.test(last);
  return (
    stem +
    {
      f: "ая",
      n: hissing && ending === "ий" ? "ее" : "ое",
      pl: hissing || /[гкх]/.test(last) ? "ие" : "ые",
    }[form]
  );
}

/**
 * «Рыжий» — «Рыжая». Слово, которое по правилу не меняется, пишется парой:
 * «Завоеватель/Завоевательница». Фразу из нескольких слов правило не трогает:
 * в «Боевом Маге» прилагательное согласовано с магом, а не с носителем.
 */
export function agree(phrase: string, form: Form): string {
  const [masculine, feminine] = phrase.split("/");
  if (feminine) return form === "f" ? feminine : masculine;
  return masculine.includes(" ") ? masculine : adjective(masculine, form);
}

/** Мужское имя в родительном падеже: «сын Уильяма». Хью и Джеффри не меняются. */
export function genitive(name: string): string {
  const last = name.at(-1)!;
  const stem = name.slice(0, -1);
  if (last === "а") return stem + (/[гкхжшчщ]$/.test(stem) ? "и" : "ы");
  if (last === "я") return `${stem}и`;
  if (last === "й" || last === "ь") return `${stem}я`;
  return isVowel(last) ? name : `${name}а`;
}
