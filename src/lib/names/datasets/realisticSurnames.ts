import { cleaned } from "./cleanup";
import type { RealisticRegion } from "../types";
import importedSurnames from "../data-import/imported-surnames.json";
import { japaneseSurnames } from "./japaneseSurnames";
import { wikidataSurnames } from "./wikidataSurnames";
import { inRegion, neighbourSeconds } from "./indiaNeighboursTaiwanNames";
import { derivedFeminineSurnames } from "./surnameGender";
import { swedishSurnames } from "./nordic";
import { capCommunitySurnames } from "./communities";
import { centralAsianLabelNames } from "./centralAsianLabelNames";
import { africanLabelNames, withLabelNames } from "./africanLabelNames";
import { importRegionKey, regionHere } from "./importRegions";
import { menaModernSurnames } from "./menaNames";
import { menaLabelNames, withoutMisreadSurnames } from "./menaLabelNames";
import { withArabiaSurnames } from "./arabiaNames";
import { withLastSixSurnames, withoutMisread } from "./lastSixLabelNames";
import { latinAmericaModernSurnames } from "./latinAmericaModernNames";
import { greekModernSurnames, nordicModernSurnames } from "./nordicGreekModernNames";
import { africanModernSurnames } from "./africanNames";
import { westernEurope20thSurnames } from "./westernEurope20thCenturyNames";
import { centralAsianModernSurnames } from "./centralAsianModernNames";
import { tajikModernSurnames } from "./tajikSurnames";
import { canadianSurnames } from "./canadianNames";
import { unitedStatesSurnames } from "./unitedStatesNames";

type ImportedEntry = { country: string; name: string };

const imported = importedSurnames as Record<string, ImportedEntry[]>;

/**
 * Surnames added on top of the CC0 import, keyed by region and then by the
 * same country codes the import uses. Japan had 112 surnames, the thinnest
 * pool of any region with a sizeable name list; see japaneseSurnames.ts for
 * the source and licence.
 */
const extraSurnamesByCulture: Partial<
  Record<RealisticRegion, Record<string, string[]>>
> = {
  japan: { JP: japaneseSurnames },
  ...wikidataSurnames,
  // Pakistan, topped up with local surnames; see lastSixLabelNames.ts.
  india: withLastSixSurnames("india", wikidataSurnames.india ?? {}),
  // Western Europe keeps everything the import and the earlier Wikidata pass
  // gave it and adds the 20th-century count on top, per country. The fault
  // this fixes is per culture, not per region: the engine takes the surname
  // from the given name's own culture seven times in ten, and the region's
  // pools ran from 27 words (Netherlands) to 110 (Portugal), with Switzerland
  // holding none at all. See westernEurope20thCenturyNames.ts.
  western_europe: {
    ...wikidataSurnames.western_europe,
    ...Object.fromEntries(
      Object.entries(westernEurope20thSurnames).map(([country, counted]) => [
        country,
        [...(wikidataSurnames.western_europe?.[country] ?? []), ...counted],
      ])
    ),
  },
  // The five Central Asian republics, counted on the 21st-century cohort and
  // added per country on top of the import's 33 Kazakh words and the earlier
  // Wikidata pools for KG and TJ. Uzbekistan and Turkmenistan had no surname
  // in this project at all. See centralAsianModernNames.ts.
  central_asia: {
    ...wikidataSurnames.central_asia,
    ...Object.fromEntries(
      Object.entries(centralAsianModernSurnames).map(([country, counted]) => [
        country,
        [...(wikidataSurnames.central_asia?.[country] ?? []), ...counted],
      ])
    ),
  },
  // Fifteen countries, a hundred and fifty words each, on top of the import and
  // the earlier Wikidata pools. Costa Rica, Cuba, the Dominican Republic and
  // Puerto Rico had no surname at all. See latinAmericaModernNames.ts.
  latin_america: Object.fromEntries(
    Object.entries(latinAmericaModernSurnames).map(([country, counted]) => [
      country,
      [...(wikidataSurnames.latin_america?.[country] ?? []), ...counted],
    ])
  ),
  // Greece and Cyprus, counted deeper. The import files them under western
  // Europe, this project under eastern; see importRegions.ts.
  eastern_europe: { ...wikidataSurnames.eastern_europe, ...greekModernSurnames },
  // Four Nordic countries counted off Wikidata, Sweden from its statistics
  // office. Denmark had the twenty words of the import and nothing else.
  northern_europe: { ...nordicModernSurnames, SE: swedishSurnames },
  // The whole Middle Eastern and North African pool is an addition: the CC0
  // import covers none of the 21 countries. Counted off the same records the
  // given names came from, and filed by country, so Yilmaz stays Turkish and
  // Cohen Israeli. Both modern cells share it — a surname does not turn over
  // between two adjacent cohorts the way a given name does, and the two halves
  // of the count share 47% as it is.
  mena: withArabiaSurnames(
    withLabelNames(
      withoutMisread(withoutMisreadSurnames(menaModernSurnames)),
      menaLabelNames.surnames
    )
  ),
  // The whole sub-Saharan African pool is an addition too, for the same
  // reason: the CC0 import covers none of the eleven countries. Counted on the
  // same records as the given names and filed by country, so Ndiaye stays
  // Senegalese and Mensah Ghanaian, and shared by both modern cells — see
  // africanNames.ts for why sharing is what keeps three of them above the
  // fifty-surname floor.
  subsaharan_africa: withLabelNames(
    africanModernSurnames,
    africanLabelNames.surnames
  ),
  // Canada, in its two funds. The whole of it is an addition too: the import
  // files one country under this region, the United States, so until v0.16.0
  // the region had no Canadian surname at all. Counted on the same cohort as
  // the German and Greek pools above and shared by both modern cells — see
  // canadianNames.ts.
  // Canada, and the second rank of the American fund. The import files one
  // country under this region, the United States, and gives it the census top
  // hundred; the count adds 320 words below that rank. See
  // unitedStatesNames.ts for why the American half needed counting at all.
  north_america: { ...canadianSurnames, US: unitedStatesSurnames },
};

/**
 * Records the CC0 count shipped in Cyrillic, with the Latin form this project
 * files them under.
 *
 * Two of Kazakhstan's 33 surnames were never converted: «Серик» and
 * «Серикбай». They are not foreign strays in a Kazakh list — the same slice
 * already carries Amangeldy, Bolat, Marat and Murat, the modern Kazakh
 * practice of taking the father's given name as a surname with no suffix.
 * Those four arrived romanised and these two did not, so the fix is
 * transliteration, not deletion: dropping them would cost two real surnames
 * out of a fund of 33, and leaving them generates "Aigul Серик".
 *
 * The forms follow the ones the count itself uses rather than a standard:
 * this list writes Цой as Tsoi, so ай becomes ai and Серікбай becomes
 * Serikbai. Picking BGN/PCGN here would put Serikbay next to Tsoi and
 * Iusupov, which is the kind of mixed romanisation that reads as a bug.
 *
 * The source file is not edited — it is the count as published, and
 * corrections live in code where they can carry their reason. Same rule as
 * the Nordic and Greek moves (importRegions.ts) and the names the count calls
 * given names and this project does not (NOT_A_GIVEN_NAME in realistic.ts).
 */
const ROMANISED: Record<string, string> = {
  Серик: "Serik",
  Серикбай: "Serikbai",
};

/**
 * Drops pinyin tone marks from the Chinese pool, matching what realistic.ts
 * does to the Chinese given names. Without this the two halves disagree and
 * a name comes out as "Yuze Chén" — no tones on one side, tones on the other.
 *
 * Applied to China only: the same combining marks carry Japanese macrons,
 * where the length they mark is part of the name.
 */
function plainChinese(region: RealisticRegion, names: string[]): string[] {
  if (region !== "china") return names;
  return names.map((name) =>
    name.normalize("NFD").replace(/[̀-ͯ]/g, "").normalize("NFC")
  );
}

/**
 * Every region, written out, because nothing in the code holds a runtime list
 * of them: the union is a type and types are gone by then.
 *
 * Written out and then checked by the compiler. The list used to be a plain
 * `RealisticRegion[]`, which type-checks while a region is missing from it —
 * and a region missing here gets no entry in the records below, so
 * `realisticSurnames.<region>` is `undefined` at run time and the first draw
 * for it throws. `_NoRegionLeftOut` turns that into a compile error: adding a
 * region to the union without adding it here no longer builds.
 */
const ALL_REGIONS = [
  "western_europe",
  "eastern_europe",
  "northern_europe",
  "north_america",
  "latin_america",
  "central_asia",
  "mena",
  "subsaharan_africa",
  "india",
  "japan",
  "china",
] as const satisfies readonly RealisticRegion[];

/**
 * Compile error if a region of the union is missing from ALL_REGIONS. Never
 * referenced on purpose — the check is that it resolves at all.
 */
type AllListed<T extends never> = T;
// eslint-disable-next-line @typescript-eslint/no-unused-vars
type _NoRegionLeftOut = AllListed<
  Exclude<RealisticRegion, (typeof ALL_REGIONS)[number]>
>;

// The same imported data, grouped by country instead of flattened, so a given
// name can be paired with a surname from its own country.
//
// Country coverage differs between the two source files: CY (western Europe),
// PK (India) and several Latin American codes have forenames but no surnames
// in the import, so they simply have no entry here and callers fall back to
// the flat regional pool above. Central Asia used to be in that list; the
// Wikidata pass since gave KG and TJ funds of their own.
const surnamesByCultureRaw = Object.fromEntries(
  ALL_REGIONS.map((region) => [region, {} as Record<string, string[]>])
) as Record<RealisticRegion, Record<string, string[]>>;

for (const sourceRegion of ALL_REGIONS) {
  for (const entry of imported[importRegionKey(sourceRegion)] ?? []) {
    const region = regionHere(sourceRegion, entry.country) as RealisticRegion;
    (surnamesByCultureRaw[region][entry.country] ??= []).push(
      ROMANISED[entry.name] ?? entry.name
    );
  }
  for (const [country, extra] of Object.entries(
    extraSurnamesByCulture[sourceRegion] ?? {}
  )) {
    const region = regionHere(sourceRegion, country) as RealisticRegion;
    (surnamesByCultureRaw[region][country] ??= []).push(...extra);
  }
}
for (const region of ALL_REGIONS) {
  for (const country of Object.keys(surnamesByCultureRaw[region])) {
    surnamesByCultureRaw[region][country] = plainChinese(
      region,
      surnamesByCultureRaw[region][country]
    );
  }
}

// In Latin America the import also drops accents (Perez beside Pérez), so the
// key ignores them, except in ñ, which is its own letter. The counted list is
// pushed last and Map keeps the last value: its spelling wins.
const accentless = (word: string) =>
  word
    .replace(/ñ/g, "\u0001")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase();
// "Neto" and "Filho" are the Brazilian "grandson" and "Jr.", not surnames.
const GENERATION_SUFFIXES = new Set(["Neto", "Filho", "Júnior"]);
for (const [country, names] of Object.entries(surnamesByCultureRaw.latin_america)) {
  surnamesByCultureRaw.latin_america[country] = [
    ...new Map(
      names
        .filter((name) => !GENERATION_SUFFIXES.has(name))
        .map((name) => [accentless(name), name])
    ).values(),
  ];
}

// Sources that count the same people overlap, and a surname in two of them came
// out twice as often as its neighbours: until v0.42.0 a thousand of western
// Europe's 4245 records were such repeats.
//
// After the Latin American fold and not before it: a Set keeps the first
// occurrence, and that fold relies on the counted spelling coming last.
for (const byCountry of Object.values(surnamesByCultureRaw)) {
  for (const country of Object.keys(byCountry)) {
    byCountry[country] = [...new Set(byCountry[country])];
  }
}

// Бангладеш, Непал и Тайвань пересчитаны заново. У Тайваня из списка ушли пиньинь
// и написания диаспоры, у Бангладеш индусские фамилии стоят отдельно.
Object.assign(surnamesByCultureRaw.india, inRegion("india", neighbourSeconds("21st_century")));
Object.assign(surnamesByCultureRaw.china, inRegion("china", neighbourSeconds("21st_century")));

// Not more than 30% of a country's surnames may belong to the communities
// that lived there. Before the feminine forms below, so both genders are
// capped by the same list. See communities.ts.
surnamesByCultureRaw.central_asia.TM = [
  ...new Set([
    ...surnamesByCultureRaw.central_asia.TM,
    ...centralAsianLabelNames.surnames.TM,
  ]),
];
for (const region of [
  "eastern_europe",
  "central_asia",
  "subsaharan_africa",
] as const) {
  const byCountry = surnamesByCultureRaw[region];
  for (const country of Object.keys(byCountry)) {
    byCountry[country] = capCommunitySurnames(country, byCountry[country]);
  }
}

// Мусор уходит после потолка общин и до производных форм: таджикских на -zoda и
// женских. Решения и причины — в cleanup.ts.
for (const byCountry of Object.values(surnamesByCultureRaw)) {
  for (const country of Object.keys(byCountry)) {
    byCountry[country] = cleaned(country, "surnames", byCountry[country]);
  }
}

// Tajikistan has been leaving the Russian endings since 2007, and the
// counted fund is almost entirely Soviet. The present-day -zoda form is
// derived and added alongside, never substituted: the 21st-century cell is
// everyone alive now, and the adults in it are still Karimov. See
// tajikSurnames.ts for the rule and for why the truncated form is not
// derived.
const tajik = surnamesByCultureRaw.central_asia.TJ;
if (tajik) {
  surnamesByCultureRaw.central_asia.TJ = [
    ...tajik,
    ...tajikModernSurnames(tajik),
  ];
}

// The published frequency lists these come from are almost entirely
// masculine, so the feminine forms are derived rather than waited for. See
// surnameGender.ts for why that is the only way a Russian woman gets a
// Russian surname here.
const derived = derivedFeminineSurnames(surnamesByCultureRaw);

export const realisticSurnamesByCulture: Record<
  RealisticRegion,
  Record<string, string[]>
> = Object.fromEntries(
  (Object.keys(surnamesByCultureRaw) as RealisticRegion[]).map((region) => {
    const byCountry = { ...surnamesByCultureRaw[region] };
    for (const [country, extra] of Object.entries(derived[region] ?? {})) {
      byCountry[country] = [...(byCountry[country] ?? []), ...extra];
    }
    return [region, byCountry];
  })
) as Record<RealisticRegion, Record<string, string[]>>;

// Surnames aren't tied to a century in the source dataset (it's not
// period-specific), so unlike first names they're pooled per region only —
// the same surname pool is reused across every century within a region.
export const realisticSurnames: Record<RealisticRegion, string[]> =
  Object.fromEntries(
    ALL_REGIONS.map((region) => [
      region,
      Object.values(realisticSurnamesByCulture[region]).flat(),
    ])
  ) as Record<RealisticRegion, string[]>;
