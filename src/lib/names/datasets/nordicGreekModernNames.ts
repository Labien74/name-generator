/**
 * Северная Европа, Греция и Кипр, обе современные ячейки: семь стран,
 * посчитанных по Wikidata (CC0) 23 декабря 2026. Запросы, эндпоинт и чистка —
 * в README импорта.
 *
 * До v0.42.0 в XX веке лежали рукописные списки по 3–12 имён на страну, в XXI
 * — по десять из импорта.
 *
 * - **XX век заменяет рукописные списки, XXI дополняет импорт**; потолок 60 на
 *   страну и пол. Правила те же, что в latinAmericaModernNames.ts.
 * - **å, ä, ö, ø и æ — отдельные буквы**, а исландские написания без ð и þ
 *   (`Jon`, `Thor`) свёрнуты в исландские.
 * - **Греки XX века — в домашней форме** (`Giorgos`, а не `Georgios`), решение
 *   v0.15.0. В XXI официальная форма стоит рядом: ею записывают новорождённых.
 * - **Турецкие имена киприотов не взяты**: под `CY` они получили бы греческую
 *   фамилию. То же решение, что в v0.15.0.
 * - **Шведских фамилий здесь нет**: они по статистике SCB, см. nordic.ts.
 */
import nordicGreekModernData from "../data-import/nordic-greek-modern-names.json";

type Century = "20th_century" | "21st_century";
type Cohort = Record<"male" | "female", Record<string, string[]>>;

const { surnames, ...names } = nordicGreekModernData;

const NORDIC = ["DK", "FI", "IS", "NO", "SE"];

function only(byCountry: Record<string, string[]>, nordic: boolean) {
  return Object.fromEntries(
    Object.entries(byCountry).filter(([code]) => NORDIC.includes(code) === nordic)
  );
}

function part(nordic: boolean): Record<Century, Cohort> {
  const cohort = (century: Century): Cohort => ({
    male: only(names[century].male, nordic),
    female: only(names[century].female, nordic),
  });
  return {
    "20th_century": cohort("20th_century"),
    "21st_century": cohort("21st_century"),
  };
}

export const nordicModernNames = part(true);
export const greekModernNames = part(false);

export const nordicModernSurnames = only(surnames, true);
export const greekModernSurnames = only(surnames, false);
