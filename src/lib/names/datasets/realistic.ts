import type {
  CulturedName,
  RealisticDataset,
  RealisticPeriod,
  RealisticPeriodMeta,
} from "../types";
import importedForenames from "../data-import/imported-forenames.json";
import {
  ssaMale2010s,
  ssaFemale2010s,
  ssaMale20thCentury,
  ssaFemale20thCentury,
} from "./ssaNames";
import { japaneseMale, japaneseFemale } from "./japaneseNames";
import {
  chineseMale,
  chineseFemale,
  indianMale,
  indianFemale,
} from "./cc0AsianNames";
import { swedishMale2010s, swedishFemale2010s } from "./nordic";
import { regionHere, regionOfImportKey } from "./importRegions";
import { nordicHistoricalNames } from "./nordicHistorical";
import {
  chineseMaleByPeriod,
  chineseFemaleHistorical,
  chineseFemale20thCentury,
  chineseNeutral20thCentury,
} from "./chineseHistoricalNames";
import {
  japaneseMaleByPeriod,
  japaneseFemaleHistorical,
  japaneseFemale20thCentury,
  japaneseNeutral20thCentury,
} from "./japaneseHistoricalNames";
import {
  c19,
  c19Neutral,
  c19CentralAsia,
} from "./nineteenthCenturyNames";
import { balkanModernNames } from "./balkanNames";
import { canadianNames } from "./canadianNames";
import { unitedStatesNames } from "./unitedStatesNames";
import { britishNorthAmericaNames } from "./britishNorthAmericaNames";
import { centralAsian20thByCountry } from "./centralAsian20thCentury";
import { northAmericanColonialNames } from "./northAmericanColonialNames";
import {
  latinAmericanPreColumbianNames,
  latinAmericanColonialNames,
} from "./latinAmericanPremodernNames";
import { cappedAfricanNames, cappedEntries, cappedNames } from "./communities";
import { africanLabelNames, withLabelNames } from "./africanLabelNames";
import { menaLabelNames } from "./menaLabelNames";
import { withArabiaNames } from "./arabiaNames";
import { withLastSixNames, withoutMisread } from "./lastSixLabelNames";
import { withThinNames } from "./thinNineteenthCenturyNames";
import { centralAsianLabelNames, realCentralAsianNames } from "./centralAsianLabelNames";
import { easternEuropePremodernNames } from "./easternEuropePremodernNames";
import {
  westernEuropeEarlyModern,
  westernEuropeLateMedieval,
} from "./westernEuropePremodernNames";
import {
  westernEuropeEarlyMedieval,
  westernEuropeHighMedieval,
} from "./westernEuropeEarlyMedievalNames";
import { easternEuropeMedieval, easternMedievalNames } from "./easternEuropeMedievalNames";
import { GREEKS_UNDER_SELJUKS, middleEastPremodern } from "./middleEastPremodernNames";
import {
  inRegion,
  neighbourNames,
  type NeighbourBand,
} from "./indiaNeighboursTaiwanNames";
import { iberiaCommunities } from "./iberiaCommunities";
import { latinAmericaModernNames } from "./latinAmericaModernNames";
import { greekModernNames, nordicModernNames } from "./nordicGreekModernNames";
import {
  menaMaleByPeriod,
  menaOttomanMaleByPeriod,
  menaFemaleClassical,
  menaFemaleOttoman,
  menaModern,
} from "./menaNames";
import {
  africanModern,
  africanNineteenthCentury,
} from "./africanNames";
import { westernEurope20thCentury } from "./westernEurope20thCenturyNames";
import { easternEuropeModernNames } from "./easternEuropeModernNames";
import { westernEurope21stCentury } from "./westernEurope21stCenturyNames";
import { centralAsianModern } from "./centralAsianModernNames";
import {
  indianMaleByPeriod,
  indianFemaleClassical,
  indianFemaleIndoPersian,
  indianFemale20thCentury,
  indianNeutral20thCentury,
} from "./indianHistoricalNames";
import {
  centralAsianMaleByPeriod,
  centralAsianSteppeMale,
  centralAsianFemaleClassical,
  centralAsianFemaleTurcoMongol,
  centralAsianFemaleLate,
  centralAsianFemaleSteppe,
  centralAsianNeutral20thCentury,
} from "./centralAsianHistoricalNames";
import { cleaned } from "./cleanup";

type ImportedEntry = { country: string; name: string };
type ImportedRegion = { F: ImportedEntry[]; M: ImportedEntry[] };

const imported = importedForenames as Record<string, ImportedRegion>;

/**
 * Labels in the import that are not given names, dropped at load time.
 *
 * The import file itself is never edited — it is the CC0 source as published,
 * and corrections belong in code where they can carry their reason, the same
 * way the Nordic countries are regrouped rather than refiled. Both of these
 * sit in a Tajik pool of six women's names, where one bad label in six shows.
 */
const NOT_A_GIVEN_NAME = new Set([
  "Googoosh", // the stage name of an Iranian singer, Faegheh Atashin
  "Anohito", // not a name at all
]);

/**
 * Every imported given name, filed under the region this project puts its
 * country in rather than the region the source file puts it in.
 *
 * The files are never edited — they are the CC0 counts as published — so the
 * two moves live here: the Nordic countries go from western Europe to
 * northern, Greece and Cyprus from western to eastern. Both are one line in
 * regionHere; this index is what makes them one line rather than a special
 * case at every call site, which is what it used to be when northern Europe
 * was the only move.
 *
 * The country stays on the name as its culture, so the surname can usually be
 * drawn from the same country rather than from the whole region.
 */
const importedByRegion: Record<string, { F: CulturedName[]; M: CulturedName[] }> = {};

for (const sourceKey of Object.keys(imported)) {
  const sourceRegion = regionOfImportKey(sourceKey);
  for (const genderKey of ["F", "M"] as const) {
    for (const entry of imported[sourceKey][genderKey]) {
      if (NOT_A_GIVEN_NAME.has(entry.name)) continue;
      const region = regionHere(sourceRegion, entry.country);
      (importedByRegion[region] ??= { F: [], M: [] })[genderKey].push({
        name: entry.name,
        culture: entry.country,
      });
    }
  }
}

function importedNames(region: string, genderKey: "F" | "M"): CulturedName[] {
  return importedByRegion[region]?.[genderKey] ?? [];
}

// Five Latin American names the import spells wrong. Three lost their "na" on
// the way in (every imported file was checked, there are no others); two lack
// the accent the counted spelling has. The import files themselves stay as
// they came.
const RESPELLED: Record<string, string> = {
  "BO/Ferndo": "Fernando",
  "BR/Berrdo": "Bernardo",
  "MX/Leordo": "Leonardo",
  "BR/Marcia": "Márcia",
  "UY/Maria": "María",
};

function respelled(names: CulturedName[]): CulturedName[] {
  return names.map((entry) => ({
    ...entry,
    name: RESPELLED[`${entry.culture}/${entry.name}`] ?? entry.name,
  }));
}

// Tags a block of hand-written names with one culture.
function tag(culture: string, names: string[]): CulturedName[] {
  return names.map((name) => ({ name, culture }));
}

// One German fund for two rows of the 1550-1800 cell: Austria and Germany
// were one empire then, and the forms are the same in both.
const earlyModernGerman = {
  male: [
    "Johann", "Georg", "Christoph", "Friedrich", "Wilhelm", "Gottlieb",
    "Christian", "Andreas", "Jacob", "Martin", "Caspar", "Balthasar",
    "Ehrenfried", "Traugott",
  ],
  female: [
    "Dorothea", "Sophie", "Margaretha", "Catharina", "Elisabeth", "Barbara",
    "Regina", "Magdalena", "Christiane", "Juliane", "Eleonore", "Sybilla",
  ],
};

// Names counted per country, each tagged with the country it was counted in,
// so the surname can be drawn from the same fund.
function countryNames(byCountry: Record<string, string[]>): CulturedName[] {
  return Object.entries(byCountry).flatMap(([country, names]) => tag(country, names));
}

// A cell fed by more than one source, with each name kept once per culture.
//
// Not belt-and-braces: sources that count the same people overlap by
// construction, and until v0.18.0 nothing merged the three American ones, so
// seventeen of the eighty names in that cell were twice as likely as their
// neighbours and no test could see it. Central Asia's 21st century has the
// same shape — the CC0 import and the Wikidata count, both filed by country.
function mergedCell(...sources: CulturedName[][]): CulturedName[] {
  const seen = new Set<string>();
  const out: CulturedName[] = [];
  for (const entry of sources.flat()) {
    const key = `${entry.culture ?? ""}/${entry.name}`;
    if (seen.has(key)) continue;
    seen.add(key);
    out.push(entry);
  }
  return out;
}

// A North American cell: the American pool and Canada in its two counted
// funds. Neither country is served whole by the import — Canada is not in any
// of the three files at all, and the United States gets twenty names there —
// so both halves are added here rather than refiled on load the way the Nordic
// and Greek countries are. See canadianNames.ts and unitedStatesNames.ts.
//
// The American side is de-duplicated, and that is not belt-and-braces: it
// arrives from up to three sources — the CC0 import, the SSA decade
// tabulations and the Wikidata count — which overlap by construction. Until
// v0.18.0 nothing merged them, and seventeen of the eighty names in the
// 21st-century cell were in both the import and the SSA list, which made each
// of them twice as likely as its neighbour. Canada needs no such pass: its two
// funds are one counted source, and the ten surnames they share are shared on
// purpose.
function northAmericanCell(
  band: "1800_1900" | "20th_century" | "21st_century",
  gender: "male" | "female",
  unitedStates: CulturedName[]
): CulturedName[] {
  const seen = new Set<string>();
  const american: CulturedName[] = [];
  for (const entry of [
    ...unitedStates,
    ...tag("US", unitedStatesNames[band][gender]),
  ]) {
    if (seen.has(entry.name)) continue;
    seen.add(entry.name);
    american.push(entry);
  }
  return [...american, ...countryNames(canadianNames[band][gender])];
}

// Names with no single culture — pan-regional given names and the unverified
// neutral pools. These always use the region-wide surname pool.
function untagged(names: string[]): CulturedName[] {
  return names.map((name) => ({ name }));
}

/**
 * Drops pinyin tone marks: Mùchén becomes Muchen.
 *
 * Applied to the Chinese pool only. The surnames it pairs with come from
 * Wikidata labels, which are plain Latin, and a name carrying tones on one
 * half only ("Mùchén Wang") reads worse than one carrying none. The Taiwanese
 * half of this pool is Wade-Giles and never had tone marks to begin with.
 *
 * Deliberately not applied anywhere else: the same combining marks carry the
 * Japanese macrons (Satō, Yūki), where the length they mark is part of the
 * name rather than a tone.
 */
function withoutToneMarks(entries: CulturedName[]): CulturedName[] {
  return entries.map((entry) => ({
    ...entry,
    name: entry.name
      .normalize("NFD")
      .replace(/[̀-ͯ]/g, "")
      .normalize("NFC"),
  }));
}

/** Имена соседней страны из своей полосы, см. indiaNeighboursTaiwanNames.ts. */
const neighbours = (
  region: "india" | "china",
  band: NeighbourBand,
  gender: "male" | "female"
) => countryNames(inRegion(region, neighbourNames(band, gender)));

/** Три страны пересчитаны заново: прежние короткие списки уходят целиком. */
const withoutRecounted = (entries: CulturedName[]) =>
  entries.filter(({ culture }) => !["BD", "NP", "TW"].includes(culture ?? ""));

const EARLY = "early_medieval" as const;
const HIGH = "high_medieval" as const;
const EARLY_MODERN = "early_modern" as const;
const LATE = "late_medieval" as const;
const MODERN = "modern" as const;

// Regions whose own languages put the family name first, so a European
// reader needs to be told which half is which. See markFamilyName in
// types.ts for why the order is not simply swapped.
const MARK_FAMILY_NAME = true;

export const realisticPeriodMeta: Record<RealisticPeriod, RealisticPeriodMeta> = {
  western_europe_600_1100: { region: "western_europe", century: "600_1100", era: EARLY },
  eastern_europe_600_1100: { region: "eastern_europe", century: "600_1100", era: EARLY },
  northern_europe_600_1100: { region: "northern_europe", century: "600_1100", era: EARLY },
  western_europe_1100_1300: { region: "western_europe", century: "1100_1300", era: HIGH },
  eastern_europe_1100_1300: { region: "eastern_europe", century: "1100_1300", era: HIGH },
  northern_europe_1100_1300: { region: "northern_europe", century: "1100_1300", era: HIGH },
  western_europe_1300_1550: { region: "western_europe", century: "1300_1550", era: LATE },
  eastern_europe_1300_1550: { region: "eastern_europe", century: "1300_1550", era: LATE },
  northern_europe_1300_1550: { region: "northern_europe", century: "1300_1550", era: LATE },
  western_europe_1550_1800: { region: "western_europe", century: "1550_1800", era: EARLY_MODERN },
  // The 19th century, one cell per region. The era only picks the fallback
  // title list and every one of these has its own, so early_modern is simply
  // the honest neighbour: hereditary surnames are still spreading through
  // this century rather than settled. Japan and China keep markFamilyName,
  // as the rest of their rows do.
  western_europe_1800_1900: { region: "western_europe", century: "1800_1900", era: EARLY_MODERN },
  eastern_europe_1550_1800: { region: "eastern_europe", century: "1550_1800", era: EARLY_MODERN },
  eastern_europe_1800_1900: { region: "eastern_europe", century: "1800_1900", era: EARLY_MODERN },
  northern_europe_1550_1800: { region: "northern_europe", century: "1550_1800", era: EARLY_MODERN },
  northern_europe_1800_1900: { region: "northern_europe", century: "1800_1900", era: EARLY_MODERN },
  western_europe_20th_century: { region: "western_europe", century: "20th_century", era: MODERN },
  eastern_europe_20th_century: { region: "eastern_europe", century: "20th_century", era: MODERN },
  northern_europe_20th_century: { region: "northern_europe", century: "20th_century", era: MODERN },
  // The band the region did not have until v0.17.0. One new band and not
  // four: the three earlier ones find ~0 records on that land, this one finds
  // 14 366 American and 1 873 Canadian. Mixed, like eastern_europe_1300_1550 —
  // two colonial funds on hereditary family names and two indigenous cultures
  // on a byname. markFamilyName is not set: a byname must never be shouted.
  north_america_1550_1800: { region: "north_america", century: "1550_1800", era: EARLY_MODERN },
  north_america_1800_1900: { region: "north_america", century: "1800_1900", era: EARLY_MODERN },
  north_america_20th_century: { region: "north_america", century: "20th_century", era: MODERN },
  // The two bands the region did not have until v0.19.0, and two rather than
  // four: before 1300 the anchor finds 23 records for Mexico and 4 for Peru.
  // The early one is taken although North America's equivalent is not, because
  // the Aztec and Inca nobility were written down by the Spanish — see
  // latinAmericanPremodernNames.ts. Neither sets markFamilyName: the early
  // band's second element is a byname, which must never be shouted, and the
  // colonial one puts the given name first anyway.
  latin_america_1300_1550: { region: "latin_america", century: "1300_1550", era: LATE },
  latin_america_1550_1800: { region: "latin_america", century: "1550_1800", era: EARLY_MODERN },
  latin_america_1800_1900: { region: "latin_america", century: "1800_1900", era: EARLY_MODERN },
  latin_america_20th_century: { region: "latin_america", century: "20th_century", era: MODERN },
  western_europe_21st_century: { region: "western_europe", century: "21st_century", era: MODERN },
  eastern_europe_21st_century: { region: "eastern_europe", century: "21st_century", era: MODERN },
  northern_europe_21st_century: { region: "northern_europe", century: "21st_century", era: MODERN },
  north_america_21st_century: { region: "north_america", century: "21st_century", era: MODERN },
  latin_america_21st_century: { region: "latin_america", century: "21st_century", era: MODERN },
  central_asia_21st_century: { region: "central_asia", century: "21st_century", era: MODERN },
  // Central Asia through its own bands: the Arab conquest, the Samanids and
  // the Ghaznavids; the Karakhanids, the Khwarazmshahs and the Mongol
  // conquest; the Chagatai khans and the Timurids; the khanates of Bukhara,
  // Khiva and Kokand beside the Kazakh hordes; and the Soviet century. Each
  // carries its own title list, because the European era lists would make a
  // Samanid amir an Ealdorman.
  //
  // None sets markFamilyName: the given name comes first in every label, and
  // the second element of a pre-modern name is a nasab or a nisba, which the
  // capitals would misreport as a family name.
  central_asia_600_1100: { region: "central_asia", century: "600_1100", era: EARLY },
  central_asia_1100_1300: { region: "central_asia", century: "1100_1300", era: HIGH },
  central_asia_1300_1550: { region: "central_asia", century: "1300_1550", era: LATE },
  central_asia_1550_1800: { region: "central_asia", century: "1550_1800", era: EARLY_MODERN },
  central_asia_1800_1900: { region: "central_asia", century: "1800_1900", era: EARLY_MODERN },
  central_asia_20th_century: { region: "central_asia", century: "20th_century", era: MODERN },
  // The Middle East and North Africa through its own bands: the Umayyad and
  // Abbasid caliphates; the Seljuks, the Fatimids and the Ayyubids; the Mamluks
  // beside the early Ottomans; then the Ottoman, Safavid and Maghrebi span.
  // Each carries its own title list, because the European era lists would make
  // an Abbasid vizier an Ealdorman.
  //
  // None sets markFamilyName: the ism comes first in every label, and the
  // second element of a pre-modern name is a nasab or a nisba, which the
  // capitals would misreport as a family name.
  mena_600_1100: { region: "mena", century: "600_1100", era: EARLY },
  mena_1100_1300: { region: "mena", century: "1100_1300", era: HIGH },
  mena_1300_1550: { region: "mena", century: "1300_1550", era: LATE },
  mena_1550_1800: { region: "mena", century: "1550_1800", era: EARLY_MODERN },
  mena_1800_1900: { region: "mena", century: "1800_1900", era: EARLY_MODERN },
  mena_20th_century: { region: "mena", century: "20th_century", era: MODERN },
  mena_21st_century: { region: "mena", century: "21st_century", era: MODERN },
  // Africa south of the Sahara, in three cells and not seven. The four early
  // bands are absent by measurement, not by omission: 33 records for Aksum and
  // 19 for the Mali empire over 600-1800, and zero for Songhai, the Ethiopian
  // empire, Benin, Ashanti, Kongo and the Zulu kingdom. See africanNames.ts.
  //
  // None sets markFamilyName: the given name comes first in every label here
  // too, and the Ethiopian second element is a patronymic, which the capitals
  // would misreport as a family name.
  subsaharan_africa_1800_1900: {
    region: "subsaharan_africa",
    century: "1800_1900",
    era: EARLY_MODERN,
  },
  subsaharan_africa_20th_century: {
    region: "subsaharan_africa",
    century: "20th_century",
    era: MODERN,
  },
  subsaharan_africa_21st_century: {
    region: "subsaharan_africa",
    century: "21st_century",
    era: MODERN,
  },
  india_21st_century: { region: "india", century: "21st_century", era: MODERN },
  // India through its own bands: the Pallava, Chola and Rashtrakuta centuries,
  // the Delhi sultanate, the sultanates and Vijayanagara, then the Mughal and
  // Maratha span, and the century before the present one. Each carries its own
  // title list, because the European era lists would hand a Chola officer
  // Ealdorman and a Mughal noble Goodwife.
  //
  // None of them sets markFamilyName, and that is the difference from the
  // Chinese and Japanese rows: an Indian label puts the personal name first,
  // so there is nothing to disambiguate. None of them appears in
  // realisticBynames either — the second element is drawn from a pool of clan
  // and community words, which is what realisticPeriodSurnames does, not what
  // a byname rule does.
  india_600_1100: { region: "india", century: "600_1100", era: EARLY },
  india_1100_1300: { region: "india", century: "1100_1300", era: HIGH },
  india_1300_1550: { region: "india", century: "1300_1550", era: LATE },
  india_1550_1800: { region: "india", century: "1550_1800", era: EARLY_MODERN },
  india_1800_1900: { region: "india", century: "1800_1900", era: EARLY_MODERN },
  india_20th_century: { region: "india", century: "20th_century", era: MODERN },
  japan_21st_century: {
    region: "japan",
    century: "21st_century",
    era: MODERN,
    markFamilyName: MARK_FAMILY_NAME,
  },
  china_21st_century: {
    region: "china",
    century: "21st_century",
    era: MODERN,
    markFamilyName: MARK_FAMILY_NAME,
  },
  // Japan through its own periods: Nara and Heian, Kamakura, Muromachi and
  // Sengoku, Azuchi-Momoyama and Edo, then the century before the present
  // one. Like the Chinese cells, each carries its own title list — the era
  // lists would hand a Heian courtier Ealdorman and Peaceweaver — and none
  // appears in realisticBynames: the people these pools are counted from are
  // the court and warrior classes, who had family names throughout.
  japan_600_1100: {
    region: "japan",
    century: "600_1100",
    era: EARLY,
    markFamilyName: MARK_FAMILY_NAME,
  },
  japan_1100_1300: {
    region: "japan",
    century: "1100_1300",
    era: HIGH,
    markFamilyName: MARK_FAMILY_NAME,
  },
  japan_1300_1550: {
    region: "japan",
    century: "1300_1550",
    era: LATE,
    markFamilyName: MARK_FAMILY_NAME,
  },
  japan_1550_1800: {
    region: "japan",
    century: "1550_1800",
    era: EARLY_MODERN,
    markFamilyName: MARK_FAMILY_NAME,
  },
  japan_1800_1900: {
    region: "japan",
    century: "1800_1900",
    era: EARLY_MODERN,
    markFamilyName: MARK_FAMILY_NAME,
  },
  japan_20th_century: {
    region: "japan",
    century: "20th_century",
    era: MODERN,
    markFamilyName: MARK_FAMILY_NAME,
  },
  // China through the dynasties. The era only picks which default title list
  // a period would fall back to, and these five never do — each carries its
  // own list in realisticTitlesByPeriod, because the era lists hold Sir,
  // Friar and Goodwife. None of them appears in realisticBynames either:
  // Chinese surnames were hereditary for two millennia before European ones,
  // so there is no period here where a byname stands in for a surname.
  china_600_1100: {
    region: "china",
    century: "600_1100",
    era: EARLY,
    markFamilyName: MARK_FAMILY_NAME,
  },
  china_1100_1300: {
    region: "china",
    century: "1100_1300",
    era: HIGH,
    markFamilyName: MARK_FAMILY_NAME,
  },
  china_1300_1550: {
    region: "china",
    century: "1300_1550",
    era: LATE,
    markFamilyName: MARK_FAMILY_NAME,
  },
  china_1550_1800: {
    region: "china",
    century: "1550_1800",
    era: EARLY_MODERN,
    markFamilyName: MARK_FAMILY_NAME,
  },
  china_1800_1900: {
    region: "china",
    century: "1800_1900",
    era: EARLY_MODERN,
    markFamilyName: MARK_FAMILY_NAME,
  },
  china_20th_century: {
    region: "china",
    century: "20th_century",
    era: MODERN,
    markFamilyName: MARK_FAMILY_NAME,
  },
};

/**
 * Имена Византии 600–1100 годов. Ими отвечают две ячейки: Восточная Европа и
 * Анатолия, которая до Манцикерта была той же империей.
 */
const BYZANTINE_MEN_600 = [
  "Konstantinos", "Michael", "Ioannes", "Leon", "Nikephoros",
  "Theodoros", "Basileios", "Gregorios", "Stephanos", "Georgios",
  "Eustathios", "Anastasios", "Manuel", "Symeon", "Theophanes",
  "Kosmas", "Isaakios", "Kallinikos", "Niketas", "Ignatios",
  "Damianos", "Theodosios", "Petros", "Paulos", "Antonios",
  "Nikolaos", "Leontios", "Theophilos", "Ioseph", "Germanos",
  "Alexios", "Photios", "Christophoros", "Demetrios", "Eustratios",
  "Euthymios", "Elias", "Epiphanios", "Eugenios", "Euphemios",
  "Eutychios", "Thomas", "Gabriel", "Kyrillos", "Andreas", "Lazaros",
  "Bardas", "Loukas", "Methodios", "Athanasios", "Anthimos", "Neilos",
  "Orestes", "Paschalis", "Platon", "Romanos", "Sergios", "Sisinnios",
  "Stylianos", "Theophylaktos", "Andronikos", "Alexandros", "Arethas",
  "Herakleios", "Ioakeim", "Konstantios", "Makarios", "Nikon",
  "Tiberios", "David",
];
const BYZANTINE_WOMEN_600 = [
  "Anna", "Maria", "Theodora", "Theophano", "Eirene", "Eudokia",
  "Thekla", "Zoe", "Anastasia", "Theodosia", "Helena", "Aikaterine",
  "Paraskeve", "Kassia", "Thomais", "Anthousa", "Sophia",
  "Euphrosyne", "Martina", "Fausta",
];

/**
 * Женщины Кипра XIX века. Подсчёт нашёл одно имя, английское `Grace`; его убирает
 * cleanup.ts, а список набран руками из греческих имён, которые на острове носили
 * в том веке. Турецких нет по той же причине, что в nordicGreekModernNames.ts:
 * фамилия под `CY` греческая.
 */
const CYPRIOT_WOMEN_1800 = [
  "Maria", "Eleni", "Anna", "Despina", "Panagiota", "Katerina", "Kyriaki",
  "Theodora", "Evanthia", "Sofia", "Ioanna", "Paraskevi", "Vasiliki",
  "Anastasia", "Christina", "Chrystalla", "Kalliopi", "Polyxeni", "Persefoni",
  "Loukia", "Athina", "Eftychia", "Elisavet", "Irini", "Aspasia", "Erato",
  "Stavroula", "Marina", "Styliani", "Theano", "Myrofora", "Ourania",
  "Kleopatra", "Zoe", "Pelagia", "Angeliki", "Fotini", "Antigoni",
];

const assembled: RealisticDataset = {
  // Northern Europe 600-1800 lives in its own file: see nordicHistorical.ts.
  ...nordicHistoricalNames,

  // Early medieval western Europe: the Germanic and Gaelic name stock
  // that the Christian saint names of 1300-1550 later displaced. Nobody here
  // has a surname — see realisticBynames.ts for what goes in its place.
  //
  // The cultures are deliberately kept apart because they share almost
  // nothing: Æthelred, Chlodovech and Diarmait belong to three different
  // naming worlds that happened to sit next to each other. The Norse were a
  // fourth and have a region of their own — see northern_europe_600_1100.
  western_europe_600_1100: {
    male: mergedCell(
      [
        ...tag("anglo_saxon", [
          "Æthelred", "Eadric", "Wulfstan", "Leofric", "Godwine", "Ælfric",
          "Beorhtric", "Cuthbert", "Dunstan", "Eadmund", "Oswald", "Osric",
          "Sigeric", "Wulfric", "Beornwulf", "Ceolwulf", "Eadwig", "Ælfheah",
          "Æthelstan", "Byrhtnoth", "Hereward", "Wiglaf", "Swithun", "Eadgar",
        ]),
        ...tag("frankish", [
          "Chlodovech", "Charles", "Pepin", "Bernard", "Gerard", "Hildebrand",
          "Lothar", "Theuderic", "Sigibert", "Childeric", "Arnulf", "Ansgar",
          "Berengar", "Dagobert", "Gislebert", "Guntram", "Odo", "Ratbod",
          "Wichard", "Fulk",
        ]),
        ...tag("gaelic", [
          "Áed", "Niall", "Diarmait", "Conchobar", "Domnall", "Cormac",
          "Muirchertach", "Flann", "Ruaidrí", "Brian", "Cathal", "Fergal",
          "Lorcán", "Tadg", "Eógan", "Donnchad", "Sitriuc", "Óengus",
        ]),
      ],
      countryNames(westernEuropeEarlyMedieval.male),
      countryNames(iberiaCommunities["600_1100"].male)
    ),
    female: mergedCell(
      [
        ...tag("anglo_saxon", [
          "Æthelflæd", "Eadgifu", "Ælfgifu", "Wulfrun", "Godgifu", "Cwenburh",
          "Eadburh", "Hildeburh", "Leofgifu", "Mildthryth", "Osgifu", "Sæthryth",
          "Wulfgifu", "Æthelthryth", "Beorhtgifu", "Eanflæd", "Hereswith",
          "Seaxburh",
        ]),
        ...tag("frankish", [
          "Bertrada", "Hildegard", "Gisela", "Rotrude", "Ermengard", "Judith",
          "Adelheid", "Clotilde", "Fredegund", "Brunhild", "Richildis",
          "Theodrada", "Waldrada", "Emma", "Bertha",
        ]),
        ...tag("gaelic", [
          "Gormlaith", "Dervorgilla", "Mór", "Sadb", "Órlaith", "Lassar",
          "Muirenn", "Ailbe", "Cacht", "Findabair", "Étaín", "Eithne", "Rónnat",
          "Bébinn",
        ]),
      ],
      countryNames(westernEuropeEarlyMedieval.female),
      countryNames(iberiaCommunities["600_1100"].female)
    ),
    // Pre-modern European name stocks were strongly gendered and had no
    // epicene pool, so this is empty rather than invented. The UI hides the
    // Neutral option wherever no period offers it.
    neutral: [],
  },

  // Early medieval eastern Europe: the pre-Christian and early Christian
  // Slavic name stock, built mostly from two-part compounds the same way the
  // Germanic names are (slav = glory, mir = peace, volod = rule).
  eastern_europe_600_1100: {
    male: mergedCell(
      [
        ...tag("rus", [
          "Vladimir", "Yaroslav", "Svyatoslav", "Mstislav", "Izyaslav",
          "Vsevolod", "Rostislav", "Oleg", "Igor", "Gleb", "Boris", "Dobrynya",
          "Ratibor", "Putyata", "Volodar", "Bryachislav", "Vyacheslav",
          "Sudislav",
        ]),
        ...tag("poland", [
          "Mieszko", "Bolesław", "Kazimierz", "Władysław", "Zbigniew",
          "Siemowit", "Lestek", "Przemysł", "Dobromir", "Radzim", "Sobiesław",
          "Wszebor", "Gniewomir", "Warcisław",
        ]),
        ...tag("bohemia", [
          "Vratislav", "Bořivoj", "Spytihněv", "Soběslav",
          "Břetislav", "Nezamysl", "Krok", "Hostivít", "Mnata", "Vojen",
          "Oldřich",
        ]),
        ...tag("serbia", [
          "Vlastimir", "Mutimir", "Časlav", "Strojimir", "Gojnik", "Pribislav",
          "Klonimir", "Tihomir", "Zavida", "Desa",
        ]),
        // Byzantium, counted rather than written: citizenship of the empire
        // (P27) finds 453 people born in this band, carrying 150 distinct
        // given-name labels. Most of that 150 is one name in a dozen
        // spellings — Ioannes arrives as John, Giovanni, Jean, Juan, Joan,
        // Ioan and Ioane — so the labels are folded onto the Greek form, which
        // is what no frequency rule can do for you. See data-import/README.md.
        //
        // The empire's own citizenship is the anchor in all three bands. The
        // modern-country anchor, which the measurement in ROADMAP used for
        // reach, hands back Ottomans, Seljuks, Lusignans and Venetians, and
        // those have cultures of their own.
        ...tag("byzantium", BYZANTINE_MEN_600),
      ],
      countryNames(easternEuropeMedieval["600_1100"].male)
    ),
    female: mergedCell(
      [
        ...tag("rus", [
          "Olga", "Malusha", "Predslava", "Rogneda", "Yaroslava", "Zvenislava",
          "Verkhuslava", "Sbyslava", "Gorislava", "Mstislava", "Peredslava",
          "Dobronega",
        ]),
        ...tag("poland", [
          "Dobrawa", "Świętosława", "Rycheza", "Zwinisława", "Wyszesława",
          "Dobroniega", "Bogna", "Miłosława", "Bożena", "Sieciecha",
        ]),
        ...tag("bohemia", [
          "Libuše", "Drahomíra", "Ludmila", "Vlasta", "Kazi", "Teta", "Svatava",
          "Hedvika",
        ]),
        ...tag("serbia", [
          "Jelena", "Vojislava", "Radoslava", "Desislava", "Ljubica", "Zorka",
          "Vida", "Mirjana",
        ]),
        // Twenty names against seventy for the men, and that is the record
        // rather than the curation: the count finds 32 female labels here,
        // which fold onto about fifteen names. The empire reused a very short
        // list of women's names for seven centuries, so these pools overlap
        // heavily from band to band — unlike the men's, which turn over.
        ...tag("byzantium", BYZANTINE_WOMEN_600),
      ],
      countryNames(easternEuropeMedieval["600_1100"].female)
    ),
    neutral: [],
  },

  // The transition. Christian saint names are taking over, but the Germanic
  // and Norman stock has not gone yet — Baldwin, Warin, Fulk and Drogo sit
  // next to William, Thomas and Nicholas in the same records. Bynames exist
  // and are common, but they are still personal: they describe you, not your
  // family, and your children do not inherit them.
  western_europe_1100_1300: {
    male: mergedCell(
      [
        ...tag("england", [
          "William", "Robert", "Richard", "Henry", "Hugh", "Walter", "Roger",
          "Ralph", "Gilbert", "Geoffrey", "Simon", "Adam", "Thomas", "Nicholas",
          "Peter", "Stephen", "Alan", "Baldwin", "Reginald", "Warin", "Fulk",
          "Drogo",
        ]),
        ...tag("france", [
          "Guillaume", "Thibaut", "Eudes", "Raoul", "Girart", "Aimery",
          "Foulques", "Enguerrand", "Gaucher", "Renaud", "Hervé", "Aubry",
          "Josselin", "Milon", "Guerin", "Garnier",
        ]),
        ...tag("german", [
          "Konrad", "Friedrich", "Otto", "Heinrich", "Albrecht", "Dietrich",
          "Siegfried", "Gottfried", "Eberhard", "Burkhard", "Reinhard",
          "Hartmann", "Volkmar", "Wernher",
        ]),
        ...tag("italy", [
          "Giovanni", "Pietro", "Jacopo", "Guido", "Ugo", "Rinaldo",
          "Bonifacio", "Ranieri", "Alberto", "Gherardo", "Arrigo", "Manfredi",
        ]),
        ...tag("iberia", [
          "Rodrigo", "Diego", "Fernando", "Alfonso", "Sancho", "García",
          "Gonzalo", "Ramiro", "Bermudo", "Nuño", "Pelayo", "Ordoño",
        ]),
      ],
      countryNames(westernEuropeHighMedieval.male),
      countryNames(iberiaCommunities["1100_1300"].male)
    ),
    female: mergedCell(
      [
        ...tag("england", [
          "Matilda", "Alice", "Joan", "Isabel", "Cecily", "Avice", "Emma",
          "Margery", "Edith", "Agnes", "Mabel", "Rohese", "Sybil", "Juliana",
          "Constance", "Eleanor",
        ]),
        ...tag("france", [
          "Aelis", "Mahaut", "Eustachie", "Hodierne", "Beatrix", "Ermengarde",
          "Sibylle", "Adelaide", "Marguerite", "Clemence", "Isabeau", "Blanche",
        ]),
        ...tag("german", [
          "Mechthild", "Kunigunde", "Adelheid", "Hedwig", "Gertrud", "Irmgard",
          "Sophia", "Elisabeth", "Jutta", "Richenza",
        ]),
        ...tag("italy", [
          "Bianca", "Caterina", "Margherita", "Imelda", "Berta", "Ghisla",
          "Adelasia", "Giovanna", "Costanza",
        ]),
        ...tag("iberia", [
          "Urraca", "Berenguela", "Sancha", "Elvira", "Teresa", "Mayor",
          "Jimena", "Toda", "Leonor",
        ]),
      ],
      countryNames(westernEuropeHighMedieval.female),
      countryNames(iberiaCommunities["1100_1300"].female)
    ),
    neutral: [],
  },

  // The same transition in the Slavic lands and Hungary.
  eastern_europe_1100_1300: {
    male: mergedCell(
      [
        ...tag("rus", [
          "Vsevolod", "Mstislav", "Roman", "Daniil", "Konstantin", "Vasilko",
          "Rurik", "Andrei", "Yuri", "Mikhail", "Aleksandr", "Fyodor", "Dmitri",
          "Ingvar",
        ]),
        ...tag("poland", [
          "Bolesław", "Leszek", "Konrad", "Henryk", "Przemysł", "Władysław",
          "Mieszko", "Siemowit", "Kazimierz", "Zbigniew", "Włodzimierz",
          "Bogusz",
        ]),
        ...tag("bohemia", [
          "Přemysl", "Václav", "Vladislav", "Soběslav", "Bořivoj", "Záviš",
          "Vítek", "Jindřich", "Ctibor", "Beneš",
        ]),
        ...tag("hungary", [
          "Béla", "András", "Kálmán", "Imre", "Géza", "István", "Loránd",
          "Csaba", "Jakab", "Domokos",
        ]),
        // Serbia had this band and only this one missing: it is in 600-1100
        // with the Vlastimirovic princes and in 1300-1550 with the despots,
        // and the two centuries of the Grand Principality of Raska in between
        // fell through the gap. These are the Nemanjic house and its
        // neighbours — Zavida and his sons Tihomir, Miroslav and Nemanja,
        // then Nemanja's own sons Vukan, Stefan and Rastko, who became Sava.
        ...tag("serbia", [
          "Stefan", "Nemanja", "Vukan", "Rastko", "Uroš", "Radoslav",
          "Vladislav", "Dragutin", "Milutin", "Desa", "Tihomir", "Miroslav",
          "Zavida", "Strez", "Prvoslav", "Grubeša", "Đorđe", "Dmitar",
        ]),
        // The Komnenian and Nicaean centuries: 315 people, 79 labels. The
        // Norman and Frankish mercenaries the count brings with them —
        // Roussel, Rainer, Roger, Baldwin — are dropped. They served the
        // empire and were not of it, and western Europe holds their names.
        ...tag("byzantium", [
          "Ioannes", "Theodoros", "Konstantinos", "Manuel", "Georgios",
          "Nikephoros", "Michael", "Alexios", "Andronikos", "Gregorios",
          "Demetrios", "Isaakios", "Leon", "Ioseph", "Basileios", "Stephanos",
          "Nikolaos", "Eustathios", "Euthymios", "Athanasios", "Isidoros",
          "Leontios", "Matthaios", "Maximos", "Niketas", "Neilos",
          "Philaretos", "Theodosios", "Symeon", "Barlaam", "Antonios",
          "Thomas", "David", "Kyrillos", "Petros",
        ]),
      ],
      countryNames(easternEuropeMedieval["1100_1300"].male)
    ),
    female: mergedCell(
      [
        ...tag("rus", [
          "Evpraksia", "Maria", "Rostislava", "Agafia", "Feodosia", "Anna",
          "Evfrosinia", "Marina", "Olena", "Vasilisa",
        ]),
        ...tag("poland", [
          "Grzymisława", "Salomea", "Kinga", "Jolenta", "Wierzchosława",
          "Judyta", "Anastazja", "Eufrozyna", "Konstancja",
        ]),
        ...tag("bohemia", [
          "Konstancie", "Anežka", "Markéta", "Božena", "Zdislava", "Eliška",
          "Vratislava", "Bohuslava",
        ]),
        // Recorded women of the same house and its marriages, which ran to
        // Byzantium and Venice: Jevdokija was an Angelina, Ana a Dandolo.
        ...tag("serbia", [
          "Ana", "Jelena", "Beloslava", "Jelisaveta", "Marija", "Teodora",
          "Jevdokija", "Komnena", "Vukosava", "Katarina",
        ]),
        // Twelve names, and the count's own twenty-six are fewer than that
        // once the western brides are taken out: Constance, Berthe, Yolande,
        // Violante, Kunegunda and Margit married into the house, they did not
        // come out of its name stock. Agnes of France is the case that proves
        // the rule — on marriage she was renamed Anna.
        ...tag("byzantium", [
          "Maria", "Theodora", "Eirene", "Anna", "Sophia", "Eudokia",
          "Euphrosyne", "Helena", "Zoe", "Aikaterine", "Anastasia",
          "Theophano",
        ]),
        ...tag("hungary", [
          "Erzsébet", "Margit", "Ilona", "Jolán", "Piroska", "Sarolta",
          "Gizella", "Eufrozina",
        ]),
      ],
      countryNames(easternEuropeMedieval["1100_1300"].female)
    ),
    neutral: [],
  },

  // Late medieval western Europe. The Christian name stock of this period was
  // small and heavily concentrated — in the English tax rolls of 1377-1381
  // John alone accounts for roughly a third of men — so these lists are close
  // to exhaustive rather than a sample. Hand-curated across England, France,
  // the German lands, Italy and Iberia; see data-import/README.md.
  //
  // Cultures here are slugs, not ISO codes: the matching surname pools live in
  // realisticPeriodSurnames.ts under the same slugs.
  western_europe_1300_1550: {
    male: mergedCell(
      [
        ...tag("england", [
          "John", "William", "Thomas", "Richard", "Robert", "Henry", "Roger",
          "Walter", "Adam", "Nicholas", "Hugh", "Geoffrey", "Simon", "Ralph",
          "Gilbert", "Stephen", "Edmund", "Humphrey", "Lawrence", "Bartholomew",
          "Christopher", "Giles", "Miles", "Oliver",
        ]),
        ...tag("france", [
          "Guillaume", "Jean", "Pierre", "Jacques", "Colin", "Gautier", "Thibault",
          "Raoul", "Girard", "Étienne", "Guy", "Hugues", "Renaud", "Denis",
        ]),
        ...tag("german", [
          "Hans", "Heinrich", "Konrad", "Dietrich", "Ulrich", "Albrecht",
          "Friedrich", "Hermann", "Jakob", "Kaspar",
        ]),
        ...tag("italy", [
          "Giovanni", "Antonio", "Francesco", "Niccolò", "Lorenzo", "Matteo",
          "Bartolomeo", "Domenico",
        ]),
        ...tag("iberia", [
          "Juan", "Pedro", "Alfonso", "Diego", "Rodrigo", "Fernando", "Gonzalo",
          "Sancho",
        ]),
      ],
      countryNames(westernEuropeLateMedieval.male)
    ),
    female: mergedCell(
      [
        ...tag("england", [
          "Alice", "Agnes", "Joan", "Matilda", "Isabel", "Margaret", "Margery",
          "Emma", "Cecily", "Juliana", "Elizabeth", "Katherine", "Eleanor",
          "Beatrice", "Avice", "Maud", "Edith", "Anne", "Alison",
        ]),
        ...tag("france", [
          "Jeanne", "Marguerite", "Isabeau", "Perrette", "Colette", "Jacquette",
          "Marie", "Mahaut", "Blanche", "Agnès",
        ]),
        ...tag("german", [
          "Anna", "Margarethe", "Elsbeth", "Barbara", "Ursula", "Gertrud",
          "Kunigunde", "Adelheid",
        ]),
        ...tag("italy", [
          "Caterina", "Francesca", "Lucia", "Maddalena", "Antonia", "Lisabetta",
          "Bartolomea",
        ]),
        ...tag("iberia", [
          "Juana", "María", "Constanza", "Leonor", "Teresa", "Mencía",
        ]),
      ],
      countryNames(westernEuropeLateMedieval.female)
    ),
    neutral: [],
  },

  // Historical slugs again. No period surname pool exists for eastern Europe
  // yet, so these fall back to the region-wide pool — the same behaviour as
  // before the culture tagging. The tags are here so a period pool can be
  // added later without touching the names.
  eastern_europe_1300_1550: {
    male: mergedCell(
      [
        ...tag("poland", [
          "Kazimierz", "Stanisław", "Władysław", "Jan", "Mikołaj", "Piotr",
          "Andrzej", "Jakub", "Marcin", "Wojciech",
        ]),
        ...tag("bohemia", [
          "Miroslav", "Vladislav", "Jaromír", "Otakar", "Václav", "Jiří",
          "Petr", "Tomáš", "Matěj", "Zdeněk",
        ]),
        ...tag("hungary", [
          "László", "István", "Béla", "Géza", "Lajos", "Mátyás", "János",
          "Imre",
        ]),
        ...tag("rus", [
          "Bogdan", "Ivan", "Vasily", "Fyodor", "Andrei", "Mikhail", "Semyon",
          "Timofey",
        ]),
        ...tag("serbia", ["Stefan", "Lazar", "Vuk", "Miloš", "Đurađ", "Nikola"]),
        // Albania starts here and not earlier, and that is a measurement: the
        // anchor finds 3 people born in that land before 1100 and 7 in
        // 1100-1300, against 47 in this band. The ethnonym is first recorded
        // in 1079 and the onomastic record of the territory before that is
        // Byzantine. Same shape of decision as the Ottoman culture, which
        // starts at 1300 too.
        //
        // The princely houses of the century before the conquest and of
        // Skanderbeg's wars: Kastrioti, Dukagjini, Arianiti, Thopia, Muzaka,
        // Zenebishi, Zaharia. Gjergj is Skanderbeg, Gjon his father, Hamza his
        // nephew, Moisi and Tanush his captains.
        ...tag("albania", [
          "Gjergj", "Gjon", "Pal", "Tanush", "Lekë", "Andrea", "Arianit",
          "Karl", "Teodor", "Nikollë", "Gjin", "Koja", "Moisi", "Hamza",
          "Depe", "Pjetër", "Dhimitër", "Balsha",
        ]),
        // The last band, and the empire ends inside it: 232 people, 84
        // labels. The scholars of the fall are in here by name — Bessarion,
        // Gennadios, Markos, Isidoros, Arsenios — because that is who the
        // record of these two centuries is made of.
        //
        // The Latin lords the count brings along (William, Boniface, Otto of
        // Montferrat and Athens) are dropped for the same reason as the
        // Normans of the band before.
        ...tag("byzantium", [
          "Ioannes", "Manuel", "Georgios", "Theodoros", "Demetrios",
          "Konstantinos", "Andronikos", "Michael", "Alexios", "Thomas",
          "Symeon", "Gregorios", "Ioseph", "Markos", "Isidoros", "Isaakios",
          "Matthaios", "Theophanes", "Athanasios", "Kallistos", "Philotheos",
          "Basileios", "Kyriakos", "Euthymios", "Gennadios", "Ioakeim",
          "Leon", "Leontios", "Loukas", "Maximos", "Niketas", "Nikolaos",
          "Nikephoros", "Petros", "Raphael", "Bessarion", "Dionysios",
          "Arsenios", "Zacharias", "Iakovos", "Alexandros",
        ]),
      ],
      countryNames(easternEuropeMedieval["1300_1550"].male)
    ),
    female: mergedCell(
      [
        ...tag("poland", [
          "Zofia", "Jadwiga", "Wanda", "Katarzyna", "Agnieszka", "Małgorzata",
          "Barbara", "Elżbieta",
        ]),
        ...tag("bohemia", [
          "Dobrava", "Kunhuta", "Ludmila", "Anežka", "Kateřina", "Markéta",
          "Zdenka",
        ]),
        ...tag("serbia", ["Milica", "Jelena", "Mara", "Olivera", "Despina"]),
        // The Kastrioti and Arianiti women, who are recorded by name: Vojsava
        // was Skanderbeg's mother, Donika his wife, Mamica, Mara, Jella and
        // Vlajka his sisters.
        ...tag("albania", [
          "Mamica", "Vojsava", "Donika", "Angjelina", "Mara", "Jella",
          "Vlajka", "Jerina", "Despina", "Zanfina",
        ]),
        // The same twelve, minus Theophano and plus Theodosia. The Italian
        // brides of the Palaiologoi — Cleofa and Sophia Malatesta, Amadea,
        // Fiorenza, Guglielma, Creusa — are taken out on the rule the band
        // before set.
        ...tag("byzantium", [
          "Anna", "Maria", "Theodora", "Helena", "Eirene", "Sophia",
          "Eudokia", "Aikaterine", "Zoe", "Anastasia", "Euphrosyne",
          "Theodosia",
        ]),
        ...tag("rus", [
          "Anastasia", "Evdokia", "Maria", "Agrafena", "Vasilisa", "Praskovya",
        ]),
        ...tag("hungary", [
          "Erzsébet", "Margit", "Ilona", "Katalin", "Borbála", "Zsófia",
        ]),
      ],
      countryNames(easternEuropeMedieval["1300_1550"].female)
    ),
    neutral: [],
  },

  // Early modern. The boundary at ~1550 is the Reformation splitting the
  // name stock along confessional lines: Protestant areas go to the Old
  // Testament and to virtue names (Ezekiel, Obadiah, Patience, Mercy), while
  // Catholic ones stay with the saints (Giuseppe, Josefa, Marie). Both halves
  // are in these pools, which is the whole reason this period is separate
  // from 1300-1550.
  //
  // Cultures are ISO codes rather than slugs here on purpose: surnames were
  // hereditary and settled by now, and the common ones are largely the same
  // today, so the region-wide pools are a fair proxy. That is not true of the
  // medieval cells, which is why those carry their own surname lists.
  western_europe_1550_1800: {
    male: mergedCell(
      [
        ...tag("GB", [
          "John", "William", "Thomas", "Richard", "Edward", "Henry", "James",
          "Robert", "Samuel", "Josiah", "Ezekiel", "Obadiah", "Nathaniel",
          "Jeremiah", "Abraham", "Caleb", "Increase", "Zachariah", "Benjamin",
          "Elias",
        ]),
        ...tag("FR", [
          "Jean", "Pierre", "Louis", "Charles", "Antoine", "François",
          "Nicolas", "Jacques", "Claude", "Michel", "Étienne", "Gabriel",
          "Honoré", "Barthélemy",
        ]),
        ...tag("DE", earlyModernGerman.male),
        ...tag("IT", [
          "Giuseppe", "Francesco", "Antonio", "Domenico", "Giovanni", "Pietro",
          "Vincenzo", "Carlo", "Luigi", "Angelo", "Pasquale", "Gaetano",
        ]),
        ...tag("ES", [
          "José", "Juan", "Manuel", "Francisco", "Pedro", "Miguel", "Diego",
          "Blas", "Baltasar", "Nicolás", "Ventura", "Lorenzo",
        ]),
        ...tag("NL", [
          "Jan", "Pieter", "Cornelis", "Dirk", "Hendrik", "Willem", "Gerrit",
          "Klaas", "Adriaan", "Teunis",
        ]),
      ],
      countryNames(westernEuropeEarlyModern.male)
    ),
    female: mergedCell(
      [
        ...tag("GB", [
          "Mary", "Elizabeth", "Anne", "Sarah", "Jane", "Margaret", "Rebecca",
          "Hannah", "Patience", "Prudence", "Mercy", "Charity", "Temperance",
          "Grace", "Dorcas", "Abigail", "Deborah", "Priscilla",
        ]),
        ...tag("FR", [
          "Marie", "Jeanne", "Anne", "Catherine", "Marguerite", "Françoise",
          "Madeleine", "Geneviève", "Louise", "Perrine", "Renée", "Suzanne",
        ]),
        ...tag("DE", earlyModernGerman.female),
        ...tag("IT", [
          "Rosa", "Angela", "Teresa", "Caterina", "Lucia", "Domenica",
          "Carmela", "Grazia", "Agnese", "Veronica",
        ]),
        ...tag("ES", [
          "Josefa", "Francisca", "Isabel", "Catalina", "Manuela", "Rosalía",
          "Dominga", "Nicolasa", "Tomasa", "Bernarda",
        ]),
        ...tag("NL", [
          "Maartje", "Geertruida", "Aaltje", "Neeltje", "Trijntje", "Grietje",
          "Jannetje", "Willemina",
        ]),
      ],
      countryNames(westernEuropeEarlyModern.female)
    ),
    neutral: [],
  },

  eastern_europe_1550_1800: {
    male: [
      ...countryNames(cappedNames(easternEuropePremodernNames.male)),
      // Ottoman Serbia: the patriarchs of Pec, the hajduks of the songs and
      // the generation of the Great Migration of 1690. Arsenije is the
      // patriarch who led it; Novak and Grujica are the outlaws of the epic.
      ...tag("RS", [
        "Arsenije", "Maksim", "Jovan", "Pavle", "Petar", "Vuk", "Stanoje",
        "Stojan", "Novak", "Grujica", "Radivoje", "Mihailo", "Djordje",
        "Nikola", "Vasilije", "Gavrilo", "Sava", "Lazar", "Milutin",
        "Dositej",
      ]),
      // Ottoman Albania, and all three of its funds at once, because all
      // three were there: the Muslim majority and the pashas of Scutari and
      // Yanina, the Catholic north of the first Albanian writers — Buzuku,
      // Budi, Bardhi, Bogdani — and the Orthodox south.
      ...tag("AL", [
        "Ali", "Mehmet", "Mahmud", "Mustafa", "Kurt", "Sulejman", "Ibrahim",
        "Hasan", "Pjeter", "Gjon", "Frang", "Nikolle", "Dhimiter",
        "Kostandin", "Jani", "Spiro", "Ahmet", "Omer", "Veli", "Teodor",
      ]),
    ],
    female: [
      ...countryNames(cappedNames(easternEuropePremodernNames.female)),
      // The women of this band are recorded worse than the men everywhere in
      // the project, and worst under Ottoman rule. The Serbian list is the
      // traditional fund the folk songs carry; the Albanian one is eight
      // names across three religious communities, and it is thin because the
      // record is.
      ...tag("RS", [
        "Jelena", "Jovana", "Milica", "Stana", "Smiljana", "Andjelija",
        "Jela", "Ruza", "Mileva", "Stanija",
      ]),
      ...tag("AL", [
        "Hatixhe", "Emine", "Ajshe", "Marie", "Drande", "Tereze", "Sofia",
        "Vangjelia",
      ]),
    ],
    neutral: [],
  },

  // 20th-century periods are hand-picked but tagged with ISO country codes,
  // the same keys the region-wide surname pools use — so these pair by
  // country for free.
  // People born 1900-1970 in the thirteen countries the count admits, filed
  // by country so the surname follows the given name's own fund. Counted off
  // Wikidata — see westernEurope20thCenturyNames.ts for the cohort sizes, the
  // threshold that let Switzerland in and kept Liechtenstein out, the cap that
  // had to go to 250 to reach Welsh and Basque, and for why the diacritics
  // stay here while the African ones came off.
  //
  // This replaces the forty men's and thirty-three women's names an early
  // spike wrote by hand. The count holds 69 of those 73 inside the cap; the
  // four it does not are the spike's taste rather than the fund.
  western_europe_20th_century: {
    male: countryNames(westernEurope20thCentury.male),
    female: countryNames(westernEurope20thCentury.female),
    neutral: westernEurope20thCentury.neutral,
  },
  // Born roughly 1920-1960: the grandparents. The Nordic stocks of the time
  // barely overlap with the 21st-century ones — Gösta, Bengt and Kerstin
  // against Liam and Saga — which is the whole reason the two centuries are
  // kept apart.
  //
  // Counted since v0.42.0; the hand lists held six to eleven words a country.
  // See nordicGreekModernNames.ts.
  northern_europe_20th_century: {
    male: countryNames(nordicModernNames["20th_century"].male),
    female: countryNames(nordicModernNames["20th_century"].female),
    // Kim went to boys and girls alike in Denmark and Finland through the
    // second half of the century, Robin the same in Sweden. Two names, not an
    // invented list to make up the numbers.
    neutral: untagged(["Kim", "Robin"]),
  },
  eastern_europe_20th_century: {
    male: [
      // Eleven countries, counted on the 1900-1970 cohort in v0.25.0. Until
      // then this was six hand-written lists of five to ten words, against
      // sixty-odd counted Serbian and Albanian ones in the same cell — so the
      // region answered with Serbs and Albanians, and four countries of it
      // were missing outright. Replaced rather than merged; see
      // easternEurope20thCenturyNames.ts for why, and for the cap.
      ...countryNames(cappedNames(easternEuropeModernNames["20th_century"].male)),
      // Greece and Cyprus, in the demotic form: Giorgos, not Georgios. See
      // nordicGreekModernNames.ts for that call and for the Turkish Cypriots.
      ...countryNames(greekModernNames["20th_century"].male),
      ...countryNames(balkanModernNames["20th_century"].male),
    ],
    female: [
      ...countryNames(cappedNames(easternEuropeModernNames["20th_century"].female)),
      ...countryNames(greekModernNames["20th_century"].female),
      ...countryNames(balkanModernNames["20th_century"].female),
    ],
    // Jovan, Nikola and Dragan used to sit here. They are not neutral names
    // in any of these languages — they are Serbian men's names, and they sat
    // in the neutral list because Serbia had no culture of its own to put
    // them in. It has one now. Sasha is the one that belongs: it is the short
    // form of both Aleksandar and Aleksandra.
    neutral: untagged(["Sasha"]),
  },
  // Top names of the 1920s and 1940s straight from the SSA tabulations,
  // rather than an impression of what mid-century America sounded like.
  north_america_20th_century: {
    male: northAmericanCell("20th_century", "male", tag("US", [
      ...ssaMale20thCentury,
      // Below the SSA top 50 but distinctive, kept from the earlier pass.
      "Chester", "Vernon", "Floyd", "Lyle", "Wendell", "Delbert", "Orville",
      "Virgil", "Roscoe", "Alton", "Elmer", "Glenn", "Leroy", "Dale",
      "Clifford", "Warren",
    ])),
    female: northAmericanCell("20th_century", "female", tag("US", [
      ...ssaFemale20thCentury,
      "Geraldine", "Eileen", "Wanda", "Darlene", "Arlene", "Rosemary",
      "Harriet", "Maxine", "Opal", "Vivian", "Marlene", "Juanita",
    ])),
    neutral: untagged(["Francis", "Marion", "Leslie", "Jordan"]),
  },
  // Fifteen countries counted off Wikidata. Until v0.41.0 this was one
  // untagged pan-Hispanic list of sixty, so no country could be chosen here.
  // See latinAmericaModernNames.ts.
  latin_america_20th_century: {
    male: countryNames(latinAmericaModernNames["20th_century"].male),
    female: countryNames(latinAmericaModernNames["20th_century"].female),
    neutral: untagged(["Guadalupe", "Trinidad", "Cruz", "Ángel"]),
  },

  // 21st-century periods below are built from a real CC0-licensed dataset
  // (popular given names by country, mostly 2010s) rather than hand-picked —
  // see src/lib/names/data-import/README.md for source, license, and scope.
  // "neutral" has no source data in the import (it is F/M only), so it is
  // hand-picked except where a cell has counted its own: western Europe has
  // 22 counted names, central Asia a measured zero.
  // The thirteen countries, people born 1975-2010, counted off Wikidata and
  // added to the CC0 import rather than put in its place. See
  // westernEurope21stCenturyNames.ts for the cohort sizes, the threshold that
  // kept the roster at thirteen and brought Switzerland in, the caps the
  // second-language probe left where they were, and the counted neutral pool
  // that replaces the four words written here by hand.
  //
  // Added and not substituted, which is the Central Asian answer rather than
  // the one the 20th century took with its hand-written list: the import is a
  // frequency list of real births and holds seven words the count has not,
  // among them the Basque Oihan and the Irish Fiadh. The merge is by culture
  // and name, and it has two jobs here — the two sources overlap by
  // construction, and the import on its own carried GB/Oliver and GB/Olivia
  // four times each, which made them four times as likely as their
  // neighbours.
  western_europe_21st_century: {
    male: mergedCell(
      importedNames("western_europe", "M"),
      countryNames(westernEurope21stCentury.male)
    ),
    female: mergedCell(
      importedNames("western_europe", "F"),
      countryNames(westernEurope21stCentury.female)
    ),
    neutral: westernEurope21stCentury.neutral,
  },
  // The Nordic countries come from the same import as western Europe and are
  // moved here; Sweden, which the import does not have, from SCB — see
  // nordic.ts.
  northern_europe_21st_century: {
    male: mergedCell(
      importedNames("northern_europe", "M"),
      tag("SE", swedishMale2010s),
      countryNames(nordicModernNames["21st_century"].male)
    ),
    female: mergedCell(
      importedNames("northern_europe", "F"),
      tag("SE", swedishFemale2010s),
      countryNames(nordicModernNames["21st_century"].female)
    ),
    neutral: untagged(["Kim", "Robin", "Alex", "Charlie"]),
  },
  // Eleven countries counted on the 1975-2010 cohort in v0.25.0 and merged
  // with the import rather than put in its place: the import is a frequency
  // list of real births, which is a record, unlike the hand-written lists the
  // 20th-century cell carried. Merging is also what keeps a name that is in
  // both sources from falling twice as often — the defect found in the
  // western cell in v0.18.0. See easternEuropeModernNames.ts.
  eastern_europe_21st_century: {
    male: mergedCell(
      importedNames("eastern_europe", "M"),
      countryNames(cappedNames(easternEuropeModernNames["21st_century"].male)),
      countryNames(greekModernNames["21st_century"].male),
      countryNames(balkanModernNames["21st_century"].male)
    ),
    female: mergedCell(
      importedNames("eastern_europe", "F"),
      countryNames(cappedNames(easternEuropeModernNames["21st_century"].female)),
      countryNames(greekModernNames["21st_century"].female),
      countryNames(balkanModernNames["21st_century"].female)
    ),
    neutral: untagged(["Sasha", "Vanya", "Zlata", "Miron"]),
  },
  // The CC0 dataset gives the USA only twenty names per gender, so the SSA
  // top names of the 2010s are added on top. The overlap between the two is
  // deliberate: a name that is popular in both lists simply comes up more
  // often, which is what popularity means.
  // Canada joins both modern cells and the 19th century, counted off
  // Wikidata in two funds — canada_en and canada_fr. The import has no Canada
  // at all, so none of it arrives through importedNames. See canadianNames.ts.
  north_america_21st_century: {
    male: northAmericanCell("21st_century", "male", [
      ...importedNames("north_america", "M"),
      ...tag("US", ssaMale2010s),
    ]),
    female: northAmericanCell("21st_century", "female", [
      ...importedNames("north_america", "F"),
      ...tag("US", ssaFemale2010s),
    ]),
    neutral: untagged(["Jordan", "Riley", "Avery", "Rowan"]),
  },
  latin_america_21st_century: {
    male: mergedCell(
      countryNames(latinAmericaModernNames["21st_century"].male),
      respelled(importedNames("latin_america", "M"))
    ),
    female: mergedCell(
      countryNames(latinAmericaModernNames["21st_century"].female),
      respelled(importedNames("latin_america", "F"))
    ),
    neutral: untagged(["Ángel", "Cruz", "Guadalupe", "Trinidad"]),
  },
  // The five republics, people born 1975-2010, counted off Wikidata and added
  // to the CC0 import rather than put in its place. The two sources hold
  // different funds — the import is a frequency list of births, where the
  // Kazakh and Kyrgyz names are; the count is the record of notable people,
  // where more than half the words are Russian — so substituting one for the
  // other would have made the cell less Kazakh than its 24 names were. See
  // communities.ts for the cap that keeps the Russian half at 30%, and
  // centralAsianModernNames.ts for the cohort sizes, for why the threshold is
  // one occurrence and not the project's usual two, and for why there is no
  // neutral pool.
  central_asia_21st_century: {
    male: cappedEntries(mergedCell(
      importedNames("central_asia", "M"),
      countryNames(centralAsianModern.male),
      countryNames(centralAsianLabelNames.male)
    ).filter(realCentralAsianNames("male"))),
    female: cappedEntries(mergedCell(
      importedNames("central_asia", "F"),
      countryNames(centralAsianModern.female),
      countryNames(centralAsianLabelNames.female)
    ).filter(realCentralAsianNames("female"))),
    neutral: [],
  },
  // Central Asia before the present day, counted off Wikidata — see
  // centralAsianHistoricalNames.ts for the method and for why the women share
  // one pool in strands. The second element is a byname: a nasab or a nisba,
  // see realisticBynames.ts.
  //
  // Neutral stays empty on the four pre-modern cells, as on every other
  // pre-modern period — the PRD rule.
  central_asia_600_1100: {
    male: tag("central_asia", centralAsianMaleByPeriod["600_1100"]),
    female: tag("central_asia", centralAsianFemaleClassical),
    neutral: [],
  },
  // The Turco-Mongol strand starts at 1300, not with the Mongol conquest of
  // 1220: most of it is Timurid (Gawhar Shad, Gulbadan, Khanzada), and in a
  // cell that ends in 1300 it would be a century or three early.
  central_asia_1100_1300: {
    male: tag("central_asia", centralAsianMaleByPeriod["1100_1300"]),
    female: tag("central_asia", centralAsianFemaleClassical),
    neutral: [],
  },
  central_asia_1300_1550: {
    male: tag("central_asia", centralAsianMaleByPeriod["1300_1550"]),
    female: tag("central_asia", [...centralAsianFemaleClassical, ...centralAsianFemaleTurcoMongol]),
    neutral: [],
  },
  // Two naming systems in one cell. The khanates of the south keep the nasab
  // and the nisba; the Kazakh and Kyrgyz steppe names its sons -uly and its
  // daughters -kyzy, so its names are tagged apart and get a rule of their
  // own. Steppe women draw on the classical strand too: five steppe names are
  // not a pool, and Kazakh women carried Fatima and Aisha as well.
  central_asia_1550_1800: {
    male: [
      ...tag("central_asia", centralAsianMaleByPeriod["1550_1800"]),
      ...tag("steppe", centralAsianSteppeMale),
    ],
    female: [
      ...tag("central_asia", [
        ...centralAsianFemaleClassical,
        ...centralAsianFemaleTurcoMongol,
        ...centralAsianFemaleLate,
      ]),
      ...tag("steppe", [...centralAsianFemaleSteppe, ...centralAsianFemaleClassical]),
    ],
    neutral: [],
  },
  // Soviet Central Asia, people born 1900-1970: the five republics, each word
  // under every country where it has a bearer (centralAsian20thCentury.ts).
  // The undivided "SU" list the cell had before is gone with its row.
  central_asia_20th_century: {
    male: countryNames(centralAsian20thByCountry.male),
    female: countryNames(centralAsian20thByCountry.female),
    neutral: untagged(centralAsianNeutral20thCentury),
  },
  // The Middle East and North Africa before the present day, counted off
  // Wikidata — see menaNames.ts for the method, for why the nasab outlives
  // Central Asia's, and for why the Ottoman world is a culture of its own from
  // 1300. The second element is a byname: a nasab or a nisba, see
  // realisticBynames.ts.
  //
  // Neutral stays empty on the four pre-modern cells, as on every other
  // pre-modern period — the PRD rule.
  mena_600_1100: {
    male: mergedCell(
      tag("mena", menaMaleByPeriod["600_1100"]),
      countryNames(middleEastPremodern["600_1100"].male),
      tag("anatolia_greek", BYZANTINE_MEN_600)
    ),
    female: mergedCell(
      tag("mena", menaFemaleClassical),
      countryNames(middleEastPremodern["600_1100"].female),
      tag("anatolia_greek", [
        ...BYZANTINE_WOMEN_600,
        ...easternMedievalNames["600_1100"].female.byzantium,
      ])
    ),
    neutral: [],
  },
  mena_1100_1300: {
    male: mergedCell(
      tag("mena", menaMaleByPeriod["1100_1300"]),
      countryNames(middleEastPremodern["1100_1300"].male),
      tag("anatolia_greek", GREEKS_UNDER_SELJUKS.male)
    ),
    female: mergedCell(
      tag("mena", menaFemaleClassical),
      countryNames(middleEastPremodern["1100_1300"].female),
      tag("anatolia_greek", GREEKS_UNDER_SELJUKS.female)
    ),
    neutral: [],
  },
  // From 1300 the cell holds two naming systems. The Arabic one keeps its
  // nasab and its al- nisba; the Ottoman one drops both and takes a -zade
  // household name or a -li town name, so its names are tagged apart and draw
  // their own second element and their own titles.
  mena_1300_1550: {
    male: mergedCell(
      tag("mena", menaMaleByPeriod["1300_1550"]),
      tag("ottoman", menaOttomanMaleByPeriod["1300_1550"]),
      countryNames(middleEastPremodern["1300_1550"].male)
    ),
    female: mergedCell(
      tag("mena", menaFemaleClassical),
      tag("ottoman", [...menaFemaleOttoman, ...menaFemaleClassical]),
      countryNames(middleEastPremodern["1300_1550"].female)
    ),
    neutral: [],
  },
  mena_1550_1800: {
    male: mergedCell(
      tag("mena", menaMaleByPeriod["1550_1800"]),
      tag("ottoman", menaOttomanMaleByPeriod["1550_1800"]),
      countryNames(middleEastPremodern["1550_1800"].male)
    ),
    female: mergedCell(
      tag("mena", menaFemaleClassical),
      tag("ottoman", [...menaFemaleOttoman, ...menaFemaleClassical]),
      countryNames(middleEastPremodern["1550_1800"].female)
    ),
    neutral: [],
  },
  // The two modern cells, filed by country: the country is the culture, and
  // the surname follows it. Both are counted off Wikidata — the first modern
  // cells in the project that are, because the region has no open name
  // statistics and the records here are numerous enough to carry a birth
  // cohort. See menaNames.ts.
  mena_20th_century: {
    male: countryNames(
      withArabiaNames(
        "20th_century",
        "male",
        withLabelNames(menaModern["20th_century"].male, menaLabelNames["20th_century"].male)
      )
    ),
    female: countryNames(
      withArabiaNames(
        "20th_century",
        "female",
        withLabelNames(menaModern["20th_century"].female, menaLabelNames["20th_century"].female)
      )
    ),
    neutral: menaModern["20th_century"].neutral,
  },
  mena_21st_century: {
    male: countryNames(
      withArabiaNames(
        "21st_century",
        "male",
        withoutMisread(
          withLabelNames(menaModern["21st_century"].male, menaLabelNames["21st_century"].male)
        )
      )
    ),
    female: countryNames(
      withArabiaNames(
        "21st_century",
        "female",
        withLabelNames(menaModern["21st_century"].female, menaLabelNames["21st_century"].female)
      )
    ),
    neutral: menaModern["21st_century"].neutral,
  },
  // Africa south of the Sahara, the same way: eleven countries, the country as
  // the culture, both cells counted on a birth cohort. The neutral pools are
  // counted too, at three records a side rather than the Middle East's five —
  // at five the 20th-century cell came out empty, and three leaves 4 names
  // there and 16 in the 21st century: Blessing, Favour, Taiwo, Kehinde,
  // Damilola, Abiola. Most of them Yoruba, where a name says what happened at
  // the birth rather than which child it was. See africanNames.ts.
  subsaharan_africa_20th_century: {
    male: countryNames(
      cappedAfricanNames(
        withLabelNames(africanModern["20th_century"].male, africanLabelNames["20th_century"].male),
        { nineteenth: false }
      )
    ),
    female: countryNames(
      cappedAfricanNames(
        withLabelNames(africanModern["20th_century"].female, africanLabelNames["20th_century"].female),
        { nineteenth: false }
      )
    ),
    neutral: africanModern["20th_century"].neutral,
  },
  subsaharan_africa_21st_century: {
    male: countryNames(
      cappedAfricanNames(
        withLabelNames(africanModern["21st_century"].male, africanLabelNames["21st_century"].male),
        { nineteenth: false }
      )
    ),
    female: countryNames(
      cappedAfricanNames(
        withLabelNames(africanModern["21st_century"].female, africanLabelNames["21st_century"].female),
        { nineteenth: false }
      )
    ),
    neutral: africanModern["21st_century"].neutral,
  },
  // The CC0 import gave India 70 names and China 40 across both genders, the
  // two thinnest regions in the set — see cc0AsianNames.ts for the sources
  // and for what each one does and does not cover.
  india_21st_century: {
    male: [
      ...withoutRecounted(importedNames("india", "M")),
      ...tag("IN", indianMale),
      ...countryNames(withLastSixNames("india", "21st_century", "male", {})),
      ...neighbours("india", "21st_century", "male"),
    ],
    female: [
      ...withoutRecounted(importedNames("india", "F")),
      ...tag("IN", indianFemale),
      ...countryNames(withLastSixNames("india", "21st_century", "female", {})),
      ...neighbours("india", "21st_century", "female"),
    ],
    neutral: untagged(["Kiran", "Amrit", "Simran", "Jyot"]),
  },
  // India before the present day, counted off Wikidata — see
  // indianHistoricalNames.ts for the method, for why the men get a pool per
  // band while the women share one, and for why that shared pool comes in two
  // strands. The second element comes from realisticPeriodSurnames: clan and
  // community words, a pool per band.
  //
  // Neutral stays empty on the four pre-modern cells, as on every other
  // pre-modern period — the PRD rule.
  india_600_1100: {
    // The one band with no Indo-Persian strand: Islam reaches northern India
    // with Ghazni at the end of it, and the count finds 2 Indo-Persian records
    // here against 181 in 1550-1800.
    male: [
      ...tag("india", indianMaleByPeriod["600_1100"]),
      ...neighbours("india", "600_1100", "male"),
    ],
    female: [
      ...tag("india", indianFemaleClassical),
      ...neighbours("india", "600_1100", "female"),
    ],
    neutral: [],
  },
  india_1100_1300: {
    male: [
      ...tag("india", indianMaleByPeriod["1100_1300"]),
      ...neighbours("india", "1100_1300", "male"),
    ],
    female: [
      ...tag("india", [...indianFemaleClassical, ...indianFemaleIndoPersian]),
      ...neighbours("india", "1100_1300", "female"),
    ],
    neutral: [],
  },
  india_1300_1550: {
    male: [
      ...tag("india", indianMaleByPeriod["1300_1550"]),
      ...neighbours("india", "1300_1550", "male"),
    ],
    female: [
      ...tag("india", [...indianFemaleClassical, ...indianFemaleIndoPersian]),
      ...neighbours("india", "1300_1550", "female"),
    ],
    neutral: [],
  },
  india_1550_1800: {
    male: [
      ...tag("india", indianMaleByPeriod["1550_1800"]),
      ...neighbours("india", "1550_1800", "male"),
    ],
    female: [
      ...tag("india", [...indianFemaleClassical, ...indianFemaleIndoPersian]),
      ...neighbours("india", "1550_1800", "female"),
    ],
    neutral: [],
  },
  // Unlike the Chinese and Japanese 20th-century cells, this one keeps a
  // surname pool of its own rather than falling back to the modern regional
  // one — see indianSurnames20thCentury.
  india_20th_century: {
    male: [
      ...countryNames(
        withLastSixNames("india", "20th_century", "male", {
          IN: indianMaleByPeriod["20th_century"],
        })
      ),
      ...neighbours("india", "20th_century", "male"),
    ],
    female: [
      ...countryNames(
        withLastSixNames("india", "20th_century", "female", {
          IN: indianFemale20thCentury,
        })
      ),
      ...neighbours("india", "20th_century", "female"),
    ],
    neutral: untagged(indianNeutral20thCentury),
  },
  // Same thinness as the USA cell, filled the same way — see
  // datasets/japaneseNames.ts for the source and licence.
  japan_21st_century: {
    male: [...importedNames("japan", "M"), ...tag("JP", japaneseMale)],
    female: [...importedNames("japan", "F"), ...tag("JP", japaneseFemale)],
    neutral: untagged(["Hikari", "Kaoru", "Makoto", "Sora"]),
  },
  // Japan before the present day, counted off Wikidata — see
  // japaneseHistoricalNames.ts for the method, for why the men get a pool per
  // period while the women share one, and for the label order that flips
  // between the pre-modern bands and the 20th century. Surnames come from
  // realisticPeriodSurnames, a pool per period rather than the one pool the
  // Chinese dynasties share.
  //
  // Neutral stays empty on the four pre-modern cells, as on every other
  // pre-modern period — the PRD rule.
  japan_600_1100: {
    male: tag("japan", japaneseMaleByPeriod["600_1100"]),
    female: tag("japan", japaneseFemaleHistorical),
    neutral: [],
  },
  japan_1100_1300: {
    male: tag("japan", japaneseMaleByPeriod["1100_1300"]),
    female: tag("japan", japaneseFemaleHistorical),
    neutral: [],
  },
  japan_1300_1550: {
    male: tag("japan", japaneseMaleByPeriod["1300_1550"]),
    female: tag("japan", japaneseFemaleHistorical),
    neutral: [],
  },
  japan_1550_1800: {
    male: tag("japan", japaneseMaleByPeriod["1550_1800"]),
    female: tag("japan", japaneseFemaleHistorical),
    neutral: [],
  },
  // The one Japanese historical cell that pairs with the region-wide surname
  // pool instead of a period one, and for a sharper reason than China's:
  // commoners were required to register a family name in 1870, so the modern
  // statistics are the right pool for people born after that.
  japan_20th_century: {
    male: tag("JP", japaneseMaleByPeriod["20th_century"]),
    female: tag("JP", japaneseFemale20thCentury),
    neutral: untagged(japaneseNeutral20thCentury),
  },
  china_21st_century: {
    male: [
      ...withoutToneMarks(withoutRecounted(importedNames("china", "M"))),
      ...tag("CN", chineseMale),
      ...neighbours("china", "21st_century", "male"),
    ],
    female: [
      ...withoutToneMarks(withoutRecounted(importedNames("china", "F"))),
      ...tag("CN", chineseFemale),
      ...neighbours("china", "21st_century", "female"),
    ],
    neutral: untagged(["Yang", "Wei", "Jun", "Min"]),
  },
  // The dynastic cells, counted off Wikidata rather than hand-picked — see
  // chineseHistoricalNames.ts for the method and for why the women share one
  // pool across all four while the men get one each. Surnames come from
  // realisticPeriodSurnames, which holds the dynastic pool rather than the
  // modern statistics the region-wide pool is built from.
  //
  // Neutral stays empty on the four pre-modern cells, as it does on every
  // other pre-modern period — the PRD rule. Worth knowing before that rule
  // is ever revisited: for China it is the one place the data could support a
  // real neutral pool, since 35 of these names are recorded for both men and
  // women. Chinese given names are not grammatically gendered the way
  // European ones are. Left out rather than argued here.
  china_600_1100: {
    male: tag("china", chineseMaleByPeriod["600_1100"]),
    female: tag("china", chineseFemaleHistorical),
    neutral: [],
  },
  china_1100_1300: {
    male: tag("china", chineseMaleByPeriod["1100_1300"]),
    female: tag("china", chineseFemaleHistorical),
    neutral: [],
  },
  china_1300_1550: {
    male: tag("china", chineseMaleByPeriod["1300_1550"]),
    female: tag("china", chineseFemaleHistorical),
    neutral: [],
  },
  china_1550_1800: {
    male: [
      ...tag("china", chineseMaleByPeriod["1550_1800"]),
      ...neighbours("china", "1550_1800", "male"),
    ],
    female: [
      ...tag("china", chineseFemaleHistorical),
      ...neighbours("china", "1550_1800", "female"),
    ],
    neutral: [],
  },
  // The 20th century is the one Chinese cell that pairs with the region-wide
  // surname pool instead of the dynastic one, so its names carry CN — the
  // same country code the modern import uses.
  china_20th_century: {
    male: [
      ...tag("CN", chineseMaleByPeriod["20th_century"]),
      ...neighbours("china", "20th_century", "male"),
    ],
    female: [
      ...tag("CN", chineseFemale20thCentury),
      ...neighbours("china", "20th_century", "female"),
    ],
    neutral: untagged(chineseNeutral20thCentury),
  },
  // === The 19th century: people born 1800-1899, one cell per region ===
  //
  // Counted off Wikidata country by country, with the country as the culture,
  // so a Prussian given name draws a Prussian surname. See
  // nineteenthCenturyNames.ts for the anchor, for why the Western filter is a
  // count rather than a list, and for what is thin.
  //
  // Neutral is empty except where the count found epicene names with weight
  // behind them: the United States (Marion, Jean, Shirley) and the German and
  // British halves of western Europe (Toni, Sally, Evelyn). Those two are the
  // only counted neutral pools in the project outside the 20th and 21st
  // centuries.
  western_europe_1800_1900: {
    male: countryNames(
      cappedNames(withLastSixNames("western_europe", "19th_century", "male", c19.western_europe.male), {
        nineteenth: true,
      })
    ),
    female: countryNames(
      cappedNames(withLastSixNames("western_europe", "19th_century", "female", c19.western_europe.female), {
        nineteenth: true,
      })
    ),
    neutral: c19Neutral.western_europe,
  },
  eastern_europe_1800_1900: {
    male: countryNames(cappedNames(c19.eastern_europe.male)),
    female: mergedCell(
      countryNames(cappedNames(withThinNames("eastern_europe", "female", c19.eastern_europe.female))),
      tag("CY", CYPRIOT_WOMEN_1800)
    ),
    neutral: [],
  },
  // The Nordic five. Only Iceland builds a patronymic here, and the share of
  // patronymic-shaped family names in the records is what decides it: Sweden
  // 21%, Norway 26%, Denmark 35%, Finland 3%, Iceland 77%. The other four
  // take the counted pool, which already holds Andersson and Hansen at that
  // rate. See realisticBynames.
  northern_europe_1800_1900: {
    male: countryNames(
      cappedNames(withLastSixNames("northern_europe", "19th_century", "male", c19.northern_europe.male), {
        nineteenth: true,
      })
    ),
    female: countryNames(
      cappedNames(withLastSixNames("northern_europe", "19th_century", "female", c19.northern_europe.female), {
        nineteenth: true,
      })
    ),
    neutral: [],
  },
  // The first American cell before 1900: the frontier and the eastern city in
  // one, which is what the century was.
  // The colonial band: British America and New France side by side with the
  // Algonquian- and Iroquoian-speaking nations. See
  // northAmericanColonialNames.ts for the count, the four cultures and why the
  // Spanish fund of Florida and New Mexico is not among them.
  north_america_1550_1800: {
    male: [
      ...countryNames(northAmericanColonialNames.male),
      ...tag("british_north_america", britishNorthAmericaNames.male),
    ],
    female: [
      ...countryNames(northAmericanColonialNames.female),
      ...tag("british_north_america", britishNorthAmericaNames.female),
    ],
    neutral: [],
  },
  north_america_1800_1900: {
    male: northAmericanCell("1800_1900", "male", countryNames(c19.north_america.male)),
    female: northAmericanCell(
      "1800_1900",
      "female",
      countryNames(c19.north_america.female)
    ),
    neutral: c19Neutral.north_america,
  },
  // The Nahua and Quechua polities before the conquest. Attested individuals
  // rather than a counted fund — one bearer per name — and the second element
  // is the altepetl or the province. See latinAmericanPremodernNames.ts for
  // why the count could not produce this list and why the cultures are
  // polities rather than countries.
  latin_america_1300_1550: {
    male: countryNames(latinAmericanPreColumbianNames.male),
    female: countryNames(latinAmericanPreColumbianNames.female),
    neutral: [],
  },
  // The colonial band: the Spanish Indies and Portuguese Brazil. Two funds
  // and not three — Mexico and Peru share 85% and 88% of their cohort weight,
  // so splitting them would be a split with nothing on either side.
  latin_america_1550_1800: {
    male: countryNames(latinAmericanColonialNames.male),
    female: countryNames(latinAmericanColonialNames.female),
    neutral: [],
  },
  latin_america_1800_1900: {
    male: countryNames(
      cappedNames(
        withLastSixNames(
          "latin_america",
          "19th_century",
          "male",
          withThinNames("latin_america", "male", c19.latin_america.male)
        ),
        { nineteenth: true }
      )
    ),
    female: countryNames(
      cappedNames(
        withLastSixNames(
          "latin_america",
          "19th_century",
          "female",
          withThinNames("latin_america", "female", c19.latin_america.female)
        ),
        { nineteenth: true }
      )
    ),
    neutral: [],
  },
  // The Middle East and North Africa in the Tanzimat century. A byname rule
  // only in Arabia, Jordan and Sudan (arabiaNames.ts), unlike the four bands
  // before it: of 24,151 labels in this cohort 672
  // carry a nasab and 1,870 an article, against 21,609 that are a given name
  // plus a plain family name. The article rides inside the counted pool
  // instead — al-Atassi, al-Alusi, El Fassi.
  //
  // Libya, Algeria, Morocco, Tunisia and Palestine carry local names added from
  // labels, with the foreign ones capped at 30%. See menaLabelNames.ts, and
  // lastSixLabelNames.ts for Egypt; arabiaNames.ts for Arabia, Jordan and Sudan.
  mena_1800_1900: {
    male: countryNames(
      cappedNames(
        withLastSixNames(
          "mena",
          "19th_century",
          "male",
          withArabiaNames(
            "1800_1900",
            "male",
            withLabelNames(c19.mena.male, menaLabelNames["19th_century"].male)
          )
        )
      )
    ),
    female: countryNames(
      cappedNames(
        withLastSixNames(
          "mena",
          "19th_century",
          "female",
          withArabiaNames(
            "1800_1900",
            "female",
            withLabelNames(
              withThinNames("mena", "female", c19.mena.female),
              menaLabelNames["19th_century"].female
            )
          )
        )
      )
    ),
    neutral: [],
  },
  // Africa south of the Sahara in the century of the caravan routes and the
  // missions: Nigeria, Ghana, Senegal, Ethiopia and South Africa. The count
  // alone is mostly settlers and mission names, so local names are added and
  // the foreign ones capped at 30%. See africanLabelNames.ts, communities.ts.
  subsaharan_africa_1800_1900: {
    male: countryNames(
      cappedAfricanNames(
        withLabelNames(africanNineteenthCentury.male, africanLabelNames["19th_century"].male),
        { nineteenth: true }
      )
    ),
    female: countryNames(
      cappedAfricanNames(
        withLabelNames(
          withThinNames("subsaharan_africa", "female", africanNineteenthCentury.female),
          africanLabelNames["19th_century"].female
        ),
        { nineteenth: true }
      )
    ),
    neutral: [],
  },
  india_1800_1900: {
    male: [
      ...withoutRecounted(
        countryNames(cappedNames(withLastSixNames("india", "19th_century", "male", c19.india.male)))
      ),
      ...neighbours("india", "1800_1900", "male"),
    ],
    female: [
      ...withoutRecounted(
        countryNames(cappedNames(withLastSixNames("india", "19th_century", "female", c19.india.female)))
      ),
      ...neighbours("india", "1800_1900", "female"),
    ],
    neutral: [],
  },
  // Bakumatsu and Meiji in one cell, because a person born in 1840 lived in
  // both. The label order question that the earlier Japanese bands had to
  // settle does not arise: the name comes from P735 and P734, not from a
  // label, so which half is the family name is recorded rather than guessed.
  japan_1800_1900: {
    male: countryNames(c19.japan.male),
    female: countryNames(c19.japan.female),
    neutral: [],
  },
  // Late Qing. The counted female pool is 22 names — nineteenth-century
  // Chinese women are recorded that badly — so the cell adds the dynastic
  // female fund the four earlier cells share.
  china_1800_1900: {
    male: [
      ...withoutToneMarks(withoutRecounted(countryNames(c19.china.male))),
      ...neighbours("china", "1800_1900", "male"),
    ],
    female: [
      ...withoutToneMarks(withoutRecounted(countryNames(c19.china.female))),
      ...tag("CN", chineseFemaleHistorical),
      ...neighbours("china", "1800_1900", "female"),
    ],
    neutral: [],
  },
  // Central Asia is the one cell here that is not counted, and the reason is
  // in the records: 26 given names for five republics, most of them Russian
  // settlers and Polish and Baltic deportees. The khanates and the steppe
  // kept their names through the conquest of 1868-1876, so the cell takes the
  // 1550-1800 fund and adds the two dozen local names the count did find —
  // Kurmanjan Datka and Jambyl among them.
  central_asia_1800_1900: {
    male: [
      ...tag("central_asia", [
        ...centralAsianMaleByPeriod["1550_1800"],
        ...c19CentralAsia.khanates.male,
      ]),
      ...tag("steppe", [...centralAsianSteppeMale, ...c19CentralAsia.steppe.male]),
    ],
    female: [
      ...tag("central_asia", [
        ...centralAsianFemaleClassical,
        ...centralAsianFemaleTurcoMongol,
        ...centralAsianFemaleLate,
      ]),
      ...tag("steppe", [
        ...centralAsianFemaleSteppe,
        ...centralAsianFemaleClassical,
        ...c19CentralAsia.steppe.female,
      ]),
    ],
    neutral: [],
  },
};

/**
 * Имена одного пола без мусора: решения и причины — в cleanup.ts. Потолок общин
 * уже стоял, но мусор уходит и из местных, и доля чужих сдвигается за 30%
 * (Словакия XIX века: 32,6%). Повторный потолок срезает один-два имени с хвоста.
 */
function cleanedNames(
  field: "male" | "female",
  entries: CulturedName[],
  nineteenth: boolean
): CulturedName[] {
  const byCulture = new Map<string | undefined, string[]>();
  for (const { culture, name } of entries) {
    const names = byCulture.get(culture);
    if (names) names.push(name);
    else byCulture.set(culture, [name]);
  }
  return [...byCulture].flatMap(([culture, names]) => {
    if (culture === undefined) return untagged(names);
    const kept = { [culture]: cleaned(culture, field, names) };
    return tag(culture, cappedNames(kept, { nineteenth })[culture]);
  });
}

export const realisticDataset = Object.fromEntries(
  Object.entries(assembled).map(([period, cell]) => [
    period,
    {
      ...cell,
      male: cleanedNames("male", cell.male, period.endsWith("1800_1900")),
      female: cleanedNames("female", cell.female, period.endsWith("1800_1900")),
    },
  ])
) as RealisticDataset;
