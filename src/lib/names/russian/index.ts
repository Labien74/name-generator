import type { NameOrigin, NameParts } from "../types";
import { russianFantasyName } from "./fantasy";

/**
 * Имя кириллицей или `undefined`, если русской формы хоть одного слова нет:
 * тогда имя остаётся латинским целиком, два письма в нём не смешиваются.
 *
 * Модуль тяжёлый и грузится отдельно, см. `useRussianNames`. Здесь только
 * выбор по происхождению: каждая культура собирает имя сама, со своим
 * написанием и порядком частей. У людей фэнтези и у реализма форм ещё нет.
 */
export function russianName({
  origin,
  parts,
}: {
  origin?: NameOrigin;
  parts?: NameParts;
}): string | undefined {
  if (!parts || !origin || !("race" in origin)) return undefined;
  try {
    return russianFantasyName(origin.race, parts);
  } catch {
    // Части приходят и из хранилища браузера, а там может лежать что угодно.
    return undefined;
  }
}

