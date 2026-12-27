import type { Gender, RealisticPeriod } from "../types";
import { cleaned } from "./cleanup";
import { feminineForms, genderedSurnameCultures, surnameGender } from "./surnameGender";
import { nordicHistoricalSurnames } from "./nordicHistorical";
import { chineseHistoricalSurnames } from "./chineseHistoricalNames";
import { japaneseHistoricalSurnames } from "./japaneseHistoricalNames";
import {
  indianClansByPeriod,
  indianSurnames20thCentury,
} from "./indianHistoricalNames";
import {
  menaNisbasByPeriod,
  menaOttomanNisbasByPeriod,
} from "./menaNames";
import { c19 } from "./nineteenthCenturyNames";
import {
  cappedPeriodSurnames,
  cappedSurnames,
  withCappedPeriodSurnames,
} from "./communities";
import { lastSixSurnames19th, withoutMisread } from "./lastSixLabelNames";
import { withThinSurnames } from "./thinNineteenthCenturyNames";
import { easternEuropeLateSurnames } from "./easternEuropeMedievalBynames";
import { iberiaCommunities } from "./iberiaCommunities";
import { menaLabelNames } from "./menaLabelNames";
import { arabiaSurnames19th } from "./arabiaNames";
import { GREEKS_UNDER_SELJUKS, middleEastPeriodSurnames } from "./middleEastPremodernNames";
import { realisticSurnamesByCulture } from "./realisticSurnames";
import { inRegion, neighbourSeconds } from "./indiaNeighboursTaiwanNames";
import { africanNineteenthCentury } from "./africanNames";
import { canadianSurnames19thCentury } from "./canadianNames";
import { withLateMedievalSurnames } from "./westernEuropePremodernNames";
import { britishNorthAmericaSurnames } from "./britishNorthAmericaNames";
import { centralAsian20thByCountry } from "./centralAsian20thCentury";
import { northAmericanColonialSurnames } from "./northAmericanColonialNames";
import { latinAmericanColonialSurnames } from "./latinAmericanPremodernNames";
import { unitedStatesSurnames19thCentury } from "./unitedStatesNames";
import {
  centralAsianNisbasByPeriod,
} from "./centralAsianHistoricalNames";

// Surnames tied to one specific period, overriding the region-wide pool in
// realisticSurnames.ts, and grouped by the same culture slugs the given names
// in realistic.ts use.
//
// The region-wide pools come from a modern dataset of popular surnames
// (mostly 2010s statistics), which is a poor match for pre-modern periods:
// it pairs a late medieval given name with whatever happens to be common in
// any of the 18 western European countries today. A period that has its own
// entry here uses it instead; periods with no entry keep the regional pool.
//
// Hand-curated, not imported — see data-import/README.md for why no open
// dataset of medieval names exists and what these lists are based on.
/**
 * A fresh copy of a counted pool, country by country. The feminine forms are
 * pushed into these lists below, and the imported data module must keep the
 * masculine list it was built with.
 */
function copy(byCountry: Record<string, string[]>): Record<string, string[]> {
  return Object.fromEntries(
    Object.entries(byCountry).map(([country, names]) => [country, [...names]])
  );
}

/**
 * The Byzantine houses, a pool per band.
 *
 * A house name here behaves as a surname and not as a byname: it was
 * inherited, it was not built from a father, and it is what a man was known
 * by — Alexios Komnenos, Michael Palaiologos. That is the same call the
 * Albanian princely houses got in v0.12.0, and it is why Byzantium takes
 * period surnames while Rus and Serbia next door keep patronymics.
 *
 * Three pools rather than one shared, and that is not a guess: the houses of
 * the tenth century are gone by the fourteenth. Phokas, Skleros, Lekapenos
 * and Kourkouas end with the Macedonian era; Palaiologos, Kantakouzenos,
 * Notaras and Sphrantzes only begin after it. One pool would seat a
 * Palaiologos at the court of Basil II.
 *
 * The feminine forms are listed, not derived, which is the one place this
 * culture differs from every other gendered pool in the file. Byzantine house
 * names agree with their bearer and the agreement is irregular: -os gives
 * Komnene but also Palaiologina, -as gives Doukaina, and -tes gives the
 * -issa of Tarchaneiotissa. No single rule yields all of them, so a derived
 * form would invent words — see surnameGender.ts on why the Arabic epithets
 * are left alone for the same reason. Only well-attested forms are in:
 * Anna Komnene, Eirene Doukaina, Theodora Raoulaina, Anna Dalassene,
 * Maria Skleraina, Theodora Palaiologina.
 */
const byzantineHouses = {
  "600_1100": [
    // The military houses of Anatolia and the dynasties they made, which is
    // when a Byzantine family name starts being written at all: the practice
    // appears in the ninth century and is settled by the eleventh.
    "Phokas",
    "Skleros",
    "Doukas",
    "Argyros",
    "Maleinos",
    "Kourkouas",
    "Lekapenos",
    "Melissenos",
    "Botaneiates",
    "Bryennios",
    "Komnenos",
    "Dalassenos",
    "Diogenes",
    "Monomachos",
    "Tornikios",
    "Taronites",
    "Krinites",
    "Kourtikes",
    "Phokaina",
    "Skleraina",
    "Doukaina",
    "Lekapene",
    "Melissene",
    "Botaneiatissa",
    "Bryennissa",
    "Komnene",
    "Dalassene",
    "Diogenissa",
    // Eudokia Makrembolitissa, Maria Argyropoulina, Maria Taronitissa and the
    // Maleina who was mother to Nikephoros Phokas.
    "Makrembolites",
    "Argyropoulos",
    "Makrembolitissa",
    "Argyropoulina",
    "Taronitissa",
    "Maleina",
    "Tornikina",
  ],
  "1100_1300": [
    // The Komnenian aristocracy and the houses of Nicaea. Raoul is here on
    // purpose: the family descends from a Norman in imperial service and had
    // become Byzantine by this band — Theodora Raoulaina is its own best
    // evidence.
    "Komnenos",
    "Doukas",
    "Angelos",
    "Palaiologos",
    "Kantakouzenos",
    "Laskaris",
    "Vatatzes",
    "Branas",
    "Kamateros",
    "Tornikes",
    "Petraliphas",
    "Tarchaneiotes",
    "Philanthropenos",
    "Kontostephanos",
    "Strategopoulos",
    "Mouzalon",
    "Raoul",
    "Maliasenos",
    "Gabalas",
    "Bryennios",
    "Komnene",
    "Doukaina",
    "Angelina",
    "Palaiologina",
    "Kantakouzene",
    "Laskarina",
    "Raoulaina",
    "Tarchaneiotissa",
    "Bryennissa",
    // Theodora Petraliphina, Eudokia Vatatzina, the Branaina of the count.
    "Vatatzina",
    "Branaina",
    "Kamaterissa",
    "Petraliphina",
    "Philanthropene",
    "Strategopoulina",
    "Akropolites",
    "Akropolitissa",
    "Nostongonissa",
  ],
  "1300_1550": [
    // The Palaiologan court and the men of the fall, who are in the record
    // as scholars and envoys rather than as generals: Metochites, Choumnos,
    // Chrysoloras, Kabasilas, Notaras, Sphrantzes.
    "Palaiologos",
    "Kantakouzenos",
    "Asanes",
    "Laskaris",
    "Philanthropenos",
    "Tarchaneiotes",
    "Metochites",
    "Choumnos",
    "Apokaukos",
    "Gabras",
    "Notaras",
    "Sphrantzes",
    "Chrysoloras",
    "Kabasilas",
    "Argyropoulos",
    "Doukas",
    "Angelos",
    "Komnenos",
    "Raoul",
    "Tornikes",
    "Eudaimonoioannes",
    "Palaiologina",
    "Kantakouzene",
    "Asanina",
    "Komnene",
    "Doukaina",
    "Angelina",
    "Laskarina",
    "Raoulaina",
    "Tarchaneiotissa",
    "Philanthropene",
    "Metochitissa",
    "Choumnaina",
    "Apokaukissa",
    "Gabraina",
    "Eudaimonoioannina",
  ],
};

export const realisticPeriodSurnames: Partial<
  Record<RealisticPeriod, Record<string, string[]>>
> = {
  // Northern Europe: nobility, Finnish and farm names. See nordicHistorical.ts.
  ...nordicHistoricalSurnames,

  // Written by hand for the first five cultures, counted for the rest and on
  // top of them. See westernEuropePremodernNames.ts.
  western_europe_1300_1550: withLateMedievalSurnames({
    // Occupational and toponymic bynames that had become hereditary surnames
    // by this period.
    england: [
      "Smith",
      "Wright",
      "Baker",
      "Fletcher",
      "Chandler",
      "Cooper",
      "Taylor",
      "Clerk",
      "Carter",
      "Miller",
      "Mason",
      "Webster",
      "Walker",
      "Chapman",
      "Forester",
      "Shepherd",
      "Thatcher",
      "Turner",
      "Palmer",
      "Sawyer",
    ],
    france: [
      "le Fèvre",
      "du Bois",
      "Charpentier",
      "Boulanger",
      "Mercier",
      "Fournier",
      "Chastel",
      "de Beaumont",
      "de Montfort",
      "Lenoir",
    ],
    german: [
      "Schmidt",
      "Müller",
      "Weber",
      "Becker",
      "Zimmermann",
      "Schneider",
      "Hoffmann",
      "Fischer",
      "Wagner",
      "Vogel",
    ],
    italy: ["Ferraro", "Fabbri", "Conti", "Marino", "Greco", "Bianchi"],
    // Patronymic surnames, already hereditary by this period.
    iberia: [
      "Rodríguez",
      "Fernández",
      "González",
      "Martínez",
      "Álvarez",
      "Núñez",
    ],
  }),

  // Byzantium is the only culture of these two cells with a surname pool;
  // the Slavic ones and Hungary build a byname instead and never reach here.
  // See byzantineHouses above.
  eastern_europe_600_1100: { byzantium: byzantineHouses["600_1100"] },
  eastern_europe_1100_1300: { byzantium: byzantineHouses["1100_1300"] },

  // Rus, Serbia and Bulgaria are the ones missing here. They are in
  // realisticBynames for this period instead: a hereditary surname was a
  // privilege of rank there well past 1550, while Polish gentry, Bohemian
  // burghers and Hungarian townsmen carried one by now.
  //
  // Albania is here rather than in the bynames for the opposite reason. The
  // Albanian record of this band is almost entirely the princely houses, and
  // a house name is what those men were known by — Gjergj Kastrioti, Leke
  // Dukagjini, Karl Thopia. The name is the house, inherited and fixed, so
  // it behaves as a surname and not as a patronymic built from a father.
  eastern_europe_1300_1550: {
    // Хорватия, Литва, Румыния, Словения, Словакия и Украина.
    ...easternEuropeLateSurnames,
    albania: [
      "Kastrioti",
      "Dukagjini",
      "Arianiti",
      "Thopia",
      "Muzaka",
      "Zenebishi",
      "Zaharia",
      "Balsha",
      "Spani",
      "Gropa",
      "Dushmani",
      "Jonima",
      "Blinishti",
      "Skuraj",
      "Golemi",
      "Engjelli",
      "Matranga",
      "Bua",
      "Shpata",
      "Progoni",
      // Из подписей выгрузки v0.51.0.
      ..."Losha Gazulli Barleti Frangu Beçikemi Bardhi Pelini Buzuku Gjurica Dushi".split(" "),
    ],
    byzantium: byzantineHouses["1300_1550"],
    poland: [
      // Gentry names, formed from the estate: "z Tarnowa" froze into
      // Tarnowski over this period.
      "Tarnowski",
      "Zamoyski",
      "Ostrogski",
      "Potocki",
      "Lubomirski",
      "Koniecpolski",
      "Tęczyński",
      "Rytwiański",
      "Oleśnicki",
      "Sieniawski",
      "Melsztyński",
      "Kurozwęcki",
      "Zebrzydowski",
      "Myszkowski",
      // Burghers and villagers, named for the trade.
      "Kowal",
      "Krawiec",
      "Bednarz",
      "Piekarz",
      "Garncarz",
      "Rybak",
      "Młynarz",
      "Stolarz",
      "Tkacz",
      "Cieśla",
      "Sołtys",
      "Szewc",
    ],
    bohemia: [
      "Novák",
      "Kovář",
      "Krejčí",
      "Mlynář",
      "Bednář",
      "Sedlák",
      "Švec",
      "Tesař",
      "Rybář",
      "Hrnčíř",
      "Kolář",
      "Zedník",
      "Soukup",
      "Beneš",
      "Mareš",
      "Hruška",
      // Nicknames from animals, a common Czech pattern of the period.
      "Liška",
      "Vlk",
      "Zajíc",
      "Holub",
      "Sýkora",
      "Sokol",
    ],
    hungary: [
      // Occupational surnames took hold here in exactly this period, and are
      // still the commonest Hungarian names.
      "Szabó",
      "Kovács",
      "Varga",
      "Molnár",
      "Takács",
      "Mészáros",
      "Lakatos",
      "Asztalos",
      "Fazekas",
      "Juhász",
      "Kocsis",
      "Pásztor",
      "Halász",
      "Bíró",
      "Deák",
      "Bognár",
      "Csizmadia",
      "Szűcs",
      "Kalmár",
      // Names given for where someone came from: Tóth meant a Slovak,
      // Horváth a Croat, Német a German, Oláh a Vlach.
      "Tóth",
      "Horváth",
      "Német",
      "Oláh",
      "Rácz",
      // Gentry, from the estate: counted in v0.51.0.
      "Garai",
      "Kanizsai",
      "Perényi",
      "Rozgonyi",
      "Szilágyi",
      // And for how they looked.
      "Fehér",
      "Fekete",
      "Veres",
      "Balog",
    ],
  },
  // The four dynastic Chinese cells share one pool, and the sharing is a
  // measurement: neighbouring periods have 92-99% of their surnames in
  // common. See chineseHistoricalNames.ts.
  //
  // They need the override for the same reason western Europe's 1300-1550
  // does — the region-wide pool is modern statistics, and pairing a Ming
  // given name with a 2010s surname is the same error as "Guillaume Jensen".
  // The 20th-century cell is left out on purpose: there the modern pool is
  // the right one.
  china_600_1100: { china: chineseHistoricalSurnames },
  china_1100_1300: { china: chineseHistoricalSurnames },
  china_1300_1550: { china: chineseHistoricalSurnames },
  china_1550_1800: {
    china: chineseHistoricalSurnames,
    ...inRegion("china", neighbourSeconds("1550_1800")),
  },
  // Тот же современный список, что и раньше. Записан здесь затем, чтобы правило
  // «второй элемент только свой» нашло тайваньские фамилии.
  china_20th_century: { ...realisticSurnamesByCulture.china },
  china_21st_century: { ...realisticSurnamesByCulture.china },

  // Japan gets a pool per period where China shares one, and the difference
  // is a measurement: neighbouring Japanese periods have 19%, 53% and 71% of
  // their surnames in common against China's 92-99%. The Heian uji gave way
  // to the warrior houses of the Kamakura, and those to the Sengoku houses,
  // so one shared pool would put Akechi at the Heian court and Ōnakatomi at
  // Sekigahara. See japaneseHistoricalNames.ts.
  //
  // The 20th-century cell is left out on purpose, as the Chinese one is: once
  // commoners had to register a family name in 1870, the modern statistics
  // are the right pool.
  japan_600_1100: { japan: japaneseHistoricalSurnames["600_1100"] },
  japan_1100_1300: { japan: japaneseHistoricalSurnames["1100_1300"] },
  japan_1300_1550: { japan: japaneseHistoricalSurnames["1300_1550"] },
  japan_1550_1800: { japan: japaneseHistoricalSurnames["1550_1800"] },

  // India: a pool per band, as Japan has, and for the same measured reason —
  // neighbours share 12%, 48% and 40%. What the pools hold is not quite a
  // surname, though: below the courts most people had none, and the second
  // element of a name was a clan, a community marker or a Persian nisba. See
  // indianClansByPeriod.
  //
  // The 20th-century cell is the one place in this file where a modern cell
  // keeps a period pool. The Chinese and Japanese ones hand their century over
  // to the region-wide modern statistics; India has no such statistics in the
  // import — 34 surnames in all — so the counted pool of people born in the
  // century is the better one, and it is keyed by country code because that is
  // what the modern cells use.
  india_600_1100: {
    india: indianClansByPeriod["600_1100"],
    ...inRegion("india", neighbourSeconds("600_1100")),
  },
  india_1100_1300: {
    india: indianClansByPeriod["1100_1300"],
    ...inRegion("india", neighbourSeconds("1100_1300")),
  },
  india_1300_1550: {
    india: indianClansByPeriod["1300_1550"],
    ...inRegion("india", neighbourSeconds("1300_1550")),
  },
  india_1550_1800: {
    india: indianClansByPeriod["1550_1800"],
    ...inRegion("india", neighbourSeconds("1550_1800")),
  },
  // Pakistan shares its modern surnames with the 21st-century cell.
  india_20th_century: {
    IN: indianSurnames20thCentury,
    PK: [...realisticSurnamesByCulture.india.PK],
    ...inRegion("india", neighbourSeconds("20th_century")),
  },
  india_21st_century: { ...realisticSurnamesByCulture.india },

  // The Middle East and North Africa: nisbas, a pool per band — neighbours
  // share 16%, 20% and 24%. They are not surnames; realisticBynames.ts draws
  // them through the "surname" rule beside the nasab, in the ratio the labels
  // show. The Arabic article is part of the stored word, because the labels
  // write it on 83% to 56% of them; the Ottoman pool has none, because they
  // write it on 6%.
  //
  // The two modern cells have no entry here: they use the counted country
  // pools in realisticSurnames.ts, which are real surnames.
  // Copied, like the counted pools below: the feminine nisbas are pushed
  // into these lists further down, and the data module keeps the masculine
  // list it counted.
  // Нисбы и еврейские фамильные формы Пиренеев; остальные культуры этих двух
  // ячеек строят второй элемент правилом и сюда не заходят.
  western_europe_600_1100: iberiaCommunities["600_1100"].second,
  western_europe_1100_1300: iberiaCommunities["1100_1300"].second,

  mena_600_1100: {
    mena: [...menaNisbasByPeriod["600_1100"]],
    ...middleEastPeriodSurnames["600_1100"],
    anatolia_greek: byzantineHouses["600_1100"],
  },
  mena_1100_1300: {
    mena: [...menaNisbasByPeriod["1100_1300"]],
    ...middleEastPeriodSurnames["1100_1300"],
    anatolia_greek: GREEKS_UNDER_SELJUKS.houses,
  },
  mena_1300_1550: {
    mena: [...menaNisbasByPeriod["1300_1550"]],
    ottoman: menaOttomanNisbasByPeriod["1300_1550"],
    ...middleEastPeriodSurnames["1300_1550"],
  },
  mena_1550_1800: {
    mena: [...menaNisbasByPeriod["1550_1800"]],
    ottoman: menaOttomanNisbasByPeriod["1550_1800"],
    ...middleEastPeriodSurnames["1550_1800"],
  },

  // Central Asia: nisbas, a pool per band — neighbours share 46%, 40% and
  // 48%. They are not surnames; realisticBynames.ts draws them through the
  // "surname" rule beside the nasab, in the ratio the labels show. The steppe
  // names of 1550-1800 have no nisba pool: they take a patronymic only.
  central_asia_600_1100: { central_asia: [...centralAsianNisbasByPeriod["600_1100"]] },
  central_asia_1100_1300: { central_asia: centralAsianNisbasByPeriod["1100_1300"] },
  central_asia_1300_1550: { central_asia: centralAsianNisbasByPeriod["1300_1550"] },
  central_asia_1550_1800: { central_asia: centralAsianNisbasByPeriod["1550_1800"] },
  // Soviet surnames, counted off people born 1900-1970. Like India's, this
  // modern cell keeps a pool of its own: the region-wide one holds the
  // present day (and 3 countries of 5). The copy matters — the feminine forms
  // are pushed into it below, and the dataset module keeps the masculine list.
  central_asia_20th_century: copy(centralAsian20thByCountry.surnames),

  // The 19th century. Counted per country off the same records the given
  // names came from, so the pools are keyed by the same ISO codes and a
  // Bavarian given name draws a Bavarian surname. The lists are copied,
  // because the feminine forms are pushed into them below and the data module
  // keeps the masculine list.
  //
  // Every region has one except Central Asia, which has no 19th-century
  // records worth counting and takes the nisbas of the band before it —
  // see nineteenthCenturyNames.ts.
  //
  // Malta, Finland, Uruguay, Paraguay, Pakistan and Egypt are topped up with
  // local surnames and capped at 30%; see lastSixLabelNames.ts.
  western_europe_1800_1900: withCappedPeriodSurnames(
    copy(c19.western_europe.surnames),
    lastSixSurnames19th("western_europe"),
    realisticSurnamesByCulture.western_europe
  ),
  // Capped at 30% for the communities; see communities.ts.
  eastern_europe_1800_1900: cappedPeriodSurnames(
    c19.eastern_europe.surnames,
    realisticSurnamesByCulture.eastern_europe
  ),
  northern_europe_1800_1900: withCappedPeriodSurnames(
    copy(c19.northern_europe.surnames),
    lastSixSurnames19th("northern_europe"),
    realisticSurnamesByCulture.northern_europe
  ),
  // The two colonial funds of the 1550-1800 band. The Algonquian and
  // Iroquoian cultures of the same cell are not here: their second element is
  // a byname, see realisticBynames. Mixed cell, exactly like
  // eastern_europe_1300_1550.
  north_america_1550_1800: {
    ...northAmericanColonialSurnames,
    british_north_america: britishNorthAmericaSurnames,
  },

  // The United States out of the count, Canada out of its own count on the
  // same cohort: the import has no Canada, so c19 holds one country here.
  north_america_1800_1900: {
    ...copy(c19.north_america.surnames),
    ...copy(canadianSurnames19thCentury),
    // The American pool of this cell is the counted 150 of the import plus 220
    // more counted on the 1800-1900 cohort alone. Spread last and written out,
    // because a bare spread would replace the import's list rather than join
    // it — the two halves are the same country.
    US: [
      ...c19.north_america.surnames.US,
      ...unitedStatesSurnames19thCentury,
    ],
  },
  // The two colonial funds of the 1550-1800 band. The pre-Columbian
  // cultures of the band below it are not here: their second element is a
  // byname, see realisticBynames. Hereditary rather than a byname, and that
  // is measured — see latinAmericanPremodernNames.ts for the share and for
  // why the share alone was not the argument.
  latin_america_1550_1800: { ...latinAmericanColonialSurnames },
  latin_america_1800_1900: withCappedPeriodSurnames(
    withThinSurnames("latin_america", c19.latin_america.surnames),
    lastSixSurnames19th("latin_america"),
    realisticSurnamesByCulture.latin_america
  ),
  // Libya, Algeria, Morocco, Tunisia, Palestine and Egypt are capped at 30%
  // for the foreign communities; the other countries stay as counted. See
  // menaLabelNames.ts, lastSixLabelNames.ts and communities.ts. Arabia, Jordan
  // and Sudan have lists of their own: arabiaNames.ts.
  mena_1800_1900: {
    ...withCappedPeriodSurnames(
      withoutMisread(c19.mena.surnames),
      { ...menaLabelNames.surnames_19th_century, ...lastSixSurnames19th("mena") },
      realisticSurnamesByCulture.mena
    ),
    ...cappedSurnames(arabiaSurnames19th(c19.mena.surnames)),
  },
  // Africa south of the Sahara in the 19th century. Its own counted pool, not
  // a slice of c19-names.json: that file has no African key and import files
  // are not edited. Nigeria, Ghana, Senegal and Ethiopia — 89 surnames, with
  // Casely-Hayford and Ofori-Atta on the Gold Coast and Walda-Giyorgis and
  // Habte-Mikael in Ethiopia. See africanNames.ts.
  //
  // Capped at 30% for the settlers and the missions; the local surnames the
  // century is short of come from the modern pool. See communities.ts.
  subsaharan_africa_1800_1900: cappedPeriodSurnames(
    africanNineteenthCentury.surnames,
    realisticSurnamesByCulture.subsaharan_africa
  ),
  india_1800_1900: {
    ...withCappedPeriodSurnames(
      copy(c19.india.surnames),
      lastSixSurnames19th("india"),
      realisticSurnamesByCulture.india
    ),
    ...inRegion("india", neighbourSeconds("1800_1900")),
  },
  japan_1800_1900: copy(c19.japan.surnames),
  china_1800_1900: {
    ...copy(c19.china.surnames),
    ...inRegion("china", neighbourSeconds("1800_1900")),
  },
  central_asia_1800_1900: {
    central_asia: centralAsianNisbasByPeriod["1550_1800"],
  },
};

/**
 * The culture slugs of the historical periods mapped to the country codes
 * surnameGender.ts keys its rules by.
 *
 * Only the cultures whose surnames carry grammatical gender are here.
 * Hungarian has none — Szabó fits anybody — while Polish and Czech do, so
 * leaving them out produced "Jadwiga Tarnowski" and "Anežka Novák". The
 * western pools need no entry: English, French, German and Italian surnames
 * are invariant, and the Iberian -ez patronymics are too.
 */
const GENDERED_SLUGS: Record<string, string> = {
  poland: "PL",
  bohemia: "CZ",
  // The Byzantine houses, whose feminine forms are listed in the pools
  // rather than derived from them. The slug is registered here so the index
  // in generateNames.ts learns which form belongs to which bearer; the
  // derivation loop below finds no rule for it and adds nothing, which is
  // the point. See surnameGender.ts.
  byzantium: "byzantium",
  // The nisba pools of both regions that write one in Arabic. The rule keys
  // on the article rather than on the region, so the Ottoman pools beside
  // these and the Persian bands of Central Asia after 1100 pass through
  // untouched. See surnameGender.ts.
  mena: "arabic",
  central_asia: "arabic",
  andalusi: "arabic",
  andalusi_pt: "arabic",
  // The counted cells key their pools by country code rather than by slug —
  // the 20th-century Central Asian one by KZ, UZ, the 19th-century ones by PL,
  // CZ, RU, UA and the rest — so every code that has a gender rule maps to
  // itself. Without this a Russian woman born in 1850 drew from the handful
  // of feminine forms the records happened to hold, and a man could draw
  // "Ivanova".
  ...Object.fromEntries(genderedSurnameCultures.map((code) => [code, code])),
};

/**
 * Страны Ближнего Востока до 1800 года. Правило то же, но в общий указатель рода
 * они не идут: там слово заперто за полом на все века сразу, и `al-Tikriti` с
 * `al-Tarabulusi` пропали бы у иракских и ливанских женщин XX века, чья фамилия
 * по родам не меняется. Род решается внутри своей ячейки — ownPeriodSurnames.
 *
 * Иран с 1100 года и сельджуки пишут нисбу без артикля, её правило не трогает.
 */
const LOCALLY_GENDERED_SLUGS: Record<string, string> = {
  ...Object.fromEntries(
    Object.values(middleEastPeriodSurnames)
      .flatMap(Object.keys)
      .map((culture) => [culture, "arabic"])
  ),
  anatolia_greek: "byzantium",
  // Залив и Йемен XIX века. Иорданские и суданские фамилии по родам не меняются.
  ...Object.fromEntries(
    ["SA", "YE", "OM", "AE", "QA", "BH", "KW"].map((country) => [country, "arabia"])
  ),
  BD: "south_asian",
  NP: "south_asian",
  bengal_hindu: "south_asian",
  bengal_muslim: "south_asian",
  nepal: "south_asian",
  indus_muslim: "south_asian",
  indus_hindu: "sikh",
};

/** Свои вторые элементы пола; undefined — род решает общий указатель. */
export function ownPeriodSurnames(
  period: RealisticPeriod,
  culture: string,
  gender: Gender
): string[] | undefined {
  const code = LOCALLY_GENDERED_SLUGS[culture];
  if (!code) return undefined;
  return realisticPeriodSurnames[period]?.[culture]?.filter((surname) => {
    const required = surnameGender(code, surname);
    return required === undefined || required === gender;
  });
}

// Мусор уходит до женских форм, иначе от убранной фамилии осталась бы её женская
// пара. Решения и причины — в cleanup.ts.
for (const pools of Object.values(realisticPeriodSurnames)) {
  for (const culture of Object.keys(pools)) {
    pools[culture] = cleaned(culture, "surnames", pools[culture]);
  }
}

// The feminine forms are derived rather than listed, the same way the modern
// pools do it in realisticSurnames.ts: one rule multiplies the data instead of
// doubling the length of every list by hand.
for (const pools of Object.values(realisticPeriodSurnames)) {
  for (const [slug, code] of Object.entries({ ...GENDERED_SLUGS, ...LOCALLY_GENDERED_SLUGS })) {
    const pool = pools[slug];
    if (!pool) continue;
    const known = new Set(pool);
    for (const surname of [...pool]) {
      for (const feminine of feminineForms(code, surname)) {
        if (known.has(feminine)) continue;
        pool.push(feminine);
        known.add(feminine);
      }
    }
  }
}

/**
 * The same pools keyed by country code instead of slug, for the cultures whose
 * surnames carry gender. generateNames.ts feeds this to
 * buildSurnameGenderIndex so a period surname is recorded as masculine or
 * feminine under the rules of the language it actually belongs to.
 */
export const periodSurnamesByGenderCulture: Record<
  string,
  Record<string, string[]>
> = Object.fromEntries(
  Object.entries(realisticPeriodSurnames).map(([period, pools]) => [
    period,
    // Два слага под одним кодом складываются: у Испании и Португалии свои нисбы.
    Object.entries(GENDERED_SLUGS).reduce<Record<string, string[]>>(
      (byCode, [slug, code]) =>
        pools[slug]
          ? { ...byCode, [code]: [...(byCode[code] ?? []), ...pools[slug]] }
          : byCode,
      {}
    ),
  ])
);
