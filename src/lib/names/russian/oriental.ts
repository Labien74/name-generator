import { dictionary } from "./compose";
import type { FeminineRule } from "./eastern";
import { titles } from "./orientalTitles";
import type { RussianLanguage } from "./realistic";

/**
 * Арабские, персидские, тюркские и ивритские имена. В словарях лежат слова без
 * артикля и без женского рода: «Рахман», а не «Абд ар-Рахман», «Каримов», а не
 * «Каримова». Имя собирается отсюда по правилам арабского письма.
 */
interface OrientalWords {
  given: Map<string, string>;
  /** Только то, чего нет среди личных имён или что фамилией пишется иначе. */
  surnames: Map<string, string>;
  feminine?: readonly FeminineRule[];
}

/** «Сын» и «дочь»; имя отца после них не склоняется. */
const CHILD_OF = dictionary("ibn=ибн, bint=бинт, bin=бин, ben=бен, bat=бат, Bin=бин, Ibn=Ибн, Ben=Бен");
const ARTICLE = /^(?:[ae]l|a[dzs]|ash|e[st])[- ](?=.)/i;
/** `Al Khalifa` — «род Халифа»: здесь `Al` не артикль и пишется отдельно. */
const HOUSE = /^Al (?=.)/;
/** «Служитель»: в этих записях артикль уже внутри, и по-русски он пишется через дефис. */
const SERVANT = /^Abd[ue]l[ -](?=.)/;

/** «Аль» перед т, д, р, з, с, ш и н сливается с ними: «ар-Рахман», но «аль-Джазири». */
function withArticle(word: string): string {
  const letter = /^(?:[ТРЗСШН]|Д(?!ж))/.exec(word)?.[0].toLowerCase();
  return `а${letter ?? "ль"}-${word}`;
}

type Find = (word: string) => string | undefined;

function spell(latin: string, find: Find): string | undefined {
  const whole = find(latin);
  if (whole) return whole;
  const rest = (prefix: RegExp) => spell(latin.replace(prefix, ""), find);
  if (HOUSE.test(latin)) {
    const house = rest(HOUSE);
    return house && `Аль ${house}`;
  }
  if (SERVANT.test(latin)) {
    const master = rest(SERVANT);
    return master && `${latin.startsWith("Abdul") ? "Абдул" : "Абдель"}-${master}`;
  }
  if (ARTICLE.test(latin)) {
    const word = rest(ARTICLE);
    return word && withArticle(word);
  }
  // `al-Qurtubiyya`: женская форма прозвания по месту или роду.
  if (latin.endsWith("iyya")) {
    const man = find(latin.slice(0, -3));
    return man?.endsWith("и") ? `${man}я` : undefined;
  }
  const [, first, gap, tail] = /^([^ -]+)([ -])(.+)$/.exec(latin) ?? [];
  if (!first) return undefined;
  const start = CHILD_OF.get(first) ?? find(first);
  const end = start && spell(tail, find);
  return end && start + (ARTICLE.test(tail) ? " " : gap) + end;
}

export function oriental({ given, surnames, feminine = [] }: OrientalWords): RussianLanguage {
  const name = (latin: string) => spell(latin, (word) => given.get(word));
  const surname = (latin: string) =>
    spell(latin, (word) => surnames.get(word) ?? given.get(word));

  return {
    given: name,

    surname: (latin) => {
      const known = surname(latin);
      if (known) return known;
      for (const [ending, masculine, russian] of feminine) {
        if (!ending.test(latin)) continue;
        for (const form of masculine) {
          const man = surname(latin.replace(ending, form));
          const rule = man && russian.find(([pattern]) => pattern.test(man));
          if (rule) return man.replace(rule[0], rule[1]);
        }
      }
    },

    byname: (rule, [father, latin]) => {
      if (rule !== "patronymic") return undefined;
      const man = name(father);
      if (!man) return undefined;
      // «Абылайулы» и «Абылайкызы» пишутся слитно, мягкий знак перед «у» уходит.
      if (latin === `${father}uly`) return `${man.replace(/ь$/, "")}улы`;
      if (latin === `${father}kyzy`) return `${man}кызы`;
      // В Судане имя отца стоит само по себе.
      if (latin === father) return man;
      const child = CHILD_OF.get(latin.slice(0, -father.length).trim());
      return child && `${child} ${man}`;
    },

    title: (latin) => titles.get(latin),
  };
}
