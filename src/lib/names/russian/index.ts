import { countriesByRegion } from "../datasets/countries";
import { isFantasyHumanCulture } from "../datasets/fantasyHumanRegisters";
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
  realistic: () => import("./realistic").then((module) => module.russianRealisticName),
  english: () => import("./english").then((module) => module.english),
  french: () => import("./french").then((module) => module.french),
  spanish: () => import("./spanish").then((module) => module.spanish),
  italian: () => import("./italian").then((module) => module.italian),
  portuguese: () => import("./portuguese").then((module) => module.portuguese),
  /** Арабы и евреи средневековых Испании и Португалии. */
  andalusi: () => import("./andalusi").then((module) => module.andalusi),
};
export type Dictionary = keyof typeof loaders;
/** Все готовые словари: экран догружает их в запас, чтобы имена работали без сети. */
export const dictionaries = Object.keys(loaders) as Dictionary[];
type Loaded = { [K in Dictionary]?: Awaited<ReturnType<(typeof loaders)[K]>> };
type Language = {
  [K in Dictionary]: Awaited<ReturnType<(typeof loaders)[K]>> extends RussianLanguage ? K : never;
}[Dictionary];

/** Чьим словарём пишется культура. Нет в списке — кириллицы ещё нет. */
const LANGUAGES = new Map<string, Language>(
  (
    [
      [
        "english",
        ["GB", "IE", "US", "canada_en", "england", "anglo_saxon", "gaelic", "british_america"],
      ],
      ["french", ["FR", "canada_fr", "france", "frankish", "new_france"]],
      [
        "spanish",
        [
          ...["ES", "AR", "BO", "CL", "CO", "CR", "CU", "DO", "EC", "MX", "PE", "PR", "PY"],
          ...["UY", "VE", "iberia", "spanish_america", "aztec", "inca"],
        ],
      ],
      ["italian", ["IT", "italy"]],
      ["portuguese", ["PT", "BR", "brazil"]],
      ["andalusi", ["andalusi", "andalusi_pt", "sephardi", "sephardi_pt"]],
    ] as const
  ).flatMap(([language, cultures]) => cultures.map((culture) => [culture, language] as const))
);

export const hasRussianSpelling = (culture: string) => LANGUAGES.has(culture);

const loaded: Loaded = {};

export async function loadDictionary<K extends Dictionary>(name: K): Promise<void> {
  loaded[name] ??= (await loaders[name]()) as Loaded[K];
}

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
  return holders.find((one) => one === culture) ?? holders.find(hasRussianSpelling);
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
  if ("race" in origin) return raceDictionaries(origin.race);
  const cultures = realisticCultures(parts);
  return cultures
    ? ["realistic", ...new Set(cultures.map((culture) => LANGUAGES.get(culture)!))]
    : [];
}

function raceDictionaries(race: FantasyCultureRequest): Dictionary[] {
  return isFantasyHumanCulture(race) ? [] : ["fantasy"];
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

/**
 * Сколько имён с такими настройками выйдет кириллицей и какие словари для этого
 * нужны. Экран говорит по этому ответу правду, а не держит свой список стран.
 */
export function russianCoverage(request: RussianRequest): {
  names: "all" | "some" | "none";
  dictionaries: Dictionary[];
} {
  if ("race" in request) {
    const dictionaries = raceDictionaries(request.race);
    return { names: dictionaries.length > 0 ? "all" : "none", dictionaries };
  }
  const { region, country } = request;
  const countries = region ? countriesByRegion[region] : Object.values(countriesByRegion).flat();
  const cultures = countries
    .filter(({ id }) => !region || !country || id === country)
    .flatMap((one) => one.cultures);
  const spelled = cultures.filter(hasRussianSpelling);
  if (spelled.length === 0) return { names: "none", dictionaries: [] };
  return {
    names: spelled.length === cultures.length ? "all" : "some",
    dictionaries: ["realistic", ...new Set(spelled.map((culture) => LANGUAGES.get(culture)!))],
  };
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
    if ("race" in origin) return loaded.fantasy?.(origin.race, parts);
    const cultures = realisticCultures(parts);
    if (!cultures) return undefined;
    const [own, other] = cultures.map((culture) => ({
      culture,
      language: loaded[LANGUAGES.get(culture)!],
    }));
    if (!own.language || !other.language) return undefined;
    return loaded.realistic?.(
      parts,
      parts.cell!.period,
      { ...own, language: own.language },
      { ...other, language: other.language }
    );
  } catch {
    // Части приходят и из хранилища браузера, а там может лежать что угодно.
    return undefined;
  }
}
