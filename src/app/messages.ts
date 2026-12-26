import type { Language } from "@/lib/language";
import type { NameScript } from "@/lib/useNameScript";
import type {
  FantasyCulture,
  GenderRequest,
  RealisticCentury,
  RealisticRegion,
  Setting,
} from "@/lib/names/types";

/**
 * Все слова экрана на обоих языках. Забытый ключ не проходит сборку: оба
 * словаря обязаны отвечать одному типу. Страны и культуры типом не покрыть,
 * они в `places.ru.ts`, и полноту там держит тест.
 */
export interface Messages {
  title: string;
  language: string;
  setting: string;
  count: string;
  race: string;
  region: string;
  country: string;
  century: string;
  gender: string;
  /** «Без фильтра» — по роду поля: регион «любой», страна «любая». */
  any: Record<"race" | "region" | "country" | "century", string>;
  settings: Record<Setting, string>;
  genders: Record<Exclude<GenderRequest, "neutral">, string>;
  regions: Record<RealisticRegion, string>;
  centuries: Record<RealisticCentury, string>;
  // Названы все восемь рас, включая те, что порог не прошли бы: список на
  // экране считается из данных (`offeredFantasyCultures`), и название должно
  // быть на месте заранее.
  races: Record<FantasyCulture, string>;
  fewNames: string;
  greyedOut: string;
  includeTitle: string;
  includeNickname: string;
  /** Письмо имён. Переключатель стоит только на русском экране. */
  nameScript: string;
  nameScripts: Record<NameScript, string>;
  /** Где кириллицы ещё нет и где она есть у части имён. */
  onlyLatin: string;
  partlyLatin: string;
  cyrillicFailed: string;
  generate: string;
  newNames: string;
  generatedNames: string;
  tapHint: string;
  empty: string;
  savedNames: string;
  keptOnDevice: string;
  notKept: string;
  notePlaceholder: string;
  undo: string;
  /** Перед именем: само имя стоит отдельно, у него свой `lang`. */
  copied: string;
  removed: string;
  copyFailed: string;
  copy: (name: string) => string;
  save: (name: string) => string;
  unsave: (name: string) => string;
  remove: (name: string) => string;
  whoIs: (name: string) => string;
  nameCount: (count: number) => string;
  /**
   * `lang` у имён. Имена приходят из десятков языков, и какой это язык, экран
   * не знает: «язык не определён, письмо латинское». На английском экране
   * разметки нет, там латиница и так читается верно. У кириллицы `lang="ru"`.
   */
  nameLang: string | undefined;
}

const en: Messages = {
  title: "Name Generator",
  language: "Language",
  setting: "Setting",
  count: "Count",
  race: "Race",
  region: "Region",
  country: "Country",
  century: "Century",
  gender: "Gender",
  any: { race: "Any", region: "Any", country: "Any", century: "Any" },
  settings: { fantasy: "Fantasy", realistic: "Realistic" },
  genders: { any: "Any", male: "Male", female: "Female" },
  regions: {
    western_europe: "Western Europe",
    eastern_europe: "Eastern Europe",
    northern_europe: "Northern Europe",
    north_america: "North America",
    latin_america: "Latin America",
    central_asia: "Central Asia",
    mena: "Middle East & North Africa",
    subsaharan_africa: "Sub-Saharan Africa",
    india: "India",
    japan: "Japan",
    china: "China",
  },
  centuries: {
    "600_1100": "600–1100",
    "1100_1300": "1100–1300",
    "1300_1550": "1300–1550",
    "1550_1800": "1550–1800",
    "1800_1900": "1800–1900",
    "20th_century": "20th century",
    "21st_century": "21st century",
  },
  races: {
    elvish: "Elvish",
    dwarvish: "Dwarvish",
    orcish: "Orcish",
    halfling: "Halfling",
    draconic: "Draconic",
    infernal: "Infernal",
    human_north: "Human (north)",
    human_south: "Human (south)",
  },
  fewNames: "few names",
  greyedOut: "Greyed-out options have no names for this combination.",
  includeTitle: "Include title",
  includeNickname: "Include nickname",
  nameScript: "Names",
  nameScripts: { cyrillic: "Cyrillic", latin: "Latin" },
  onlyLatin: "These names come in Latin letters only for now.",
  partlyLatin: "Cyrillic covers Britain, Ireland, France, Italy, Spain, Portugal and most of the Americas so far.",
  cyrillicFailed: "Cyrillic did not load: names are in Latin letters for now.",
  generate: "Generate",
  newNames: "New names",
  generatedNames: "Generated names",
  tapHint: "Tap a name to copy it, the star to keep it.",
  empty: "Names will appear here.",
  savedNames: "Saved names",
  keptOnDevice: "Kept only on this device. Clearing browser data erases the list.",
  notKept: "This browser does not allow storage: the list lasts only until you reload the page.",
  notePlaceholder: "Who is it? e.g. innkeeper",
  undo: "Undo",
  copied: "Copied:",
  removed: "Removed",
  copyFailed: "Could not copy in this browser",
  copy: (name) => `Copy ${name}`,
  save: (name) => `Save ${name}`,
  unsave: (name) => `Unsave ${name}`,
  remove: (name) => `Remove ${name}`,
  whoIs: (name) => `Who is ${name}`,
  nameCount: (count) => `${count} ${count === 1 ? "name" : "names"}`,
  nameLang: undefined,
};

const russianPlural = new Intl.PluralRules("ru");

const ru: Messages = {
  title: "Генератор имён",
  language: "Язык",
  setting: "Сеттинг",
  count: "Количество",
  race: "Раса",
  region: "Регион",
  country: "Страна",
  century: "Период",
  gender: "Пол",
  any: { race: "Любая", region: "Любой", country: "Любая", century: "Любой" },
  settings: { fantasy: "Фэнтези", realistic: "Реализм" },
  genders: { any: "Любой", male: "Мужской", female: "Женский" },
  regions: {
    western_europe: "Западная Европа",
    eastern_europe: "Восточная Европа",
    northern_europe: "Северная Европа",
    north_america: "Северная Америка",
    latin_america: "Латинская Америка",
    central_asia: "Средняя Азия",
    mena: "Ближний Восток и Северная Африка",
    subsaharan_africa: "Африка южнее Сахары",
    india: "Индия",
    japan: "Япония",
    china: "Китай",
  },
  centuries: {
    "600_1100": "600–1100",
    "1100_1300": "1100–1300",
    "1300_1550": "1300–1550",
    "1550_1800": "1550–1800",
    "1800_1900": "1800–1900",
    "20th_century": "XX век",
    "21st_century": "XXI век",
  },
  races: {
    elvish: "Эльфы",
    dwarvish: "Дварфы",
    orcish: "Орки",
    halfling: "Полурослики",
    draconic: "Драконы",
    infernal: "Инфернальные",
    human_north: "Люди (север)",
    human_south: "Люди (юг)",
  },
  // Неразрывный пробел: иначе в поле страны пометка рвётся пополам.
  fewNames: "мало\u00a0имён",
  greyedOut: "Для серых вариантов в этом сочетании имён нет.",
  includeTitle: "С титулом",
  includeNickname: "С прозвищем",
  nameScript: "Имена",
  nameScripts: { cyrillic: "Кириллица", latin: "Латиница" },
  onlyLatin: "Здесь пока есть только латиница.",
  partlyLatin: "Кириллица пока есть у Британии, Ирландии, Франции, Италии, Испании, Португалии и почти всей Америки, остальное латиницей.",
  cyrillicFailed: "Кириллица не загрузилась: имена пока латиницей.",
  generate: "Сгенерировать",
  newNames: "Новые имена",
  generatedNames: "Сгенерированные имена",
  tapHint: "Касание имени копирует его, звёздочка сохраняет.",
  empty: "Имена появятся здесь.",
  savedNames: "Сохранённые имена",
  keptOnDevice: "Хранятся только на этом устройстве. Очистка данных браузера сотрёт список.",
  notKept: "Браузер не разрешает хранение: список проживёт только до перезагрузки страницы.",
  notePlaceholder: "Кто это? Например, маг",
  undo: "Вернуть",
  copied: "Скопировано:",
  removed: "Удалено:",
  copyFailed: "Не удалось скопировать в этом браузере",
  copy: (name) => `Скопировать ${name}`,
  save: (name) => `Сохранить ${name}`,
  unsave: (name) => `Убрать из сохранённых ${name}`,
  remove: (name) => `Удалить ${name}`,
  whoIs: (name) => `Кто это: ${name}`,
  nameCount: (count) => {
    const form = russianPlural.select(count);
    return `${count} ${form === "one" ? "имя" : form === "few" ? "имени" : "имён"}`;
  },
  nameLang: "und-Latn",
};

export const messages: Record<Language, Messages> = { en, ru };
