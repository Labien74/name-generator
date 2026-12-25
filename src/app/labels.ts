import { countriesByRegion } from "@/lib/names/datasets/countries";
import { realisticPeriodMeta } from "@/lib/names/datasets/realistic";
import type {
  FantasyCulture,
  NameOrigin,
  RealisticCentury,
  RealisticRegion,
} from "@/lib/names/types";

// Фонетические регистры фэнтези. Названы все восемь, включая те, что порог
// ещё не прошли и в список пока не попадают: фаза 3 открывает их, дописывая
// слова, и название должно быть на месте заранее.
//
// Контрол показывается, только если порог прошёл хоть кто-то
// (`offeredFantasyCultures`): список из одного «Any» — это контрол, который
// ничего не выбирает, и он хуже, чем его отсутствие. В фазе 2 не прошёл
// никто, в v0.30.0 его открыли два человеческих регистра, в v0.32.0
// добавился гном — и каждый раз экран не правился, список считается из
// данных.
export const FANTASY_CULTURE_LABELS: Record<FantasyCulture, string> = {
  elvish: "Elvish",
  dwarvish: "Dwarvish",
  orcish: "Orcish",
  halfling: "Halfling",
  draconic: "Draconic",
  infernal: "Infernal",
  human_north: "Human (north)",
  human_south: "Human (south)",
};

export const REGIONS: { value: RealisticRegion | ""; label: string }[] = [
  { value: "", label: "Any" },
  { value: "western_europe", label: "Western Europe" },
  { value: "eastern_europe", label: "Eastern Europe" },
  { value: "northern_europe", label: "Northern Europe" },
  { value: "north_america", label: "North America" },
  { value: "latin_america", label: "Latin America" },
  { value: "central_asia", label: "Central Asia" },
  { value: "mena", label: "Middle East & North Africa" },
  { value: "subsaharan_africa", label: "Sub-Saharan Africa" },
  { value: "india", label: "India" },
  { value: "japan", label: "Japan" },
  { value: "china", label: "China" },
];

export const CENTURIES: { value: RealisticCentury | ""; label: string }[] = [
  { value: "", label: "Any" },
  { value: "600_1100", label: "600–1100" },
  { value: "1100_1300", label: "1100–1300" },
  { value: "1300_1550", label: "1300–1550" },
  { value: "1550_1800", label: "1550–1800" },
  { value: "1800_1900", label: "1800–1900" },
  { value: "20th_century", label: "20th century" },
  { value: "21st_century", label: "21st century" },
];

/**
 * Культуры, которым строка селекта не годится: она составная («Greece &
 * Byzantium») или их несколько — викинги стоят у четырёх стран. Остальные
 * называются своей строкой.
 */
const CULTURE_LABELS: Record<string, string> = {
  // Западная Европа
  anglo_saxon: "Anglo-Saxon England",
  england: "England",
  FR: "France",
  france: "France",
  frankish: "Franks",
  gaelic: "Gaelic Ireland",
  german: "German lands",
  iberia: "Iberia",
  andalusi: "Al-Andalus",
  andalusi_pt: "Al-Andalus",
  sephardi: "Sephardim",
  sephardi_pt: "Sephardim",
  // Восточная Европа
  CZ: "Czechia",
  bohemia: "Bohemia",
  GR: "Greece",
  byzantium: "Byzantium",
  RU: "Russia",
  rus: "Rus",
  // Северная Европа
  norse: "Norse",
  // Америки
  US: "United States",
  british_america: "British colonies",
  new_france: "New France",
  spanish_america: "Spanish America",
  // Азия и Ближний Восток
  steppe: "Kazakh & Kyrgyz steppe",
  central_asia: "Central Asia",
  mena: "Arab & Persian lands",
  TR: "Turkey",
  ottoman: "Ottoman Empire",
  seljuk: "Seljuk Anatolia",
  anatolia_greek: "Byzantine Anatolia",
  hejaz: "Hejaz & Arabia",
  bengal_hindu: "Bengal",
  bengal_muslim: "Bengal",
  indus_hindu: "Sindh & Punjab",
  indus_muslim: "Sindh & Punjab",
};

/** Своё свойство, а не `constructor`: ключ приходит и из хранилища браузера. */
function own<T>(record: Record<string, T>, key: unknown): T | undefined {
  return typeof key === "string" && Object.hasOwn(record, key) ? record[key] : undefined;
}

/**
 * «Bohemia · 1300–1550». Говорит о личном имени: фамилия без фильтра страны
 * может прийти от соседа по региону. Чужая или старая запись — без подписи.
 */
export function originLabel(origin: NameOrigin | undefined): string | undefined {
  if (!origin || typeof origin !== "object") return undefined;
  if ("race" in origin) {
    return origin.race === "any" ? "Fantasy" : own(FANTASY_CULTURE_LABELS, origin.race);
  }
  const meta = own(realisticPeriodMeta, origin.period);
  if (!meta) return undefined;
  const { culture } = origin;
  const place =
    own(CULTURE_LABELS, culture) ??
    countriesByRegion[meta.region].find(
      ({ cultures }) => culture !== undefined && cultures.includes(culture)
    )?.label ??
    REGIONS.find(({ value }) => value === meta.region)?.label;
  const century = CENTURIES.find(({ value }) => value === meta.century)?.label;
  return `${place} · ${century}`;
}
