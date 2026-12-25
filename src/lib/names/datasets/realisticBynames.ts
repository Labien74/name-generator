import type { BynameRule, RealisticBynames } from "../types";
import { nordicHistoricalBynames } from "./nordicHistorical";
import { northAmericanIndigenousBynames } from "./northAmericanColonialNames";
import { latinAmericanPreColumbianBynames } from "./latinAmericanPremodernNames";
import {
  westernEuropeEarlyBynames,
  westernEuropeHighBynames,
} from "./westernEuropeEarlyMedievalBynames";

/**
 * Bynames for periods that predate hereditary surnames.
 *
 * Before roughly 1300 most of Europe had no family names. A second name
 * element existed, but it was a byname: whose child you were, where you came
 * from, or what you were known for — and it died with you rather than passing
 * to your children. A period listed here builds that instead of a surname;
 * periods absent from this table use the surname pools.
 *
 * Patronymics multiply rather than add: they are built from the given names
 * of the same culture, so twenty names and one rule already give twenty
 * bynames. That is the opposite of the surname pools, which only ever hold
 * what was typed into them.
 *
 * Known approximation: no morphology is applied to the name of the father.
 * Real Old Norse and Old Irish would inflect it ("Haraldr" -> "Haraldsson",
 * "Niall" -> "mac Neill"); here the name is used as it stands. See
 * data-import/README.md.
 */
/**
 * Central Asia before Russian rule: a nasab ("ibn Ahmad", "bint Ahmad") or a
 * nisba ("al-Bukhari", "Samarqandi"), drawn in the ratio the labels show. In
 * 600-1100 they write 68 nasabs against 119 nisbas; after that the nasab
 * drops out of the short form a man is known by — 10 against 74, 11 against
 * 50, 3 against 20. Repeating the nisba rule is how the ratio is set.
 *
 * The nasab gets no morphology and needs none: the father's name follows the
 * particle as it stands.
 */
function nasabAndNisba(nisbas: number, nasabs = 1): BynameRule[] {
  return [
    ...Array.from({ length: nasabs }, (): BynameRule => ({
      kind: "patronymic",
      male: { prefix: "ibn" },
      female: { prefix: "bint" },
    })),
    ...Array.from({ length: nisbas }, (): BynameRule => ({ kind: "surname" })),
  ];
}

/** Евреи Пиренеев: `ben` / `bat` с именем отца или фамильная форма (`ibn Ezra`). */
const SEPHARDI: BynameRule[] = [
  { kind: "patronymic", male: { prefix: "ben" }, female: { prefix: "bat" } },
  { kind: "surname" },
];

export const realisticBynames: RealisticBynames = {
  // North America 1550-1800, and only two of its four cultures. The two
  // colonial funds carry hereditary family names by this date — measured, 83%
  // of the American records and 78% of the Canadian hold a family-name object,
  // and the pool is shared (Smith on 167 people of the cohort) rather than
  // built from a father — so they are in realisticPeriodSurnames instead. The
  // Algonquian and Iroquoian names have no second element at all, so they take
  // a toponymic one: "Metacomet of the Wampanoag". Mixed cell, the same shape
  // as eastern_europe_1300_1550.
  north_america_1550_1800: northAmericanIndigenousBynames,
  // Latin America 1300-1550, both of its cultures. A Nahua or Quechua name
  // has no second element of its own, and unlike the colonists next door
  // there is no counted surname pool to borrow one from: of the 18 family-name
  // objects in the Mexican cohort and the 11 in the Peruvian, all but four are
  // Spanish — Salazar, Díaz, Cortés, de Mendoza. So the place carries the
  // second slot: "Nezahualcoyotl of Texcoco". The colonial band above it is
  // absent from this table entirely, because by then the surname is
  // hereditary — measured, see latinAmericanPremodernNames.ts.
  latin_america_1300_1550: latinAmericanPreColumbianBynames,
  // The Middle East and North Africa, where the same two rules carry different
  // weights: here the nasab does not fall out of use. The labels write 2623
  // nasabs against 1369 nisbas in 600-1100, then 978 against 719, 705 against
  // 694 and 581 against 951 — a man of the Arab heartland stayed his father's
  // son, where a Bukharan of 1200 was already known by his town.
  //
  // The Ottoman records are the opposite: 46 nasabs against 296 nisbas, then
  // 74 against 483. What stands in the second slot there is a household or a
  // town — Mirzazade, Köprülü, Edirneli — which is a pool, so it comes through
  // the "surname" rule like the nisba. The pools are in
  // realisticPeriodSurnames.ts.
  mena_600_1100: { mena: nasabAndNisba(1, 2) },
  mena_1100_1300: { mena: nasabAndNisba(2, 3) },
  mena_1300_1550: { mena: nasabAndNisba(1, 1), ottoman: nasabAndNisba(6) },
  mena_1550_1800: { mena: nasabAndNisba(3, 2), ottoman: nasabAndNisba(6) },

  // Central Asia. The nisba pools are in realisticPeriodSurnames.ts.
  central_asia_600_1100: { central_asia: nasabAndNisba(2) },
  central_asia_1100_1300: { central_asia: nasabAndNisba(7) },
  central_asia_1300_1550: { central_asia: nasabAndNisba(5) },
  central_asia_1550_1800: {
    central_asia: nasabAndNisba(7),
    // The Kazakh and Kyrgyz patronymic, one word with the father's name:
    // Bogenbai Mayanbaiuly, Aiganym Sargaldakkyzy. It is the only rule here
    // because it is the only second element the steppe labels carry.
    steppe: [{ kind: "patronymic", male: { suffix: "uly" }, female: { suffix: "kyzy" } }],
  },
  // The 19th century, which in Central Asia is still the khanates and the
  // steppe: registration arrives with Soviet rule in the 1920s, not with the
  // conquest of the 1870s. So the forms are the ones the band before used —
  // a nisba for Bukhara, Khiva and Kokand, the one-word patronymic for the
  // Kazakh and Kyrgyz steppe. The nisba pool is the 1550-1800 one; see
  // nineteenthCenturyNames.ts for why this cell is not counted.
  central_asia_1800_1900: {
    central_asia: nasabAndNisba(7),
    steppe: [{ kind: "patronymic", male: { suffix: "uly" }, female: { suffix: "kyzy" } }],
  },

  // Northern Europe 1100-1800: patronymic, with family names mixed in. See
  // nordicHistorical.ts.
  ...nordicHistoricalBynames,

  // The Viking age. The patronymic is the dominant form and is still live in
  // Iceland today.
  northern_europe_600_1100: {
    norse: [
      {
        kind: "patronymic",
        male: { suffix: "sson" },
        female: { suffix: "sdottir" },
      },
      {
        kind: "descriptive",
        particle: "the",
        epithets: [
          "Red",
          "Black",
          "Bold",
          "Lucky",
          "Strong",
          "Silent",
          "Wise",
          "Old",
          "Far-Travelled",
          "Shipwright",
        ],
      },
    ],
  },

  western_europe_600_1100: {
    ...westernEuropeEarlyBynames,
    // Подписи Пиренеев: до 1100 года насаб чаще нисбы, после — реже.
    andalusi: nasabAndNisba(2, 3),
    andalusi_pt: nasabAndNisba(2, 3),
    sephardi: SEPHARDI,
    sephardi_pt: SEPHARDI,
    // Anglo-Saxon England. No patronymic particle in common written use, so
    // place and byname-epithet only.
    anglo_saxon: [
      {
        kind: "toponymic",
        particle: "of",
        places: [
          "Wessex",
          "Mercia",
          "Northumbria",
          "Kent",
          "East Anglia",
          "Wintanceaster",
          "Eoforwic",
          "Lunden",
          "Hamtun",
          "Exanceaster",
          "Gleawanceaster",
          "Snotingaham",
        ],
      },
      {
        kind: "descriptive",
        particle: "the",
        epithets: [
          "Bold",
          "Black",
          "Red",
          "Tall",
          "Wise",
          "Strong",
          "Younger",
          "Elder",
          "Quiet",
          "Lame",
        ],
      },
    ],


    // Frankish and early French. Descriptive epithets here are the ones the
    // Carolingians actually carried — Charles the Bald, Louis the Pious.
    frankish: [
      {
        kind: "toponymic",
        particle: "de",
        places: [
          "Vermandois",
          "Anjou",
          "Aquitaine",
          "Neustrie",
          "Austrasie",
          "Provence",
          "Toulouse",
          "Flandre",
          "Bourgogne",
          "Lorraine",
          "Poitiers",
          "Soissons",
        ],
      },
      {
        kind: "descriptive",
        particle: "the",
        epithets: [
          "Bald",
          "Pious",
          "Simple",
          "Young",
          "Great",
          "Stammerer",
          "Fat",
          "Quarrelsome",
          "Hammer",
          "Short",
        ],
      },
    ],

    // Gaelic Ireland and Scotland.
    gaelic: [
      {
        kind: "patronymic",
        male: { prefix: "mac" },
        female: { prefix: "ingen" },
      },
      {
        kind: "patronymic",
        male: { prefix: "ua" },
        female: { prefix: "ua" },
      },
      {
        kind: "descriptive",
        particle: "the",
        epithets: [
          "Fair",
          "Dark",
          "Swift",
          "Red-Handed",
          "One-Eyed",
          "Pilgrim",
          "Elder",
          "Younger",
        ],
      },
    ],
  },

  // 1100-1300. The byname is now everywhere, but it is still personal rather
  // than inherited, and the occupational kind appears for the first time —
  // these are the bynames that would freeze into hereditary surnames over the
  // next two centuries ("John the Smith" becoming "John Smith").
  //
  // Occupational bynames reuse the descriptive rule: mechanically a particle
  // plus a word, even though the meaning is a trade rather than a trait.
  western_europe_1100_1300: {
    ...westernEuropeHighBynames,
    andalusi: nasabAndNisba(3, 2),
    andalusi_pt: nasabAndNisba(3, 2),
    sephardi: SEPHARDI,
    sephardi_pt: SEPHARDI,
    england: [
      {
        kind: "patronymic",
        male: { prefix: "son of" },
        female: { prefix: "daughter of" },
      },
      {
        kind: "patronymic",
        male: { prefix: "fitz" },
        female: { prefix: "fitz" },
      },
      {
        kind: "toponymic",
        particle: "of",
        places: [
          "York",
          "Lincoln",
          "Norwich",
          "Bristol",
          "Winchester",
          "Coventry",
          "Durham",
          "Salisbury",
          "Chester",
          "Exeter",
          "Oxford",
          "Beverley",
        ],
      },
      {
        kind: "descriptive",
        particle: "the",
        epithets: [
          "Smith",
          "Baker",
          "Miller",
          "Fletcher",
          "Wright",
          "Chapman",
          "Tanner",
          "Dyer",
          "Mason",
          "Cook",
          "Carter",
          "Shepherd",
        ],
      },
    ],

    france: [
      {
        kind: "toponymic",
        particle: "de",
        places: [
          "Montfort",
          "Beaumont",
          "Chartres",
          "Blois",
          "Nevers",
          "Rouen",
          "Senlis",
          "Vendome",
          "Clermont",
          "Laon",
        ],
      },
      {
        kind: "descriptive",
        particle: "le",
        epithets: [
          "Fevre",
          "Boulanger",
          "Charpentier",
          "Tisserand",
          "Mercier",
          "Pelletier",
          "Barbier",
          "Tonnelier",
        ],
      },
    ],

    german: [
      {
        kind: "toponymic",
        particle: "von",
        places: [
          "Hohenstaufen",
          "Meissen",
          "Thuringen",
          "Baden",
          "Nassau",
          "Isenburg",
          "Falkenstein",
          "Regensburg",
          "Magdeburg",
          "Lubeck",
        ],
      },
      {
        kind: "descriptive",
        particle: "der",
        epithets: [
          "Schmied",
          "Becker",
          "Muller",
          "Weber",
          "Schneider",
          "Fischer",
          "Topfer",
          "Gerber",
        ],
      },
    ],

    italy: [
      {
        kind: "patronymic",
        male: { prefix: "di" },
        female: { prefix: "di" },
      },
      {
        kind: "toponymic",
        particle: "da",
        places: [
          "Firenze",
          "Pisa",
          "Siena",
          "Lucca",
          "Verona",
          "Padova",
          "Cremona",
          "Rimini",
          "Arezzo",
          "Bologna",
        ],
      },
    ],

    iberia: [
      // The -ez patronymic, the byname that froze into the modern Spanish
      // surname. The same form serves sons and daughters, but it is not a
      // plain suffix: the stem changes, so these are listed explicitly.
      // Concatenating would give "Rodrigoez" and "Gonzaloez", which are not
      // words in any language.
      {
        kind: "patronymic",
        male: { suffix: "ez" },
        female: { suffix: "ez" },
        forms: {
          Rodrigo: "Rodríguez",
          Diego: "Díaz",
          Fernando: "Fernández",
          Sancho: "Sánchez",
          García: "Garcés",
          Gonzalo: "González",
          Ramiro: "Ramírez",
          Bermudo: "Bermúdez",
          Nuño: "Núñez",
          Pelayo: "Peláez",
          Ordoño: "Ordóñez",
          // Добавлены в v0.49.0, все записаны в подписях 1100–1300 годов.
          Pedro: "Pérez",
          Lope: "López",
          Juan: "Yáñez",
          Álvaro: "Álvarez",
          Tello: "Téllez",
          Munio: "Muñoz",
          Íñigo: "Íñiguez",
          Vasco: "Vázquez",
          Gutierre: "Gutiérrez",
          Martín: "Martínez",
          Domingo: "Domínguez",
          Raimundo: "Raimúndez",
        },
      },
      {
        kind: "toponymic",
        particle: "de",
        places: [
          "Castilla",
          "Leon",
          "Navarra",
          "Aragon",
          "Toledo",
          "Burgos",
          "Zamora",
          "Carrion",
          "Haro",
          "Lara",
        ],
      },
    ],
  },

  eastern_europe_1100_1300: {
    rus: [
      {
        kind: "patronymic",
        male: { suffix: "ovich" },
        female: { suffix: "ovna" },
      },
      {
        kind: "toponymic",
        particle: "of",
        places: [
          "Vladimir",
          "Suzdal",
          "Ryazan",
          "Galich",
          "Volyn",
          "Pskov",
          "Murom",
          "Novgorod",
        ],
      },
    ],

    poland: [
      {
        kind: "patronymic",
        male: { suffix: "owic" },
        female: { suffix: "owna" },
      },
      {
        kind: "toponymic",
        particle: "z",
        places: [
          "Krakowa",
          "Mazowsza",
          "Wielkopolski",
          "Kujaw",
          "Opola",
          "Sieradza",
        ],
      },
    ],

    bohemia: [
      {
        kind: "patronymic",
        male: { suffix: "ovic" },
        female: { suffix: "ova" },
      },
      {
        kind: "toponymic",
        particle: "z",
        places: ["Rozmberka", "Krumlova", "Pardubic", "Lipe", "Hradce", "Zerotina"],
      },
    ],

    hungary: [
      // Hungarian puts the possessor first: "Istvan fia" is son of Istvan.
      {
        kind: "patronymic",
        male: { suffix: " fia" },
        female: { suffix: " leanya" },
      },
      {
        kind: "toponymic",
        particle: "de",
        places: ["Zala", "Nyitra", "Somogy", "Bihar", "Veszprem", "Sopron"],
      },
    ],
    // Serbia is in this band now, so it needs a second element here like the
    // other four. A patronymic, not a surname: a hereditary name was a
    // privilege of rank in these lands for centuries yet, and the dynasty's
    // own name is a patronymic of exactly this shape — the Nemanjici are the
    // sons of Nemanja. Spelled out rather than suffixed because the stem
    // changes: Nemanja gives Nemanjic, Radoslav gives Radosavljevic.
    //
    // One list for both sexes, as in 1300-1550: Serbian -ic does not inflect
    // for the bearer. The 600-1100 rule above does carry a separate feminine
    // -ova, which is the older Slavic form and is left as it stands.
    serbia: [
      {
        kind: "patronymic",
        male: {},
        female: {},
        forms: {
          Nemanja: "Nemanjic",
          Stefan: "Stefanovic",
          Vukan: "Vukanovic",
          Uros: "Urosevic",
          Radoslav: "Radosavljevic",
          Vladislav: "Vladislavljevic",
          Dragutin: "Dragutinovic",
          Milutin: "Milutinovic",
          Tihomir: "Tihomirovic",
          Miroslav: "Miroslavljevic",
          Zavida: "Zavidic",
          Desa: "Desic",
          Djordje: "Djordjevic",
          Dmitar: "Dmitrovic",
          Rastko: "Rastkovic",
          Prvoslav: "Prvoslavljevic",
          Grubesa: "Grubesic",
          Strez: "Strezovic",
        },
      },
      {
        kind: "toponymic",
        particle: "of",
        places: ["Ras", "Zeta", "Hum", "Travunija", "Duklja", "Raska"],
      },
    ],
  },

  // 1300-1550 in the east, and only for two of its five cultures.
  //
  // A hereditary surname was a privilege of rank here for much longer than in
  // the west. Russian surnames start with the nobility and reach the peasantry
  // only in the 17th to 19th centuries — at the census of 1897 roughly three
  // quarters of rural residents still had none. Serbia is the same story. So
  // Rus and Serbia keep patronymics in this period, while Poland, Bohemia and
  // Hungary, where burghers and gentry did carry hereditary names by now, draw
  // from the surname pool instead.
  //
  // Nothing in the engine needed changing for that: a culture with no rule
  // here falls through to the surnames on its own.
  eastern_europe_1300_1550: {
    rus: [
      {
        kind: "patronymic",
        male: {},
        female: {},
        // The stem is irregular, so the forms are listed rather than built:
        // Andrei gives Andreyev, not Andreiov.
        formsByGender: {
          male: {
            Bogdan: "Bogdanov",
            Ivan: "Ivanov",
            Vasily: "Vasilyev",
            Fyodor: "Fyodorov",
            Andrei: "Andreyev",
            Mikhail: "Mikhailov",
            Semyon: "Semyonov",
            Timofey: "Timofeyev",
          },
          female: {
            Bogdan: "Bogdanova",
            Ivan: "Ivanova",
            Vasily: "Vasilyeva",
            Fyodor: "Fyodorova",
            Andrei: "Andreyeva",
            Mikhail: "Mikhailova",
            Semyon: "Semyonova",
            Timofey: "Timofeyeva",
          },
        },
      },
      {
        kind: "patronymic",
        male: {},
        female: {},
        formsByGender: {
          male: {
            Bogdan: "Bogdanovich",
            Ivan: "Ivanovich",
            Vasily: "Vasilyevich",
            Fyodor: "Fyodorovich",
            Andrei: "Andreyevich",
            Mikhail: "Mikhailovich",
            Semyon: "Semyonovich",
            Timofey: "Timofeyevich",
          },
          female: {
            Bogdan: "Bogdanovna",
            Ivan: "Ivanovna",
            Vasily: "Vasilyevna",
            Fyodor: "Fyodorovna",
            Andrei: "Andreyevna",
            Mikhail: "Mikhailovna",
            Semyon: "Semyonovna",
            Timofey: "Timofeyevna",
          },
        },
      },
    ],

    // Serbian -ić does not change for sons and daughters, so one list serves
    // both.
    serbia: [
      {
        kind: "patronymic",
        male: {},
        female: {},
        forms: {
          Stefan: "Stefanović",
          Lazar: "Lazarević",
          Vuk: "Vuković",
          Milos: "Milošević",
          Djuradj: "Đurđević",
          Nikola: "Nikolić",
        },
      },
      {
        kind: "toponymic",
        particle: "of",
        places: ["Zeta", "Raška", "Hum", "Branicevo", "Mačva", "Podrinje"],
      },
    ],
  },

  eastern_europe_600_1100: {
    // East Slavic. The -ovich / -ovna patronymic is the form that survived
    // into the modern Russian middle name.
    rus: [
      {
        kind: "patronymic",
        male: { suffix: "ovich" },
        female: { suffix: "ovna" },
      },
      {
        kind: "toponymic",
        particle: "of",
        places: [
          "Kiev",
          "Novgorod",
          "Chernigov",
          "Polotsk",
          "Smolensk",
          "Pereyaslavl",
          "Rostov",
          "Tmutarakan",
          "Galich",
          "Vladimir",
        ],
      },
      {
        kind: "descriptive",
        particle: "the",
        epithets: [
          "Wise",
          "Bold",
          "Great",
          "Blessed",
          "Red",
          "Elder",
          "Younger",
          "Lame",
          "Proud",
        ],
      },
    ],

    poland: [
      {
        kind: "patronymic",
        male: { suffix: "owic" },
        female: { suffix: "owna" },
      },
      {
        kind: "toponymic",
        particle: "z",
        places: [
          "Krakowa",
          "Gniezna",
          "Poznania",
          "Plocka",
          "Wroclawia",
          "Sandomierza",
          "Leczycy",
          "Kalisza",
        ],
      },
    ],

    bohemia: [
      {
        kind: "patronymic",
        male: { suffix: "ovic" },
        female: { suffix: "ova" },
      },
      {
        kind: "toponymic",
        particle: "z",
        places: ["Prahy", "Brna", "Olomouce", "Plzne", "Zatce", "Libice"],
      },
    ],

    serbia: [
      {
        kind: "patronymic",
        male: { suffix: "ovic" },
        female: { suffix: "ova" },
      },
      {
        kind: "descriptive",
        particle: "the",
        epithets: ["Grey", "Bold", "Silent", "Elder", "Younger", "Stern"],
      },
    ],
  },
};
