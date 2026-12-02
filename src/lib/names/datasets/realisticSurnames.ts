import type { RealisticRegion } from "../types";
import importedSurnames from "../data-import/imported-surnames.json";
import { japaneseSurnames } from "./japaneseSurnames";
import { wikidataSurnames } from "./wikidataSurnames";
import { derivedFeminineSurnames } from "./surnameGender";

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

const ALL_REGIONS: RealisticRegion[] = [
  "western_europe",
  "eastern_europe",
  "usa",
  "latin_america",
  "central_asia",
  "india",
  "japan",
  "china",
];

// The same imported data, grouped by country instead of flattened, so a given
// name can be paired with a surname from its own country.
//
// Country coverage differs between the two source files: CY (western Europe),
// KG and TJ (central Asia), PK (India) and several Latin American codes have
// forenames but no surnames, so they simply have no entry here and callers
// fall back to the flat regional pool above.
const surnamesByCultureRaw: Record<
  RealisticRegion,
  Record<string, string[]>
> = Object.fromEntries(
  ALL_REGIONS.map((region) => {
    const byCountry: Record<string, string[]> = {};
    for (const entry of imported[region]) {
      (byCountry[entry.country] ??= []).push(entry.name);
    }
    for (const [country, extra] of Object.entries(
      extraSurnamesByCulture[region] ?? {}
    )) {
      (byCountry[country] ??= []).push(...extra);
    }
    for (const country of Object.keys(byCountry)) {
      byCountry[country] = plainChinese(region, byCountry[country]);
    }
    return [region, byCountry];
  })
) as Record<RealisticRegion, Record<string, string[]>>;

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
