import { beforeAll, describe, expect, it } from "vitest";
import { generateNamesWithOrigin } from "../generateNames";
import { dictionaries, dictionariesFor, hasRussianSpelling, loadDictionary, russianCoverage, russianName } from "../russian";
import * as andalusi from "../russian/andalusiWords";
import * as french from "../russian/frenchWords";
import * as italian from "../russian/italianWords";
import * as portuguese from "../russian/portugueseWords";
import * as spanish from "../russian/spanishWords";
import { ROMANCE_TITLES } from "../russian/romance";
import { countriesByRegion } from "../datasets/countries";
import type { Gender } from "../types";
import {
  at,
  badWords,
  bynameWords,
  cellsOf,
  extra,
  gaps,
  RUSSIAN,
  say,
  secondsOf,
  surnamesOf,
  titlesOf,
} from "./russianCells";

/**
 * Французские, испанские, итальянские и португальские имена кириллицей, этап 3.
 * Вместе с ними открыты ацтеки и инки, арабы и евреи Пиренеев: без них Испания,
 * Португалия и доколумбова Америка писались бы двумя письмами вперемешку.
 */
const LANGUAGES = {
  french: ["FR", "france", "frankish", "canada_fr", "new_france"],
  spanish: [
    "ES", "iberia", "spanish_america", "AR", "BO", "CL", "CO", "CR", "CU", "DO", "EC", "MX",
    "PE", "PR", "PY", "UY", "VE", "aztec", "inca",
  ],
  italian: ["IT", "italy"],
  portuguese: ["PT", "BR", "brazil"],
  andalusi: ["andalusi", "andalusi_pt", "sephardi", "sephardi_pt"],
} as const;
const CULTURES = Object.values(LANGUAGES).flat();

/** Страны, которые открывает этот этап. Остальное открыто раньше. */
const COUNTRIES = [
  ...["france", "spain", "italy", "portugal"].map((id) => ["western_europe", id] as const),
  ["north_america", "canada_french"] as const,
  ...countriesByRegion.latin_america.map(({ id }) => ["latin_america", id] as const),
];

beforeAll(() => Promise.all(dictionaries.map(loadDictionary)));

describe("русские формы полны", () => {
  it.each(CULTURES)("%s", (culture) => {
    const cells = cellsOf([culture]);
    expect(cells.length).toBeGreaterThan(0);
    expect(gaps(cells)).toEqual([]);
  });

  it.each(COUNTRIES)("у выбранной страны кириллицей пишется каждое имя: %s, %s", (region, country) => {
    expect(russianCoverage({ region, country }).names).toBe("all");
    for (const made of generateNamesWithOrigin({
      setting: "realistic",
      region,
      country,
      gender: "any",
      count: 400,
      includeTitle: true,
      includeNickname: true,
    })) {
      expect(russianName(made), made.name).toMatch(RUSSIAN);
    }
  });

  it("страны, где кириллица есть целиком", () => {
    const full = Object.values(countriesByRegion)
      .flat()
      .filter(({ cultures }) => cultures.every(hasRussianSpelling))
      .map(({ id }) => id);
    expect([...full].sort()).toEqual(
      ["britain", "ireland", "united_states", "canada_english", ...COUNTRIES.map(([, id]) => id)].sort()
    );
  });

  it("фамилии, которые по-русски читались бы не так", () => {
    const surname = (culture: string, second: string) =>
      say(at("latin_america_20th_century", culture), { given: "Carlos", second });
    expect(surname("CO", "Moya")).toBe("Карлос Мойя");
    expect(say(at("latin_america_1800_1900", "AR"), { given: "Carlos", second: "Bosch" })).toBe("Карлос Бош");
  });
});

/** Слова имени: целиком и по кускам, между которыми пробел или дефис. */
const piecesOf = (names: Iterable<string>) =>
  new Set([...names].flatMap((name) => [name, ...name.split(/[ -]/)]));

describe("лишних записей нет", () => {
  it.each([
    ["french", french],
    ["spanish", spanish],
    ["italian", italian],
    ["portuguese", portuguese],
    ["andalusi", andalusi],
  ] as const)("%s", (name, words) => {
    const cells = cellsOf(LANGUAGES[name]);
    const { places, descriptive } = bynameWords(cells);
    const given = piecesOf(cells.flatMap((cell) => cell.given));
    const forms = cells.flatMap((cell) =>
      secondsOf(cell).map(({ second }) => second).filter((second): second is string => typeof second === "string")
    );
    const surnames = piecesOf([...cells.flatMap(surnamesOf), ...forms]);
    expect(extra(words.given, given)).toEqual([]);
    expect(extra(words.surnames, surnames)).toEqual([]);
    const twice = [...words.surnames].filter(([word, russian]) => words.given.get(word) === russian);
    expect(twice).toEqual([]);
    if ("places" in words) expect(extra(words.places, places)).toEqual([]);
    if ("trades" in words) expect(extra(words.trades, descriptive)).toEqual([]);
    if ("titles" in words) expect(extra(words.titles, titlesOf(cells))).toEqual([]);
    if ("indigenous" in words) {
      const own = piecesOf(cellsOf(["aztec", "inca"]).flatMap((cell) => cell.given));
      expect(extra(words.indigenous, own)).toEqual([]);
    }
    if ("givenByCulture" in words) {
      for (const [culture, own] of Object.entries(words.givenByCulture)) {
        const here = piecesOf(cellsOf([culture]).flatMap((cell) => cell.given));
        expect(extra(own, here), culture).toEqual([]);
        expect([...own].filter(([word, russian]) => words.given.get(word) === russian)).toEqual([]);
      }
    }
  });

  it("титулы романских стран", () => {
    expect(extra(ROMANCE_TITLES, titlesOf(cellsOf(CULTURES)))).toEqual([]);
  });

  it("португальская и бразильская форма записаны, только когда нужны обе", () => {
    const wordsOf = (cultures: string[]) => {
      const cells = cellsOf(cultures);
      return piecesOf(cells.flatMap((cell) => [...cell.given, ...surnamesOf(cell)]));
    };
    const [portugal, brazil] = [wordsOf(["PT"]), wordsOf(["BR", "brazil"])];
    for (const [word, russian] of [...portuguese.given, ...portuguese.surnames]) {
      if (!russian.includes("|")) continue;
      expect(portugal.has(word) && brazil.has(word), word).toBe(true);
      const [left, right] = russian.split("|");
      expect(left).not.toBe(right);
    }
  });
});

describe("написание привязано к культуре", () => {
  const first = (period: Parameters<typeof at>[0], culture: string, given: string, gender: Gender = "male") =>
    say(at(period, culture, gender), { given })?.split(" ")[0];

  it.each([
    ["Jean", "western_europe_20th_century", "FR", "Жан"],
    ["Charles", "western_europe_20th_century", "FR", "Шарль"],
    ["Carlos", "western_europe_20th_century", "ES", "Карлос"],
    ["Carlos", "western_europe_20th_century", "PT", "Карлуш"],
    ["Carlos", "latin_america_20th_century", "BR", "Карлос"],
    ["Giovanni", "western_europe_20th_century", "IT", "Джованни"],
    ["Jorge", "latin_america_20th_century", "MX", "Хорхе"],
    ["Jorge", "latin_america_20th_century", "BR", "Жоржи"],
  ] as const)("%s, %s, %s", (given, period, culture, russian) => {
    expect(first(period, culture, given)).toBe(russian);
  });

  it("одно слово в США и во Франции — разные имена", () => {
    const female = at("north_america_20th_century", "US", "female");
    expect(say(female, { given: "Jean", second: "Smith" })).toBe("Джин Смит");
  });
});

describe("второй элемент", () => {
  const early = "western_europe_600_1100";
  const high = "western_europe_1100_1300";

  it("место: частица по звучанию, у франков, ацтеков и инков — «из»", () => {
    const from = (period: Parameters<typeof at>[0], culture: string, given: string, second: [string, string]) =>
      say(at(period, culture), { given, second, rule: "toponymic" });
    expect(from(high, "france", "Hugues", ["de", "Montfort"])).toBe("Гуго де Монфор");
    expect(from(early, "frankish", "Pepin", ["de", "Neustrie"])).toBe("Пипин из Нейстрии");
    expect(from(high, "italy", "Guido", ["da", "Siena"])).toBe("Гвидо да Сиена");
    expect(from("latin_america_1300_1550", "aztec", "Cuauhtemoc", ["of", "Tlaxcala"])).toBe("Куаутемок из Тлашкалы");
    expect(from("latin_america_1300_1550", "inca", "Manco Inca", ["of", "Cusco"])).toBe("Манко Инка из Куско");
  });

  it("отчество", () => {
    const rule = "patronymic";
    expect(say(at(early, "iberia"), { given: "García", second: "Sánchez", rule })).toBe("Гарсия Санчес");
    expect(say(at(high, "italy"), { given: "Guido", second: ["Pietro", "di Pietro"], rule })).toBe("Гвидо ди Пьетро");
    const andalusian = (gender: Gender, given: string, second: [string, string]) =>
      say(at(early, "andalusi", gender), { given, second, rule });
    expect(andalusian("male", "Yusuf", ["Abd al-Rahman", "ibn Abd al-Rahman"])).toBe("Юсуф ибн Абд ар-Рахман");
    expect(andalusian("female", "Fatima", ["Yusuf", "bint Yusuf"])).toBe("Фатима бинт Юсуф");
    expect(say(at(early, "sephardi"), { given: "Samuel", second: ["Joseph", "ben Joseph"], rule })).toBe("Самуил бен Иосиф");
  });

  it("ремесло и прозвище — по роду носителя", () => {
    const rule = "descriptive";
    const trade = (gender: Gender, given: string) =>
      say(at(high, "france", gender), { given, second: ["le", "Boulanger"], rule });
    expect(trade("male", "Hugues")).toBe("Гуго Булочник");
    expect(trade("female", "Jeanne")).toBe("Жанна Булочница");
    const bald = (gender: Gender, given: string) =>
      say(at(early, "frankish", gender), { given, second: ["the", "Bald"], rule });
    expect(bald("male", "Charles")).toBe("Карл Лысый");
    expect(bald("female", "Judith")).toBe("Юдифь Лысая");
  });

  it("частица в фамилии сохраняет свою заглавную букву", () => {
    const italian = at("western_europe_20th_century", "IT");
    expect(surnamesOf(italian)).toContain("De Luca");
    expect(say(italian, { given: "Giovanni", second: "De Luca" })).toBe("Джованни Де Лука");
  });
});

describe("титулы", () => {
  const titled = (cell: ReturnType<typeof at>, title: string) =>
    say(cell, { ...secondsOf({ ...cell, given: [] })[0], title })?.split(" ")[0];

  it("слово, которое здесь значит другое, переведено по-своему", () => {
    const high = "western_europe_1100_1300";
    expect(titled(at(high, "france"), "Sir")).toBe("Мессир");
    expect(titled(at(high, "italy"), "Sir")).toBe("Мессер");
    expect(titled(at(high, "iberia"), "Sir")).toBe("Дон");
    expect(titled(at("western_europe_1300_1550", "france"), "Constable")).toBe("Коннетабль");
    expect(titled(at("western_europe_20th_century", "FR", "female"), "Constable")).toBe("Полицейская");
    expect(titled(at("western_europe_1300_1550", "italy"), "Burgher")).toBe("Горожанин");
  });

  it("существительное на «-ий» по роду не склоняется", () => {
    expect(titled(at("latin_america_1550_1800", "brazil", "female"), "Vigário")).toBe("Викарий");
  });

  it("местные переданы по звучанию, понятные переведены", () => {
    const century = "western_europe_20th_century";
    expect(titled(at(century, "FR"), "Monsieur")).toBe("Месье");
    expect(titled(at(century, "ES", "female"), "Doña")).toBe("Донья");
    expect(titled(at(century, "PT", "female"), "Dona")).toBe("Дона");
    expect(titled(at("latin_america_1550_1800", "spanish_america", "female"), "Mercader")).toBe("Купчиха");
    const early = "latin_america_1550_1800";
    expect(titled(at(early, "spanish_america"), "Encomendero")).toBe("Землевладелец");
    expect(titled(at(early, "spanish_america", "female"), "Encomendero")).toBe("Землевладелица");
    expect(titled(at("latin_america_1800_1900", "BR"), "Fazendeiro")).toBe("Плантатор");
    const newFrance = "north_america_1550_1800";
    expect(titled(at(newFrance, "new_france"), "Voyageur")).toBe("Путник");
    expect(titled(at(newFrance, "new_france", "female"), "Voyageur")).toBe("Путница");
  });
});

it("каждой культуре нужен только свой словарь", () => {
  for (const [language, cultures] of Object.entries(LANGUAGES)) {
    for (const cell of cellsOf(cultures)) {
      const { period, culture, gender } = cell;
      const parts = { gender, given: cell.given[0], second: ["x", "y"] as [string, string], cell: { period, culture } };
      expect(dictionariesFor({ origin: { period, culture }, parts })).toEqual(["realistic", language]);
    }
  }
});

it("невозможных сочетаний и дурных слов в словарях нет", () => {
  // Созвучие внутри обычного имени.
  const allowed =
    /^(?:(?:Альде|Фреде|Раде|Куне)гонда|Одебурга|Вебер|Вермандуа|Альмудена|Армандо|Арманд[ау]|Аманд[ао]|Бермудо|Бермуде[сш]|Эстебан|Эчебаррия|Эчеберрия|Гондра|Лапидо|Небель|Пердомо|Самудио|Эузебиу)$/;
  const words = [french, spanish, italian, portuguese, andalusi].flatMap((module) =>
    Object.values<Map<string, string> | Record<string, Map<string, string>>>(module).flatMap((one) =>
      one instanceof Map ? [one] : Object.values(one)
    )
  );
  expect(badWords(words, { romance: true }).filter((word) => !allowed.test(word))).toEqual([]);
});
