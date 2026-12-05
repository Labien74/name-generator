import { isNordic } from "./nordic";

/**
 * Where an imported record belongs in this project: the key a region carries
 * in the source files, and the region a country is filed under here.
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

/**
 * Countries the source files put in western Europe and this project puts in
 * eastern: Greece and Cyprus.
 *
 * Moved in v0.15.0, and the reason is Byzantium. Since v0.13.0 the Byzantine
 * centuries are a culture of `eastern_europe`, so a Greek existed in two
 * regions at once — eastern until 1550, western from the 19th century on.
 * Asking the generator for an eastern European got a Serb, and the four
 * pre-modern Byzantine cells had no modern continuation in their own region.
 *
 * Cyprus comes along for the same reason it is next to Greece in every other
 * respect: its fund is Greek, and splitting the pair would put Andreas
 * Papadopoulos in one region and Andreas Christodoulou in another.
 *
 * What this does not claim is that the border is geographic. It is not, here
 * or anywhere in this project: the regions are name funds, which is why
 * Mexico stays in Latin America and Finland sits in northern Europe with a
 * language related to neither neighbour.
 */
const MOVED_TO_EASTERN_EUROPE = new Set(["GR", "CY"]);

/**
 * The region of this project a source record belongs to, given the region the
 * file filed it under and the country on the record.
 *
 * Only western Europe sends countries elsewhere, and it sends them to two
 * places: the Nordic countries to northern Europe (see nordic.ts) and Greece
 * and Cyprus to eastern. Every other record stays where the file put it.
 */
export function regionHere(sourceRegion: string, country: string): string {
  if (sourceRegion !== "western_europe") return sourceRegion;
  if (isNordic(country)) return "northern_europe";
  if (MOVED_TO_EASTERN_EUROPE.has(country)) return "eastern_europe";
  return sourceRegion;
}
