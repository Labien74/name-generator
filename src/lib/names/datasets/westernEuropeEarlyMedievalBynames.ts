/**
 * Второй элемент стран, добавленных в 600–1100 и 1100–1300 (v0.49.0). Без
 * своего правила культура получила бы фамилию из регионального списка XX века.
 *
 * Места, патронимы и нидерландские прозвища взяты из подписей той же выгрузки
 * Wikidata, что и имена. Описательные прозвища 600–1100 годов — общий короткий
 * список, написанный руками: `the` с английским словом, как у соседей по ячейке.
 */
import type { BynameRule } from "../types";

type Rules = Record<string, BynameRule[]>;

const words = (text: string) => text.trim().split(/\s+/);
const places = (particle: string, text: string): BynameRule => ({
  kind: "toponymic",
  particle,
  places: words(text),
});
/** Патроним с меняющейся основой: «отец:форма». */
const forms = (text: string): BynameRule => ({
  kind: "patronymic",
  male: {},
  female: {},
  forms: Object.fromEntries(words(text).map((pair) => pair.split(":"))),
});

const earlyEpithets: BynameRule = {
  kind: "descriptive",
  particle: "the",
  epithets: words("Bald Black Brave Elder Fat Pious Red Short Strong Victorious Wise Younger"),
};

export const westernEuropeEarlyBynames: Rules = {
  german: [
    places("von", `
      Sachsen Schwaben Bayern Thüringen Kärnten Köln Trier Mainz Merseburg
      Konstanz Freising Bremen Hildesheim Augsburg Salzburg Passau Halberstadt
      Worms Meißen Babenberg Eppenstein Ballenstedt Haldensleben Groitzsch
    `),
    earlyEpithets,
  ],
  italy: [
    places("di", `
      Milano Salerno Napoli Benevento Pavia Toscana Lucca Bari Messina Capua
      Verona Spoleto Conversano Vercelli Firenze Bobbio
    `),
    { kind: "patronymic", male: { prefix: "di" }, female: { prefix: "di" } },
  ],
  iberia: [
    forms(`
      García:Garcés Sancho:Sánchez Íñigo:Íñiguez Gonzalo:González Pedro:Pérez
      Rodrigo:Rodríguez Fruela:Froilaz Diego:Díaz Bermudo:Bermúdez Nuño:Núñez
      Jimeno:Jiménez Galindo:Galíndez Ordoño:Ordóñez Alfonso:Alfónsez
      Aznar:Aznárez Fortún:Fortúnez Fernando:Fernández Pelayo:Peláez
      Martín:Martínez Hermenegildo:Menéndez
    `),
    places("de", `
      Pamplona Barcelona Castilla Asturias León Toledo Aragón Ribagorza Zamora
      Segovia Álava Atarés Traba Celanova Córdoba
    `),
  ],
  PT: [
    forms(`
      Mendo:Mendes Gonçalo:Gonçalves Monio:Moniz Pedro:Peres Sueiro:Soares
      Echega:Echigues Egas:Viegas
    `),
    places("de", "Portugal Braga Baião Ribadouro Marnel Sousa Basto Soure Celanova"),
  ],
  BE: [
    places("van", `
      Luik Vlaanderen Nijvel Stavelot Hoei Doornik Namen Herstal Brussel Antoing
      Gembloers Gent Mechelen Florennes Fosses Anderlecht Brogne Lier Zinnik
    `),
    earlyEpithets,
  ],
  NL: [
    places("van", "Utrecht Holland Friesland Elst Loon Vreden Egmond Maastricht"),
    earlyEpithets,
  ],
  CH: [
    { kind: "toponymic", particle: "von", places: [
      "St. Gallen", ...words(`
        Nellenburg Burgund Fenis Mammern Weißenburg Disentis Einsiedeln Tarasp
        Basel Chur Rheinau Mörsberg Oltigen Biberegg Neuenburg Wagenhausen
      `),
    ] },
    earlyEpithets,
  ],
};

export const westernEuropeHighBynames: Rules = {
  // Гэльская Ирландия: те же патронимы, что и до 1100 года.
  gaelic: [
    { kind: "patronymic", male: { prefix: "mac" }, female: { prefix: "ingen" } },
    { kind: "patronymic", male: { prefix: "ua" }, female: { prefix: "ua" } },
    {
      kind: "descriptive",
      particle: "the",
      epithets: words("Red Red-Handed Grey Great Young Fair Dark"),
    },
  ],
  // Англо-нормандцы Ирландии.
  IE: [
    { kind: "patronymic", male: { prefix: "fitz" }, female: { prefix: "fitz" } },
    places("de", "Burgh Clare Lacy Cogan Prendergast Meath"),
    places("of", "Waterford Drogheda Armagh Thomond Ormond Connacht Offaly Carrick"),
  ],
  BE: [
    places("van", `
      Leuven Brabant Hoei Ieper Avesnes Vlaanderen Maerlant Tongeren Celles
      Artevelde Moerbeke Mechelen Gent Brussel Luik Gembloers Dinant Schaarbeek
      Geraardsbergen Namen Doornik Henegouwen Loon Cantimpré
    `),
    // `Witte`, `Vos` и `Cuyper` записаны в 1300–1550 годах.
    {
      kind: "descriptive",
      particle: "de",
      epithets: words("Coninck Vleeschhouwer Voogd Witte Vos Cuyper"),
    },
  ],
  NL: [
    places("van", `
      Holland Bloemhof Hallum Friesland Houthem Souburg Egmont Keppel Valkenburg
      Rhenen Velsen Gelre Voorne Arkel Polanen
    `),
    { kind: "patronymic", male: { suffix: "szoon" }, female: { suffix: "sdochter" } },
    // `Witt`, `Jonge` и `Wael` записаны в 1300–1550 годах.
    { kind: "descriptive", particle: "de", epithets: words("Rosse Voogd Vries Witt Jonge Wael") },
  ],
  PT: [
    forms(`
      Egas:Viegas João:Anes Lopo:Lopes Soeiro:Soares Pedro:Pires Sancho:Sanches
      Fernando:Fernandes Estêvão:Esteves Gonçalo:Gonçalves Henrique:Henriques
      Bermudo:Bermudes Martim:Martins Paio:Pais
    `),
    places("de", `
      Portugal Baião Valadares Brito Ribadouro Soverosa Sousa Bragança Lisboa
      Sequeira Azevedo Meneses Vasconcelos Oliveira Castro Guilhade Ataíde
      Calheiros Alvelos Soalhães
    `),
  ],
  CH: [
    places("von", `
      Habsburg Kyburg Bussnang Neuenburg Schwanden Rapperswil Reinach Hallwyl
      Hagenbuch Zatzikhoven Erlach Altstetten Bern Klingen Matzingen Beinwil
      Wetzikon Matsch Falkenstein Thun Güttingen Sax Tegerfelden Ramstein
      Hasenburg Aarburg Attinghausen Winkelried Frauenberg
    `),
  ],
};
