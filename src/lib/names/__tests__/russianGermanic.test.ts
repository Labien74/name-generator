import { beforeAll, describe, expect, it } from "vitest";
import { generateNamesWithOrigin } from "../generateNames";
import { dictionaries, dictionariesFor, hasRussianSpelling, loadDictionary, russianCoverage, russianName } from "../russian";
import * as dutch from "../russian/dutchWords";
import * as finnish from "../russian/finnishWords";
import * as german from "../russian/germanWords";
import * as icelandic from "../russian/icelandicWords";
import * as maltese from "../russian/malteseWords";
import * as nordic from "../russian/nordicWords";
import { compoundBynames } from "../russian/realisticWords";
import { countriesByRegion } from "../datasets/countries";
import { fantasyHumanRegisters } from "../datasets/fantasyHumanRegisters";
import { realisticBynames } from "../datasets/realisticBynames";
import { realisticDataset } from "../datasets/realistic";
import type { Gender, NameParts } from "../types";
import {
  at,
  badWords,
  bynameWords,
  cellsOf,
  extra,
  gaps,
  openCultures,
  PERIODS,
  piecesOf,
  RUSSIAN,
  say,
  secondsOf,
  surnamesOf,
  titlesOf,
} from "./russianCells";

/**
 * Немецкий, нидерландский, скандинавские, финский и мальтийский, этап 4.
 * Вместе с Севером открываются люди фэнтези с севера: это те же ячейки.
 */
const LANGUAGES = {
  german: ["DE", "german", "AT", "CH", "LU"],
  dutch: ["NL", "BE"],
  nordic: ["DK", "denmark", "NO", "norway", "SE", "sweden"],
  icelandic: ["IS", "iceland"],
  finnish: ["FI", "finland"],
  maltese: ["MT"],
} as const;
const CULTURES = Object.values(LANGUAGES).flat();

/** Где говорят на нескольких языках, слово ищется по очереди, свой первым. */
const NEIGHBOURS: Record<string, string[]> = {
  CH: ["french", "italian"],
  LU: ["french"],
  BE: ["french"],
  MT: ["english", "italian"],
};

const COUNTRIES = [
  ...["germany", "austria", "switzerland", "belgium", "netherlands", "luxembourg", "malta"].map(
    (id) => ["western_europe", id] as const
  ),
  ...["denmark", "norway", "sweden", "iceland", "finland"].map(
    (id) => ["northern_europe", id] as const
  ),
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
});

/**
 * Без выбранной страны движок даёт человеку и соседскую фамилию — в том числе из
 * пула страны, где самим жителям её собирают правила: у исландцев XIX века.
 */
it("соседская фамилия пишется кириллицей из любого открытого пула", () => {
  const bad = new Set<string>();
  for (const period of PERIODS) {
    const cells = cellsOf(openCultures).filter((cell) => cell.period === period);
    const receiver = cells.find(({ culture }) => !realisticBynames[period]?.[culture]);
    if (!receiver) continue;
    for (const culture of openCultures) {
      for (const second of surnamesOf({ period, culture })) {
        const name = say(receiver, { given: receiver.given[0], second });
        if (!name || !RUSSIAN.test(name)) bad.add(`${period}, ${culture}: ${second} → ${name}`);
      }
    }
  }
  expect([...bad]).toEqual([]);
});

it("страны, где кириллица есть целиком", () => {
  const full = Object.entries(countriesByRegion).flatMap(([region, countries]) =>
    countries
      .filter(({ cultures }) => cultures.every(hasRussianSpelling))
      .map(({ id }) => `${region} ${id}`)
  );
  // Три региона открыты целиком, в Северной Америке — без коренных народов.
  const regions = ["western_europe", "northern_europe", "latin_america"] as const;
  expect(full.sort()).toEqual(
    [
      ...regions.flatMap((region) => countriesByRegion[region].map(({ id }) => `${region} ${id}`)),
      ...["united_states", "canada_english", "canada_french"].map((id) => `north_america ${id}`),
    ].sort()
  );
});

describe("люди севера в фэнтези", () => {
  it("кириллицей пишется каждое имя", () => {
    expect(russianCoverage({ race: "human_north" }).names).toBe("all");
    for (const made of generateNamesWithOrigin({
      setting: "fantasy",
      culture: "human_north",
      gender: "any",
      count: 1000,
      includeTitle: true,
      includeNickname: true,
    })) {
      expect(russianName(made), made.name).toMatch(RUSSIAN);
    }
  });

  it("все их культуры открыты, и словарей хватает", () => {
    const { periods } = fantasyHumanRegisters.human_north;
    const cultures = new Set(
      periods.flatMap((period) =>
        (["male", "female", "neutral"] as const).flatMap((gender) =>
          realisticDataset[period][gender].map(({ culture }) => culture)
        )
      )
    );
    expect([...cultures].filter((one) => !(CULTURES as readonly string[]).includes(one ?? ""))).toEqual([]);
    const { dictionaries } = russianCoverage({ race: "human_north" });
    expect([...dictionaries].sort()).toEqual(["finnish", "icelandic", "nordic", "realistic"]);
  });

  it("югу не хватает Византии", () => {
    expect(russianCoverage({ race: "human_south" })).toEqual({ names: "none", dictionaries: [] });
    for (const made of generateNamesWithOrigin({
      setting: "fantasy",
      culture: "human_south",
      gender: "any",
      count: 100,
    })) {
      expect(dictionariesFor(made)).toEqual([]);
      expect(russianName(made)).toBeUndefined();
    }
  });
});

describe("лишних записей нет", () => {
  it.each([
    ["german", german],
    ["dutch", dutch],
    ["nordic", nordic],
    ["icelandic", icelandic],
    ["finnish", finnish],
    ["maltese", maltese],
  ] as const)("%s", (name, words) => {
    const cells = cellsOf(LANGUAGES[name]);
    const { places, descriptive } = bynameWords(cells);
    const given = piecesOf(cells.flatMap((cell) => cell.given));
    const forms = cells
      .flatMap((cell) => secondsOf(cell).map(({ second }) => second))
      .filter((second): second is string => typeof second === "string");
    const surnames = piecesOf([...cells.flatMap(surnamesOf), ...forms]);
    expect(extra(words.given, given)).toEqual([]);
    expect(extra(words.surnames, surnames)).toEqual([]);
    const twice = [...words.surnames].filter(([word, russian]) => words.given.get(word) === russian);
    expect(twice).toEqual([]);
    expect(extra(words.titles, titlesOf(cells))).toEqual([]);
    if ("places" in words) expect(extra(words.places, places)).toEqual([]);
    if ("trades" in words) expect(extra(words.trades, descriptive)).toEqual([]);
    if ("fathers" in words) {
      const fathers = new Set([...surnames].map((one) => one.replace(/(?:son|dóttir|poika|tytär)$/, "")));
      expect(extra(words.fathers, fathers)).toEqual([]);
    }
    if ("givenByCulture" in words) {
      for (const [culture, own] of Object.entries(words.givenByCulture)) {
        const here = piecesOf(cellsOf([culture]).flatMap((cell) => cell.given));
        expect(extra(own, here), culture).toEqual([]);
        expect([...own].filter(([word, russian]) => words.given.get(word) === russian)).toEqual([]);
      }
    }
  });

  it("две формы записаны, только когда нужны обе", () => {
    const wordsOf = (cultures: string[]) => {
      const cells = cellsOf(cultures);
      const strings = cells.flatMap((cell) => secondsOf(cell).map(({ second }) => second));
      return piecesOf([
        ...cells.flatMap((cell) => [...cell.given, ...surnamesOf(cell)]),
        ...strings.filter((second): second is string => typeof second === "string"),
      ]);
    };
    for (const [words, left, right] of [
      [nordic, ["DK", "denmark"], ["NO", "norway", "SE", "sweden"]],
      [icelandic, ["iceland"], ["IS"]],
    ] as const) {
      const [first, second] = [wordsOf([...left]), wordsOf([...right])];
      for (const [word, russian] of [...words.given, ...words.surnames]) {
        const [one, other] = russian.split("|");
        if (!other) continue;
        expect(first.has(word) && second.has(word), word).toBe(true);
        expect(one).not.toBe(other);
      }
    }
  });
});

describe("написание привязано к культуре", () => {
  const name = (
    period: Parameters<typeof at>[0],
    culture: string,
    given: string,
    second: string,
    gender: Gender = "male"
  ) => say(at(period, culture, gender), { given, second });

  it.each([
    ["DE", "Heinrich", "Schneider", "Генрих Шнайдер"],
    ["AT", "Johann", "Huber", "Иоганн Хубер"],
    ["CH", "Jean-Pierre", "Favre", "Жан-Пьер Фавр"],
    ["CH", "Giovanni", "Müller", "Джованни Мюллер"],
    ["BE", "Jan", "Janssens", "Ян Янссенс"],
    ["BE", "Pierre", "Dubois", "Пьер Дюбуа"],
    ["NL", "Willem", "van der Meer", "Виллем ван дер Мер"],
    ["MT", "Michael", "Borg", "Майкл Борг"],
  ] as const)("%s: %s %s", (culture, given, second, russian) => {
    expect(name("western_europe_20th_century", culture, given, second)).toBe(russian);
  });

  it.each([
    ["DK", "Johan", "Olsen", "Йохан Ольсен"],
    ["NO", "Johan", "Olsen", "Юхан Ульсен"],
    ["SE", "Johan", "Andersson", "Юхан Андерссон"],
    ["IS", "Sigurður", "Jónsson", "Сигурдур Йонссон"],
    ["FI", "Väinö", "Mäkinen", "Вяйнё Мякинен"],
  ] as const)("%s: %s %s", (culture, given, second, russian) => {
    expect(name("northern_europe_20th_century", culture, given, second)).toBe(russian);
  });

  it("в сагах имена без современного «-ур»", () => {
    const saga = at("northern_europe_600_1100", "iceland");
    const son = { second: "Sigurðsson", rule: "patronymic" } as const;
    expect(say(saga, { given: "Sigurður", ...son })).toBe("Сигурд Сигурдссон");
    expect(say(saga, { given: "Egill", ...son })).toBe("Эгиль Сигурдссон");
  });
});

describe("второй элемент", () => {
  const early = "northern_europe_600_1100";
  const two = (
    cell: ReturnType<typeof at>,
    given: string,
    rule: NameParts["rule"],
    second: NameParts["second"]
  ) => say(cell, { given, rule, second });

  it("отчество", () => {
    const rule = "patronymic";
    expect(two(at(early, "norway"), "Harald", rule, ["Erik", "Eriksson"])).toBe("Харальд Эрикссон");
    expect(two(at(early, "denmark"), "Harald", rule, ["Erik", "Eriksøn"])).toBe("Харальд Эриксён");
    expect(two(at(early, "sweden", "female"), "Ingrid", rule, ["Erik", "Eriksdotter"])).toBe("Ингрид Эриксдоттер");
    const later = "northern_europe_1550_1800";
    expect(two(at(later, "DK"), "Jens", rule, ["Hans", "Hansen"])).toBe("Йенс Хансен");
    expect(two(at(later, "NO", "female"), "Anne", rule, ["Hans", "Hansdatter"])).toBe("Анне Хансдаттер");
    const dutchman = at("western_europe_1100_1300", "NL");
    expect(two(dutchman, "Dirk", rule, ["Willem", "Willemszoon"])).toBe("Дирк Виллемсзон");
    expect(two(at(later, "IS", "female"), "Guðrún", rule, "Jónsdóttir")).toBe("Гудрун Йонсдоттир");
    expect(two(at(later, "FI"), "Matti", rule, "Heikinpoika")).toBe("Матти Хейкинпойка");
  });

  it("на стыке отчества нет трёх одинаковых букв", () => {
    const joined = cellsOf([...LANGUAGES.nordic, ...LANGUAGES.icelandic, ...LANGUAGES.dutch]).flatMap(
      (cell) =>
        secondsOf(cell)
          .filter(({ rule }) => rule === "patronymic")
          .map((second) => say(cell, second)!)
    );
    expect(joined.length).toBeGreaterThan(0);
    expect([...new Set(joined.filter((one) => /(.)\1\1/i.test(one)))]).toEqual([]);
  });

  it("место: частица по звучанию, на Севере — «из»", () => {
    const rule = "toponymic";
    const high = "western_europe_1100_1300";
    expect(two(at(high, "german"), "Heinrich", rule, ["von", "Nassau"])).toBe("Генрих фон Нассау");
    expect(two(at(high, "NL"), "Willem", rule, ["van", "Holland"])).toBe("Виллем ван Холланд");
    expect(two(at(early, "sweden"), "Erik", rule, ["of", "Uppsala"])).toBe("Эрик из Уппсалы");
    expect(two(at(early, "iceland"), "Egill", rule, ["of", "Borg"])).toBe("Эгиль из Борга");
  });

  it("ремесло и прозвище — по роду носителя", () => {
    const rule = "descriptive";
    const high = "western_europe_1100_1300";
    expect(two(at(high, "german"), "Heinrich", rule, ["der", "Weber"])).toBe("Генрих Ткач");
    expect(two(at(early, "norway"), "Erik", rule, ["the", "Red"])).toBe("Эрик Рыжий");
    expect(two(at(early, "norway", "female"), "Ragnhild", rule, ["the", "Red"])).toBe("Рагнхильд Рыжая");
  });

  it("составное прозвище — одним прилагательным или фразой", () => {
    const rule = "compound";
    const dane = (gender: Gender, given: string, second: [string, string]) =>
      two(at(early, "denmark", gender), given, rule, second);
    expect(dane("male", "Harald", ["Blue", "tooth"])).toBe("Харальд Синезубый");
    expect(dane("male", "Erik", ["Blood", "axe"])).toBe("Эрик Кровавая Секира");
    expect(dane("male", "Harald", ["Grey", "cloak"])).toBe("Харальд Серый Плащ");
    expect(dane("female", "Ragnhild", ["Red", "hair"])).toBe("Рагнхильд Рыжеволосая");
    expect(dane("male", "Harald", ["Fair", "hair"])).toBe("Харальд Прекрасноволосый");
  });

  it("ни одно составное прозвище не звучит дурно", () => {
    const found = cellsOf(["denmark"]).flatMap((cell) =>
      secondsOf(cell)
        .filter(({ rule }) => rule === "compound")
        .flatMap((second) => say(cell, second)!.split(" ").slice(1))
    );
    expect(found.length).toBeGreaterThan(0);
    expect(badWords([new Map(found.map((word) => [word, word]))])).toEqual([]);
  });

  it("лишних частей составного прозвища нет", () => {
    const pairs = cellsOf(CULTURES).flatMap((cell) =>
      secondsOf(cell).filter(({ rule }) => rule === "compound").map(({ second }) => second as [string, string])
    );
    const { stems, heads, whole } = compoundBynames;
    expect(extra(stems, new Set(pairs.map(([stem]) => stem)))).toEqual([]);
    expect(extra(heads, new Set(pairs.map(([, head]) => head)))).toEqual([]);
    expect(extra(whole, new Set(pairs.map((pair) => pair.join(" "))))).toEqual([]);
  });
});

it("титулы: понятные переведены, местные — по звучанию", () => {
  const titled = (cell: ReturnType<typeof at>, title: string) =>
    say(cell, { ...secondsOf({ ...cell, given: [] })[0], title })?.split(" ")[0];
  const early = "northern_europe_600_1100";
  expect(titled(at(early, "norway"), "Konge")).toBe("Конунг");
  expect(titled(at(early, "norway"), "Jarl")).toBe("Ярл");
  expect(titled(at(early, "iceland"), "Goði")).toBe("Годи");
  const century = "western_europe_20th_century";
  expect(titled(at(century, "DE"), "Herr")).toBe("Герр");
  expect(titled(at(century, "BE"), "Monsieur")).toBe("Месье");
  expect(titled(at("western_europe_1100_1300", "german"), "Sir")).toBe("Рыцарь");
  // Французский у Бельгии и Швейцарии второй: общие титулы он не меняет.
  expect(titled(at("western_europe_1300_1550", "CH"), "Provost")).toBe("Провост");
});

it("каждой культуре нужны только свои словари", () => {
  for (const [language, cultures] of Object.entries(LANGUAGES)) {
    for (const { period, culture, gender, given } of cellsOf(cultures)) {
      const second: [string, string] = ["x", "y"];
      const parts = { gender, given: given[0], second, cell: { period, culture } };
      expect(dictionariesFor({ origin: { period, culture }, parts })).toEqual([
        "realistic",
        language,
        ...(NEIGHBOURS[culture] ?? []),
      ]);
    }
  }
});

it("невозможных сочетаний и дурных слов в словарях нет", () => {
  const allowed =
    /^(?:Аманда|Хатебурга|Вебер|Магдебург|Мерзебург|Адрианус|Фебе|Германус|Хиллегонда|Бонебаккер|Гестеранус|Вермандере|Эгеберг|Подебуск|Биркебейнер|Рунеберг|Дебаттиста|Монтебелло|Констебль)$/;
  const words = [german, dutch, nordic, icelandic, finnish, maltese].flatMap((module) =>
    Object.values<Map<string, string> | Record<string, Map<string, string>>>(module).flatMap((one) =>
      one instanceof Map ? [one] : Object.values(one)
    )
  );
  expect(badWords(words, { romance: true }).filter((word) => !allowed.test(word))).toEqual([]);
});
