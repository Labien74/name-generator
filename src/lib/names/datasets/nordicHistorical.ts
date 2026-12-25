import type {
  BynameRule,
  CompoundByname,
  CulturedName,
  Gender,
  RealisticBynames,
  RealisticPeriod,
} from "../types";
import { northernEuropePremodern } from "./northernEuropePremodernNames";
import type { NorthernBand } from "./northernEuropePremodernNames";

/**
 * Northern Europe from 600 to 1800, by country: the bynames, the family names
 * and the hand-picked given names. The counted given names, which are the
 * larger part since v0.55.0, live in northernEuropePremodernNames.ts.
 *
 * The one structural fact that
 * shapes everything here: below the nobility, Scandinavia did not have family
 * names until the 19th century. Denmark made them compulsory in 1828, Sweden
 * in 1901, Norway in 1923, and Iceland never did. So every cell below builds
 * a patronymic for most people, and mixes in family names only where they
 * existed:
 *
 * - Danish and Swedish nobility, from the 15th century: Sture, Trolle,
 *   Rosenkrantz, Oxenstierna.
 * - Eastern Finland, where the -inen names are old: Hakkarainen, Karjalainen.
 * - Norwegian farm names, which worked as an address long before they were a
 *   surname: "Ole Haugen" is Ole from the farm Haug.
 * - Sweden's learned and soldiers' names of the 17th-18th century: Linnaeus,
 *   Celsius; Stål, Rask.
 *
 * Iceland stays patronymic throughout, as it still is.
 *
 * The cultures are named slugs up to 1550 and country codes from 1550, the
 * same switch the western and eastern cells make where the states settle.
 *
 * The rule lists repeat a rule to weight it: three patronymics and one family
 * name means a family name about one time in four, which is generous to the
 * gentry on purpose — a game master asks for names of people worth meeting.
 */

type NordicPeriod =
  | "northern_europe_600_1100"
  | "northern_europe_1100_1300"
  | "northern_europe_1300_1550"
  | "northern_europe_1550_1800";

const tag = (culture: string, names: string[]): CulturedName[] =>
  names.map((name) => ({ name, culture }));

const times = (n: number, rule: BynameRule): BynameRule[] => Array(n).fill(rule);

const FAMILY: BynameRule = { kind: "surname" };

/** "Heikki:Heikin" — the name and the genitive its son and daughter carry. */
function fathers(pairs: string): Record<string, string> {
  return Object.fromEntries(pairs.trim().split(/\s+/).map((pair) => pair.split(":")));
}

/** Отчество из родительного падежа, только для отцов, живущих в этой ячейке. */
const inflected = (
  genitives: Record<string, string>,
  son: string,
  daughter: string,
  cell?: CulturedName[]
): BynameRule => {
  const known = Object.entries(genitives).filter(
    ([father]) => !cell || cell.some(({ name }) => name === father)
  );
  const forms = (ending: string) =>
    Object.fromEntries(known.map(([father, stem]) => [father, stem + ending]));
  return {
    kind: "patronymic",
    male: {},
    female: {},
    formsByGender: { male: forms(son), female: forms(daughter) },
  };
};

// Norway writes the son the Old Norse way until 1550 and the daughter in the
// same Norwegian spelling as the given names around her: Olavsson, Olavsdatter.
const NORWEGIAN_PATRONYMIC: BynameRule = {
  kind: "patronymic",
  male: { suffix: "sson" },
  female: { suffix: "sdatter" },
};
const OLD_DANISH_PATRONYMIC: BynameRule = {
  kind: "patronymic",
  male: { suffix: "søn" },
  female: { suffix: "sdatter" },
};
const DANISH_PATRONYMIC: BynameRule = {
  kind: "patronymic",
  male: { suffix: "sen" },
  female: { suffix: "sdatter" },
};
const SWEDISH_PATRONYMIC: BynameRule = {
  kind: "patronymic",
  male: { suffix: "sson" },
  female: { suffix: "sdotter" },
};

// Finnish puts the father in the genitive, which changes the stem — Heikki
// gives Heikinpoika, Matti Matinpoika — so the forms are listed rather than
// built. Daughters take -tytär.
//
// The names before 1300 are reconstructed, and so are these genitives: the
// modern Finnish declension applied to them, with consonant gradation. Names
// whose genitive is uncertain are left out of the fathers.
const FINNISH_FATHERS = fathers(`
  Heikki:Heikin Matti:Matin Olli:Ollin Lauri:Laurin Pekka:Pekan Antti:Antin
  Juho:Juhon Erkki:Erkin Martti:Martin Simo:Simon Paavo:Paavon Tuomas:Tuomaan
  Jaakko:Jaakon Mikko:Mikon Niilo:Niilon Yrjö:Yrjön
  Klaus:Klaun Maunu:Maunun Paavali:Paavalin Eerik:Eerikin Klemetti:Klemetin
  Olavi:Olavin Pentti:Pentin Hintsa:Hintsan Juhana:Juhanan Pietari:Pietarin
  Tönne:Tönnen Kustaa:Kustaan Kaarle:Kaarlen Juhani:Juhanin Taavetti:Taavetin
  Hartikka:Hartikan Elias:Eliaksen
  Kaukovalta:Kaukovallan Ihalempi:Ihalemmen Ihamuoto:Ihamuodon
  Ikäheimo:Ikäheimon Ikävalko:Ikävalkon Ikitiera:Ikitieran Ikopäivä:Ikopäivän
  Kaivattu:Kaivatun Kaukomieli:Kaukomielen Kauko:Kaukon Kekko:Kekon Kokko:Kokon
  Kontio:Kontion Kostia:Kostian Kultimo:Kultimon Lalli:Lallin
  Maanavilja:Maanaviljan Meripäivä:Meripäivän Mielitty:Mielityn Mielo:Mielon
  Montaja:Montajan Nousia:Nousian Osma:Osman Osmo:Osmon Otava:Otavan
  Päivälapsi:Päivälapsen Päiviä:Päiviän Rautia:Rautian Sarijoutsi:Sarijoutsen
  Sotijalo:Sotijalon Tapatora:Tapatoran Tiera:Tieran Toivelempi:Toivelemmen
  Toivottu:Toivotun Torio:Torion Unaja:Unajan Untamo:Untamon Unto:Unton
  Utujoutsi:Utujoutsen Valta:Vallan Valtari:Valtarin Vihavaino:Vihavainon
  Viljakka:Viljakan Viljari:Viljarin Äijö:Äijön Arijoutsi:Arijoutsen
  Aikamieli:Aikamielen Aikio:Aikion Auvo:Auvon Hyvätty:Hyvätyn
`);

// Icelandic inflects the father's name too — Sigurður gives Sigurðsson,
// Bjarni Bjarnason, Sturla Sturluson — so concatenation produces non-words
// and the forms are listed. These are the patronymic stems as written, which
// is not always the textbook genitive: Guðmundsson, not Guðmundarson.
const ICELANDIC_FATHERS = fathers(`
  Snorri:Snorra Sturla:Sturlu Gissur:Gissurar Kolbeinn:Kolbeins Þórður:Þórðar
  Sighvatur:Sighvats Jón:Jóns Hrafn:Hrafns Ari:Ara Oddur:Odds Sæmundur:Sæmundar
  Páll:Páls Þorgils:Þorgils Böðvar:Böðvars Ketill:Ketils Hallur:Halls Árni:Árna
  Björn:Björns Einar:Einars Ólafur:Ólafs Þorsteinn:Þorsteins Ögmundur:Ögmunds
  Loftur:Lofts Eggert:Eggerts Grímur:Gríms Bjarni:Bjarna Guðmundur:Guðmunds
  Sigurður:Sigurðs Magnús:Magnús Hallgrímur:Hallgríms Brynjólfur:Brynjólfs
`);

/** Отцы, добавленные вместе с именами до 1800 года. XIX век их не берёт. */
const ICELANDIC_EARLIER_FATHERS = fathers(`
  Helgi:Helga Þorbjörn:Þorbjörns Þórir:Þóris Þorkell:Þorkels Þorgeir:Þorgeirs
  Þorgrímur:Þorgríms Þórólfur:Þórólfs Eiríkur:Eiríks Þórarinn:Þórarins
  Eyvindur:Eyvindar Haraldur:Haralds Ingólfur:Ingólfs Önundur:Önundar
  Þormóður:Þormóðs Úlfur:Úlfs Jörundur:Jörundar Atli:Atla Geirmundur:Geirmundar
  Illugi:Illuga Ormur:Orms Hrólfur:Hrólfs Eilífur:Eilífs Örn:Arnar
  Þorvaldur:Þorvalds Ásbjörn:Ásbjarnar Herjólfur:Herjólfs Auðunn:Auðuns
  Ásgeir:Ásgeirs Steinn:Steins Ásmundur:Ásmundar Eyjólfur:Eyjólfs
  Snæbjörn:Snæbjarnar Örlygur:Örlygs Þorleifur:Þorleifs Sigmundur:Sigmundar
  Gunnar:Gunnars Ljótur:Ljóts Ingimundur:Ingimundar Flóki:Flóka
  Hámundur:Hámundar Gestur:Gests Egill:Egils Leifur:Leifs Höskuldur:Höskulds
  Bárður:Bárðar Brandur:Brands Kjartan:Kjartans
  Þorlákur:Þorláks Máni:Mána Nikulás:Nikulás Styrmir:Styrmis Klængur:Klængs
  Gunnlaugur:Gunnlaugs Halldór:Halldórs Teitur:Teits Sveinn:Sveins
  Þorvarður:Þorvarðar Már:Más Arnór:Arnórs Markús:Markús Hafliði:Hafliða
  Vigfús:Vigfús Aron:Arons
  Guðbrandur:Guðbrands Eysteinn:Eysteins Torfi:Torfa Marteinn:Marteins
  Narfi:Narfa Haukur:Hauks Gottskálk:Gottskálks Bergur:Bergs
  Arngrímur:Arngríms Gísli:Gísla Stefán:Stefáns
  Finnur:Finns Jónas:Jónas Skúli:Skúla Steingrímur:Steingríms Benedikt:Benedikts
  Jakob:Jakobs Hannes:Hannesar Geir:Geirs Hálfdan:Hálfdanar
  Sveinbjörn:Sveinbjarnar Tómas:Tómas Ísleifur:Ísleifs
`);

const NORSE_EPITHETS: BynameRule = {
  kind: "descriptive",
  particle: "the",
  epithets: [
    "Red", "Black", "White", "Stout", "Crooked", "Young", "Wise", "Fair",
    "Swift", "Lame",
  ],
};

/**
 * The other shape a Norse byname takes: not "the Red" but a compound welded
 * into one word. The famous bearers are all of this kind — Harald Bluetooth
 * (blátǫnn), Eirik Bloodaxe (blóðøx), Harald Fairhair (hárfagri), Svein
 * Forkbeard (tjúguskegg), Ivar Ironside, Harald Greycloak (gráfeldr), Ragnar
 * Hairy-breeches (loðbrók), Sitric Silkbeard.
 *
 * Written solid, with a lowercase head, because that is how English
 * historiography writes them: `Bloodaxe`, not `Blood-Axe`. The fantasy
 * inventory hyphenates instead, and the reason is in its own file.
 *
 * Eighteen stems against fourteen heads: thirty-two written words, 252
 * bynames. Every stem and every head below is taken from a byname a real
 * person carried; the pairings the rule makes are new, which is the point.
 */
export const norseCompoundByname: CompoundByname = {
  kind: "compound",
  joiner: "",
  stems: [
    "Blood", "Fork", "Blue", "Iron", "Fair", "Grey", "Silk", "Long",
    "Red", "Black", "White", "Sharp", "Stout", "Broad", "Hard", "Bare",
    "Thin", "Wry",
  ],
  heads: [
    "axe", "beard", "tooth", "side", "hair", "cloak", "leg", "hand",
    "brow", "foot", "eye", "skull", "back", "mouth",
  ],
};

const handPicked: Record<
  Exclude<NordicPeriod, "northern_europe_600_1100">,
  Record<Gender, CulturedName[]>
> = {
  // The kingdoms settle and the Church arrives: Magnus, Kristin and Cecilia
  // come in beside the old Norse stock, which is still the larger half.
  // The Iceland of the sagas' own writers — Snorri, Sturla — sits here.
  northern_europe_1100_1300: {
    male: [
      ...tag("norway", [
        "Sverre", "Håkon", "Magnus", "Inge", "Sigurd", "Eystein", "Olav",
        "Skule", "Bård", "Erling", "Ivar", "Gaute", "Audun", "Pål", "Ogmund",
        "Torstein", "Bjarne", "Aslak",
      ]),
      ...tag("denmark", [
        "Valdemar", "Knud", "Absalon", "Esbern", "Sune", "Eskil", "Niels",
        "Peder", "Svend", "Christoffer", "Ebbe", "Tyge", "Oluf", "Anders",
      ]),
      ...tag("sweden", [
        "Birger", "Knut", "Karl", "Sverker", "Erik", "Folke", "Ulf", "Bengt",
        "Johan", "Filip", "Holmger", "Ragnvald", "Kol", "Torgils",
      ]),
      ...tag("iceland", [
        "Snorri", "Sturla", "Gissur", "Kolbeinn", "Þórður", "Sighvatur",
        "Jón", "Hrafn", "Ari", "Oddur", "Sæmundur", "Páll", "Þorgils",
        "Böðvar", "Ketill", "Hallur",
      ]),
    ],
    female: [
      ...tag("norway", [
        "Kristin", "Ingrid", "Ragnhild", "Cecilia", "Margrete", "Ingebjørg",
        "Gyrid", "Ragna", "Sigrid", "Tora", "Ragnfrid", "Gudrun",
      ]),
      ...tag("denmark", [
        "Dagmar", "Ingeborg", "Kristine", "Sophia", "Cecilie", "Helvig",
        "Rikissa", "Estrid", "Gunhild", "Inger", "Bengerd",
      ]),
      ...tag("sweden", [
        "Ingegerd", "Kristina", "Ramfrid", "Benedikta", "Helena", "Katarina",
        "Märta", "Elin", "Ulvhild", "Sigrun",
      ]),
      ...tag("iceland", [
        "Guðrún", "Þuríður", "Helga", "Herdís", "Hallveig", "Sólveig",
        "Steinvör", "Ingibjörg", "Þóra", "Valgerður", "Arnbjörg", "Hallbera",
      ]),
    ],
    neutral: [],
  },

  // The Kalmar Union and the Hanseatic towns. German and saints' names take
  // over the towns — Hans, Henrik, Gertrud — and Finland, inside the Swedish
  // realm, appears in the tax rolls with names of its own.
  northern_europe_1300_1550: {
    male: [
      ...tag("norway", [
        "Olav", "Håkon", "Erling", "Ogmund", "Sigurd", "Jon", "Aslak",
        "Torstein", "Halvard", "Nils", "Hans", "Eirik", "Gaute", "Tore",
      ]),
      ...tag("denmark", [
        "Niels", "Peder", "Jens", "Anders", "Oluf", "Christiern", "Henrik",
        "Mogens", "Jep", "Laurids", "Tyge", "Iver", "Eske", "Morten",
      ]),
      ...tag("sweden", [
        "Karl", "Sten", "Svante", "Engelbrekt", "Bo", "Gustav", "Ture",
        "Knut", "Arvid", "Lars", "Olof", "Bengt", "Magnus", "Erik",
      ]),
      ...tag("iceland", [
        "Jón", "Árni", "Björn", "Einar", "Ólafur", "Þorsteinn", "Ögmundur",
        "Loftur", "Eggert", "Gissur", "Grímur", "Bjarni",
      ]),
      ...tag("finland", [
        "Lauri", "Olli", "Heikki", "Matti", "Pekka", "Juho", "Antti",
        "Tuomas", "Jaakko", "Mikko", "Niilo", "Paavo", "Simo", "Erkki",
        "Martti",
      ]),
    ],
    female: [
      ...tag("norway", [
        "Ingebjørg", "Margrete", "Gyrid", "Ragnhild", "Ingrid", "Sigrid",
        "Ågot", "Torbjørg", "Gunnhild", "Kristin",
      ]),
      ...tag("denmark", [
        "Karen", "Kirsten", "Mette", "Anne", "Elne", "Bodil", "Sidsel",
        "Gertrud", "Johanne", "Birgitte",
      ]),
      ...tag("sweden", [
        "Birgitta", "Kristina", "Märta", "Katarina", "Ingegerd", "Cecilia",
        "Margareta", "Kerstin", "Elin", "Karin",
      ]),
      ...tag("iceland", [
        "Ólöf", "Sólveig", "Guðrún", "Kristín", "Margrét", "Valgerður",
        "Þórunn", "Ingibjörg", "Helga", "Steinunn",
      ]),
      ...tag("finland", [
        "Kaarin", "Valpuri", "Marketta", "Elina", "Kirsti", "Anni", "Priita",
        "Malin", "Liisa", "Kertu", "Riikka", "Leena",
      ]),
    ],
    neutral: [],
  },

  // Two kingdoms: Denmark-Norway and Sweden-Finland, Lutheran on both sides.
  // Christian and Frederik for Danish kings, Gustav and Karl for Swedish ones,
  // and the commoners named after them.
  northern_europe_1550_1800: {
    male: [
      ...tag("DK", [
        "Christian", "Frederik", "Jens", "Peder", "Hans", "Søren", "Rasmus",
        "Mads", "Jørgen", "Morten", "Christen", "Poul", "Laurids", "Niels",
      ]),
      ...tag("SE", [
        "Gustav", "Karl", "Johan", "Axel", "Per", "Nils", "Anders", "Olof",
        "Lars", "Jöns", "Måns", "Sven", "Jakob", "Mårten",
      ]),
      ...tag("NO", [
        "Ole", "Knud", "Halvor", "Tollef", "Gulbrand", "Iver", "Christopher",
        "Torkel", "Jon", "Paul", "Amund", "Tarald",
      ]),
      ...tag("FI", [
        "Juho", "Matti", "Antti", "Heikki", "Erkki", "Jaakko", "Mikko",
        "Pekka", "Olli", "Lauri", "Tuomas", "Yrjö", "Niilo", "Simo",
      ]),
      ...tag("IS", [
        "Guðmundur", "Sigurður", "Einar", "Ólafur", "Bjarni", "Árni",
        "Magnús", "Þorsteinn", "Páll", "Hallgrímur", "Brynjólfur", "Jón",
      ]),
    ],
    female: [
      ...tag("DK", [
        "Karen", "Maren", "Kirsten", "Mette", "Sophie", "Dorthe", "Birgitte",
        "Inger", "Ellen", "Christence", "Margrethe",
      ]),
      ...tag("SE", [
        "Kristina", "Ebba", "Brita", "Karin", "Ingrid", "Kerstin", "Maria",
        "Elsa", "Magdalena", "Beata", "Margareta",
      ]),
      ...tag("NO", [
        "Kari", "Marte", "Ingeborg", "Gunhild", "Berte", "Siri", "Guri",
        "Marit", "Sissel", "Anne",
      ]),
      ...tag("FI", [
        "Kaisa", "Liisa", "Valpuri", "Kaarina", "Helena", "Kristiina", "Saara",
        "Riitta", "Elina", "Anna",
      ]),
      ...tag("IS", [
        "Guðrún", "Sigríður", "Ingibjörg", "Kristín", "Margrét", "Helga",
        "Ragnheiður", "Halldóra", "Þórunn", "Valgerður",
      ]),
    ],
    neutral: [],
  },
};

/** Ручные имена и вслед за ними — всё, что собрано по источникам. */
const cell = (century: NorthernBand, base?: Record<Gender, CulturedName[]>) => {
  const all = (gender: "male" | "female") => [
    ...(base?.[gender] ?? []),
    ...Object.entries(northernEuropePremodern[century][gender]).flatMap(
      ([culture, names]) => tag(culture, names)
    ),
  ];
  return { male: all("male"), female: all("female"), neutral: [] };
};

export const nordicHistoricalNames: Record<NordicPeriod, Record<Gender, CulturedName[]>> = {
  northern_europe_600_1100: cell("600_1100"),
  northern_europe_1100_1300: cell("1100_1300", handPicked.northern_europe_1100_1300),
  northern_europe_1300_1550: cell("1300_1550", handPicked.northern_europe_1300_1550),
  northern_europe_1550_1800: cell("1550_1800", handPicked.northern_europe_1550_1800),
};

const menOf = (period: NordicPeriod, culture: string) =>
  nordicHistoricalNames[period].male.filter((entry) => entry.culture === culture);

const icelandic = (period: NordicPeriod, culture: string): BynameRule =>
  inflected(
    { ...ICELANDIC_FATHERS, ...ICELANDIC_EARLIER_FATHERS },
    "son",
    "dóttir",
    menOf(period, culture)
  );
const finnish = (period: NordicPeriod, culture: string): BynameRule =>
  inflected(FINNISH_FATHERS, "poika", "tytär", menOf(period, culture));

const from = (places: string): BynameRule => ({
  kind: "toponymic",
  particle: "of",
  places: places.trim().split(/\s+/),
});
const known = (epithets: string[]): BynameRule => ({
  kind: "descriptive",
  particle: "the",
  epithets,
});

/**
 * Прозвища эпохи викингов в переводе: hinn rauði, svarti, hvíti, digri, gamli,
 * spaki, hávi. Общие для всех четырёх стран, добавки у страны свои.
 */
const VIKING_EPITHETS = [
  "Red", "Black", "White", "Bold", "Strong", "Silent", "Wise", "Old", "Tall", "Stout",
];
/**
 * Финские прозвища (lisänimi) в переводе: Hirvi, Repo, Susi, Kalamies,
 * Joutsimies, Rautia, Venemies, Laulaja. Tall, Elder, Bear и Hunter — по их образцу.
 */
const FINNISH_EPITHETS = known([
  "Bear", "Elk", "Fox", "Wolf", "Fisher", "Archer", "Smith", "Tall", "Elder",
  "Ferryman", "Singer", "Hunter",
]);
const FINNISH_PLACES = from(`
  Häme Savo Karjala Kalanti Halikko Köyliö Hauho Sääksmäki Vanaja Laitila Perniö
  Eura Nousiainen
`);

// Farm names: a Norwegian was known by the farm before the name was handed
// down, and these are the commonest of them.
const NORWEGIAN_FARMS = [
  "Bakke", "Haugen", "Dahl", "Berg", "Lie", "Moen", "Vik", "Strand", "Nes",
  "Rud", "Hagen", "Holm", "Lund", "Tveit", "Bø", "Aas", "Myhre", "Eide",
  "Haugland", "Solberg", "Brekke", "Kvam",
];

// Old eastern Finnish family names, attested in Savo and Karelia from the
// 15th-16th century tax rolls.
const FINNISH_FAMILIES = [
  "Hakkarainen", "Karjalainen", "Kettunen", "Laitinen", "Kauppinen",
  "Ruotsalainen", "Lyytikäinen", "Pölläinen", "Hyvärinen", "Rautiainen",
  "Savolainen", "Tolvanen", "Pitkänen", "Väänänen", "Räsänen", "Kärkkäinen",
  "Hämäläinen", "Huttunen", "Turunen", "Nevalainen",
];

export const nordicHistoricalSurnames: Partial<
  Record<RealisticPeriod, Record<string, string[]>>
> = {
  northern_europe_1300_1550: {
    denmark: [
      "Rosenkrantz", "Gyldenstierne", "Bille", "Brahe", "Trolle", "Krabbe",
      "Ulfstand", "Thott", "Podebusk", "Lunge", "Rud", "Munk", "Gøye",
      "Hvide", "Ahlefeldt",
    ],
    sweden: [
      "Sture", "Bielke", "Bonde", "Natt och Dag", "Vasa", "Tott", "Trolle",
      "Kurck", "Gren", "Posse", "Ribbing", "Oxenstierna", "Sparre",
    ],
    norway: [...NORWEGIAN_FARMS, "Rømer", "Galle", "Smør", "Gyldenløve"],
    finland: [...FINNISH_FAMILIES, "Fleming", "Horn", "Kurck"],
  },
  northern_europe_1550_1800: {
    DK: [
      "Rosenkrantz", "Gyldenstierne", "Bille", "Brahe", "Trolle", "Krabbe",
      "Ulfeldt", "Parsberg", "Rantzau", "Juel", "Bering", "Worm", "Bartholin",
      "Huitfeldt", "Lindenov", "Friis", "Skeel", "Kaas",
    ],
    SE: [
      "Oxenstierna", "Bielke", "Sparre", "Banér", "Horn", "De la Gardie",
      "Wachtmeister", "Stenbock", "Gyllenstierna", "Brahe", "Linnaeus",
      "Celsius", "Rudbeck", "Swedenborg", "Polhem", "Stål", "Rask", "Modig",
      "Lind", "Lagerlöf",
    ],
    NO: [...NORWEGIAN_FARMS, "Tordenskiold", "Wessel", "Anker", "Treschow"],
    FI: [
      ...FINNISH_FAMILIES, "Fleming", "Creutz", "Wrede", "Porthan",
      "Chydenius", "Juslenius", "Agricola",
    ],
  },
};

export const nordicHistoricalBynames: RealisticBynames = {
  northern_europe_600_1100: {
    denmark: [
      ...times(3, OLD_DANISH_PATRONYMIC),
      known([...VIKING_EPITHETS, "Good", "Swift"]),
      norseCompoundByname,
      from("Jelling Hedeby Lejre Ribe Roskilde Lund Viborg Aarhus Odense"),
    ],
    norway: [
      ...times(3, NORWEGIAN_PATRONYMIC),
      known([...VIKING_EPITHETS, "Lucky", "Far-Travelled"]),
      norseCompoundByname,
      from("Lade Nidaros Viken Møre Avaldsnes Kaupang Hålogaland Sogn Oppland Jæren"),
    ],
    sweden: [
      ...times(3, SWEDISH_PATRONYMIC),
      known([...VIKING_EPITHETS, "Victorious", "Rune Carver"]),
      norseCompoundByname,
      from("Uppsala Birka Sigtuna Skara Husaby Täby Gotland Svealand Götaland"),
    ],
    iceland: [
      ...times(4, icelandic("northern_europe_600_1100", "iceland")),
      known([...VIKING_EPITHETS, "Lucky", "Deep-Minded", "Shipwright"]),
      norseCompoundByname,
      from("Borg Hvammur Helgafell Reykjavík Hlíðarendi Bergþórshvoll Haukadalur Hof"),
    ],
    finland: [
      ...times(3, finnish("northern_europe_600_1100", "finland")),
      ...times(2, FINNISH_EPITHETS),
      FINNISH_PLACES,
    ],
  },
  northern_europe_1100_1300: {
    norway: [
      ...times(3, NORWEGIAN_PATRONYMIC),
      NORSE_EPITHETS,
      norseCompoundByname,
      {
        kind: "toponymic",
        particle: "of",
        places: [
          "Bergen", "Nidaros", "Oslo", "Tønsberg", "Stavanger", "Hamar",
          "Skien", "Konghelle",
        ],
      },
    ],
    denmark: [
      ...times(3, OLD_DANISH_PATRONYMIC),
      // The Hvide clan were the White, Esbern Snare the Swift.
      NORSE_EPITHETS,
      // And Harald Bluetooth, Svein Forkbeard — the solid compounds.
      norseCompoundByname,
      {
        kind: "toponymic",
        particle: "of",
        places: ["Roskilde", "Lund", "Ribe", "Viborg", "Odense", "Schleswig", "Aarhus"],
      },
    ],
    sweden: [
      ...times(3, SWEDISH_PATRONYMIC),
      NORSE_EPITHETS,
      norseCompoundByname,
      {
        kind: "toponymic",
        particle: "of",
        places: ["Uppsala", "Sigtuna", "Skara", "Linköping", "Bjälbo", "Visby"],
      },
    ],
    iceland: [
      ...times(3, icelandic("northern_europe_1100_1300", "iceland")),
      {
        kind: "toponymic",
        particle: "of",
        places: ["Oddi", "Haukadalur", "Skálholt", "Hólar", "Reykholt", "Sauðafell"],
      },
    ],
    finland: [
      ...times(3, finnish("northern_europe_1100_1300", "finland")),
      ...times(2, FINNISH_EPITHETS),
      FINNISH_PLACES,
    ],
  },
  northern_europe_1300_1550: {
    norway: [...times(2, NORWEGIAN_PATRONYMIC), FAMILY],
    denmark: [...times(3, OLD_DANISH_PATRONYMIC), FAMILY],
    sweden: [...times(3, SWEDISH_PATRONYMIC), FAMILY],
    iceland: [icelandic("northern_europe_1300_1550", "iceland")],
    finland: [...times(2, finnish("northern_europe_1300_1550", "finland")), ...times(2, FAMILY)],
  },
  northern_europe_1550_1800: {
    DK: [...times(3, DANISH_PATRONYMIC), FAMILY],
    SE: [...times(3, SWEDISH_PATRONYMIC), FAMILY],
    NO: [...times(2, DANISH_PATRONYMIC), FAMILY],
    IS: [icelandic("northern_europe_1550_1800", "IS")],
    FI: [...times(2, finnish("northern_europe_1550_1800", "FI")), ...times(2, FAMILY)],
  },
  // The 19th century, and Iceland is the only entry. The other four take the
  // counted surname pool instead, because that pool already carries the
  // patronymic at the rate the records show: of the family names recorded for
  // people born 1800-1899, the patronymic-shaped share is 35% in Denmark, 26%
  // in Norway, 21% in Sweden and 3% in Finland. Adding a live patronymic rule
  // on top of Andersson and Hansen would count the same thing twice.
  //
  // Iceland is 77% on the same measure and never adopted surnames at all, so
  // it keeps the rule — which is also how its 127 counted given names turn
  // into bynames without a word list.
  northern_europe_1800_1900: {
    IS: [inflected(ICELANDIC_FATHERS, "son", "dóttir")],
  },
};
