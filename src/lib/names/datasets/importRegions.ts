/**
 * The key a region carries in the imported source files, and back again.
 *
 * Three CC0 files — `imported-forenames.json`, `imported-surnames.json` and
 * `c19-names.json` — file the American cell under `usa`, which is what this
 * project called that region when they were counted. The region is
 * `north_america` since v0.14.0, because it is named after the continent (as
 * the southern one already is) and takes Canada.
 *
 * The files are not edited. They are the counts as published, and corrections
 * belong in code where they can carry their reason — the same rule that moves
 * Denmark, Finland, Iceland and Norway out of western Europe at load time
 * instead of refiling them in the data. See nordic.ts.
 *
 * So the mapping lives here, in one place, rather than as a renamed key in
 * eight call sites.
 */
const IMPORT_KEY_OF_REGION: Record<string, string> = {
  north_america: "usa",
};

const REGION_OF_IMPORT_KEY: Record<string, string> = Object.fromEntries(
  Object.entries(IMPORT_KEY_OF_REGION).map(([region, key]) => [key, region])
);

/** The source files' key for a region of this project. */
export function importRegionKey(region: string): string {
  return IMPORT_KEY_OF_REGION[region] ?? region;
}

/** The region of this project for a source files' key. */
export function regionOfImportKey(key: string): string {
  return REGION_OF_IMPORT_KEY[key] ?? key;
}
