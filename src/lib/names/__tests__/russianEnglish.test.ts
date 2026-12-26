import { beforeAll, describe, expect, it } from "vitest";
import { generateNamesWithOrigin } from "../generateNames";
import { dictionariesFor, dictionaries, loadDictionary, russianCoverage, russianName } from "../russian";
import * as english from "../russian/englishWords";
import { epithets, medievalTitles, titles } from "../russian/realisticWords";
import { epithets as fantasyEpithets, titles as fantasyTitles } from "../russian/fantasyBynames";
import { genitive } from "../russian/compose";
import { realisticDataset } from "../datasets/realistic";
import { realisticSurnamesByCulture } from "../datasets/realisticSurnames";
import { realisticEpithets } from "../datasets/realisticTitlesAndEpithets";
import type { Gender } from "../types";
import {
  at,
  badWords,
  bynameWords,
  cellsOf,
  extra,
  gaps,
  GENDERS,
  openCultures,
  PERIODS,
  RUSSIAN,
  say,
  secondsOf,
  surnamesOf,
  titlesOf,
  type Cell,
} from "./russianCells";

/**
 * Английские и ирландские имена кириллицей, этап 2. Перебирается всё, что движок
 * может выдать этим культурам, а не выборка: редкое слово прогон пропустил бы.
 */
const CULTURES = ["GB", "IE", "US", "canada_en", "england", "anglo_saxon", "gaelic", "british_america"];

beforeAll(() => Promise.all((["realistic", "english"] as const).map(loadDictionary)));

const cells = cellsOf(CULTURES);

describe("русские формы полны", () => {
  it.each(CULTURES)("%s", (culture) => {
    const own = cells.filter((cell) => cell.culture === culture);
    expect(own.length).toBeGreaterThan(0);
    expect(gaps(own)).toEqual([]);
  });

  it.each([
    ["western_europe", "britain"],
    ["western_europe", "ireland"],
    ["north_america", "united_states"],
    ["north_america", "canada_english"],
  ] as const)("у выбранной страны кириллицей пишется каждое имя: %s, %s", (region, country) => {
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

  it("лишних записей в словарях нет", () => {
    const used = {
      given: new Set(cells.flatMap(({ given }) => given)),
      surnames: new Set(cells.flatMap(surnamesOf)),
    };
    const { places } = bynameWords(cells);
    // Титулы и прозвища общие для всех языков, поэтому и ищутся у всех.
    const open = cellsOf(openCultures);
    const descriptive = new Set([
      ...realisticEpithets.map((text) => text.replace("the ", "")),
      ...bynameWords(open).descriptive,
    ]);
    expect(extra(english.given, used.given)).toEqual([]);
    expect(extra(english.surnames, used.surnames)).toEqual([]);
    expect(extra(english.places, places)).toEqual([]);
    expect(extra(epithets, descriptive)).toEqual([]);
    for (const [culture, own] of Object.entries(english.givenByCulture)) {
      const here = new Set(cells.filter((c) => c.culture === culture).flatMap((c) => c.given));
      expect(extra(own, here), culture).toEqual([]);
      const same = [...own].filter(([word, russian]) => english.given.get(word) === russian);
      expect(same, culture).toEqual([]);
    }
    const reachable = titlesOf(open);
    expect(extra(titles, reachable)).toEqual([]);
    expect(extra(medievalTitles, reachable)).toEqual([]);
    // Фамилия, которая пишется как такое же имя, второй раз не записана.
    const twice = [...english.surnames].filter(([word, russian]) => english.given.get(word) === russian);
    expect(twice).toEqual([]);
  });
});

describe("два письма не смешиваются", () => {
  it("любой регион: имя либо целиком русское, либо его нет", () => {
    let russian = 0;
    let latin = 0;
    for (const region of ["western_europe", "north_america", undefined] as const) {
      for (const made of generateNamesWithOrigin({
        setting: "realistic",
        region,
        gender: "any",
        count: 1000,
        includeTitle: true,
        includeNickname: true,
      })) {
        const name = russianName(made);
        if (name === undefined) latin++;
        else {
          russian++;
          expect(name, made.name).toMatch(RUSSIAN);
        }
      }
    }
    expect(russian).toBeGreaterThan(0);
    expect(latin).toBeGreaterThan(0);
  });

  const london = at("western_europe_20th_century", "GB");

  it("фамилия соседа без русской формы оставляет латинским всё имя", () => {
    expect(say(london, { given: "James", second: "Smith" })).toBe("Джеймс Смит");
    // В Западной Европе открыты все: чужую фамилию даёт Польша.
    const polish = realisticSurnamesByCulture.eastern_europe.PL;
    const known = new Set(openCultures.flatMap((culture) => surnamesOf({ ...london, culture })));
    const foreign = polish.filter((surname) => !known.has(surname));
    expect(foreign.length).toBeGreaterThan(0);
    for (const second of foreign) expect(say(london, { given: "James", second })).toBeUndefined();
  });

  it("фамилия соседа с русской формой пишется по-соседски", () => {
    expect(surnamesOf(london)).not.toContain("O'Donoghue");
    expect(say(london, { given: "James", second: "O'Donoghue" })).toBe("Джеймс О'Донохью");
  });

  it("имя без культуры остаётся латинским", () => {
    for (const period of PERIODS) {
      for (const gender of GENDERS) {
        for (const { name, culture } of realisticDataset[period][gender]) {
          if (culture) continue;
          const parts = { gender, given: name, second: "Smith", cell: { period } };
          expect(russianName({ origin: { period }, parts })).toBeUndefined();
        }
      }
    }
  });

  it("незнакомое слово и испорченная запись тоже", () => {
    expect(say(london, { given: "Xyzzy" })).toBeUndefined();
    expect(say(london, { second: "Xyzzy" })).toBeUndefined();
    expect(say(london, { title: "Xyzzy" })).toBeUndefined();
    expect(say(london, { nickname: "the Xyzzy" })).toBeUndefined();
    const origin = { period: london.period, culture: "GB" };
    for (const broken of [
      { origin },
      { origin, parts: 7 },
      { origin, parts: { given: "James" } },
      { origin, parts: { given: "James", second: 5, cell: 5 } },
      { origin, parts: { given: "James", second: "Smith", cell: { period: "toString", culture: "GB" } } },
      { origin, parts: { given: "James", second: "Smith", cell: { period: london.period, culture: "constructor" } } },
      { origin, parts: { given: "James", second: ["of", "York"], rule: "surname", cell: origin } },
    ]) {
      expect(() => dictionariesFor(broken as never)).not.toThrow();
      expect(russianName(broken as never)).toBeUndefined();
    }
  });
});

describe("написание привязано к культуре", () => {
  it.each([
    ["Louis", "north_america_20th_century", "US", "Луис"],
    ["Louis", "western_europe_20th_century", "GB", "Луи"],
    ["Brian", "western_europe_20th_century", "IE", "Брайан"],
    ["Brian", "western_europe_600_1100", "gaelic", "Бриан"],
    ["Niall", "western_europe_20th_century", "IE", "Найл"],
    ["Niall", "western_europe_600_1100", "gaelic", "Ниалл"],
    ["Cuthbert", "western_europe_600_1100", "anglo_saxon", "Кутберт"],
    ["Cuthbert", "western_europe_1300_1550", "england", "Катберт"],
  ] as const)("%s, %s, %s", (given, period, culture, russian) => {
    const cell = at(period, culture);
    expect(say(cell, { ...secondsOf(cell as Cell)[0], given })?.split(" ")[0]).toBe(russian);
  });

  it("и к полу, когда одно слово — два разных имени", () => {
    const cell = (gender: Gender) => at("north_america_20th_century", "US", gender);
    expect(say(cell("male"), { given: "Jan", second: "Smith" })).toBe("Ян Смит");
    expect(say(cell("female"), { given: "Jan", second: "Smith" })).toBe("Джэн Смит");
  });
});

describe("второй элемент", () => {
  const england = (gender: Gender) => at("western_europe_1100_1300", "england", gender);

  it.each([
    [["William", "son of William"], ["William", "daughter of William"], "сын Уильяма", "дочь Уильяма"],
    [["Hugh", "son of Hugh"], ["Hugh", "daughter of Hugh"], "сын Хью", "дочь Хью"],
    [["Alan", "fitz Alan"], ["Alan", "fitz Alan"], "Фиц-Алан", "Фиц-Алан"],
  ] as const)("отчество %s", (son, daughter, male, female) => {
    const rule = "patronymic";
    expect(say(england("male"), { given: "John", second: son, rule })).toBe(`Джон ${male}`);
    expect(say(england("female"), { given: "Alice", second: daughter, rule })).toBe(`Элис ${female}`);
  });

  it("гэльское отчество с частицей", () => {
    const gaelic = (gender: Gender) => at("western_europe_1100_1300", "gaelic", gender);
    const rule = "patronymic";
    expect(say(gaelic("male"), { given: "Cormac", second: ["Brian", "mac Brian"], rule })).toBe("Кормак мак Бриан");
    expect(say(gaelic("female"), { given: "Mór", second: ["Brian", "ingen Brian"], rule })).toBe("Мора инген Бриан");
    expect(say(gaelic("male"), { given: "Cormac", second: ["Brian", "ua Brian"], rule })).toBe("Кормак уа Бриан");
  });

  it("место и ремесло", () => {
    expect(say(england("male"), { given: "John", second: ["of", "York"], rule: "toponymic" })).toBe("Джон из Йорка");
    expect(say(england("male"), { given: "John", second: ["the", "Miller"], rule: "descriptive" })).toBe("Джон Мельник");
    expect(say(england("female"), { given: "Alice", second: ["the", "Miller"], rule: "descriptive" })).toBe("Элис Мельничиха");
    const ireland = at("western_europe_1100_1300", "IE");
    expect(say(ireland, { given: "John", second: ["de", "Burgh"], rule: "toponymic" })).toBe("Джон де Бург");
  });

  it.each([
    ["Уильям", "Уильяма"],
    ["Матвей", "Матвея"],
    ["Игорь", "Игоря"],
    ["Никола", "Николы"],
    ["Лука", "Луки"],
    ["Илия", "Илии"],
    ["Хью", "Хью"],
    ["Одо", "Одо"],
    ["Джеффри", "Джеффри"],
  ])("родительный падеж: %s — %s", (name, of) => expect(genitive(name)).toBe(of));
});

describe("титулы и прозвища", () => {
  const late = (gender: Gender) => at("western_europe_1800_1900", "GB", gender);

  it("согласованы с носителем", () => {
    const parts = { second: "Smith", nickname: "the Wise" };
    expect(say(late("male"), { ...parts, given: "John", title: "Innkeeper" })).toBe("Трактирщик Джон Смит Мудрый");
    expect(say(late("female"), { ...parts, given: "Alice", title: "Innkeeper" })).toBe("Трактирщица Элис Смит Мудрая");
    expect(say(late("female"), { given: "Alice", second: "Smith", nickname: "the Lionheart" })).toBe("Элис Смит Львиное Сердце");
  });

  it("слово, сменившее смысл, переведено по веку", () => {
    const squire = { given: "John", title: "Squire" };
    expect(say(at("western_europe_1300_1550", "england"), { ...squire, second: "Smith" })).toBe("Оруженосец Джон Смит");
    expect(say(late("male"), { ...squire, second: "Smith" })).toBe("Сквайр Джон Смит");
  });

  it("у прозвища есть женская форма", () => {
    for (const [word, russian] of epithets) {
      if (word === "Lionheart") continue;
      expect(russian, word).toMatch(/\/|(?:ый|ий|ой)$/);
    }
  });

  it("с фэнтези расходятся только намеренно", () => {
    const differ = [...titles].filter(([word, russian]) => {
      const fantasy = fantasyTitles.get(word);
      return fantasy !== undefined && fantasy !== russian;
    });
    // У рас эти слова значат другое: вождь орков, рудокоп гномов, старейшина полуросликов.
    expect(differ.map(([word]) => word).sort()).toEqual(["Alderman", "Chieftain", "Prospector", "Squire"]);
  });

  it("прозвище в фэнтези и в реализме переведено одинаково", () => {
    const differ = [...epithets].filter(([word, russian]) => {
      const fantasy = fantasyEpithets.get(word);
      return fantasy !== undefined && fantasy !== russian;
    });
    expect(differ).toEqual([]);
  });
});

describe("загрузка", () => {
  const parts = { gender: "male", given: "John", second: "Smith" } as const;

  it("каждому имени нужен только свой словарь", () => {
    const period = "north_america_20th_century";
    const realistic = (culture: string) =>
      dictionariesFor({ origin: { period, culture }, parts: { ...parts, cell: { period, culture } } });
    expect(realistic("US")).toEqual(["realistic", "english"]);
    // Франкоканадец с соседской фамилией: нужны оба словаря.
    expect(realistic("canada_fr")).toEqual(["realistic", "french", "english"]);
    expect(realistic("algonquian")).toEqual([]);
    expect(dictionariesFor({ origin: { race: "elvish" }, parts })).toEqual(["fantasy"]);
    expect(dictionariesFor({ origin: { race: "human_north" }, parts })).toEqual([]);
    expect(dictionariesFor({ origin: { race: "elvish" } })).toEqual([]);
    expect(dictionariesFor({})).toEqual([]);
  });

  it("настройкам экрана — тоже только свои", () => {
    const english = ["realistic", "english"];
    expect(russianCoverage({ race: "any" })).toEqual({ names: "all", dictionaries: ["fantasy"] });
    // Юг фэнтези — Италия, Испания, Португалия и Византия, и больше ничьи словари.
    const south = russianCoverage({ race: "human_south" });
    expect(south.names).toBe("all");
    expect([...south.dictionaries].sort()).toEqual(["greek", "italian", "portuguese", "realistic", "spanish"]);
    const all = russianCoverage({});
    expect(all.names).toBe("some");
    expect([...all.dictionaries].sort()).toEqual(dictionaries.filter((one) => one !== "fantasy").sort());
    expect(russianCoverage({ region: "north_america" })).toEqual({
      names: "some",
      dictionaries: [...english, "french"],
    });
    expect(russianCoverage({ region: "subsaharan_africa" })).toEqual({ names: "none", dictionaries: [] });
    const country = (id: string) => russianCoverage({ region: "western_europe", country: id }).names;
    expect(["britain", "ireland", "germany"].map(country)).toEqual(["all", "all", "all"]);
    expect(russianCoverage({ region: "eastern_europe", country: "poland" })).toEqual({
      names: "all",
      dictionaries: ["realistic", "polish", "german"],
    });
  });
});

it("невозможных сочетаний и дурных слов в словаре нет", () => {
  // Созвучие внутри обычного имени: «Манус», «Ахерн», «Уэссекса».
  const allowed = /^(?:Аманда|Лохланн|Манус|Макманус|Хильдебурга|Бебинн|Ахерн|Вебер|Уэссекса)$/;
  const words = badWords([
    english.given,
    english.surnames,
    english.places,
    ...Object.values(english.givenByCulture),
  ]);
  expect(words.filter((word) => !allowed.test(word))).toEqual([]);
});
