import type { RealisticRegion } from "../types";
import importedSurnames from "../data-import/imported-surnames.json";
import { japaneseSurnames } from "./japaneseSurnames";
import { wikidataSurnames } from "./wikidataSurnames";
import { derivedFeminineSurnames } from "./surnameGender";
import { isNordic, swedishSurnames } from "./nordic";
import { importRegionKey } from "./importRegions";
import { menaModernSurnames } from "./menaNames";
import { tajikModernSurnames } from "./tajikSurnames";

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
  northern_europe: { SE: swedishSurnames },
  // The whole Middle Eastern and North African pool is an addition: the CC0
  // import covers none of the 21 countries. Counted off the same records the
  // given names came from, and filed by country, so Yilmaz stays Turkish and
  // Cohen Israeli. Both modern cells share it — a surname does not turn over
  // between two adjacent cohorts the way a given name does, and the two halves
  // of the count share 47% as it is.
  mena: menaModernSurnames,
};

/**
 * The region a surname source entry belongs to here. The import and the
 * Wikidata pass both file Denmark, Finland, Iceland and Norway under western
 * Europe; they are moved to northern Europe at load time. See nordic.ts.
 */
function regionHere(sourceRegion: RealisticRegion, country: string): RealisticRegion {
  return sourceRegion === "western_europe" && isNordic(country)
    ? "northern_europe"
    : sourceRegion;
}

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

const ALL_REGIONS: RealisticRegion[] = [
  "western_europe",
  "eastern_europe",
  "northern_europe",
  "north_america",
  "latin_america",
  "central_asia",
  "mena",
  "india",
  "japan",
  "china",
];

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
    const region = regionHere(sourceRegion, entry.country);
    (surnamesByCultureRaw[region][entry.country] ??= []).push(entry.name);
  }
  for (const [country, extra] of Object.entries(
    extraSurnamesByCulture[sourceRegion] ?? {}
  )) {
    const region = regionHere(sourceRegion, country);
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
