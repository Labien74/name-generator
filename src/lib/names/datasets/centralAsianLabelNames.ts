/**
 * Местные имена Туркмении, Таджикистана и Киргизии, добранные в v0.44.0 под
 * потолок чужих общин (communities.ts). Wikidata (CC0), 23 декабря 2026.
 *
 * Поле «личное имя» у местных обычно не заполнено: из туркменок оно есть у 62,
 * и почти все они русские. Поэтому имя взято первым словом **подписи** человека
 * (199 туркменок), рождённого с 1940 года или без даты. Чужие имена, отчества
 * и повторные написания убраны чтением; диакритика снята, как во всей ячейке:
 * `Guwanç` — Guwanch.
 *
 * Стоят после импорта и подсчёта. Туркменские фамилии — последним словом.
 */
import data from "../data-import/central-asian-label-names.json";

export const centralAsianLabelNames = data;

/**
 * Записи подсчёта и импорта, которые в ячейку не идут: у человека перепутан
 * пол, слово не имя или это второе написание имени, которое в списке уже есть.
 */
const NOT_NAMES: Record<"male" | "female", Set<string>> = {
  male: new Set([
    "KZ/Aigerim", "KZ/Darya", "UZ/hope", "UZ/fadil", "UZ/Arutyunyan", "TJ/Jusuf",
  ]),
  female: new Set(["UZ/Alisher"]),
};

export const realCentralAsianNames =
  (gender: "male" | "female") =>
  ({ name, culture }: { name: string; culture?: string }) =>
    !NOT_NAMES[gender].has(`${culture}/${name}`);
