import { countriesByRegion } from "../datasets/countries";
import {
  fantasyHumanRegisters,
  isFantasyHumanCulture,
  type FantasyHumanCulture,
} from "../datasets/fantasyHumanRegisters";
import { realisticPeriodMeta } from "../datasets/realistic";
import { realisticPeriodSurnames } from "../datasets/realisticPeriodSurnames";
import { realisticSurnamesByCulture } from "../datasets/realisticSurnames";
import type {
  FantasyCultureRequest,
  GeneratedName,
  NameParts,
  RealisticRegion,
} from "../types";
import type { RussianLanguage } from "./realistic";

/**
 * Вход в русские имена. Сам он лёгкий и приходит со страницей, а словари лежат
 * отдельными файлами и грузятся по одному: мастеру с эльфами реализм не нужен.
 */
const loaders = {
  fantasy: () => import("./fantasy").then((module) => module.russianFantasyName),
  /** Сборка и общие слова: титулы и прозвища. Нужен любому языку ниже. */
  realistic: () => import("./realistic"),
  english: () => import("./english").then((module) => module.english),
  french: () => import("./french").then((module) => module.french),
  spanish: () => import("./spanish").then((module) => module.spanish),
  italian: () => import("./italian").then((module) => module.italian),
  portuguese: () => import("./portuguese").then((module) => module.portuguese),
  /** Арабы и евреи средневековых Испании и Португалии. */
  andalusi: () => import("./andalusi").then((module) => module.andalusi),
  german: () => import("./german").then((module) => module.german),
  dutch: () => import("./dutch").then((module) => module.dutch),
  /** Датский, норвежский и шведский. */
  nordic: () => import("./nordic").then((module) => module.nordic),
  icelandic: () => import("./icelandic").then((module) => module.icelandic),
  finnish: () => import("./finnish").then((module) => module.finnish),
  maltese: () => import("./maltese").then((module) => module.maltese),
  russian: () => import("./russian").then((module) => module.russian),
  ukrainian: () => import("./ukrainian").then((module) => module.ukrainian),
  bulgarian: () => import("./bulgarian").then((module) => module.bulgarian),
  /** Сербский, хорватский и словенский. */
  southSlavic: () => import("./southSlavic").then((module) => module.southSlavic),
  /** Чешский и словацкий. */
  czech: () => import("./czech").then((module) => module.czech),
  polish: () => import("./polish").then((module) => module.polish),
  hungarian: () => import("./hungarian").then((module) => module.hungarian),
  romanian: () => import("./romanian").then((module) => module.romanian),
  /** Греция, Кипр, Византия и греки Анатолии. */
  greek: () => import("./greek").then((module) => module.greek),
  albanian: () => import("./albanian").then((module) => module.albanian),
  lithuanian: () => import("./lithuanian").then((module) => module.lithuanian),
  arabic: () => import("./arabic").then((module) => module.arabic),
  persian: () => import("./persian").then((module) => module.persian),
  turkish: () => import("./turkish").then((module) => module.turkish),
  hebrew: () => import("./hebrew").then((module) => module.hebrew),
  /** Средняя Азия и степь: тюркские и таджикские имена. */
  centralAsian: () => import("./centralAsian").then((module) => module.centralAsian),
  /** Индия, Пакистан, Бангладеш и Непал. */
  indian: () => import("./indian").then((module) => module.indian),
  japanese: () => import("./japanese").then((module) => module.japanese),
  chinese: () => import("./chinese").then((module) => module.chinese),
  /** Те же китайские слова в записи Уэйда — Джайлза. */
  taiwanese: () => import("./taiwanese").then((module) => module.taiwanese),
  /** Сенегал, Кот-д'Ивуар, Камерун и Конго: запись там французская. */
  frenchAfrican: () => import("./frenchAfrican").then((module) => module.frenchAfrican),
  /** Гана и Нигерия. */
  westAfrican: () => import("./westAfrican").then((module) => module.westAfrican),
  /** Кения и Уганда. */
  eastAfrican: () => import("./eastAfrican").then((module) => module.eastAfrican),
  /** ЮАР и Зимбабве. */
  southernAfrican: () => import("./southernAfrican").then((module) => module.southernAfrican),
  ethiopian: () => import("./ethiopian").then((module) => module.ethiopian),
  /** Алгонкины и ирокезы. */
  firstNations: () => import("./firstNations").then((module) => module.firstNations),
};
export type Dictionary = keyof typeof loaders;
/** Все готовые словари: экран догружает их в запас, чтобы имена работали без сети. */
export const dictionaries = Object.keys(loaders) as Dictionary[];
type Loaded = { [K in Dictionary]?: Awaited<ReturnType<(typeof loaders)[K]>> };
type Language = {
  [K in Dictionary]: Awaited<ReturnType<(typeof loaders)[K]>> extends RussianLanguage ? K : never;
}[Dictionary];

/**
 * Чьим словарём пишется культура. Здесь есть все культуры реализма, и это держит
 * тест: новой без записи остаться латиницей не даст. Где говорят на нескольких
 * языках, словарей несколько: слово ищется по очереди, свой первым.
 */
const LANGUAGES = new Map<string, readonly Language[]>(
  (
    [
      [
        ["english"],
        ["GB", "IE", "US", "canada_en", "england", "anglo_saxon", "gaelic", "british_america", "british_north_america"],
      ],
      [["french"], ["FR", "canada_fr", "france", "frankish", "new_france"]],
      [
        ["spanish"],
        [
          ...["ES", "AR", "BO", "CL", "CO", "CR", "CU", "DO", "EC", "MX", "PE", "PR", "PY"],
          ...["UY", "VE", "iberia", "spanish_america", "aztec", "inca"],
        ],
      ],
      [["italian"], ["IT", "italy"]],
      [["portuguese"], ["PT", "BR", "brazil"]],
      [["andalusi"], ["andalusi", "andalusi_pt", "sephardi", "sephardi_pt"]],
      [["german"], ["DE", "AT", "german"]],
      [["german", "french", "italian"], ["CH"]],
      [["german", "french"], ["LU"]],
      [["dutch"], ["NL"]],
      [["dutch", "french"], ["BE"]],
      [["maltese", "english", "italian"], ["MT"]],
      [["nordic"], ["DK", "denmark", "NO", "norway", "SE", "sweden"]],
      [["icelandic"], ["IS", "iceland"]],
      [["finnish"], ["FI", "finland"]],
      [["russian", "german"], ["RU", "rus"]],
      [["ukrainian", "polish", "russian"], ["UA"]],
      [["bulgarian"], ["BG"]],
      [["southSlavic"], ["RS", "serbia"]],
      [["southSlavic", "german"], ["HR", "SI"]],
      [["czech", "german"], ["CZ", "bohemia"]],
      [["czech", "hungarian", "german"], ["SK"]],
      [["polish", "german"], ["PL", "poland"]],
      [["hungarian", "german"], ["HU", "hungary"]],
      [["romanian", "hungarian"], ["RO"]],
      [["greek"], ["GR", "CY", "byzantium", "anatolia_greek"]],
      [["albanian"], ["AL", "albania"]],
      [["lithuanian", "polish", "german"], ["LT"]],
      [
        ["arabic"],
        [
          ...["DZ", "BH", "EG", "IQ", "JO", "KW", "LB", "LY", "MA", "OM", "PS", "QA", "SA", "SD"],
          ...["SY", "TN", "AE", "YE", "mena", "algeria", "egypt", "iraq", "lebanon", "morocco"],
          ...["oman", "palestine", "hejaz", "syria", "tunisia", "yemen"],
        ],
      ],
      [["persian", "arabic"], ["IR", "iran"]],
      [["turkish", "arabic"], ["TR", "ottoman", "seljuk"]],
      [["hebrew", "arabic"], ["IL"]],
      [["centralAsian", "russian"], ["KZ", "KG", "TJ", "TM", "UZ", "SU", "steppe"]],
      [["centralAsian", "persian", "arabic"], ["central_asia"]],
      [["indian", "arabic", "persian", "english", "portuguese"], ["IN"]],
      [["indian", "arabic", "persian", "english"], ["india"]],
      [["indian", "arabic", "persian"], ["PK", "BD", "indus_muslim", "bengal_muslim"]],
      [["indian"], ["NP", "nepal", "bengal_hindu", "indus_hindu"]],
      [["japanese"], ["JP", "japan"]],
      [["chinese"], ["CN", "china"]],
      [["taiwanese"], ["TW", "taiwan"]],
      [["frenchAfrican", "french", "arabic"], ["SN", "CI"]],
      [["frenchAfrican", "french", "english"], ["CM", "CD"]],
      [["westAfrican", "english", "arabic"], ["GH", "NG"]],
      [["eastAfrican", "english", "arabic"], ["KE", "UG"]],
      [["southernAfrican", "english", "dutch"], ["ZA"]],
      [["southernAfrican", "english"], ["ZW"]],
      [["ethiopian", "arabic", "english"], ["ET"]],
      [["firstNations"], ["algonquian", "iroquoian"]],
    ] as const
  ).flatMap(([languages, cultures]) => cultures.map((culture) => [culture, languages] as const))
);

export const hasRussianSpelling = (culture: string) => LANGUAGES.has(culture);

const loaded: Loaded = {};

export async function loadDictionary<K extends Dictionary>(name: K): Promise<void> {
  loaded[name] ??= (await loaders[name]()) as Loaded[K];
}

/** Словари этих культур и общий к ним, каждый один раз. */
const dictionariesOf = (cultures: string[]): Dictionary[] => [
  "realistic",
  ...new Set(cultures.flatMap((culture) => LANGUAGES.get(culture)!)),
];

/** Имя с экрана или из хранилища браузера: там может лежать что угодно. */
type Made = Partial<Pick<GeneratedName, "origin" | "parts">>;

/**
 * Чья это фамилия. Без фильтра страны она может быть соседской, а в частях
 * записана культура только личного имени: ищем в пуле той же ячейки, свои первыми.
 */
function surnameCulture(surname: string, { period, culture }: NonNullable<NameParts["cell"]>) {
  const pools: Record<string, string[]> =
    realisticPeriodSurnames[period] ??
    realisticSurnamesByCulture[realisticPeriodMeta[period].region];
  const holders = Object.keys(pools).filter((one) => pools[one].includes(surname));
  // Списка `SU` нет с v1.0.2, а сохранённые имена его помнят: их фамилии пишет
  // тот же среднеазиатский словарь, даже если республики фамилию не держат.
  return (
    holders.find((one) => one === culture) ?? holders[0] ?? (culture === "SU" ? culture : undefined)
  );
}

/** Культуры личного имени и второго элемента, если русские формы есть у обеих. */
function realisticCultures(parts: NameParts): [string, string] | undefined {
  const { cell, second, rule } = parts;
  if (!cell?.culture || !hasRussianSpelling(cell.culture)) return undefined;
  // Второй элемент по правилу всегда свой. Готового отчества («Garcés») в пулах
  // фамилий нет, искать его там нельзя.
  const other = typeof second === "string" && !rule ? surnameCulture(second, cell) : cell.culture;
  return other !== undefined && hasRussianSpelling(other) ? [cell.culture, other] : undefined;
}

function needed({ origin, parts }: Made): Dictionary[] {
  if (!origin || !parts) return [];
  if ("race" in origin && !isFantasyHumanCulture(origin.race)) return ["fantasy"];
  const cultures = realisticCultures(parts);
  return cultures ? dictionariesOf(cultures) : [];
}

/** Люди фэнтези — это ячейки реализма, и пишутся они теми же словарями. */
function humanCultures(race: FantasyHumanCulture): string[] {
  const { periods, cultures } = fantasyHumanRegisters[race];
  const regions = new Set(periods.map((period) => realisticPeriodMeta[period].region));
  return (
    cultures ??
    [...regions].flatMap((region) => countriesByRegion[region].flatMap((one) => one.cultures))
  );
}

/** Какие словари нужны имени. Пусто — оно останется латинским. */
export function dictionariesFor(made: Made): Dictionary[] {
  try {
    return needed(made);
  } catch {
    return [];
  }
}

/** Что задано на экране: раса фэнтези или место в реализме. */
export type RussianRequest =
  | { race: FantasyCultureRequest }
  | { region?: RealisticRegion; country?: string };

/** Какие словари нужны именам с такими настройками: экран грузит их заранее. */
export function dictionariesForRequest(request: RussianRequest): Dictionary[] {
  if ("race" in request) {
    const { race } = request;
    if (race === "any") {
      // «Любая» выдаёт и людей, а их пишут словари реализма.
      const humans = Object.keys(fantasyHumanRegisters) as FantasyHumanCulture[];
      return ["fantasy", ...dictionariesOf(humans.flatMap(humanCultures))];
    }
    return isFantasyHumanCulture(race) ? dictionariesOf(humanCultures(race)) : ["fantasy"];
  }
  const { region, country } = request;
  const countries = region ? countriesByRegion[region] : Object.values(countriesByRegion).flat();
  return dictionariesOf(
    countries
      .filter(({ id }) => !region || !country || id === country)
      .flatMap((one) => one.cultures)
  );
}

/**
 * Имя кириллицей или `undefined`, если русской формы хоть одного слова нет или
 * её словарь не загружен: тогда имя остаётся латинским целиком, два письма в нём
 * не смешиваются. Каждый язык сам решает, как пишется его слово.
 */
export function russianName(made: Made): string | undefined {
  const { origin, parts } = made;
  if (!origin || !parts) return undefined;
  try {
    if ("race" in origin && !isFantasyHumanCulture(origin.race)) {
      return loaded.fantasy?.(origin.race, parts);
    }
    const cultures = realisticCultures(parts);
    if (!cultures || !loaded.realistic) return undefined;
    const { oneOf, russianRealisticName } = loaded.realistic;
    const [own, other] = cultures.map((culture) => {
      const languages = LANGUAGES.get(culture)!.map((name) => loaded[name]);
      return languages.every((one) => one !== undefined)
        ? { culture, language: oneOf(languages) }
        : undefined;
    });
    return own && other && russianRealisticName(parts, parts.cell!.period, own, other);
  } catch {
    // Части приходят и из хранилища браузера, а там может лежать что угодно.
    return undefined;
  }
}
