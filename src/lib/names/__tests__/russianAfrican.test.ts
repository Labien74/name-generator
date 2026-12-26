import { beforeAll, describe, expect, it } from "vitest";
import { countriesByRegion } from "../datasets/countries";
import { generateNamesWithOrigin } from "../generateNames";
import { dictionaries, dictionariesFor, loadDictionary, russianName } from "../russian";
import { titles as africanTitles } from "../russian/africanTitles";
import * as eastAfrican from "../russian/eastAfricanWords";
import * as ethiopian from "../russian/ethiopianWords";
import * as firstNations from "../russian/firstNationsWords";
import * as frenchAfrican from "../russian/frenchAfricanWords";
import * as southernAfrican from "../russian/southernAfricanWords";
import * as westAfrican from "../russian/westAfricanWords";
import type { Gender, NameParts, NamePiece } from "../types";
import {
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

/** Африка южнее Сахары, алгонкины и ирокезы, этап 8 — последний. */
const LANGUAGES: Record<string, string[]> = {
  SN: ["frenchAfrican", "french", "arabic"],
  CI: ["frenchAfrican", "french", "arabic"],
  CM: ["frenchAfrican", "french", "english"],
  CD: ["frenchAfrican", "french", "english"],
  GH: ["westAfrican", "english", "arabic"],
  NG: ["westAfrican", "english", "arabic"],
  KE: ["eastAfrican", "english", "arabic"],
  UG: ["eastAfrican", "english", "arabic"],
  ZA: ["southernAfrican", "english", "dutch"],
  ZW: ["southernAfrican", "english"],
  ET: ["ethiopian", "arabic", "english"],
  algonquian: ["firstNations"],
  iroquoian: ["firstNations"],
};
const CULTURES = Object.keys(LANGUAGES);
const NATIVE = ["algonquian", "iroquoian"];
const AFRICAN = CULTURES.filter((one) => !NATIVE.includes(one));
const WORDS = { frenchAfrican, westAfrican, eastAfrican, southernAfrican, ethiopian };
const NAMES = Object.keys(WORDS) as (keyof typeof WORDS)[];
const speaking = (name: string) => CULTURES.filter((culture) => LANGUAGES[culture][0] === name);

beforeAll(() => Promise.all(dictionaries.map(loadDictionary)));

describe("русские формы полны", () => {
  it("открыты все страны Африки", () => {
    const all = countriesByRegion.subsaharan_africa.flatMap(({ cultures }) => cultures);
    expect([...AFRICAN].sort()).toEqual([...new Set(all)].sort());
  });

  it.each(CULTURES)("%s", (culture) => {
    const cells = cellsOf([culture]);
    expect(cells.length).toBeGreaterThan(0);
    expect(gaps(cells)).toEqual([]);
  });

  it("без страны фамилия соседа пишется по-соседски", () => {
    for (const region of ["subsaharan_africa", "north_america"] as const) {
      for (const made of generateNamesWithOrigin({
        setting: "realistic",
        region,
        gender: "any",
        count: 3000,
      })) {
        expect(russianName(made), made.name).toMatch(RUSSIAN);
      }
    }
  });
});

describe("лишних записей нет", () => {
  it.each(NAMES)("%s", (name) => {
    const { given, surnames } = WORDS[name];
    const cells = cellsOf(speaking(name));
    const latin = piecesOf(cells.flatMap((cell) => [...cell.given, ...surnamesOf(cell)]));
    expect(extra(given, latin)).toEqual([]);
    expect(extra(surnames, latin)).toEqual([]);
    expect([...surnames].filter(([word, one]) => given.get(word) === one)).toEqual([]);
  });

  it("алгонкины и ирокезы", () => {
    const cells = cellsOf(NATIVE);
    expect(extra(firstNations.given, new Set(cells.flatMap(({ given }) => given)))).toEqual([]);
    expect(extra(firstNations.places, bynameWords(cells).places)).toEqual([]);
    expect(extra(firstNations.titles, titlesOf(cells))).toEqual([]);
  });

  it("титулы", () => {
    expect(extra(africanTitles, titlesOf(cellsOf(AFRICAN)))).toEqual([]);
  });

  /** Без записи хоть одно имя должно измениться или пропасть. */
  it.each(NAMES)(
    "%s: готовые слова соседей не повторены",
    (name) => {
      type Use = { cell: Parameters<typeof say>[0]; parts: Partial<NameParts> };
      const uses = new Map<string, Use[]>();
      const add = (latin: string, use: Use) => {
        for (const piece of piecesOf([latin])) uses.set(piece, [...(uses.get(piece) ?? []), use]);
      };
      for (const cell of cellsOf(speaking(name))) {
        const seconds = secondsOf(cell);
        for (const given of new Set(cell.given)) add(given, { cell, parts: { ...seconds[0], given } });
        for (const parts of seconds) add(parts.second as string, { cell, parts });
      }
      const spare: string[] = [];
      for (const words of [WORDS[name].given, WORDS[name].surnames]) {
        for (const [word, one] of [...words]) {
          const own = uses.get(word) ?? [];
          const before = own.map(({ cell, parts }) => say(cell, parts));
          words.delete(word);
          if (own.every(({ cell, parts }, index) => say(cell, parts) === before[index])) spare.push(word);
          words.set(word, one);
        }
      }
      expect(spare).toEqual([]);
    },
    60_000
  );
});

/** Имя в том веке, где такая фамилия у этого народа есть. */
const name = (culture: string, given: string, second: string, more: Partial<NameParts> = {}) => {
  const cell = cellsOf([culture]).find(
    (one) => surnamesOf(one).includes(second) && one.gender === (more.gender ?? "male")
  );
  expect(cell, second).toBeDefined();
  return say(cell!, { given, second, ...more });
};

describe("написание привязано к стране", () => {
  it.each([
    ["SN", "Mamadou", "Diouf", "Мамаду Диуф"],
    ["SN", "Ousmane", "Sembene", "Усман Сембен"],
    ["SN", "Leopold", "Senghor", "Леопольд Сенгор"],
    ["SN", "Cheikh", "Diop", "Шейх Диоп"],
    ["CI", "Alassane", "Ouattara", "Алассан Уаттара"],
    ["CI", "Didier", "Drogba", "Дидье Дрогба"],
    ["CI", "Felix", "Houphouet-Boigny", "Феликс Уфуэ-Буаньи"],
    ["CM", "Roger", "Milla", "Роже Милла"],
    ["CD", "Patrice", "Lumumba", "Патрис Лумумба"],
    ["CD", "Felix", "Tshisekedi", "Феликс Чисекеди"],
    ["GH", "Kwame", "Nkrumah", "Кваме Нкрума"],
    ["GH", "Kofi", "Annan", "Кофи Аннан"],
    ["NG", "Abubakar", "Achebe", "Абубакар Ачебе"],
    ["NG", "Chimamanda", "Buhari", "Чимаманда Бухари"],
    ["KE", "Eliud", "Kenyatta", "Элиуд Кениата"],
    ["UG", "Yoweri", "Museveni", "Йовери Мусевени"],
    ["ZA", "Nelson", "Mandela", "Нельсон Мандела"],
    ["ZA", "Thabo", "Mbeki", "Табо Мбеки"],
    ["ZA", "Kgalema", "Buthelezi", "Кгалема Бутелези"],
    ["ZA", "Jan", "van der Merwe", "Ян ван дер Мерве"],
    ["ZW", "Welshman", "Ncube", "Уэлшман Нкубе"],
    ["ZW", "Emmanuel", "Mnangagwa", "Эммануэль Мнангагва"],
    ["ET", "Haile", "Selassie", "Хайле Селассие"],
    ["ET", "Abebe", "Bikila", "Абебе Бикила"],
    ["ET", "Kenenisa", "Bekele", "Кенениса Бекеле"],
    ["ET", "Sahle-Work", "Zewde", "Сахле-Ворк Зевде"],
  ])("%s: %s %s — %s", (culture, given, second, expected) => {
    expect(name(culture, given, second)).toBe(expected);
  });

  it("одно имя в разных странах своё", () => {
    const one = (culture: string, given: string) => {
      const cell = cellsOf([culture]).find((c) => c.given.includes(given))!;
      return say(cell, { ...secondsOf(cell)[0], given })!.split(" ")[0];
    };
    expect([one("CM", "Charles"), one("NG", "Charles")]).toEqual(["Шарль", "Чарльз"]);
    expect([one("CD", "Daniel"), one("KE", "Daniel")]).toEqual(["Даниэль", "Дэниел"]);
    expect([one("ET", "Michael"), one("UG", "Michael")]).toEqual(["Микаэль", "Майкл"]);
    // Местная форма мусульманского имени арабской не подменяется.
    expect([one("SN", "Ousmane"), one("NG", "Usman"), one("GH", "Osman")]).toEqual(["Усман", "Усман", "Осман"]);
  });
});

describe("алгонкины и ирокезы", () => {
  const who = (culture: string, given: string, people: string, more: Partial<NameParts> = {}) => {
    const cell = cellsOf([culture]).find((one) => one.given.includes(given))!;
    const second: NamePiece = ["of the", people];
    return say(cell, { given, second, rule: "toponymic", ...more });
  };
  it.each([
    ["algonquian", "Tecumseh", "Shawnee", "Текумсе из Шауни"],
    ["algonquian", "Pontiac", "Odawa", "Понтиак из Оттава"],
    ["algonquian", "Pocahontas", "Powhatan", "Покахонтас из Поухатанов"],
    ["iroquoian", "Hiawatha", "Mohawk", "Гайавата из Мохоков"],
    ["iroquoian", "Sequoyah", "Cherokee", "Секвойя из Чероки"],
    ["iroquoian", "Cornplanter", "Seneca", "Сажающий Кукурузу из Сенека"],
  ])("%s: %s of the %s — %s", (culture, given, people, expected) => {
    expect(who(culture, given, people)).toBe(expected);
  });
});

it("титулы: понятным словом и по роду", () => {
  const titled = (culture: string, title: string, gender: Gender = "male") => {
    const cell = cellsOf([culture]).find((one) => one.gender === gender && titlesOf([one]).has(title));
    expect(cell, `${culture} ${title}`).toBeDefined();
    const [second] = secondsOf(cell!);
    const plain = say(cell!, second)!;
    return say(cell!, { ...second, title })?.slice(0, -plain.length - 1);
  };
  expect(titled("NG", "Chief", "female")).toBe("Вождь");
  expect(titled("NG", "Oba")).toBe("Король");
  expect(titled("SN", "Honourable", "female")).toBe("Достопочтенная");
  expect(titled("SN", "Marabout", "female")).toBe("Марабут");
  expect(titled("ZA", "Nurse")).toBe("Медбрат");
  expect(titled("ZA", "Nurse", "female")).toBe("Медсестра");
  expect(titled("ET", "Dejazmach")).toBe("Дэджазмач");
  expect(titled("ET", "Paramount Chief", "female")).toBe("Верховный Вождь");
  expect(titled("GH", "Queen Mother", "female")).toBe("Королева-Мать");
  expect(titled("iroquoian", "Faithkeeper", "female")).toBe("Хранительница Веры");
  expect(titled("algonquian", "Sachem", "female")).toBe("Сахем");
});

it("каждой культуре нужны только свои словари", () => {
  for (const { period, culture, gender, given } of cellsOf(CULTURES)) {
    const second = surnamesOf({ period, culture })[0] ?? (["of the", "Cree"] as [string, string]);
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
  const found = badWords([built, africanTitles, firstNations.titles], { romance: true });
  // Настоящие имена и фамилии, в которых дурное созвучие только на письме.
  const allowed = new RegExp(
    "^(?:Мандела|Аманда|Чимаманда|Манданда|Каманда|Диоманде|Нзиманде|Мандей|Коммандант|Ричмонд|" +
      "Мударики|Муденда|Мудива|Асрат|Стефанус|Стебель|Эльзебет|Чебет|Кебеней|Мутеби|Радебе|Ндебеле|Мкебиси|" +
      "Нонкеба|Нанебавеква|Небий|Зебидер|Мезгебу|Йекебер|Эмебет|Йешиэмебет|Ахеби|Ачебе|Агбеби|Аде[а-я]+|" +
      "Кебе|Кебеде|Кебедеч|Абеб[аеу][а-я]*|Дебе[бл][а-я]+|Гебейеху|Гебиса|Т(?:ибе|хе)бе|Атеба)$"
  );
  expect([...new Set(found)].filter((word) => !allowed.test(word))).toEqual([]);
  // Слова, которые по-русски читаются не как имя, а как насмешка или вопрос.
  const words = "Сиси Сиса Ссали Чума Череп Умер Тебе Кого Они Так Сова Яд Боли Дури Чото Чо Коза Молоко Пути Оба Около Обо Ту Сок Пис Осени Гора Кура Мама".split(" ");
  expect(words.filter((word) => built.has(word))).toEqual([]);
});
