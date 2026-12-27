import type { Language } from "@/lib/language";
import { countriesByRegion, type Country } from "@/lib/names/datasets/countries";
import { realisticPeriodMeta } from "@/lib/names/datasets/realistic";
import type { NameOrigin, RealisticRegion } from "@/lib/names/types";
import { messages } from "./messages";
import { countriesRu, culturesRu } from "./places.ru";

/**
 * Культуры, которым строка селекта не годится: она составная («Greece &
 * Byzantium») или их несколько — викинги стоят у четырёх стран. Остальные
 * называются своей строкой.
 */
const CULTURE_LABELS = {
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
  // Америки
  US: "United States",
  british_america: "British colonies",
  british_north_america: "British North America",
  new_france: "New France",
  spanish_america: "Spanish America",
  // Азия и Ближний Восток
  steppe: "Kazakh & Kyrgyz steppe",
  central_asia: "Central Asia",
  // Сохранённые имена XX века помнят SU, поэтому подпись не зависит от строки.
  SU: "Soviet Central Asia",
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
export type CultureLabelKey = keyof typeof CULTURE_LABELS;

const CULTURES: Record<Language, Record<CultureLabelKey, string>> = {
  en: CULTURE_LABELS,
  ru: culturesRu,
};

const countryLabel = ({ id, label }: Country, language: Language) =>
  language === "ru" ? (countriesRu[id] ?? label) : label;

const byRussianAlphabet = new Intl.Collator("ru");

/** Строки селекта. Английские стоят в порядке данных, русские — по алфавиту. */
export function countryOptions(region: RealisticRegion, language: Language) {
  const options = countriesByRegion[region].map((country) => ({
    value: country.id,
    label: countryLabel(country, language),
  }));
  return language === "ru"
    ? options.sort((a, b) => byRussianAlphabet.compare(a.label, b.label))
    : options;
}

/** Своё свойство, а не `constructor`: ключ приходит и из хранилища браузера. */
function own<T>(record: Record<string, T>, key: unknown): T | undefined {
  return typeof key === "string" && Object.hasOwn(record, key) ? record[key] : undefined;
}

/**
 * «Bohemia · 1300–1550». Говорит о личном имени: фамилия без фильтра страны
 * может прийти от соседа по региону. Чужая или старая запись — без подписи.
 */
export function originLabel(
  origin: NameOrigin | undefined,
  language: Language = "en"
): string | undefined {
  const t = messages[language];
  if (!origin || typeof origin !== "object") return undefined;
  if ("race" in origin) {
    return origin.race === "any" ? t.settings.fantasy : own(t.races, origin.race);
  }
  const meta = own(realisticPeriodMeta, origin.period);
  if (!meta) return undefined;
  const { culture } = origin;
  const country = countriesByRegion[meta.region].find(
    ({ cultures }) => culture !== undefined && cultures.includes(culture)
  );
  const place =
    own(CULTURES[language], culture) ??
    (country ? countryLabel(country, language) : t.regions[meta.region]);
  return `${place} · ${t.centuries[meta.century]}`;
}
