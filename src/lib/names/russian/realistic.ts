import { realisticPeriodMeta } from "../datasets/realistic";
import type { NameParts, RealisticPeriod } from "../types";
import { agree, type Form } from "./compose";
import { compoundBynames, epithets, medievalTitles, streetNames, titles } from "./realisticWords";

type Bearer = Extract<Form, "m" | "f">;

/**
 * Написание одного языка. `undefined` — русской формы нет, и всё имя останется
 * латинским. `bearer` — род носителя.
 */
export interface RussianLanguage {
  /** Фамилия стоит перед именем: «Мао Цзэдун». Титул тогда перед фамилией. */
  familyFirst?: true;
  given(latin: string, culture: string, bearer: Bearer): string | undefined;
  surname(latin: string, culture: string, bearer: Bearer): string | undefined;
  /**
   * Второй элемент по правилу, парой, как его собрал движок. Не ответил на
   * описательное прозвище — оно ищется среди общих.
   */
  byname(
    rule: NameParts["rule"],
    pair: readonly [string, string],
    culture: string,
    bearer: Bearer
  ): string | undefined;
  /**
   * Титул, который в этих странах значит не то же, что в остальных, или есть
   * только здесь. Не ответил — титул ищется среди общих. `modern` — с 1800 года.
   */
  title?(latin: string, modern: boolean): string | undefined;
  /** Титул языка-соседа: спрашивается последним, «месье» фламандцев и немцев Швейцарии. */
  foreignTitle?(latin: string, modern: boolean): string | undefined;
}

/**
 * Страна, где говорят на нескольких языках: слово ищется по очереди, и пишется
 * оно так, как в первом, который его знает.
 */
export function oneOf([own, ...neighbours]: RussianLanguage[]): RussianLanguage {
  if (neighbours.length === 0) return own;
  const all = [own, ...neighbours];
  const first = <T>(ask: (language: RussianLanguage) => T | undefined) => {
    for (const language of all) {
      const answer = ask(language);
      if (answer !== undefined) return answer;
    }
  };
  return {
    familyFirst: own.familyFirst,
    given: (...word) => first((language) => language.given(...word)),
    surname: (...word) => first((language) => language.surname(...word)),
    byname: (...word) => first((language) => language.byname(...word)),
    title: own.title,
    foreignTitle: (...word) => first((language) => language.title?.(...word)),
  };
}

/** Личное имя и второй элемент приходят со своим языком: сосед бывает чужим. */
export interface Speller {
  language: RussianLanguage;
  culture: string;
}

function titleOf(
  latin: string,
  period: RealisticPeriod,
  language: RussianLanguage
): string | undefined {
  const { era } = realisticPeriodMeta[period];
  const medieval = era !== "modern" && era !== "early_modern";
  return (
    language.title?.(latin, era === "modern") ??
    (medieval ? medievalTitles.get(latin) : undefined) ??
    titles.get(latin) ??
    language.foreignTitle?.(latin, era === "modern")
  );
}

function epithetOf(latin: string, bearer: Bearer): string | undefined {
  const word = epithets.get(latin.replace(/^the /, ""));
  return word && agree(word, bearer);
}

/** `"Lefty"` — «Левша»: кавычки у каждого письма свои. */
function nicknameOf(latin: string, bearer: Bearer): string | undefined {
  const [, quoted] = /^"(.+)"$/.exec(latin) ?? [];
  if (!quoted) return epithetOf(latin, bearer);
  const word = streetNames.get(quoted);
  return word && `«${agree(word, bearer)}»`;
}

/** `Bluetooth` — «Синезубый», `Bloodaxe` — «Кровавая Секира». */
function compoundOf([stem, head]: readonly [string, string], bearer: Bearer): string | undefined {
  const whole = compoundBynames.whole.get(`${stem} ${head}`);
  if (whole) return agree(whole, bearer);
  const [adjective, prefix] = compoundBynames.stems.get(stem)?.split("|") ?? [];
  const thing = compoundBynames.heads.get(head);
  if (!adjective || !thing) return undefined;
  if (thing.startsWith("-")) return agree(prefix + thing.slice(1), bearer);
  const [form, noun] = thing.split(":");
  return `${agree(adjective, form as Form)} ${noun}`;
}

export function russianRealisticName(
  { gender, title, given, second, rule, nickname }: NameParts,
  period: RealisticPeriod,
  own: Speller,
  other: Speller
): string | undefined {
  // Собирает личное имя и прозвище из слогов только фэнтези.
  if (typeof given !== "string" || (nickname && typeof nickname !== "string")) return undefined;
  const bearer = gender === "female" ? "f" : "m";
  const secondElement =
    typeof second === "string"
      ? other.language.surname(second, other.culture, bearer)
      : (other.language.byname(rule, second, other.culture, bearer) ??
        (rule === "descriptive" ? epithetOf(second[1], bearer) : undefined) ??
        (rule === "compound" ? compoundOf(second, bearer) : undefined));
  const titled = title && titleOf(title, period, own.language);
  const name = [own.language.given(given, own.culture, bearer), secondElement];
  const words = [
    ...(title ? [titled && agree(titled, bearer)] : []),
    ...(own.language.familyFirst ? name.reverse() : name),
    ...(nickname ? [nicknameOf(nickname as string, bearer)] : []),
  ];
  // Одно неизвестное слово — и всё имя остаётся латинским.
  return words.every(Boolean) ? words.join(" ") : undefined;
}
