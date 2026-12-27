import { fantasyDataset } from "./datasets/fantasy";
import {
  fantasyRealNames,
  fantasyRealNamesByCulture,
} from "./datasets/fantasyRealNames";
import {
  fantasySurnames,
  fantasySurnamesByCulture,
} from "./datasets/fantasySurnames";
import { fantasyTitles, fantasyEpithets } from "./datasets/fantasyTitlesAndEpithets";
import { fantasyCompoundByname } from "./datasets/fantasyCompoundBynames";
import {
  FANTASY_OWN_TITLE_CHANCE,
  fantasyRegisterBynames,
} from "./datasets/fantasyRegisterBynames";
import { countriesByRegion } from "./datasets/countries";
import { realisticDataset, realisticPeriodMeta } from "./datasets/realistic";
import { realisticSurnames, realisticSurnamesByCulture } from "./datasets/realisticSurnames";
import {
  realisticPeriodSurnames,
  ownPeriodSurnames,
  periodSurnamesByGenderCulture,
} from "./datasets/realisticPeriodSurnames";
import { realisticBynames } from "./datasets/realisticBynames";
import { buildSurnameGenderIndex } from "./datasets/surnameGender";
import { patronymicOf } from "./compose";
import { secondElementCensus } from "./census";
import {
  countedPool,
  fantasyCultureIsOffered,
  FANTASY_CURATED_CHANCE,
} from "./cultureThreshold";
import type { FantasyCultureDepth } from "./cultureThreshold";
import { fantasyCultureInventory } from "./datasets/fantasyCultureInventory";
import { fantasyCultureMechanisms } from "./datasets/fantasyCultureMechanisms";
import {
  realisticTitlesByCulture,
  realisticTitlesByPeriodCulture,
  realisticTitlesByEra,
  realisticTitlesByPeriod,
} from "./datasets/realisticTitlesAndEpithets";
import { nicknamesFor } from "./datasets/realisticNicknames";
import {
  fantasyHumanRegisters,
  isFantasyHumanCulture,
} from "./datasets/fantasyHumanRegisters";
import type { FantasyHumanCulture } from "./datasets/fantasyHumanRegisters";
import type {
  BynameRule,
  CompoundByname,
  CulturedName,
  FantasyCulture,
  FantasyCultureRequest,
  Gender,
  GenderRequest,
  GeneratedName,
  NamePiece,
  RealisticCentury,
  RealisticPeriod,
  RealisticRegion,
  Setting,
  SyllablePool,
  Title,
} from "./types";

const allRealisticPeriods = Object.keys(realisticDataset) as RealisticPeriod[];

// Chance that a fantasy name is pulled from the curated real-name pool
// instead of built from the invented syllable pool, for extra variety.
// Живёт в cultureThreshold.ts: это доля источника, и порогу она нужна тем же
// числом, что движку, — иначе они разойдутся молча.
const FANTASY_REAL_NAME_CHANCE = FANTASY_CURATED_CHANCE;

export interface GenerateNamesOptions {
  setting: Setting;
  gender: GenderRequest;
  count: number;
  region?: RealisticRegion;
  century?: RealisticCentury;
  /** Строка из `countriesByRegion[region]`; без региона не значит ничего. */
  country?: string;
  /**
   * Раса фэнтезийного имени. Не указана или `"any"` — каждое имя получает
   * свою, см. `resolveRace`. На реалистичной стороне не значит ничего.
   */
  culture?: FantasyCultureRequest;
  includeTitle?: boolean;
  includeNickname?: boolean;
}

function pickRandom<T>(items: T[]): T {
  return items[Math.floor(Math.random() * items.length)];
}

function syllablesOf({ prefixes, suffixes }: SyllablePool): NamePiece {
  return [pickRandom(prefixes), pickRandom(suffixes)];
}

function textOf(piece: NamePiece, joiner = ""): string {
  return typeof piece === "string" ? piece : piece.join(joiner);
}

function withTitleAndNickname(
  baseName: string,
  title: string | undefined,
  epithet: string | undefined
): string {
  const withTitle = title ? `${title} ${baseName}` : baseName;
  return epithet ? `${withTitle} ${epithet}` : withTitle;
}

/**
 * Pre-modern European name stocks were strongly gendered and had no epicene
 * pool, so those periods carry no "neutral" names at all rather than an
 * invented placeholder list. A period offers a gender only if it has names
 * for it.
 */
export function periodSupportsGender(
  period: RealisticPeriod,
  gender: Gender
): boolean {
  return realisticDataset[period][gender].length > 0;
}

/** Что задал экран на реалистичной стороне, кроме пола. */
interface RealisticFilter {
  region?: RealisticRegion;
  century?: RealisticCentury;
  country?: string;
}

function culturesOf({ region, country }: RealisticFilter): string[] | undefined {
  if (!region || !country) return undefined;
  return countriesByRegion[region].find(({ id }) => id === country)?.cultures;
}

/** Имена ячейки, а при выбранной стране — только её. */
function namesIn(
  period: RealisticPeriod,
  gender: Gender,
  cultures: string[] | undefined
): CulturedName[] {
  const pool = realisticDataset[period][gender];
  return cultures
    ? pool.filter(({ culture }) => culture !== undefined && cultures.includes(culture))
    : pool;
}

function periodsFor(filter: RealisticFilter, gender: Gender): RealisticPeriod[] {
  const cultures = culturesOf(filter);
  return allRealisticPeriods.filter((period) => {
    const meta = realisticPeriodMeta[period];
    return (
      (!filter.region || meta.region === filter.region) &&
      (!filter.century || meta.century === filter.century) &&
      namesIn(period, gender, cultures).length > 0
    );
  });
}

// Whether any realistic period has data for this region+century+gender
// combination, and for the country when one is chosen. Used by the UI to
// disable filter combinations that would otherwise fall back.
export function hasRealisticPeriod(
  region: RealisticRegion | undefined,
  century: RealisticCentury | undefined,
  gender: GenderRequest = "any",
  country?: string
): boolean {
  const genders = gender === "any" ? REALISTIC_ANY : [gender];
  return genders.some(
    (one) => periodsFor({ region, century, country }, one).length > 0
  );
}

/** Сколько разных имён стоит за сочетанием: экран помечает тонкие. */
export function realisticNameCount(
  region: RealisticRegion | undefined,
  century: RealisticCentury | undefined,
  gender: GenderRequest,
  country?: string
): number {
  const filter = { region, century, country };
  const cultures = culturesOf(filter);
  const genders = gender === "any" ? REALISTIC_ANY : [gender];
  return new Set(
    genders.flatMap((one) =>
      periodsFor(filter, one).flatMap((period) =>
        namesIn(period, one, cultures).map(({ name }) => name)
      )
    )
  ).size;
}

function resolveRealisticPeriods(
  filter: RealisticFilter,
  gender: Gender
): { periods: RealisticPeriod[]; cultures: string[] | undefined } {
  // "any" is resolved into a real gender one level up, in buildName, so that
  // the coin lands once per name. Should it ever get this far it would be
  // read as a pool name and match nothing, so say which assumption broke
  // instead of silently falling back to the full mix.
  if ((gender as string) === "any") {
    throw new Error(
      'Gender "any" reached resolveRealisticPeriods: it must be resolved per name in buildName'
    );
  }

  // Пустое сочетание отпускает фильтры от слабого к сильному: сперва век,
  // потом страну, и только потом регион. Регион — самое сильное из того, что
  // задал мастер; раньше выбрасывали сразу его, и Северная Америка 600–1100
  // выдавала китайцев. Экран такие сочетания гасит.
  const { region, country } = filter;
  for (const attempt of [filter, { region, country }, { region }, {}]) {
    const periods = periodsFor(attempt, gender);
    if (periods.length > 0) {
      return { periods, cultures: culturesOf(attempt) };
    }
  }
  throw new Error(`No realistic period has names for gender "${gender}"`);
}

// How often the surname is drawn from the given name's own culture rather
// than from the whole region. Deliberately below 1: strict culture pairing
// reads as more authentic but is noticeably less varied — some countries
// contribute only ten surnames to the dataset — and for a GM tool variety
// matters slightly more than full historical accuracy. Raise it towards 1 for
// accuracy, lower it for variety.
const SAME_CULTURE_SURNAME_CHANCE = 0.7;

// The surname always follows the first name's own period — not the requested
// filter — so it stays consistent even when the filter is "any" and the drawn
// periods span several regions.
function surnamePoolFor(
  period: RealisticPeriod,
  culture: string | undefined,
  /**
   * Культуры, за которые нельзя выходить. Нужно человеческим регистрам
   * фэнтези: «широкий» пул — это пул **региона**, а южный регистр собран
   * фильтром внутри двух регионов, и без этого ограничения византиец три
   * раза из десяти получал бы чешскую фамилию (`Euphrosyne Sýkorová`) —
   * внутри реалистичной Восточной Европы это правда, внутри обещания
   * «средиземноморье» это брак.
   */
  onlyCultures?: string[]
): string[] {
  const periodPools = realisticPeriodSurnames[period];
  const region = realisticPeriodMeta[period].region;
  const ownPools = onlyCultures?.flatMap(
    (own) =>
      (periodPools ? periodPools[own] : realisticSurnamesByCulture[region][own]) ?? []
  );
  // Своих фамилий может не быть вовсе (Пуэрто-Рико): тогда пул региона.
  const widePool = ownPools?.length
    ? ownPools
    : periodPools
      ? Object.values(periodPools).flat()
      : realisticSurnames[region];

  if (!culture || Math.random() >= SAME_CULTURE_SURNAME_CHANCE) {
    return widePool;
  }

  // A culture with no surnames of its own falls back to the wide pool. Counted
  // in v0.24.0, this is now one country — Puerto Rico, whose notable people
  // are recorded in Wikidata as citizens of the United States — plus the
  // hand-written slugs of the pre-modern bands, which take bynames instead.
  // The older list here (CY, KG, TJ, PK) was closed by the Wikidata passes.
  const ownPool = periodPools
    ? periodPools[culture]
    : realisticSurnamesByCulture[region][culture];

  return ownPool?.length ? ownPool : widePool;
}

// Определение уехало в ./compose: его зовёт и перепись, которой движок
// импортировать нельзя — вышел бы круг. Здесь остаётся реэкспорт, чтобы
// публичный вход в модуль не менялся.
export { patronymicOf };

/**
 * Склеивает прозвище из основы и вершины. Вынесено и экспортировано, потому
 * что собирают его обе половины приложения: реалистичная через правило бинама,
 * фэнтезийная — как необязательное прозвище.
 */
export function compoundOf(rule: CompoundByname): string {
  return textOf(compoundPieceOf(rule), rule.joiner);
}

function compoundPieceOf({ stems, heads }: CompoundByname): NamePiece {
  return [pickRandom(stems), pickRandom(heads)];
}

/**
 * Свои титулы и прозвища регистра. У «любого» и у человеческих их нет: первому
 * нечего предпочесть, а вторые берут реалистичные, своей ячейки.
 */
function registerBynamesOf(culture: FantasyCultureRequest) {
  return culture === "any" || isFantasyHumanCulture(culture)
    ? undefined
    : fantasyRegisterBynames[culture];
}

/**
 * Фэнтезийное прозвище: половина случаев — эпитет «the Wise», половина —
 * сращение `Iron-Hand`. Пополам, а не вместо: эпитет — форма, которую от
 * фэнтези и ждут, а сращение даёт сотни комбинаций.
 *
 * Регистр сращение берёт своё всегда, эпитет — свой или общий поровну.
 */
function pickFantasyNickname(culture: FantasyCultureRequest): {
  text: string;
  piece: NamePiece;
} {
  const own = registerBynamesOf(culture);
  if (Math.random() < 0.5) {
    const rule = own?.compound ?? fantasyCompoundByname;
    const piece = compoundPieceOf(rule);
    return { text: textOf(piece, rule.joiner), piece };
  }
  const text = pickRandom(own && Math.random() < 0.5 ? own.epithets : fantasyEpithets);
  return { text, piece: text };
}

const fitsGender = (gender: Gender) => (title: Title) =>
  title.gender === undefined || title.gender === gender;

/** Все титулы, которые может получить носитель: свои регистра и общие. */
export function fantasyTitlesFor(
  gender: Gender,
  culture: FantasyCultureRequest
): Title[] {
  return [...(registerBynamesOf(culture)?.titles ?? []), ...fantasyTitles].filter(
    fitsGender(gender)
  );
}

/**
 * Монета перед словом, а не общий котёл: своих титулов у регистра около
 * тридцати против сотни общих, и в котле регистра не было бы слышно.
 */
function pickFantasyTitle(gender: Gender, culture: FantasyCultureRequest): string {
  const own = registerBynamesOf(culture)?.titles;
  const list = own && Math.random() < FANTASY_OWN_TITLE_CHANCE ? own : fantasyTitles;
  return pickRandom(list.filter(fitsGender(gender))).text;
}

function applyByname(
  rule: BynameRule,
  period: RealisticPeriod,
  culture: string,
  gender: Gender
): { text: string; piece: NamePiece } | undefined {
  const oneOf = (words: string[]) => {
    if (words.length === 0) return undefined;
    const text = pickRandom(words);
    return { text, piece: text };
  };
  if (rule.kind === "toponymic" || rule.kind === "descriptive") {
    const word = pickRandom(rule.kind === "toponymic" ? rule.places : rule.epithets);
    return { text: `${rule.particle} ${word}`, piece: [rule.particle, word] };
  }
  if (rule.kind === "compound") {
    const piece = compoundPieceOf(rule);
    return { text: textOf(piece, rule.joiner), piece };
  }
  if (rule.kind === "surname") {
    const own = realisticPeriodSurnames[period]?.[culture] ?? [];
    return own.length > 0
      ? oneOf(ownPeriodSurnames(period, culture, gender) ?? surnamesFittingGender(own, gender))
      : undefined;
  }

  // Irregular languages list their forms explicitly rather than having them
  // concatenated.
  if (rule.formsByGender) {
    return oneOf(
      Object.values(gender === "female" ? rule.formsByGender.female : rule.formsByGender.male)
    );
  }
  if (rule.forms) {
    return oneOf(Object.values(rule.forms));
  }

  // Patronymic: built from a male given name of the same culture, which is
  // why these multiply instead of needing their own word list.
  const fathers = realisticDataset[period].male.filter(
    (entry) => entry.culture === culture
  );
  if (fathers.length === 0) {
    return undefined;
  }

  const father = pickRandom(fathers).name;
  const text = patronymicOf(father, gender === "female" ? rule.female : rule.male);
  return { text, piece: [father, text] };
}

/**
 * The second element of a name in a period that predates surnames. Returns
 * the text plus the kind of the rule: a descriptive epithet is the same shape
 * as the optional nickname, and stacking them reads badly ("the Red the Wise").
 */
function buildByname(
  period: RealisticPeriod,
  culture: string | undefined,
  gender: Gender
): { text: string; piece: NamePiece; kind: BynameRule["kind"] } | undefined {
  const rules = culture ? realisticBynames[period]?.[culture] : undefined;
  if (!rules?.length) {
    return undefined;
  }

  const rule = pickRandom(rules);
  const made = applyByname(rule, period, culture!, gender);
  return made && { ...made, kind: rule.kind };
}

/**
 * Drops surnames whose grammatical gender does not fit the bearer, so a man
 * cannot end up as "Jakub Hristova" or "Mikael Pétursdóttir". Surnames the
 * rules do not recognise are invariant and stay in.
 *
 * Falls back to the unfiltered pool if filtering would leave nothing, which
 * can happen for a small single-gender pool.
 */
// Both views go in: the modern pools, and the historical period pools, whose
// Polish and Czech surnames are gendered just as much as the modern ones.
const surnameGenderIndex = buildSurnameGenderIndex({
  ...realisticSurnamesByCulture,
  ...periodSurnamesByGenderCulture,
});

function surnamesFittingGender(pool: string[], gender: Gender): string[] {
  const fitting = pool.filter((surname) => {
    const required = surnameGenderIndex.get(surname);
    return required === undefined || required === gender;
  });
  return fitting.length > 0 ? fitting : pool;
}

/**
 * The list a period draws titles from: its own where it has one, its era's
 * otherwise. See realisticTitlesByPeriod for why the override is keyed by
 * period rather than by region and era.
 */
export function titleListFor(period: RealisticPeriod): Title[] {
  return (
    realisticTitlesByPeriod[period] ??
    realisticTitlesByEra[realisticPeriodMeta[period].era]
  );
}

/**
 * The titles a bearer can actually carry: the gender has to fit, and so does
 * the culture. Untagged titles fit anybody; a title bound to cultures goes
 * only to names of those cultures, which is what keeps Jarl off an
 * Anglo-Saxon and Parson off a Spaniard. A name with no culture gets only the
 * open titles.
 */
export function titlesFor(
  period: RealisticPeriod,
  gender: Gender,
  culture?: string
): Title[] {
  const own =
    culture === undefined
      ? undefined
      : (realisticTitlesByPeriodCulture[period]?.[culture] ??
        realisticTitlesByCulture[culture]);
  return (own ?? titleListFor(period)).filter(
    (title) =>
      (title.gender === undefined || title.gender === gender) &&
      (title.cultures === undefined ||
        (culture !== undefined && title.cultures.includes(culture)))
  );
}

// Falls back to the unfiltered list rather than throwing if a period ever
// ends up with nothing for a bearer; a test keeps that from happening
// silently.
function pickTitle(
  period: RealisticPeriod,
  gender: Gender,
  culture: string | undefined,
  // Begum, Acharya and Munshi are both a title and a second element, and
  // "Begum Razia Begum" is nobody's name.
  secondElement: string
): string {
  const fitting = titlesFor(period, gender, culture).filter(
    ({ text }) => text !== secondElement
  );
  return pickRandom(fitting.length > 0 ? fitting : titleListFor(period)).text;
}

/**
 * Прозвище своей эпохи и своего пола. Слово, которое в имени уже стоит, второй
 * раз не берётся: «John Fox "Fox"» — это не прозвище.
 */
function pickNickname(
  period: RealisticPeriod,
  gender: Gender,
  taken: (string | undefined)[]
): string {
  const words = new Set(taken.map((word) => word?.toLowerCase()));
  const free = nicknamesFor(period, gender).filter(
    ({ text }) => !words.has(text.replace(/^the |"/g, "").toLowerCase())
  );
  return pickRandom(free).text;
}

function buildRealisticName(
  gender: Gender,
  filter: RealisticFilter,
  includeTitle: boolean,
  includeNickname: boolean
): GeneratedName {
  const { periods, cultures } = resolveRealisticPeriods(filter, gender);
  const period = pickRandom(periods);
  const firstName = pickRandom(namesIn(period, gender, cultures));
  return {
    ...composeRealisticName(
      period,
      firstName,
      gender,
      includeTitle,
      includeNickname,
      cultures
    ),
    origin: { period, culture: firstName.culture },
  };
}

/** Имя без подписи, откуда оно: её ставит тот, кто знает запрос. */
type NameWithParts = Omit<GeneratedName, "origin">;


/**
 * Сборка имени из уже выбранных ячейки и имени — всё, что идёт после выбора.
 * Вынесено отдельно затем, что человеческие регистры фэнтези (фаза 5) берут
 * те же ячейки, но выбирают имя своим фильтром: байнеймы, фамилии, титулы и
 * согласование по полу у них должны работать ровно так же, а не похоже.
 */
function composeRealisticName(
  period: RealisticPeriod,
  firstName: CulturedName,
  gender: Gender,
  includeTitle: boolean,
  includeNickname: boolean,
  onlyCultures?: string[]
): NameWithParts {
  // Periods listed in realisticBynames have no hereditary surnames, so the
  // second element is a byname instead. A culture with no rules there (the
  // untagged placeholder names) still falls back to a surname.
  const byname = realisticBynames[period]
    ? buildByname(period, firstName.culture, gender)
    : undefined;

  const secondElement =
    byname?.text ??
    pickRandom(
      surnamesFittingGender(
        surnamePoolFor(period, firstName.culture, onlyCultures),
        gender
      )
    );
  // Chinese and Japanese periods mark which half is the family name by
  // upper-casing it; see markFamilyName in types.ts. Guarded on byname so a
  // byname can never be shouted as though it were a surname. A rule that only
  // says "take the surname from your own list" is a surname, as in Taiwan.
  const marked =
    realisticPeriodMeta[period].markFamilyName === true &&
    (byname === undefined || byname.kind === "surname");
  const baseName = `${firstName.name} ${
    marked ? secondElement.toUpperCase() : secondElement
  }`;

  // Составное прозвище — такое же описательное, как «the Red»: оно тоже
  // говорит, каков человек, и вешать поверх него ещё и эпитет значит выдать
  // «Bloodaxe the Wise». Поэтому оно гасит необязательное прозвище так же.
  const isDescriptive = byname?.kind === "descriptive" || byname?.kind === "compound";
  const title = includeTitle
    ? pickTitle(period, gender, firstName.culture, secondElement)
    : undefined;
  const nickname =
    includeNickname && !isDescriptive
      ? pickNickname(period, gender, [title, firstName.name, secondElement])
      : undefined;

  return {
    name: withTitleAndNickname(baseName, title, nickname),
    parts: {
      gender,
      title,
      given: firstName.name,
      second: byname?.piece ?? secondElement,
      rule: byname?.kind,
      nickname,
      cell: { period, culture: firstName.culture },
    },
  };
}

/**
 * Регистры, которые экран имеет право показать.
 *
 * Порог — доля выдач, где в группе из шести персонажей повторилась половина
 * имени; считает его [cultureThreshold.ts](./cultureThreshold.ts), и там же
 * записано, почему он считает долю, а не длину массива. Здесь остаётся только
 * одно: откуда у регистра берётся описание источников.
 */
export function fantasyCultureDepth(culture: FantasyCulture): FantasyCultureDepth {
  // Две сборки, но обе дают одно и то же — список источников, а порог между
  // ними не различает ничего. Человеческий регистр источники не объявляет, а
  // считает: за ним стоят реалистичные ячейки, и их глубину знает только
  // перепись. Выдуманные объявляют строкой в данных.
  return isFantasyHumanCulture(culture)
    ? humanRegisterDepth(culture)
    : fantasyCultureInventory[culture];
}

/**
 * Порог и его тип переэкспортируются отсюда: экран и тесты знают движок, а
 * не модуль расчёта, и знать его им незачем.
 */
export {
  FANTASY_CULTURE_MAX_REPEAT,
  FANTASY_CULTURE_MIN_POOL,
  fantasyCultureIsOffered,
  fantasyCultureRepeatRates,
} from "./cultureThreshold";

export type { FantasyCultureDepth } from "./cultureThreshold";

const ALL_FANTASY_CULTURES: FantasyCulture[] = [
  "elvish",
  "dwarvish",
  "orcish",
  "halfling",
  "draconic",
  "infernal",
  "human_north",
  "human_south",
];

/**
 * Считается из самих данных, а не перечисляется руками: фаза 3 включит
 * селектор тем, что допишет слова, не трогая ни движок, ни экран.
 */
export const offeredFantasyCultures: FantasyCulture[] = ALL_FANTASY_CULTURES.filter(
  (culture) => fantasyCultureIsOffered(fantasyCultureDepth(culture))
);

/**
 * Имя под выбранным регистром: своя решётка регистра в 60% выдач,
 * курированный фонд регистра в 40%. Те же доли, которыми запрос «любой»
 * смешивает общую решётку с общим фондом, и то же число
 * `FANTASY_CURATED_CHANCE`, которым их считает порог.
 *
 * Регистр без своей решётки берёт имя целиком из списка — поведение до фазы
 * 3, и для пяти регистров из шести оно сегодняшнее. Чужую решётку не
 * подставляем даже молча: она выдала бы «Thorgard» за дракона, потому что
 * три общие решётки звучат гномом, эльфом и полуросликом.
 */
function buildFantasyCultureFirstName(
  culture: FantasyCulture,
  gender: Gender
): NamePiece {
  const lattice = fantasyCultureMechanisms[culture]?.syllables?.[gender];
  const curated = fantasyRealNamesByCulture[culture]?.[gender] ?? [];
  const takeCurated =
    curated.length > 0 &&
    (lattice === undefined || Math.random() < FANTASY_REAL_NAME_CHANCE);

  if (takeCurated) {
    return pickRandom(curated);
  }
  if (lattice) {
    return syllablesOf(lattice);
  }
  throw new Error(
    `Fantasy culture "${culture}" has no ${gender} names: its pools are phase 3 work`
  );
}

/**
 * Фамилия под выбранным регистром: произведение словосложения, если регистр
 * его объявил, иначе размеченный список.
 *
 * Произведение список **заменяет**, а не дополняет, — но не вытесняет
 * совсем: доля размеченных тридцати выбрана там, где сумма долей повтора
 * минимальна, и смесь повторяется реже произведения в одиночку. Расчёт лежит
 * у данных регистра.
 */
function buildFantasyCultureSurname(culture: FantasyCulture): NamePiece {
  const { compoundSurnames, curatedSurnameChance = 0 } =
    fantasyCultureMechanisms[culture] ?? {};
  const curated = fantasySurnamesByCulture[culture] ?? fantasySurnames;

  if (compoundSurnames && Math.random() >= curatedSurnameChance) {
    return compoundPieceOf(compoundSurnames);
  }
  return pickRandom(curated);
}

/**
 * Поля пола, которые регистр умеет выдавать. Спрашивается запросом «любой
 * пол»: монета на три стороны отправляла бы треть запросов в пустой пул —
 * у гнома нет третьего набора, у полурослика есть только он.
 *
 * Пустой ответ возвращается как есть, чтобы отказ пришёл из
 * `buildFantasyCultureFirstName` и назвал регистр, а не из `pickRandom`
 * одной строкой позже.
 */
function fantasyCultureGenders(culture: FantasyCulture): Gender[] {
  const mechanisms = fantasyCultureMechanisms[culture];
  return FANTASY_ANY.filter(
    (gender) =>
      mechanisms?.syllables?.[gender] !== undefined ||
      (fantasyRealNamesByCulture[culture]?.[gender]?.length ?? 0) > 0
  );
}

/**
 * Глубина человеческого регистра считается из реалистичных данных, а не из
 * списка слов: слов у него и нет. Обе половины меряются той же конвенцией,
 * что и остальные регистры, — **различные слова**, и каждый пол отдельно:
 * порог проверит обе клетки сам.
 */
function humanRegisterDepth(culture: FantasyHumanCulture): FantasyCultureDepth {
  const register = fantasyHumanRegisters[culture];
  const firstNames: Record<"male" | "female", Set<string>> = {
    male: new Set(),
    female: new Set(),
  };
  const seconds: Record<"male" | "female", Set<string>> = {
    male: new Set(),
    female: new Set(),
  };

  for (const period of register.periods) {
    for (const gender of ["male", "female"] as const) {
      for (const entry of humanRegisterNames(culture, period, gender)) {
        firstNames[gender].add(entry.name);
      }
      for (const word of secondElementCensus(period, gender, register.cultures)
        .words) {
        seconds[gender].add(word);
      }
    }
  }

  return {
    firstNames: {
      male: countedPool(firstNames.male.size),
      female: countedPool(firstNames.female.size),
    },
    surnames: {
      male: countedPool(seconds.male.size),
      female: countedPool(seconds.female.size),
    },
  };
}

/**
 * Имена ячейки, оставшиеся регистру после фильтра по культуре. Фильтра нет —
 * ячейка берётся целиком, и это сознательно: см. `fantasyHumanRegisters`.
 */
function humanRegisterNames(
  culture: FantasyHumanCulture,
  period: RealisticPeriod,
  gender: Gender
): CulturedName[] {
  const { cultures } = fantasyHumanRegisters[culture];
  const names = realisticDataset[period][gender];
  if (cultures === undefined) {
    return names;
  }
  return names.filter(
    (entry) => entry.culture !== undefined && cultures.includes(entry.culture)
  );
}

/**
 * Имя человеческого регистра собирается тем же кодом, что и реалистичное:
 * байнейм своей культуры, фамилия со своим согласованием по полу, титул своей
 * ячейки. Фэнтезийный титул здесь был бы хуже — `Archmage` поверх норвежца
 * 1100 года читается как из другой игры, тогда как `Jarl` ячейка уже знает и
 * выдаёт только скандинавам.
 */
function buildHumanRegisterName(
  culture: FantasyHumanCulture,
  gender: Gender,
  includeTitle: boolean,
  includeNickname: boolean
): NameWithParts {
  const { periods, cultures } = fantasyHumanRegisters[culture];
  const filled = periods.filter(
    (period) => humanRegisterNames(culture, period, gender).length > 0
  );
  const period = pickRandom(filled);
  return composeRealisticName(
    period,
    pickRandom(humanRegisterNames(culture, period, gender)),
    gender,
    includeTitle,
    includeNickname,
    cultures
  );
}

function buildFantasyName(
  gender: Gender,
  culture: FantasyCultureRequest,
  includeTitle: boolean,
  includeNickname: boolean
): NameWithParts {
  if (culture !== "any" && isFantasyHumanCulture(culture)) {
    return buildHumanRegisterName(culture, gender, includeTitle, includeNickname);
  }
  const given: NamePiece =
    culture === "any"
      ? Math.random() < FANTASY_REAL_NAME_CHANCE
        ? pickRandom(fantasyRealNames[gender])
        : syllablesOf(fantasyDataset[gender])
      : buildFantasyCultureFirstName(culture, gender);
  const second: NamePiece =
    culture === "any"
      ? pickRandom(fantasySurnames)
      : buildFantasyCultureSurname(culture);
  const title = includeTitle ? pickFantasyTitle(gender, culture) : undefined;
  const nickname = includeNickname ? pickFantasyNickname(culture) : undefined;

  return {
    name: withTitleAndNickname(
      `${textOf(given)} ${textOf(second)}`,
      title,
      nickname?.text
    ),
    parts: { gender, title, given, second, nickname: nickname?.piece },
  };
}

/**
 * Resolves "any" into a gender the pools are actually filed under. The one
 * place the coin is flipped, and it is flipped here because this runs once
 * per name: asked for twenty names and told the asker does not care, the
 * generator should answer the question twenty times rather than once. A coin
 * per request would hand back twenty men and read as a broken filter.
 *
 * The realistic side gets the two pools the data is filed under. The neutral
 * one stays out: 166 of its 230 entries are already in the masculine or
 * feminine pool of the same cell, and its thresholds were never comparable
 * between cells (ROADMAP, v0.24.0). Fantasy gets all three, because there the
 * third set is a third sound palette — eight prefixes and eight suffixes of
 * its own — rather than a count or a duplicate.
 *
 * Measured before this was written: no cell holds one gender and not the
 * other, so the coin cannot land on an empty pool. If one ever does, the
 * fallback in resolveRealisticPeriods releases the region — the interface
 * defect already on the list, not something this introduces.
 */
const REALISTIC_ANY: Gender[] = ["male", "female"];
const FANTASY_ANY: Gender[] = ["male", "female", "neutral"];

function resolveGender(
  setting: Setting,
  gender: GenderRequest,
  filter: RealisticFilter,
  culture: FantasyCultureRequest
): Gender {
  if (gender !== "any") {
    return gender;
  }
  // У страны бывает записан один пол: до v0.54.0 так стоял Катар XX века, двадцать мужских имён и
  // ни одного женского. Монета, упавшая на пустой, отпустила бы век.
  if (setting === "realistic") {
    const served = REALISTIC_ANY.filter((one) => periodsFor(filter, one).length > 0);
    return pickRandom(served.length > 0 ? served : REALISTIC_ANY);
  }
  // Человеческий регистр живёт на реалистичных данных, а они филированы двумя
  // полями: третий набор там пуст, и монета на три стороны выдавала бы треть
  // запросов в пустоту. Монетой решается именно это, а не вкус: третий набор
  // у фэнтези — третья звуковая палитра, у человеческого регистра её нет.
  if (culture !== "any" && isFantasyHumanCulture(culture)) {
    return pickRandom(REALISTIC_ANY);
  }
  // Выдуманный регистр — то же самое соображение, только поля у каждого свои:
  // у гнома мужское и женское, у полурослика один третий набор. Запрос «весь
  // фонд» берёт все три, потому что там филированы все три.
  if (culture === "any") {
    return pickRandom(FANTASY_ANY);
  }
  const served = fantasyCultureGenders(culture);
  return pickRandom(served.length > 0 ? served : FANTASY_ANY);
}

/**
 * «Любая раса» решается один раз на имя, как и «любой пол»: имя собирается
 * целиком по правилам одной расы, и подпись под ним её называет. Общий фонд
 * расы не помнит, и подписать взятое из него было бы нечем.
 *
 * Общий фонд остался третьему набору, `neutral`: у рас его нет, а с экрана он
 * не запрашивается.
 */
function resolveRace(
  culture: FantasyCultureRequest,
  gender: GenderRequest
): FantasyCultureRequest {
  if (culture !== "any") return culture;
  const served = offeredFantasyCultures.filter((race) => {
    const genders = isFantasyHumanCulture(race) ? REALISTIC_ANY : fantasyCultureGenders(race);
    return gender === "any" ? genders.length > 0 : genders.includes(gender);
  });
  return served.length > 0 ? pickRandom(served) : "any";
}

function buildName(
  setting: Setting,
  requested: GenderRequest,
  filter: RealisticFilter,
  requestedRace: FantasyCultureRequest,
  includeTitle: boolean,
  includeNickname: boolean
): GeneratedName {
  const culture = setting === "fantasy" ? resolveRace(requestedRace, requested) : requestedRace;
  const gender = resolveGender(setting, requested, filter, culture);
  if (setting === "realistic") {
    return buildRealisticName(gender, filter, includeTitle, includeNickname);
  }
  return {
    ...buildFantasyName(gender, culture, includeTitle, includeNickname),
    origin: { race: culture },
  };
}

export function generateNamesWithOrigin({
  setting,
  gender,
  count,
  region,
  century,
  country,
  culture = "any",
  includeTitle = false,
  includeNickname = false,
}: GenerateNamesOptions): GeneratedName[] {
  const names = new Map<string, GeneratedName>();
  const maxAttempts = count * 50;

  let attempts = 0;
  while (names.size < count && attempts < maxAttempts) {
    const made = buildName(
      setting,
      gender,
      { region, century, country },
      culture,
      includeTitle,
      includeNickname
    );
    if (!names.has(made.name)) names.set(made.name, made);
    attempts++;
  }

  return Array.from(names.values());
}

export function generateNames(options: GenerateNamesOptions): string[] {
  return generateNamesWithOrigin(options).map(({ name }) => name);
}
