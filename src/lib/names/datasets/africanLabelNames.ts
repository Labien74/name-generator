/**
 * Местные имена и фамилии ЮАР, Зимбабве, Нигерии, Ганы и Сенегала, добранные
 * в v0.45.0 под потолок чужих общин (communities.ts). Wikidata (CC0),
 * 23 декабря 2026.
 *
 * Имя взято первым словом **подписи** человека, фамилия последним: поле «личное
 * имя» заполнено в основном у европейцев. Список прочитан глазами, титулы,
 * прозвища и слова не того пола убраны, диакритика снята, как во всей ячейке.
 * Внутри страны — по убыванию числа людей.
 *
 * **XIX век собран из двух частей.** Людей того времени с записанным местным
 * именем единицы, они стоят первыми: Cetshwayo, Moshoeshoe, Efunsetan, Ndate.
 * Остальное взято у рождённых в 1900–1970 годах: имена дня у акан, имена
 * йоруба, хауса, волоф, зулу и сото. Что каждое из них носили именно в XIX
 * веке, подсчётом не доказано; язык тот же, а фонд ограничивается языком.
 */
import data from "../data-import/african-label-names.json";

export const africanLabelNames: {
  "19th_century": Cell;
  "20th_century": Cell;
  "21st_century": Cell;
  surnames: Record<string, string[]>;
} = data;

type Cell = {
  male: Record<string, string[]>;
  female: Record<string, string[]>;
};

/**
 * Подсчитанный список страны, за ним добор, без повторов. Страна, которой в
 * подсчёте не было вовсе (женщины Ливии), получает один добор.
 */
export const withLabelNames = (
  counted: Record<string, string[]>,
  added: Record<string, string[]>
): Record<string, string[]> =>
  Object.fromEntries(
    [...new Set([...Object.keys(counted), ...Object.keys(added)])].map((country) => [
      country,
      [...new Set([...(counted[country] ?? []), ...(added[country] ?? [])])],
    ])
  );
