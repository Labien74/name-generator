import { beforeAll, describe, expect, it } from "vitest";
import { countriesByRegion } from "../datasets/countries";
import { wadeGiles } from "../datasets/wadeGiles";
import { generateNamesWithOrigin } from "../generateNames";
import { dictionaries, dictionariesFor, loadDictionary, russianCoverage, russianName } from "../russian";
import { palladius } from "../russian/chinese";
import { titles as chineseTitles } from "../russian/chineseTitles";
import * as chinese from "../russian/chineseWords";
import * as indian from "../russian/indianWords";
import { titles as indianTitles } from "../russian/indianTitles";
import { exceptions as japaneseExceptions } from "../russian/japanese";
import { titles as japaneseTitles } from "../russian/japaneseTitles";
import * as taiwanese from "../russian/taiwaneseWords";
import type { Gender, NameParts } from "../types";
import {
  at,
  badWords,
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

/** Южная и Восточная Азия, этап 7: индийские, китайские, тайваньские и японские имена. */
const MUSLIM = ["indian", "arabic", "persian"];
const LANGUAGES: Record<string, string[]> = {
  IN: [...MUSLIM, "english", "portuguese"],
  india: [...MUSLIM, "english"],
  PK: MUSLIM,
  BD: MUSLIM,
  indus_muslim: MUSLIM,
  bengal_muslim: MUSLIM,
  NP: ["indian"],
  nepal: ["indian"],
  bengal_hindu: ["indian"],
  indus_hindu: ["indian"],
  JP: ["japanese"],
  japan: ["japanese"],
  CN: ["chinese"],
  china: ["chinese"],
  TW: ["taiwanese"],
  taiwan: ["taiwanese"],
};
const CULTURES = Object.keys(LANGUAGES);
const speaking = (name: string) => CULTURES.filter((culture) => LANGUAGES[culture][0] === name);
const REGIONS = ["india", "japan", "china"] as const;

beforeAll(() => Promise.all(dictionaries.map(loadDictionary)));

describe("русские формы полны", () => {
  it("открыты все культуры трёх регионов", () => {
    const all = REGIONS.flatMap((region) => countriesByRegion[region]).flatMap((one) => one.cultures);
    expect([...CULTURES].sort()).toEqual([...new Set(all)].sort());
  });

  it.each(CULTURES)("%s", (culture) => {
    const cells = cellsOf([culture]);
    expect(cells.length).toBeGreaterThan(0);
    expect(gaps(cells)).toEqual([]);
  });

  it.each(
    REGIONS.flatMap((region) => countriesByRegion[region].map(({ id }) => [region, id] as const))
  )("у выбранной страны кириллицей пишется каждое имя: %s, %s", (region, country) => {
    const place = { region, country };
    expect(russianCoverage(place).names).toBe("all");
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
  });

  it("без страны фамилия соседа пишется по-соседски", () => {
    for (const region of REGIONS) {
      for (const made of generateNamesWithOrigin({
        setting: "realistic",
        region,
        gender: "any",
        count: 1500,
      })) {
        expect(russianName(made), made.name).toMatch(RUSSIAN);
      }
    }
  });
});

describe("лишних записей нет", () => {
  const latinOf = (cultures: string[]) => {
    const cells = cellsOf(cultures);
    return piecesOf(cells.flatMap((cell) => [...cell.given, ...surnamesOf(cell)]));
  };

  it.each([
    ["indian", indian],
    ["taiwanese", taiwanese],
  ])("%s", (name, words) => {
    const latin = latinOf(speaking(name));
    expect(extra(words.given, latin)).toEqual([]);
    expect(extra(words.surnames, latin)).toEqual([]);
  });

  it("индийская фамилия, совпавшая с именем, не записана дважды", () => {
    const { given, surnames } = indian;
    expect([...surnames].filter(([word, one]) => given.get(word) === one)).toEqual([]);
  });

  it("исключения из китайского и японского правила", () => {
    const names = (cultures: string[]) =>
      new Set(cellsOf(cultures).flatMap((cell) => [...cell.given, ...surnamesOf(cell)]));
    expect(extra(chinese.exceptions, names(speaking("chinese")))).toEqual([]);
    expect([...chinese.exceptions].filter(([word, one]) => palladius(word) === one)).toEqual([]);
    expect(extra(japaneseExceptions, names(speaking("japanese")))).toEqual([]);
  });

  it.each([
    ["indian", indianTitles],
    ["chinese", chineseTitles],
    ["japanese", japaneseTitles],
  ])("титулы: %s", (name, titles) => {
    const used = titlesOf(
      cellsOf(name === "chinese" ? [...speaking(name), ...speaking("taiwanese")] : speaking(name))
    );
    const everywhere = titlesOf(cellsOf(CULTURES));
    // Общие три списка делят, местные нужны только своему.
    const shared = new Set([...indianTitles.keys()].filter((one) => japaneseTitles.has(one)));
    expect([...titles.keys()].filter((one) => !(shared.has(one) ? everywhere : used).has(one))).toEqual([]);
  });

  /** Без записи хоть одно имя должно измениться или пропасть. */
  it("готовые арабские, персидские, английские и португальские слова не повторены", () => {
    const uses = new Map<string, { cell: Parameters<typeof say>[0]; parts: Partial<NameParts> }[]>();
    for (const cell of cellsOf(speaking("indian"))) {
      const seconds = secondsOf(cell);
      const add = (latin: string, parts: Partial<NameParts>) => {
        for (const piece of piecesOf([latin])) uses.set(piece, [...(uses.get(piece) ?? []), { cell, parts }]);
      };
      for (const given of new Set(cell.given)) add(given, { ...seconds[0], given });
      for (const parts of seconds) add(parts.second as string, parts);
    }
    const spare: string[] = [];
    for (const words of [indian.given, indian.surnames]) {
      for (const [word, one] of [...words]) {
        const own = uses.get(word) ?? [];
        const before = own.map(({ cell, parts }) => say(cell, parts));
        words.delete(word);
        if (own.every(({ cell, parts }, index) => say(cell, parts) === before[index])) spare.push(word);
        words.set(word, one);
      }
    }
    expect(spare).toEqual([]);
  }, 60_000);
});

/** Имя в том веке, где такая фамилия у этого народа есть. */
const name = (culture: string, given: string, second: string, more: Partial<NameParts> = {}) => {
  const cell = cellsOf([culture]).find((one) => surnamesOf(one).includes(second));
  expect(cell, second).toBeDefined();
  return say(at(cell!.period, culture, more.gender), { given, second, ...more });
};

describe("китайское имя", () => {
  it.each([
    ["CN", "Zedong", "Mao", "Мао Цзэдун"],
    ["CN", "Xiaoping", "Deng", "Дэн Сяопин"],
    ["CN", "Enlai", "Zhou", "Чжоу Эньлай"],
    ["CN", "Hui", "Hu", "Ху Хуэй"],
    ["CN", "Xiuying", "Xu", "Сюй Сюин"],
    ["CN", "Lina", "Lü", "Люй Лина"],
    ["CN", "Wei", "Wong", "Вонг Вэй"],
    ["TW", "Chih-ming", "Chang", "Чжан Чжимин"],
    ["TW", "Chi-ming", "Hsieh", "Се Цимин"],
  ])("%s: %s %s — %s, фамилия первой", (culture, given, second, expected) => {
    expect(name(culture, given, second)).toBe(expected);
  });

  it("слоги не сливаются: «н» перед гласной отделяет твёрдый знак", () => {
    expect(palladius("Dongan")).toBe("Дунъань");
    expect(palladius("Jingyuan")).toBe("Цзинъюань");
    expect(palladius("Faner")).toBe("Фаньэр");
  });

  it("не пиньинь не притворяется пиньинем", () => {
    for (const word of ["Wong", "Cheung", "Chiu", "Hitara", "Smith", "Kwok"]) {
      expect(palladius(word)).toBeUndefined();
    }
  });

  it("слога «хуй» нет нигде", () => {
    for (const cell of cellsOf(["CN", "china", "TW", "taiwan"])) {
      for (const given of cell.given) expect(say(cell, { ...secondsOf(cell)[0], given })).not.toMatch(/хуй/i);
      for (const parts of secondsOf(cell)) expect(say(cell, parts)).not.toMatch(/хуй/i);
    }
  });

  it("титул встаёт перед фамилией, прозвище — после имени", () => {
    const more = { title: "General", nickname: "the Brave" };
    expect(name("CN", "Wei", "Li", more)).toBe("Генерал Ли Вэй Храбрый");
    expect(name("CN", "Mei", "Li", { ...more, title: "Teacher", gender: "female" })).toBe(
      "Учительница Ли Мэй Храбрая"
    );
  });

  it("тайваньские имена, взятые из китайского списка, читаются так же", () => {
    const source = cellsOf(["china"]).flatMap(({ given }) => given);
    for (const word of new Set(cellsOf(["taiwan"]).flatMap(({ given }) => given))) {
      const readings = source.filter((one) => wadeGiles(one) === word).map(palladius);
      if (readings.length === 0) continue;
      // Имя, которое носят и сейчас, читается по-современному.
      const now = cellsOf(["TW"]).some(({ given }) => given.includes(word));
      if (!now) expect(readings, word).toContain(taiwanese.given.get(word));
    }
  });
});

describe("японское имя", () => {
  it.each([
    ["Shinji", "Chiba", "Синдзи Тиба"],
    ["Junichi", "Watanabe", "Дзюнъити Ватанабэ"],
    ["Keiichi", "Itō", "Кэйити Ито"],
    ["Kōichi", "Ōe", "Коити Оэ"],
    ["Daigo", "Saitō", "Дайго Сайто"],
    ["Yōko", "Honda", "Ёко Хонда"],
    ["Ryūji", "Nanbu", "Рюдзи Намбу"],
    ["Hideo", "Arai", "Хидэо Араи"],
    ["Motoie", "Sassa", "Мотоиэ Сасса"],
    ["Mai", "Inoue", "Маи Иноуэ"],
    ["Shin'ichi", "Hattori", "Синъити Хаттори"],
  ])("%s %s — %s", (given, second, expected) => {
    // Старые роды есть только до 1800 года, новые фамилии — только после.
    const old = cellsOf(["japan"]).some((cell) => surnamesOf(cell).includes(second));
    expect(name(old ? "japan" : "JP", given, second)).toBe(expected);
  });
});

describe("индийское имя", () => {
  it.each([
    ["IN", "Raj", "Chatterjee", "Радж Чаттерджи"],
    ["IN", "Lakshmi", "Iyer", "Лакшми Айер"],
    ["IN", "Karthikeyan", "Murthy", "Картикеян Мурти"],
    ["IN", "Rabindranath", "Mukherjee", "Рабиндранат Мукерджи"],
    ["IN", "Muhammad", "Khan", "Мухаммад Хан"],
    ["IN", "Thomas", "Fernandes", "Томас Фернандес"],
    ["PK", "Abdul Aziz", "Bhutto", "Абдул-Азиз Бхутто"],
    ["BD", "Fatema", "Chowdhury", "Фатима Чоудхури"],
    ["NP", "Man Bahadur", "Gurung", "Ман Бахадур Гурунг"],
  ])("%s: %s %s — %s", (culture, given, second, expected) => {
    expect(name(culture, given, second)).toBe(expected);
  });
});

it("титулы: понятным словом и по роду", () => {
  const titled = (culture: string, title: string, gender: Gender = "male", modern = false) => {
    const cell = cellsOf([culture]).find(
      (one) => one.gender === gender && /century|1800/.test(one.period) === modern
    )!;
    const [second] = secondsOf(cell);
    const plain = say(cell, second)!;
    return say(cell, { ...second, title })?.slice(0, -plain.length - 1);
  };
  expect(titled("india", "Maharaja")).toBe("Махараджа");
  expect(titled("india", "Governor", "female")).toBe("Наместница");
  expect(titled("IN", "Sepoy", "female", true)).toBe("Сипай");
  expect(titled("japan", "Samurai", "female")).toBe("Самурай");
  expect(titled("japan", "Shishi")).toBe("Патриот");
  expect(titled("japan", "Retainer", "female")).toBe("Приближённая");
  expect(titled("china", "Licentiate", "female")).toBe("Сюцай");
  expect(titled("china", "Commissioner", "female")).toBe("Уполномоченная");
  expect(titled("CN", "Taotai", "female", true)).toBe("Даотай");
});

it("каждой культуре нужны только свои словари", () => {
  for (const { period, culture, gender, given } of cellsOf(CULTURES)) {
    const second = surnamesOf({ period, culture })[0];
    const parts = { gender, given: given[0], second, cell: { period, culture } };
    expect(dictionariesFor({ origin: { period, culture }, parts })).toEqual([
      "realistic",
      ...LANGUAGES[culture],
    ]);
  }
});

it("невозможных сочетаний и дурных слов нет", () => {
  const built = new Map<string, string>();
  for (const cell of cellsOf(CULTURES)) {
    const seconds = secondsOf(cell);
    for (const second of seconds) for (const word of say(cell, second)!.split(" ")) built.set(word, word);
    for (const given of cell.given) {
      for (const word of say(cell, { ...seconds[0], given })!.split(" ")) built.set(word, word);
    }
  }
  // «Дунъань» и «Тяньань»: в китайских и японских слогах твёрдый и мягкий знак на месте.
  const words = new Map([...built].map(([word]) => [word, word.replace(/нъ|нь(?=[аэу])/g, "н")]));
  const found = badWords([words, indianTitles, chineseTitles, japaneseTitles], { romance: true });
  // Настоящие имена и фамилии, в которых дурное созвучие только на письме.
  const allowed = new RegExp(
    "^(?:Адрианус|Бхуиян|Баладеба|Бебе|Деб[а-я]+|Тхебе|Зебунниса|Джасрат|[НМ][ау]срат|Махмуда|Кумуд[а-я]+|" +
      "[А-Я]?[а-я]*[Мм]анда[а-я]+|Мандодари|Лохана|Суканья|Гондзабуро|Асукаи?|Хатисука|Масуката|" +
      "Ясука(?:гэ|дзу|цу)|[А-Я][а-я]+нуси)$"
  );
  expect([...new Set(found)].filter((word) => !allowed.test(word))).toEqual([]);
});
