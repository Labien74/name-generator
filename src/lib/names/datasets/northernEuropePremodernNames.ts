/**
 * Северная Европа, 600–1800, по странам: Wikidata (CC0) и средневековые тексты,
 * 25 декабря 2026. Запросы, размер когорт и решения — в README импорта.
 *
 * До v0.55.0 ячейка 600–1100 была одним списком `norse` на четыре страны, а
 * дальше стояло по 10–18 имён на пол. Ручные имена 1100–1800 остались в
 * nordicHistorical.ts, подсчёт добавлен к ним.
 *
 * - **Четыре слоя, и они не смешаны**: `wikidata` — люди своей страны, века и
 *   пола; `texts` — имя с формой источника (рунический камень, сага, грамота);
 *   NORTHERN_FROM_NEIGHBOUR — та же страна, соседний век; NORTHERN_NORSE_COMMON —
 *   общий скандинавский фонд, для своей страны отдельно не подтверждён.
 * - **Написание — своей страны**: Þorsteinn у исландца, Torstein у норвежца,
 *   Torsten у шведа, Thorsten у датчанина.
 * - **Финны до 1300 года — реконструкция**, а не подсчёт: имена выведены из
 *   прозвищ, фамилий, названий деревень и грамот XIV века и даты не имеют.
 *   Поэтому один список стоит в обеих ранних полосах.
 * - **Местные — титульный народ страны.** Немцы Ганзы, шведы Финляндии и
 *   саамы не взяты отдельными общинами.
 */
import data from "../data-import/northern-europe-premodern-names.json";

type ByCulture = Record<string, string[]>;
type ByGender<T> = Record<"male" | "female", T>;
export type NorthernBand = "600_1100" | "1100_1300" | "1300_1550" | "1550_1800";

const words = (text: string) => text.trim().split(/\s+/);

/** Только подсчёт и чтение источников, без добора. */
export const northernPremodernSources: {
  wikidata: Record<NorthernBand, ByGender<ByCulture>>;
  texts: Record<NorthernBand, ByGender<Record<string, Record<string, string>>>>;
} = data;

/** Имена, которые саги и камни дают всему скандинавскому миру сразу. */
export const NORTHERN_NORSE_COMMON: ByGender<ByCulture> = {
  male: {
    denmark: words("Frode Vagn"),
    norway: words("Agnar"),
  },
  female: {
    denmark: words("Bodil Astrid Gudrun Thora Helga Ingrid Åse Hild Yrsa Alfhild Aslaug"),
    norway: words("Solveig Aslaug Dagny Unn Vigdis Tordis Ragna Sigrun"),
  },
};

/** Добор: имена той же страны, записанные в соседнем веке. */
export const NORTHERN_FROM_NEIGHBOUR: Record<NorthernBand, ByGender<ByCulture>> = {
  "600_1100": { male: {}, female: {} },
  "1100_1300": {
    male: {
      finland: Object.keys(data.texts["600_1100"].male.finland),
    },
    female: {
      // Первая строка — 600–1100, вторая — 1300–1550.
      denmark: words(`
        Gyda Ragnhild Sigrid Thyra Ingegerd Gyrid Asfrid Bodil
        Johanne Anne Mette Birgitte
      `),
      finland: Object.keys(data.texts["600_1100"].female.finland),
      iceland: words("Rannveig Una Ástríður Hildur"),
    },
  },
  "1300_1550": {
    male: {
      iceland: words(`
        Páll Sigurður Guðmundur Þorvaldur Helgi Halldór Brandur Þorkell Þórður
        Snorri Sturla Egill
      `),
    },
    female: {
      norway: words("Elin Helga Borghild Astrid Birgitta Ragna Solveig Tordis Gudrun"),
      iceland: words(`
        Sigríður Halldóra Þórdís Vigdís Þuríður Herdís Halla Þorgerður Hallfríður
        Oddný Arndís Þóra Ragnheiður Hallbera Ingunn Þorbjörg Rannveig Guðný Jórunn
        Þorkatla Una Gróa
      `),
      finland: words(`
        Kaisa Helena Saara Riitta Maaria Eva Johanna Annika Mateli Heta Malla
        Susanna Juliana
      `),
    },
  },
  "1550_1800": {
    male: {
      FI: words("Klaus Maunu Klemetti Eerik"),
    },
    female: {
      // Первая строка — 1300–1550, вторая — 1800–1900.
      FI: words(`
        Kirsti Priita Riikka Anni
        Maija Martta Katri
      `),
      IS: words("Þóra Una Herdís Vigdís Halla Jórunn Rannveig Gróa Þorbjörg Oddný Arndís"),
    },
  },
};

const LAYERS = (century: NorthernBand, gender: "male" | "female"): ByCulture[] => [
  data.wikidata[century][gender],
  Object.fromEntries(
    Object.entries(data.texts[century][gender]).map(([culture, forms]) => [
      culture,
      Object.keys(forms),
    ])
  ),
  century === "600_1100" ? NORTHERN_NORSE_COMMON[gender] : {},
  NORTHERN_FROM_NEIGHBOUR[century][gender],
];

const joined = (century: NorthernBand, gender: "male" | "female"): ByCulture => {
  const out: ByCulture = {};
  for (const layer of LAYERS(century, gender))
    for (const [culture, names] of Object.entries(layer))
      out[culture] = [...(out[culture] ?? []), ...names];
  return out;
};

const band = (century: NorthernBand): ByGender<ByCulture> => ({
  male: joined(century, "male"),
  female: joined(century, "female"),
});

/** Всё, что добавлено к ручным спискам nordicHistorical.ts. */
export const northernEuropePremodern: Record<NorthernBand, ByGender<ByCulture>> = {
  "600_1100": band("600_1100"),
  "1100_1300": band("1100_1300"),
  "1300_1550": band("1300_1550"),
  "1550_1800": band("1550_1800"),
};
