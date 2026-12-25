/**
 * Саудовская Аравия, Йемен, Оман, ОАЭ, Катар, Бахрейн, Кувейт, Иордания и Судан
 * в XIX–XXI веках, v0.54.0. Wikidata (CC0), 25 декабря 2026; запросы, размеры
 * когорт и решения — в README импорта.
 *
 * Имя — первое слово **подписи**, фамилия — последнее; отобрано чтением, каждое
 * слово есть в выгрузке. Источники не смешаны:
 * - `counted` — записано у этой страны, этого века и пола;
 * - `neighbour` — у неё же, но в другом веке или у людей без года рождения;
 * - `shared` — записано только у другой из девяти стран.
 *
 * **Женские имена XIX века почти целиком `neighbour`**: женщин того времени в
 * записях от нуля до тринадцати на страну. Взяты имена, привычные к середине
 * XX века; что каждое носили именно в XIX, подсчётом не доказано.
 *
 * **Вторые элементы.** В заливе и Йемене XIX века — `bin` / `bint` и нисба, которая
 * меняется по родам. В Судане фамилии в нашем смысле нет: за именем идёт имя
 * отца, без частицы. С XX века фамилия по родам не меняется: так пишут подписи.
 */
import data from "../data-import/arabia-jordan-sudan-names.json";
import type { BynameRule } from "../types";
import { withLabelNames } from "./africanLabelNames";

type ByCountry = Record<string, string[]>;
type Century = "1800_1900" | "20th_century" | "21st_century";
type Gender = "male" | "female";
type Source = "counted" | "neighbour" | "shared";

export const ARABIA_COUNTRIES = ["SA", "YE", "OM", "AE", "QA", "BH", "KW", "JO", "SD"];
const isOurs = (country: string) => ARABIA_COUNTRIES.includes(country);

export const ARABIA_NAME_SOURCES: Record<
  Source,
  Partial<Record<Century, Partial<Record<Gender, ByCountry>>>>
> = data.names;

/** Обломки составных имён, титулы и вандализм, которые подсчёт принял за имена. */
const NOT_GIVEN = new Set([
  "Abd", "Abdul", "Abdel", "Abdh", "Abu", "ihii", "makarona", "Prince", "Princess", "Queen",
  "Chalifa", "Al-Sayed", "Mah", "Haji", "Rad'a",
]);
/** Титул саййида: в Бахрейне его пишут перед именем (`Sayed Baqer`). */
const isTitleHere = (country: string, name: string) => country === "BH" && name === "Sayed";

/** Страны, обломки и титулы среди фамилий. */
const NOT_SURNAMES = new Set([
  "Jordan", "Qatar", "Bahrain", "Arabia", "Allah", "House of Thani", "House of Khalifa", "Din",
  "Laden", "Alif", "Abu", "fozan", "schami", "çelebi", "Chérif", "Jameela",
]);

/** Имена региона: у девяти стран без обломков и с добором, остальные как были. */
export function withArabiaNames(
  century: Century,
  gender: Gender,
  counted: ByCountry
): ByCountry {
  const clean = Object.fromEntries(
    Object.entries(counted).map(([country, names]) => [
      country,
      isOurs(country)
        ? names.filter((name) => !NOT_GIVEN.has(name) && !isTitleHere(country, name))
        : names,
    ])
  );
  return (["counted", "neighbour", "shared"] as const).reduce(
    (names, source) =>
      withLabelNames(names, ARABIA_NAME_SOURCES[source][century]?.[gender] ?? {}),
    clean
  );
}

/** Артикль, слитый с фамилией: `Alghamdi` — та же фамилия, что `Al-Ghamdi`. */
const FUSED_ARTICLE =
  /^Al(?=(ghamdi|qahtani|mutairi|hawsawi|marzooqi|blooshi|hammadi|balooshi|kaabi|maazmi|yassi|samaheeji|anzoor|musalli|mashari|shammari|enezi|rashaid|ali|rabah|husaini|musallam|failakawi|yahyouh|marri|saffar|ajmi|jeraiwi|karain)$)/;
const capital = (word: string) => word.charAt(0).toUpperCase() + word.slice(1);

/**
 * Одна запись на фамилию: артикль через дефис, а голая нисба уступает той, что
 * с артиклем (`Habsi` рядом с `Al-Habsi`). Прочие слова не трогаются: `Saleh` и
 * `Al-Saleh` — разные фамилии.
 */
function tidySurnames(names: string[], article: "Al-" | "al-"): string[] {
  const written = names
    .filter((name) => !NOT_SURNAMES.has(name))
    .map((name) => {
      const bare = name.replace(FUSED_ARTICLE, "").replace(/^al[- ](?=\S)/i, "");
      // `Al Saud` — не артикль, а «дом Саудов»: в XIX веке он пишется отдельно.
      if (article === "al-" && name.startsWith("Al ")) return name;
      return bare === name ? capital(name) : article + capital(bare);
    });
  const all = new Set(written);
  return [...all].filter((name) => !(name.endsWith("i") && name !== "Ali" && all.has(article + name)));
}

/** Современные фамилии региона с добором девяти стран. */
export const withArabiaSurnames = (counted: ByCountry): ByCountry =>
  Object.fromEntries(
    Object.entries(withLabelNames(counted, data.surnames.counted.modern)).map(
      ([country, names]) => [country, isOurs(country) ? tidySurnames(names, "Al-") : names]
    )
  );

/**
 * Вторые элементы XIX века: записанные тогда, за ними родовые имена тех же стран
 * из более поздних записей — племя и дом наследуются.
 */
export const arabiaSurnames19th = (counted: ByCountry): ByCountry => {
  const added = withLabelNames(
    data.surnames.counted["1800_1900"],
    data.surnames.inherited["1800_1900"]
  );
  return Object.fromEntries(
    ARABIA_COUNTRIES.map((country) => [
      country,
      tidySurnames([...(counted[country] ?? []), ...(added[country] ?? [])], "al-"),
    ])
  );
};

/**
 * Сколько вторых элементов XIX века из восьми — `bin` с именем отца. Доли сняты с
 * мужских подписей: от 17% в Кувейте до 83% в ОАЭ. В Иордании и Судане — единицы.
 *
 * В XX веке `bin` ещё пишут 12–27% подписей Саудовской Аравии, Омана, ОАЭ, Катара и
 * Бахрейна, но правила там нет: полоса с правилом обязана иметь фамилии своего века
 * у каждой страны региона, а у XX века их нет ни у одной, фамилии общие с XXI.
 */
export const ARABIA_NASAB: Record<string, number> = {
  SA: 4, YE: 2, OM: 6, AE: 6, QA: 6, BH: 4, KW: 1,
};

const nasab: BynameRule = {
  kind: "patronymic",
  male: { prefix: "bin" },
  female: { prefix: "bint" },
};
const surname: BynameRule = { kind: "surname" };
const repeat = (rule: BynameRule, times: number) => Array<BynameRule>(times).fill(rule);

/** Правила второго элемента XIX века. */
export const arabiaBynames19th: Record<string, BynameRule[]> = {
  ...Object.fromEntries(
    Object.entries(ARABIA_NASAB).map(([country, share]) => [
      country,
      [...repeat(nasab, share), ...repeat(surname, 8 - share)],
    ])
  ),
  JO: [surname],
  // Имя отца без частицы: `Osman Babikr`. Рядом — род или прозвище.
  SD: [{ kind: "patronymic", male: {}, female: {} }, surname],
};
