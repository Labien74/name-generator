import { titlesFor } from "../generateNames";
import { hasRussianSpelling, russianName } from "../russian";
import { patronymicOf } from "../compose";
import {
  centralAsianFemale20thCentury,
  centralAsianMale20thCentury,
  centralAsianSurnames20thCentury,
} from "../datasets/centralAsianHistoricalNames";
import { cleaned } from "../datasets/cleanup";
import { countriesByRegion } from "../datasets/countries";
import { realisticBynames } from "../datasets/realisticBynames";
import { realisticDataset, realisticPeriodMeta } from "../datasets/realistic";
import { realisticPeriodSurnames } from "../datasets/realisticPeriodSurnames";
import { realisticSurnamesByCulture } from "../datasets/realisticSurnames";
import { feminineForms } from "../datasets/surnameGender";
import { nicknamesFor } from "../datasets/realisticNicknames";
import type { Gender, NameParts, NamePiece, RealisticPeriod } from "../types";

/**
 * Общее для тестов русских имён: перебор всего, что движок может выдать
 * культуре. Именно перебор, а не выборка: редкое слово прогон пропустил бы.
 */
export const GENDERS: Gender[] = ["male", "female", "neutral"];
export const PERIODS = Object.keys(realisticDataset) as RealisticPeriod[];

export interface Cell {
  period: RealisticPeriod;
  culture: string;
  gender: Gender;
  given: string[];
}

/**
 * Прежний общий список Советской Средней Азии. Движок с v1.0.2 его не выдаёт,
 * но имена из него лежат у людей в сохранённых и должны писаться по-русски.
 */
const savedSoviet: Cell[] = (
  [
    ["male", centralAsianMale20thCentury],
    ["female", centralAsianFemale20thCentury],
  ] as const
).map(([gender, names]) => ({
  period: "central_asia_20th_century",
  culture: "SU",
  gender,
  given: cleaned("SU", gender, names),
}));
const savedSovietSurnames = cleaned("SU", "surnames", centralAsianSurnames20thCentury).flatMap(
  (surname) => [surname, ...feminineForms("SU", surname)]
);

export const cellsOf = (cultures: readonly string[]): Cell[] => [
  ...generatedCellsOf(cultures),
  ...savedSoviet.filter(({ culture }) => cultures.includes(culture)),
];

const generatedCellsOf = (cultures: readonly string[]): Cell[] =>
  PERIODS.flatMap((period) =>
    cultures.flatMap((culture) =>
      GENDERS.map((gender) => ({
        period,
        culture,
        gender,
        given: realisticDataset[period][gender]
          .filter((entry) => entry.culture === culture)
          .map(({ name }) => name),
      }))
    )
  ).filter(({ given }) => given.length > 0);

/** Все культуры, которые уже пишутся кириллицей: у них общие титулы и прозвища. */
export const openCultures = [
  ...new Set(
    Object.values(countriesByRegion)
      .flat()
      .flatMap(({ cultures }) => cultures)
      .filter(hasRussianSpelling)
  ),
];

export const surnamesOf = ({ period, culture }: Pick<Cell, "period" | "culture">): string[] =>
  culture === "SU"
    ? savedSovietSurnames
    : (realisticPeriodSurnames[period] ??
    realisticSurnamesByCulture[realisticPeriodMeta[period].region])[culture] ?? [];

type Second = Pick<NameParts, "second" | "rule">;
/** Все вторые элементы ячейки: по правилам, а без них — фамилии. */
export function secondsOf({ period, culture, gender }: Cell): Second[] {
  const rules = realisticBynames[period]?.[culture];
  if (!rules) return surnamesOf({ period, culture }).map((second) => ({ second }));
  return rules.flatMap((rule): Second[] => {
    if (rule.kind === "toponymic" || rule.kind === "descriptive") {
      const words = rule.kind === "toponymic" ? rule.places : rule.epithets;
      return words.map((word) => ({ rule: rule.kind, second: [rule.particle, word] }));
    }
    if (rule.kind === "surname") {
      return surnamesOf({ period, culture }).map((second) => ({ rule: rule.kind, second }));
    }
    if (rule.kind === "compound") {
      return rule.stems.flatMap((stem) =>
        rule.heads.map((head) => ({ rule: rule.kind, second: [stem, head] }))
      );
    }
    if (rule.formsByGender) {
      const forms = gender === "female" ? rule.formsByGender.female : rule.formsByGender.male;
      return Object.values(forms).map((second) => ({ rule: rule.kind, second }));
    }
    if (rule.forms) {
      return Object.values(rule.forms).map((second) => ({ rule: rule.kind, second }));
    }
    return realisticDataset[period].male
      .filter((entry) => entry.culture === culture)
      .map(({ name }) => ({
        rule: rule.kind,
        second: [name, patronymicOf(name, gender === "female" ? rule.female : rule.male)],
      }));
  });
}

const PARTICLES =
  "из|сын|дочь|мак|уа|инген|де|дю|дель|ла|ле|лас|лос|ди|да|делла|ду|дос|душ|дас|даш|э|и|фон|дер|цу|ван|ден|тен|тер|аф|ибн|бинт|бин|бен|бат";
const WORD = "(?:[ОДЛдл]'|а[а-я]{1,2}-)?[А-ЯЁ][а-яё]*(?:-(?:[ио]-)?[А-ЯЁ][а-яё]*)*";
/** Кличка XX–XXI веков закрывает имя: `Джон Бейкер «Левша»`. */
const STREET_NAME = `(?: «${WORD}(?: ${WORD})*»)?`;
export const RUSSIAN = new RegExp(
  `^${WORD}(?: (?:(?:${PARTICLES}) )*${WORD})*${STREET_NAME}$`
);

export function say(
  { period, culture, gender }: Pick<Cell, "period" | "culture" | "gender">,
  parts: Partial<NameParts>
) {
  const known =
    culture === "SU"
      ? savedSoviet[0].given[0]
      : realisticDataset[period].male.find((entry) => entry.culture === culture)!.name;
  return russianName({
    origin: { period, culture },
    parts: {
      gender,
      given: known,
      second: surnamesOf({ period, culture })[0] ?? "",
      cell: { period, culture },
      ...parts,
    },
  });
}
export const at = (period: RealisticPeriod, culture: string, gender: Gender = "male") => ({
  period,
  culture,
  gender,
});

/** Что у этих ячеек не переведено или переведено с латиницей внутри. */
export function gaps(cells: Cell[]): string[] {
  const bad = new Set<string>();
  const check = (what: NamePiece | undefined, name: string | undefined) => {
    if (!name || !RUSSIAN.test(name)) bad.add(`${what} → ${name}`);
  };
  for (const cell of cells) {
    const seconds = secondsOf(cell);
    if (seconds.length === 0) bad.add(`${cell.period}, ${cell.culture}: нет второго элемента`);
    for (const given of cell.given) {
      check(given, say(cell, { ...seconds[0], given }));
    }
    for (const second of seconds) check(second.second, say(cell, second));
    for (const { text } of titlesFor(cell.period, cell.gender, cell.culture)) {
      check(text, say(cell, { ...seconds[0], title: text }));
    }
    for (const { text: nickname } of nicknamesFor(cell.period, cell.gender)) {
      check(nickname, say(cell, { ...seconds[0], nickname }));
    }
  }
  return [...bad];
}

/** Слова имени: целиком и по кускам, между которыми пробел или дефис. */
export const piecesOf = (names: Iterable<string>) =>
  new Set([...names].flatMap((name) => [name, ...name.split(/[ -]/)]));

export const extra = (words: Map<string, string>, known: Set<string>) =>
  [...words.keys()].filter((word) => !known.has(word));

/** Места и описательные прозвища, которые встречаются у этих ячеек. */
export function bynameWords(cells: Cell[]) {
  const places = new Set<string>();
  const descriptive = new Set<string>();
  for (const cell of cells) {
    for (const { rule, second } of secondsOf(cell)) {
      if (rule === "toponymic") places.add(second[1]);
      if (rule === "descriptive") descriptive.add(second[1]);
    }
  }
  return { places, descriptive };
}

export const titlesOf = (cells: Cell[]) =>
  new Set(cells.flatMap((c) => titlesFor(c.period, c.gender, c.culture).map(({ text }) => text)));

/**
 * Сочетания букв, которых в русском нет, и созвучия, которых не должно быть.
 * «ьо» и «ьи» встречаются только в романских словах: «Мурильо», «Бальи».
 */
const impossible = /ъ|ь[ьауыэ]|(.)\1\1|[жшчщгкх]ы|[а-яё][А-ЯЁ]|[A-Za-z]/;
const rude =
  /ху[йеяию]|пизд|(?:^|[^рлсш])еб[аеиулн]|бля|муд[аеиоя]|манд[аеоу]|гонд|говн|жоп|сра[лкт]|^сса|сук[аи]|херн|дроч|^лох|чмо|дерьм|дилд|член|залуп|шлюх|педи|пидо|анус|фалл|сперм|какаш|трах|понос|бздю|^перд|могил|секс|^вас$|^зад$|^мурен/i;
export const badWords = (dictionaries: Map<string, string>[], { romance = false } = {}) =>
  dictionaries
    .flatMap((words) => [...words.values()])
    .flatMap((word) => word.split(/[/|]/))
    .filter((word) => impossible.test(word) || (!romance && /ь[ои]/.test(word)) || rude.test(word));
