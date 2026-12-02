import type { RealisticRegion } from "../types";
import importedSurnames from "../data-import/imported-surnames.json";
import { japaneseSurnames } from "./japaneseSurnames";
import { wikidataSurnames } from "./wikidataSurnames";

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

function surnamesFor(region: RealisticRegion): string[] {
  const extra = Object.values(extraSurnamesByCulture[region] ?? {}).flat();
  return [...imported[region].map((entry) => entry.name), ...extra];
}

// Surnames aren't tied to a century in the source dataset (it's not
// period-specific), so unlike first names they're pooled per region only —
// the same surname pool is reused across every century within a region.
export const realisticSurnames: Record<RealisticRegion, string[]> = {
  western_europe: surnamesFor("western_europe"),
  eastern_europe: surnamesFor("eastern_europe"),
  usa: surnamesFor("usa"),
  latin_america: surnamesFor("latin_america"),
  central_asia: surnamesFor("central_asia"),
  india: surnamesFor("india"),
  japan: surnamesFor("japan"),
  china: surnamesFor("china"),
};

// The same imported data, grouped by country instead of flattened, so a given
// name can be paired with a surname from its own country.
//
// Country coverage differs between the two source files: CY (western Europe),
// KG and TJ (central Asia), PK (India) and several Latin American codes have
// forenames but no surnames, so they simply have no entry here and callers
// fall back to the flat regional pool above.
export const realisticSurnamesByCulture: Record<
  RealisticRegion,
  Record<string, string[]>
> = Object.fromEntries(
  (Object.keys(realisticSurnames) as RealisticRegion[]).map((region) => {
    const byCountry: Record<string, string[]> = {};
    for (const entry of imported[region]) {
      (byCountry[entry.country] ??= []).push(entry.name);
    }
    for (const [country, extra] of Object.entries(
      extraSurnamesByCulture[region] ?? {}
    )) {
      (byCountry[country] ??= []).push(...extra);
    }
    return [region, byCountry];
  })
) as Record<RealisticRegion, Record<string, string[]>>;
