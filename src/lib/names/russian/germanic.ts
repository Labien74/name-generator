import { romance, type RomanceWords } from "./romance";
import type { RussianLanguage } from "./realistic";

interface GermanicWords extends RomanceWords {
  /** «szoon=сзон»: чем кончается отчество. */
  patronymics?: Map<string, string>;
  /** Имена отцов в родительном падеже языка: `Sigurðs` + `son` движок отдаёт готовым словом. */
  fathers?: Map<string, string>;
}

/**
 * Север и немцы с нидерландцами. Имя, фамилия, место и титул собираются по тем
 * же правилам, что у романских языков; своё здесь — отчество одним словом.
 */
export function germanic(words: GermanicWords): RussianLanguage {
  const { patronymics = new Map<string, string>(), fathers } = words;
  const base = romance(words);
  const endingOf = (latin: string) => [...patronymics].find(([ending]) => latin.endsWith(ending));

  return {
    ...base,

    surname: (latin, culture, bearer) => {
      const known = base.surname(latin, culture, bearer);
      const [ending, russian] = (!known && endingOf(latin)) || [];
      const father = ending && fathers?.get(latin.slice(0, -ending.length));
      return known ?? (father && father + russian);
    },

    byname: (rule, pair, culture, bearer) => {
      if (rule !== "patronymic") return base.byname(rule, pair, culture, bearer);
      const [first, latin] = pair;
      const father = base.given(first, culture, "m");
      // `Hans` + `sen` — «Hansen»: общую «s» движок слил, по-русски она тоже одна.
      const merged = [...patronymics].find(([ending]) => latin === first + ending.slice(1));
      const [, russian] = merged ?? endingOf(latin) ?? [];
      return father && russian && father + russian.slice(merged ? 1 : 0);
    },
  };
}
