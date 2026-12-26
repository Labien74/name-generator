import { realisticPeriodMeta } from "../datasets/realistic";
import type { NameParts, RealisticPeriod } from "../types";
import { agree, type Form } from "./compose";
import { epithets, medievalTitles, titles } from "./realisticWords";

type Bearer = Extract<Form, "m" | "f">;

/**
 * Написание одного языка. `undefined` — русской формы нет, и всё имя останется
 * латинским. `bearer` — род носителя.
 */
export interface RussianLanguage {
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
    titles.get(latin)
  );
}

function epithetOf(latin: string, bearer: Bearer): string | undefined {
  const word = epithets.get(latin.replace(/^the /, ""));
  return word && agree(word, bearer);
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
        (rule === "descriptive" ? epithetOf(second[1], bearer) : undefined));
  const titled = title && titleOf(title, period, own.language);
  const words = [
    ...(title ? [titled && agree(titled, bearer)] : []),
    own.language.given(given, own.culture, bearer),
    secondElement,
    ...(nickname ? [epithetOf(nickname as string, bearer)] : []),
  ];
  // Одно неизвестное слово — и всё имя остаётся латинским.
  return words.every(Boolean) ? words.join(" ") : undefined;
}
