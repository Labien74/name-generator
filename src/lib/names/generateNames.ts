import { fantasyDataset } from "./datasets/fantasy";
import { fantasyRealNames } from "./datasets/fantasyRealNames";
import { fantasySurnames } from "./datasets/fantasySurnames";
import { fantasyTitles, fantasyEpithets } from "./datasets/fantasyTitlesAndEpithets";
import { realisticDataset, realisticPeriodMeta } from "./datasets/realistic";
import { realisticSurnames, realisticSurnamesByCulture } from "./datasets/realisticSurnames";
import {
  realisticPeriodSurnames,
  periodSurnamesByGenderCulture,
} from "./datasets/realisticPeriodSurnames";
import { realisticBynames } from "./datasets/realisticBynames";
import { buildSurnameGenderIndex } from "./datasets/surnameGender";
import {
  realisticTitlesByEra,
  realisticTitlesByPeriod,
  realisticEpithets,
} from "./datasets/realisticTitlesAndEpithets";
import type {
  BynameRule,
  Gender,
  RealisticCentury,
  RealisticPeriod,
  RealisticRegion,
  Setting,
  SyllableDataset,
  Title,
} from "./types";

const allRealisticPeriods = Object.keys(realisticDataset) as RealisticPeriod[];

// Chance that a fantasy name is pulled from the curated real-name pool
// instead of built from the invented syllable pool, for extra variety.
const FANTASY_REAL_NAME_CHANCE = 0.4;

export interface GenerateNamesOptions {
  setting: Setting;
  gender: Gender;
  count: number;
  region?: RealisticRegion;
  century?: RealisticCentury;
  includeTitle?: boolean;
  includeNickname?: boolean;
}

function pickRandom<T>(items: T[]): T {
  return items[Math.floor(Math.random() * items.length)];
}

function buildSyllableName(dataset: SyllableDataset, gender: Gender): string {
  const { prefixes, suffixes } = dataset[gender];
  return `${pickRandom(prefixes)}${pickRandom(suffixes)}`;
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

function periodMatches(
  period: RealisticPeriod,
  region: RealisticRegion | undefined,
  century: RealisticCentury | undefined,
  gender: Gender | undefined
): boolean {
  const meta = realisticPeriodMeta[period];
  return (
    (!region || meta.region === region) &&
    (!century || meta.century === century) &&
    (!gender || periodSupportsGender(period, gender))
  );
}

// Whether any realistic period has data for this region+century+gender
// combination. Used by the UI to disable filter combinations that would
// otherwise fall back to the full mix.
export function hasRealisticPeriod(
  region: RealisticRegion | undefined,
  century: RealisticCentury | undefined,
  gender?: Gender
): boolean {
  return allRealisticPeriods.some((period) =>
    periodMatches(period, region, century, gender)
  );
}

function resolveRealisticPeriods(
  region: RealisticRegion | undefined,
  century: RealisticCentury | undefined,
  gender: Gender
): RealisticPeriod[] {
  const withGender = allRealisticPeriods.filter((period) =>
    periodSupportsGender(period, gender)
  );

  // Everything below assumes at least one period can serve the gender. If a
  // pool is ever emptied and that stops being true, fail with a readable
  // message instead of letting pickRandom hand back undefined and blowing up
  // one line later on realisticDataset[undefined].
  if (withGender.length === 0) {
    throw new Error(`No realistic period has names for gender "${gender}"`);
  }

  if (!region && !century) {
    return withGender;
  }

  const matching = withGender.filter((period) =>
    periodMatches(period, region, century, gender)
  );

  // No period matches this combination (e.g. sparse data, or "neutral" on a
  // pre-modern century) — fall back to the full mix for that gender rather
  // than returning nothing.
  return matching.length > 0 ? matching : withGender;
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
  culture: string | undefined
): string[] {
  const periodPools = realisticPeriodSurnames[period];
  const widePool = periodPools
    ? Object.values(periodPools).flat()
    : realisticSurnames[realisticPeriodMeta[period].region];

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
    : realisticSurnamesByCulture[realisticPeriodMeta[period].region][culture];

  return ownPool?.length ? ownPool : widePool;
}

/**
 * Joins the name of the father and the patronymic particle. The one piece of
 * morphology applied: a genitive s is not doubled, so Magnus gives Magnusson
 * and Niels gives Nielsen — the forms actually written — instead of
 * Magnussson and Nielssen.
 *
 * Danish keeps both after -us, so Rasmus gives Rasmussen. Languages that
 * inflect the father's name more than that (Icelandic, Finnish, Russian) list
 * their forms instead of coming through here.
 */
export function patronymicOf(
  father: string,
  { prefix, suffix }: { prefix?: string; suffix?: string }
): string {
  const merges =
    suffix !== undefined &&
    father.endsWith("s") &&
    suffix.startsWith("s") &&
    !(suffix === "sen" && father.endsWith("us"));
  const ending = merges ? suffix.slice(1) : suffix ?? "";
  return `${prefix ? `${prefix} ` : ""}${father}${ending}`;
}

function applyByname(
  rule: BynameRule,
  period: RealisticPeriod,
  culture: string,
  gender: Gender
): string | undefined {
  if (rule.kind === "toponymic") {
    return `${rule.particle} ${pickRandom(rule.places)}`;
  }
  if (rule.kind === "descriptive") {
    return `${rule.particle} ${pickRandom(rule.epithets)}`;
  }
  if (rule.kind === "surname") {
    const own = realisticPeriodSurnames[period]?.[culture] ?? [];
    return own.length > 0 ? pickRandom(surnamesFittingGender(own, gender)) : undefined;
  }

  // Irregular languages list their forms explicitly rather than having them
  // concatenated.
  if (rule.formsByGender) {
    const forms = Object.values(
      gender === "female" ? rule.formsByGender.female : rule.formsByGender.male
    );
    return forms.length > 0 ? pickRandom(forms) : undefined;
  }
  if (rule.forms) {
    const forms = Object.values(rule.forms);
    return forms.length > 0 ? pickRandom(forms) : undefined;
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
  return patronymicOf(father, gender === "female" ? rule.female : rule.male);
}

/**
 * The second element of a name in a period that predates surnames. Returns
 * the text plus whether it was a descriptive epithet, because the optional
 * nickname is the same shape and stacking them reads badly ("the Red the
 * Wise").
 */
function buildByname(
  period: RealisticPeriod,
  culture: string | undefined,
  gender: Gender
): { text: string; isDescriptive: boolean } | undefined {
  const rules = culture ? realisticBynames[period]?.[culture] : undefined;
  if (!rules?.length) {
    return undefined;
  }

  const rule = pickRandom(rules);
  const text = applyByname(rule, period, culture!, gender);
  return text ? { text, isDescriptive: rule.kind === "descriptive" } : undefined;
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
  return titleListFor(period).filter(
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
  culture?: string
): string {
  const fitting = titlesFor(period, gender, culture);
  return pickRandom(fitting.length > 0 ? fitting : titleListFor(period)).text;
}

function buildRealisticName(
  gender: Gender,
  region: RealisticRegion | undefined,
  century: RealisticCentury | undefined,
  includeTitle: boolean,
  includeNickname: boolean
): string {
  const periods = resolveRealisticPeriods(region, century, gender);
  const period = pickRandom(periods);
  const firstName = pickRandom(realisticDataset[period][gender]);

  // Periods listed in realisticBynames have no hereditary surnames, so the
  // second element is a byname instead. A culture with no rules there (the
  // untagged placeholder names) still falls back to a surname.
  const byname = realisticBynames[period]
    ? buildByname(period, firstName.culture, gender)
    : undefined;

  const secondElement =
    byname?.text ??
    pickRandom(
      surnamesFittingGender(surnamePoolFor(period, firstName.culture), gender)
    );
  // Chinese and Japanese periods mark which half is the family name by
  // upper-casing it; see markFamilyName in types.ts. Guarded on byname so a
  // byname can never be shouted as though it were a surname.
  const marked =
    realisticPeriodMeta[period].markFamilyName === true && byname === undefined;
  const baseName = `${firstName.name} ${
    marked ? secondElement.toUpperCase() : secondElement
  }`;

  return withTitleAndNickname(
    baseName,
    includeTitle
      ? pickTitle(period, gender, firstName.culture)
      : undefined,
    includeNickname && !byname?.isDescriptive
      ? pickRandom(realisticEpithets)
      : undefined
  );
}

function buildFantasyName(
  gender: Gender,
  includeTitle: boolean,
  includeNickname: boolean
): string {
  const firstName =
    Math.random() < FANTASY_REAL_NAME_CHANCE
      ? pickRandom(fantasyRealNames[gender])
      : buildSyllableName(fantasyDataset, gender);
  const surname = pickRandom(fantasySurnames);
  const baseName = `${firstName} ${surname}`;

  return withTitleAndNickname(
    baseName,
    includeTitle ? pickRandom(fantasyTitles[gender]) : undefined,
    includeNickname ? pickRandom(fantasyEpithets) : undefined
  );
}

function buildName(
  setting: Setting,
  gender: Gender,
  region: RealisticRegion | undefined,
  century: RealisticCentury | undefined,
  includeTitle: boolean,
  includeNickname: boolean
): string {
  if (setting === "realistic") {
    return buildRealisticName(gender, region, century, includeTitle, includeNickname);
  }
  return buildFantasyName(gender, includeTitle, includeNickname);
}

export function generateNames({
  setting,
  gender,
  count,
  region,
  century,
  includeTitle = false,
  includeNickname = false,
}: GenerateNamesOptions): string[] {
  const names = new Set<string>();
  const maxAttempts = count * 50;

  let attempts = 0;
  while (names.size < count && attempts < maxAttempts) {
    names.add(buildName(setting, gender, region, century, includeTitle, includeNickname));
    attempts++;
  }

  return Array.from(names);
}
