import { beforeAll, describe, expect, it } from "vitest";
import { generateNamesWithOrigin } from "../generateNames";
import { dictionaries, dictionariesFor, loadDictionary, russianName } from "../russian";
import * as albanian from "../russian/albanianWords";
import * as bulgarian from "../russian/bulgarianWords";
import * as czech from "../russian/czechWords";
import * as greek from "../russian/greekWords";
import * as hungarian from "../russian/hungarianWords";
import * as lithuanian from "../russian/lithuanianWords";
import * as polish from "../russian/polishWords";
import * as romanian from "../russian/romanianWords";
import * as russian from "../russian/russianWords";
import * as southSlavic from "../russian/southSlavicWords";
import * as ukrainian from "../russian/ukrainianWords";
import { countriesByRegion } from "../datasets/countries";
import { fantasyHumanRegisters } from "../datasets/fantasyHumanRegisters";
import { surnameGender } from "../datasets/surnameGender";
import type { Gender, NameParts, RealisticPeriod } from "../types";
import {
  at,
  badWords,
  bynameWords,
  cellsOf,
  extra,
  gaps,
  piecesOf,
  RUSSIAN,
  say,
  secondsOf,
  surnamesOf,
  titlesOf,
} from "./russianCells";

/**
 * Восточная Европа, этап 5: славяне, венгры, румыны, греки с Византией, албанцы
 * и литовцы. С Византией открываются и люди фэнтези с юга.
 */
const LANGUAGES = {
  russian: ["RU", "rus"],
  ukrainian: ["UA"],
  bulgarian: ["BG"],
  southSlavic: ["RS", "serbia", "HR", "SI"],
  czech: ["CZ", "bohemia", "SK"],
  polish: ["PL", "poland"],
  hungarian: ["HU", "hungary"],
  romanian: ["RO"],
  greek: ["GR", "CY", "byzantium", "anatolia_greek"],
  albanian: ["AL", "albania"],
  lithuanian: ["LT"],
} as const;
const WORDS = {
  russian, ukrainian, bulgarian, southSlavic, czech, polish, hungarian, romanian, greek, albanian,
  lithuanian,
};
const CULTURES = Object.values(LANGUAGES).flat();

/** Где жили и соседи, слово ищется по очереди, свой язык первым. */
const NEIGHBOURS: Record<string, string[]> = {
  RU: ["german"], rus: ["german"],
  UA: ["polish", "russian"],
  HR: ["german"], SI: ["german"],
  CZ: ["german"], bohemia: ["german"],
  SK: ["hungarian", "german"],
  PL: ["german"], poland: ["german"],
  HU: ["german"], hungary: ["german"],
  RO: ["hungarian"],
  LT: ["polish", "german"],
};

/** Кому ещё, кроме своих культур, служит словарь. */
const LENDS = Object.fromEntries(
  Object.keys(LANGUAGES).map((name) => [
    name,
    Object.keys(NEIGHBOURS).filter((culture) => NEIGHBOURS[culture].includes(name)),
  ])
);

const MODERN = "eastern_europe_20th_century";
const VICTORIAN = "eastern_europe_1800_1900";
const EARLY = "eastern_europe_600_1100";
const HIGH = "eastern_europe_1100_1300";
const LATE = "eastern_europe_1300_1550";

beforeAll(() => Promise.all(dictionaries.map(loadDictionary)));

describe("русские формы полны", () => {
  it("открыты все культуры региона", () => {
    const all = new Set(countriesByRegion.eastern_europe.flatMap(({ cultures }) => cultures));
    // Греки Анатолии живут в другом регионе, а словарь у них греческий.
    expect([...CULTURES].sort()).toEqual([...all, "anatolia_greek"].sort());
  });

  it.each(CULTURES)("%s", (culture) => {
    const cells = cellsOf([culture]);
    expect(cells.length).toBeGreaterThan(0);
    expect(gaps(cells)).toEqual([]);
  });

  it.each(countriesByRegion.eastern_europe.map(({ id }) => id))(
    "у выбранной страны кириллицей пишется каждое имя: %s",
    (country) => {
      const place = { region: "eastern_europe", country } as const;
      for (const made of generateNamesWithOrigin({
        setting: "realistic",
        ...place,
        gender: "any",
        count: 400,
        includeTitle: true,
        includeNickname: true,
      })) {
        expect(russianName(made), made.name).toMatch(RUSSIAN);
      }
    }
  );
});

describe("люди юга в фэнтези", () => {
  it("кириллицей пишется каждое имя, с титулом и прозвищем", () => {
    for (const made of generateNamesWithOrigin({
      setting: "fantasy",
      culture: "human_south",
      gender: "any",
      count: 1500,
      includeTitle: true,
      includeNickname: true,
    })) {
      expect(russianName(made), made.name).toMatch(RUSSIAN);
    }
  });

  it("перебор: каждое имя, место, титул и прозвище", () => {
    const { periods, cultures } = fantasyHumanRegisters.human_south;
    const cells = cellsOf(cultures!).filter(({ period }) => periods.includes(period));
    expect(new Set(cells.map(({ culture }) => culture))).toContain("byzantium");
    expect(gaps(cells)).toEqual([]);
  });
});

describe("лишних записей нет", () => {
  const names = Object.keys(LANGUAGES) as (keyof typeof LANGUAGES)[];

  it.each(names)("%s", (name) => {
    const words = WORDS[name];
    const cells = cellsOf(LANGUAGES[name]);
    const seconds = cells.flatMap((cell) => secondsOf(cell).map(({ second }) => second));
    const surnames = piecesOf([
      ...cells.flatMap(surnamesOf),
      ...seconds.filter((second): second is string => typeof second === "string"),
    ]);
    const fathers = seconds.flatMap((second) => (typeof second === "string" ? [] : [second[0]]));
    expect(extra(words.given, piecesOf([...cells.flatMap(({ given }) => given), ...fathers]))).toEqual([]);
    expect(extra(words.surnames, surnames)).toEqual([]);
    const twice = [...words.surnames].filter(([word, one]) => words.given.get(word) === one);
    expect(twice).toEqual([]);
    expect(extra(words.titles, titlesOf(cells))).toEqual([]);
    expect(extra(words.places, bynameWords(cells).places)).toEqual([]);
  });

  /**
   * Слово, которое сосед по цепочке и так пишет, второй раз не заводится. Проверка
   * прямая: без записи хоть одно имя должно измениться или пропасть.
   */
  it.each(names)("%s: соседские слова не повторены", (name) => {
    const uses = cellsOf(CULTURES)
      .filter(({ culture }) => [...LANGUAGES[name], ...LENDS[name]].includes(culture))
      .flatMap((cell) => {
        const seconds = secondsOf(cell);
        return [
          ...cell.given.map((given) => ({ cell, latin: given, parts: { ...seconds[0], given } })),
          ...seconds.map((parts) => ({ cell, latin: [parts.second].flat()[0], parts })),
        ];
      });
    const spare: string[] = [];
    for (const words of [WORDS[name].given, WORDS[name].surnames]) {
      for (const [word, one] of [...words]) {
        // Женская форма собирается из мужской, поэтому ищем по началу слова.
        const own = uses.filter(({ latin }) => latin.includes(word.slice(0, 3)));
        const spelled = () => own.map(({ cell, parts }) => say(cell, parts)).join();
        const before = spelled();
        words.delete(word);
        if (spelled() === before) spare.push(word);
        words.set(word, one);
      }
    }
    expect(spare).toEqual([]);
  });

  it("две формы у греков — только когда слово есть и в Византии, и позже", () => {
    const wordsOf = (cultures: string[]) => {
      const cells = cellsOf(cultures);
      return piecesOf(cells.flatMap((cell) => [...cell.given, ...surnamesOf(cell)]));
    };
    const [old, modern] = [wordsOf(["byzantium"]), wordsOf(["GR", "CY"])];
    for (const [word, one] of [...greek.given, ...greek.surnames]) {
      const [left, right] = one.split("|");
      if (!right) continue;
      expect(old.has(word) && modern.has(word), word).toBe(true);
      expect(left).not.toBe(right);
    }
  });
});

describe("написание привязано к культуре", () => {
  const name = (
    period: RealisticPeriod,
    culture: string,
    given: string,
    second: string,
    gender: Gender = "male"
  ) => say(at(period, culture, gender), { given, second });

  it.each([
    ["RU", "Yury", "Solovyov", "Юрий Соловьёв"],
    ["UA", "Mykola", "Shevchenko", "Микола Шевченко"],
    ["BG", "Georgi", "Dimitrov", "Георги Димитров"],
    ["RS", "Đorđe", "Petrović", "Джордже Петрович"],
    ["CZ", "Jiří", "Dvořák", "Иржи Дворжак"],
    ["PL", "Lech", "Kowalski", "Лех Ковальский"],
    ["HU", "Sándor", "Nagy", "Шандор Надь"],
    ["RO", "Mircea", "Ionescu", "Мирча Йонеску"],
    ["GR", "Giorgos", "Papadopoulos", "Йоргос Пападопулос"],
    ["AL", "Enver", "Hoxha", "Энвер Ходжа"],
    ["LT", "Jonas", "Kazlauskas", "Йонас Казлаускас"],
  ] as const)("%s: %s %s", (culture, given, second, expected) => {
    expect(name(MODERN, culture, given, second)).toBe(expected);
  });

  it("одно и то же имя в Византии и в новой Греции", () => {
    expect(name(HIGH, "byzantium", "Alexios", "Komnenos")).toBe("Алексей Комнин");
    expect(name(HIGH, "byzantium", "Theodora", "Doukaina", "female")).toBe("Феодора Дукена");
    expect(name(MODERN, "GR", "Theodoros", "Angelopoulos")).toBe("Теодорос Ангелопулос");
    expect(name(HIGH, "byzantium", "Theodoros", "Laskaris")).toBe("Феодор Ласкарис");
  });

  it("община пишется по своему языку, а не по стране", () => {
    expect(name(VICTORIAN, "PL", "Heinrich", "Fischer")).toBe("Генрих Фишер");
    expect(name(VICTORIAN, "UA", "Józef", "Potocki")).toBe("Юзеф Потоцкий");
    expect(name(MODERN, "RO", "István", "Kovács")).toBe("Иштван Ковач");
  });
});

describe("женская форма", () => {
  const woman = (culture: string, second: string) => {
    const cell = cellsOf([culture]).find(
      (one) => one.gender === "female" && surnamesOf(one).includes(second)
    );
    return cell && say(cell, { second })?.split(" ").at(-1);
  };

  it.each([
    ["RU", "Shcherbakova", "Щербакова"],
    ["RU", "Zhukovskaya", "Жуковская"],
    ["UA", "Yavorska", "Яворская"],
    ["BG", "Dimitrova", "Димитрова"],
    ["CZ", "Nováková", "Новакова"],
    ["CZ", "Novotná", "Новотная"],
    ["CZ", "Kučerová", "Кучерова"],
    ["CZ", "Hlaváčková", "Главачкова"],
    ["CZ", "Vaňková", "Ванькова"],
    ["CZ", "Moravcová", "Моравцова"],
    ["SK", "Hudecová", "Гудецова"],
    ["PL", "Kowalska", "Ковальская"],
    ["GR", "Papadopoulou", "Пападопулу"],
    ["GR", "Papadaki", "Пападаки"],
    ["LT", "Kazlauskienė", "Казлаускене"],
    ["LT", "Kazlauskaitė", "Казлаускайте"],
    ["LT", "Stankevičiūtė", "Станкявичюте"],
  ])("%s: %s — %s", (culture, latin, expected) => {
    expect(woman(culture, latin)).toBe(expected);
  });

  /** Род берётся из данных: латинская форма женская — и русская не мужская. */
  it("мужского окончания у женской фамилии нет ни разу", () => {
    const wrong = new Set<string>();
    const masculine = /(?:[оеё]в|[иы]н|[сц]кий|ый|ой|ич|опулос|[иа]дис|акис|[аиу]с|юс)$/;
    for (const cell of cellsOf(CULTURES).filter(({ gender }) => gender === "female")) {
      for (const { second } of secondsOf(cell)) {
        if (typeof second !== "string" || surnameGender(cell.culture, second) !== "female") continue;
        const name = say(cell, { second })!;
        if (masculine.test(name)) wrong.add(`${cell.culture} ${second} → ${name}`);
      }
    }
    expect([...wrong]).toEqual([]);
  });

  it("и наоборот: мужчине не достаётся женская", () => {
    const wrong = new Set<string>();
    for (const cell of cellsOf(CULTURES).filter(({ gender }) => gender === "male")) {
      for (const { second } of secondsOf(cell)) {
        if (typeof second !== "string" || surnameGender(cell.culture, second) !== "male") continue;
        const name = say(cell, { second })!;
        if (/(?:[оеё]ва|ская|цкая|овна|евна|айте|опулу)$/.test(name)) wrong.add(`${second} → ${name}`);
      }
    }
    expect([...wrong]).toEqual([]);
  });
});

describe("второй элемент", () => {
  const two = (
    cell: ReturnType<typeof at>,
    given: string,
    rule: NameParts["rule"],
    second: NameParts["second"]
  ) => say(cell, { given, rule, second });

  it("отчество — по роду носителя", () => {
    const rule = "patronymic";
    expect(two(at(HIGH, "rus"), "Igor", rule, "Vladimirovich")).toBe("Игорь Владимирович");
    expect(two(at(HIGH, "rus", "female"), "Olga", rule, "Vladimirovna")).toBe("Ольга Владимировна");
    expect(two(at(HIGH, "hungary"), "István", rule, ["Árpád", "Árpád fia"])).toBe("Иштван сын Арпада");
    expect(two(at(HIGH, "hungary", "female"), "Margit", rule, ["Árpád", "Árpád leánya"])).toBe(
      "Маргит дочь Арпада"
    );
    expect(two(at(LATE, "RO"), "Vlad", rule, ["Mircea", "fiul lui Mircea"])).toBe("Влад сын Мирчи");
  });

  it("место — всегда «из» и в родительном падеже", () => {
    const rule = "toponymic";
    expect(two(at(LATE, "poland"), "Jan", rule, ["z", "Krakowa"])).toBe("Ян из Кракова");
    expect(two(at(HIGH, "bohemia"), "Václav", rule, ["z", "Prahy"])).toBe("Вацлав из Праги");
    expect(two(at(LATE, "RO"), "Vlad", rule, ["din", "Suceava"])).toBe("Влад из Сучавы");
  });

  it("прозвище — по роду носителя", () => {
    const rule = "descriptive";
    expect(two(at(HIGH, "rus"), "Igor", rule, ["the", "Wise"])).toBe("Игорь Мудрый");
    expect(two(at(HIGH, "rus", "female"), "Olga", rule, ["the", "Wise"])).toBe("Ольга Мудрая");
    expect(two(at(EARLY, "BG"), "Krum", rule, ["the", "Fearsome"])).toBe("Крум Страшный");
  });
});

it("титулы: понятным словом и по роду", () => {
  const titled = (cell: ReturnType<typeof at>, title: string) => {
    const [second] = secondsOf({ ...cell, given: [] });
    const plain = say(cell, second)!;
    return say(cell, { ...second, title })?.slice(0, -plain.length - 1);
  };
  expect(titled(at(HIGH, "byzantium"), "Basileus")).toBe("Император");
  expect(titled(at(EARLY, "byzantium"), "Strategos")).toBe("Стратиг");
  expect(titled(at(LATE, "serbia"), "Car")).toBe("Царь");
  expect(titled(at(LATE, "serbia"), "Vojvoda")).toBe("Воевода");
  expect(titled(at(VICTORIAN, "RU"), "Barin")).toBe("Барин");
  expect(titled(at(VICTORIAN, "RO"), "Boyar")).toBe("Боярин");
  expect(titled(at(VICTORIAN, "PL", "female"), "Pani")).toBe("Пани");
  expect(titled(at(LATE, "poland"), "Szlachcic")).toBe("Шляхтич");
  expect(titled(at(VICTORIAN, "UA"), "Szlachcic")).toBe("Шляхтич");
  expect(titled(at(VICTORIAN, "LT", "female"), "Szlachcianka")).toBe("Шляхтянка");
  // Один и тот же аббат у католиков и у православных.
  expect(titled(at(HIGH, "poland"), "Abbot")).toBe("Аббат");
  expect(titled(at(HIGH, "rus"), "Abbot")).toBe("Игумен");
  expect(titled(at(VICTORIAN, "BG", "female"), "Reverend")).toBe("Матушка");
  // Правитель у каждого свой: князь на Руси, царь в Болгарии, король в Польше.
  expect(titled(at(EARLY, "rus"), "King")).toBe("Князь");
  expect(titled(at(EARLY, "UA", "female"), "Queen")).toBe("Княгиня");
  expect(titled(at(EARLY, "BG"), "King")).toBe("Царь");
  expect(titled(at(EARLY, "poland"), "King")).toBe("Король");
  expect(titled(at(LATE, "poland"), "Constable")).toBe("Пристав");
});

it("каждой культуре нужны только свои словари", () => {
  for (const [language, cultures] of Object.entries(LANGUAGES)) {
    for (const { period, culture, gender, given } of cellsOf(cultures)) {
      const parts = {
        gender,
        given: given[0],
        second: ["x", "y"] as [string, string],
        cell: { period, culture },
      };
      expect(dictionariesFor({ origin: { period, culture }, parts })).toEqual([
        "realistic",
        language,
        ...(NEIGHBOURS[culture] ?? []),
      ]);
    }
  }
});

it("невозможных сочетаний и дурных слов нет ни в словарях, ни в собранных формах", () => {
  const built = new Map<string, string>();
  for (const cell of cellsOf(CULTURES)) {
    for (const second of secondsOf(cell)) {
      const word = say(cell, second)!.split(" ").at(-1)!;
      built.set(word, word);
    }
  }
  const words = Object.values(WORDS).flatMap((module) => Object.values<Map<string, string>>(module));
  // Настоящие имена и фамилии, в которых дурное созвучие только на письме.
  const allowed =
    /^(?:Дебелянова?|Мандулова?|Страхиня|Страхквас|Гонда|Гондова|Эржебет|Пердикарис|Армандо|Зенебиши|Мандельштам|Ольговна|Эжеба)$/;
  const found = new Set(badWords([...words, built], { romance: true }));
  expect([...found].filter((word) => !allowed.test(word))).toEqual([]);
});
