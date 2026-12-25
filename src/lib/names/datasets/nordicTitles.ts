import type { Title } from "../types";
import type { NorthernBand } from "./northernEuropePremodernNames";

/**
 * Титулы Северной Европы, 600–1800, по странам, и франкоканадцев XIX века:
 * заменяют список ячейки целиком, см. realisticTitlesByPeriodCulture.
 * Выписаны вручную, подсчёта за ними нет.
 *
 * Общий список Европы раздавал `Sir` и `Baroness` исландцам, где не было ни
 * рыцарей до 1262 года, ни баронов вообще, а список фронтира — `Marshal`
 * жителям Квебека.
 */
const any = (...texts: string[]): Title[] => texts.map((text) => ({ text }));
const m = (...texts: string[]): Title[] => texts.map((text) => ({ text, gender: "male" }));
const f = (...texts: string[]): Title[] => texts.map((text) => ({ text, gender: "female" }));

const VIKING = any("Skald", "Rune Carver", "Merchant", "Healer");
const PARISH = any("Merchant", "Scribe", "Healer", "Pilgrim");
const TOWN = any("Merchant", "Scribe", "Chronicler", "Mason");
const REALM = any("Merchant", "Scholar", "Printer", "Apothecary");

/** Финские слова до шведской короны: должностей источники не знают, это занятия. */
const FINNISH_EARLY = [
  ...any("Runonlaulaja", "Merchant", "Healer"),
  ...m("Kuningas", "Päällikkö", "Vanhin", "Isäntä", "Tietäjä", "Seppä", "Eränkävijä", "Soturi"),
  ...f("Emäntä", "Noita", "Kätilö", "Leski", "Parantaja", "Itkijä"),
];

export const nordicTitles: Record<NorthernBand, Record<string, Title[]>> = {
  "600_1100": {
    denmark: [
      ...VIKING,
      ...m("Konge", "Jarl", "Høvding", "Gode", "Huskarl", "Bryde", "Landhyrde", "Styrmand", "Thegn"),
      ...f("Dronning", "Husfrue", "Vølve", "Skjoldmø", "Jordemoder", "Enke"),
    ],
    norway: [
      ...VIKING,
      ...m("Konge", "Jarl", "Herse", "Lendmann", "Stallare", "Merkesmann", "Huskarl", "Styrmann", "Høvding"),
      ...f("Dronning", "Husfrue", "Volve", "Seidkone", "Skjoldmøy", "Jordmor", "Enke"),
    ],
    sweden: [
      ...VIKING,
      ...m("Konung", "Jarl", "Hövding", "Storman", "Lagman", "Huskarl", "Styrman", "Tegn", "Bryte"),
      ...f("Drottning", "Husfru", "Völva", "Sköldmö", "Jordemor", "Änka"),
    ],
    iceland: [
      ...VIKING,
      ...m("Goði", "Lögsögumaður", "Allsherjargoði", "Landnámsmaður", "Höfðingi", "Bóndi", "Stýrimaður", "Berserkur"),
      ...f("Gyðja", "Völva", "Húsfreyja", "Landnámskona", "Seiðkona", "Ljósmóðir", "Ekkja"),
    ],
    finland: FINNISH_EARLY,
  },
  "1100_1300": {
    denmark: [
      ...PARISH,
      ...m("Konge", "Hertug", "Drost", "Marsk", "Ridder", "Herremand", "Biskop", "Abbed", "Kannik", "Høvedsmand"),
      ...f("Dronning", "Hertuginde", "Frue", "Jomfru", "Abbedisse", "Nonne", "Jordemoder", "Enke"),
    ],
    norway: [
      ...PARISH, ...any("Skald"),
      ...m("Konge", "Jarl", "Hertug", "Lendmann", "Lagmann", "Sysselmann", "Hirdmann", "Birkebeiner", "Biskop", "Abbed", "Prest"),
      ...f("Dronning", "Frue", "Husfrue", "Jomfru", "Abbedisse", "Nonne", "Jordmor", "Enke"),
    ],
    sweden: [
      ...PARISH,
      ...m("Konung", "Jarl", "Hertig", "Lagman", "Marsk", "Drots", "Riddare", "Väpnare", "Biskop", "Prior"),
      ...f("Drottning", "Hertiginna", "Husfru", "Fru", "Jungfru", "Abbedissa", "Nunna", "Jordemor", "Änka"),
    ],
    iceland: [
      ...PARISH, ...any("Skáld"),
      ...m("Goði", "Lögsögumaður", "Höfðingi", "Biskup", "Ábóti", "Prestur", "Djákni", "Bóndi", "Stýrimaður"),
      ...f("Húsfreyja", "Abbadís", "Nunna", "Einsetukona", "Ljósmóðir", "Ekkja", "Skáldkona"),
    ],
    // Крестовые походы принесли духовенство, остальное прежнее.
    finland: [...FINNISH_EARLY, ...m("Piispa", "Pappi")],
  },
  "1300_1550": {
    denmark: [
      ...TOWN,
      ...m("Rigsråd", "Marsk", "Ridder", "Væbner", "Lensmand", "Høvedsmand", "Foged", "Borgmester", "Rådmand", "Provst", "Degn"),
      ...f("Dronning", "Frue", "Jomfru", "Abbedisse", "Priorinde", "Nonne", "Jordemoder", "Enke"),
    ],
    norway: [
      ...TOWN,
      ...m("Riksråd", "Drottsete", "Ridder", "Væpner", "Lagmann", "Sysselmann", "Fogd", "Lensmann", "Biskop", "Kannik", "Skipper"),
      ...f("Dronning", "Frue", "Husfrue", "Jomfru", "Abbedisse", "Nonne", "Jordmor", "Enke"),
    ],
    sweden: [
      ...TOWN,
      ...m("Riksråd", "Drots", "Marsk", "Riddare", "Väpnare", "Hövitsman", "Fogde", "Lagman", "Häradshövding", "Borgmästare", "Domprost", "Bergsman"),
      ...f("Drottning", "Fru", "Jungfru", "Husfru", "Abbedissa", "Nunna", "Jordemor", "Änka"),
    ],
    iceland: [
      ...TOWN,
      ...m("Hirðstjóri", "Lögmaður", "Sýslumaður", "Riddari", "Biskup", "Ábóti", "Prestur", "Ráðsmaður", "Bóndi"),
      ...f("Húsfreyja", "Hústrú", "Abbadís", "Príorinna", "Nunna", "Ljósmóðir", "Ekkja"),
    ],
    finland: [
      ...TOWN,
      ...m("Linnanvouti", "Vouti", "Laamanni", "Tuomari", "Nimismies", "Rälssimies", "Piispa", "Kirkkoherra", "Porvari", "Isäntä"),
      ...f("Emäntä", "Rouva", "Neito", "Abbedissa", "Nunna", "Kätilö", "Leski"),
    ],
  },
  "1550_1800": {
    DK: [
      ...REALM,
      ...m("Greve", "Baron", "Amtmand", "Herredsfoged", "Borgmester", "Rådmand", "Provst", "Degn", "Etatsråd", "Kaptajn", "Oberst", "Skipper"),
      ...f("Grevinde", "Baronesse", "Hofdame", "Frue", "Jomfru", "Madam", "Jordemoder", "Enke"),
    ],
    NO: [
      ...REALM,
      ...m("Stattholder", "Amtmann", "Fogd", "Sorenskriver", "Lagmann", "Lensmann", "Berghauptmann", "Sogneprest", "Klokker", "Kaptein", "Skipper"),
      ...f("Grevinne", "Frue", "Husfrue", "Jomfru", "Madam", "Jordmor", "Enke"),
    ],
    SE: [
      ...REALM,
      ...m("Greve", "Friherre", "Landshövding", "Häradshövding", "Kronofogde", "Borgmästare", "Kyrkoherde", "Klockare", "Brukspatron", "Löjtnant", "Kapten", "Överste"),
      ...f("Grevinna", "Friherrinna", "Hovfröken", "Fru", "Jungfru", "Mamsell", "Jordegumma", "Änka"),
    ],
    IS: [
      ...REALM,
      ...m("Amtmaður", "Landfógeti", "Sýslumaður", "Lögmaður", "Biskup", "Prófastur", "Prestur", "Hreppstjóri", "Landlæknir", "Bóndi"),
      ...f("Húsfreyja", "Frú", "Jómfrú", "Maddama", "Yfirsetukona", "Ekkja"),
    ],
    FI: [
      ...REALM,
      ...m("Kreivi", "Vapaaherra", "Tuomari", "Nimismies", "Vouti", "Lautamies", "Kirkkoherra", "Lukkari", "Pormestari", "Ratsumestari", "Kapteeni", "Isäntä"),
      ...f("Kreivitär", "Vapaaherratar", "Ruustinna", "Rouva", "Neiti", "Emäntä", "Kätilö", "Leski"),
    ],
  },
};

/**
 * Нижняя Канада и Квебек. Сеньория отменена только в 1854 году, приход держит
 * кюре, пушную торговлю — вояжёры; Patriote — восстание 1837 года, Zouave —
 * папские добровольцы 1868-го, Draveur — сплав леса.
 */
export const frenchCanadianTitles19th: Title[] = [
  ...any("Aubergiste", "Interprète"),
  ...m(
    "Curé", "Abbé", "Vicaire", "Frère", "Monseigneur", "Seigneur", "Notaire", "Député",
    "Capitaine", "Patriote", "Zouave", "Habitant", "Voyageur", "Bûcheron", "Draveur",
    "Forgeron", "Meunier", "Marchand"
  ),
  ...f(
    "Madame", "Mademoiselle", "Veuve", "Mère", "Soeur", "Seigneuresse", "Sage-femme",
    "Maîtresse d'école", "Couturière", "Marchande"
  ),
];
