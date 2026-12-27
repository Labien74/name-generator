import { beforeAll, describe, expect, it } from "vitest";
import { generateNamesWithOrigin } from "../generateNames";
import { dictionaries, dictionariesFor, loadDictionary, russianName } from "../russian";
import * as arabic from "../russian/arabicWords";
import * as centralAsian from "../russian/centralAsianWords";
import * as hebrew from "../russian/hebrewWords";
import { titles } from "../russian/orientalTitles";
import * as persian from "../russian/persianWords";
import * as turkish from "../russian/turkishWords";
import { countriesByRegion } from "../datasets/countries";
import { surnameGender } from "../datasets/surnameGender";
import type { Gender, NameParts, RealisticPeriod } from "../types";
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

/**
 * Ближний Восток, Северная Африка и Средняя Азия, этап 6: арабские, персидские,
 * тюркские и ивритские имена.
 */
const LANGUAGES = {
  arabic: [
    ...["DZ", "BH", "EG", "IQ", "JO", "KW", "LB", "LY", "MA", "OM", "PS", "QA", "SA", "SD", "SY"],
    ...["TN", "AE", "YE", "mena", "algeria", "egypt", "iraq", "lebanon", "morocco", "oman"],
    ...["palestine", "hejaz", "syria", "tunisia", "yemen"],
  ],
  persian: ["IR", "iran"],
  turkish: ["TR", "ottoman", "seljuk"],
  hebrew: ["IL"],
  centralAsian: ["KZ", "KG", "TJ", "TM", "UZ", "SU", "steppe", "central_asia"],
} as const;
const WORDS = { arabic, persian, turkish, hebrew, centralAsian };
type Name = keyof typeof LANGUAGES;
const NAMES = Object.keys(LANGUAGES) as Name[];
const OWN: readonly string[] = Object.values(LANGUAGES).flat();
/** Греки Анатолии пишутся греческим словарём, как Византия. */
const CULTURES = [...OWN, "anatolia_greek"];

const NEIGHBOURS = (culture: string): string[] => {
  if (culture === "central_asia") return ["persian", "arabic"];
  if ((LANGUAGES.centralAsian as readonly string[]).includes(culture)) return ["russian"];
  return (LANGUAGES.arabic as readonly string[]).includes(culture) ? [] : ["arabic"];
};

const NOW = "mena_21st_century";
const OLD = "mena_600_1100";
const LATE = "mena_1300_1550";
const ASIA = "central_asia_21st_century";

beforeAll(() => Promise.all(dictionaries.map(loadDictionary)));

describe("русские формы полны", () => {
  it("открыты все культуры обоих регионов", () => {
    const all = [...countriesByRegion.mena, ...countriesByRegion.central_asia].flatMap(
      ({ cultures }) => cultures
    );
    // `SU` живёт только в сохранённых именах, строки у неё нет.
    expect([...CULTURES].sort()).toEqual([...new Set([...all, "SU"])].sort());
  });

  it.each(CULTURES)("%s", (culture) => {
    const cells = cellsOf([culture]);
    expect(cells.length).toBeGreaterThan(0);
    expect(gaps(cells)).toEqual([]);
  });

  it.each(
    (["mena", "central_asia"] as const).flatMap((region) =>
      countriesByRegion[region].map(({ id }) => [region, id] as const)
    )
  )("у выбранной страны кириллицей пишется каждое имя: %s, %s", (region, country) => {
    const place = { region, country };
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
});

describe("лишних записей нет", () => {
  it.each(NAMES)("%s", (name) => {
    const words = WORDS[name];
    const cells = cellsOf(LANGUAGES[name]);
    const latin = piecesOf(
      cells.flatMap((cell) => [
        ...cell.given,
        ...surnamesOf(cell),
        ...secondsOf(cell).map(({ second }) => [second].flat()[0]),
      ])
    );
    // `al-Qurtubiyya` собирается из `Qurtubi`, если мужской формы в пуле нет.
    for (const word of [...latin]) if (word.endsWith("iyya")) latin.add(word.slice(0, -3));
    expect(extra(words.given, latin)).toEqual([]);
    expect(extra(words.surnames, latin)).toEqual([]);
    const twice = [...words.surnames].filter(([word, one]) => words.given.get(word) === one);
    expect(twice).toEqual([]);
  });

  it("титулы", () => {
    expect(extra(titles, titlesOf(cellsOf(CULTURES)))).toEqual([]);
  });

  /** Без записи хоть одно имя должно измениться или пропасть. */
  it.each(NAMES)(
    "%s: соседские слова не повторены",
    (name) => {
      const uses = new Map<string, { cell: Parameters<typeof say>[0]; parts: Partial<NameParts> }[]>();
      const add = (latin: string, use: { cell: Parameters<typeof say>[0]; parts: Partial<NameParts> }) => {
        for (const piece of piecesOf([latin])) {
          for (const word of [piece, piece.replace(/iyya$/, "i"), piece.replace(/a$/, "")]) {
            uses.set(word, [...(uses.get(word) ?? []), use]);
          }
        }
      };
      const lends = OWN.filter((culture) => NEIGHBOURS(culture).includes(name));
      for (const cell of cellsOf([...LANGUAGES[name], ...lends])) {
        const seconds = secondsOf(cell);
        for (const given of new Set(cell.given)) add(given, { cell, parts: { ...seconds[0], given } });
        for (const parts of seconds) add([parts.second].flat()[0], { cell, parts });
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

const name = (
  period: RealisticPeriod,
  culture: string,
  given: string,
  second: NameParts["second"],
  gender: Gender = "male",
  rule?: NameParts["rule"]
) => say(at(period, culture, gender), { given, second, rule });

describe("арабское имя собирается по правилам", () => {
  it.each([
    ["Abd al-Rahman", "Абд ар-Рахман"],
    ["Abd al-Malik", "Абд аль-Малик"],
    ["Qutb al-Din", "Кутб ад-Дин"],
    ["Umm Salama", "Умм Салама"],
    ["Abu Bakr", "Абу Бакр"],
    ["Zine El Abidine", "Зин аль-Абидин"],
    ["Salah ad-Din", "Салах ад-Дин"],
  ])("%s — %s", (latin, russian) => {
    const cell = cellsOf(OWN).find(({ given }) => given.includes(latin))!;
    expect(say(cell, { ...secondsOf(cell)[0], given: latin })).toMatch(new RegExp(`^${russian} `));
  });

  it("артикль сливается с первой согласной, но не с «дж»", () => {
    const last = (culture: string, second: string) => {
      const cell = cellsOf([culture]).find((one) => surnamesOf(one).includes(second));
      return cell && say(cell, { second })!.split(" ").at(-1);
    };
    expect(last("central_asia", "al-Samarqandi")).toBe("ас-Самарканди");
    expect(last("central_asia", "al-Tirmidhi")).toBe("ат-Тирмизи");
    expect(last("central_asia", "al-Zamakhshari")).toBe("аз-Замахшари");
    expect(last("central_asia", "al-Shashi")).toBe("аш-Шаши");
    expect(last("central_asia", "al-Shashiyya")).toBe("аш-Шашия");
    for (const cell of cellsOf(CULTURES)) {
      for (const parts of secondsOf(cell)) {
        const word = say(cell, parts)!;
        expect(word).not.toMatch(/аль-(?:[ТРЗСШН]|Д(?!ж))/);
        expect(word).not.toMatch(/ад-Дж/);
      }
    }
  });

  it("сын и дочь: ибн, бинт, бин, улы и кызы", () => {
    const rule = "patronymic";
    expect(name(OLD, "syria", "Umar", ["Ahmad", "ibn Ahmad"], "male", rule)).toBe("Умар ибн Ахмад");
    const [woman] = cellsOf(["syria"]).filter(({ gender }) => gender === "female");
    expect(say(woman, { given: woman.given[0], second: ["Ahmad", "bint Ahmad"], rule })).toMatch(
      / бинт Ахмад$/
    );
    const heard = (culture: string, gender: Gender, ending: RegExp) =>
      cellsOf([culture])
        .filter((cell) => cell.gender === gender)
        .flatMap((cell) => secondsOf(cell).filter((one) => one.rule === rule).map((one) => say(cell, one)!))
        .filter((one) => !ending.test(one));
    expect(heard("SA", "male", / бин /)).toEqual([]);
    expect(heard("SA", "female", / бинт /)).toEqual([]);
    expect(heard("steppe", "male", /улы$/)).toEqual([]);
    expect(heard("steppe", "female", /кызы$/)).toEqual([]);
  });
});

describe("написание привязано к культуре", () => {
  it.each([
    [NOW, "TR", "Mehmet", "Yilmaz", "Мехмет Йылмаз"],
    [NOW, "TR", "Gokhan", "Çelik", "Гёкхан Челик"],
    [NOW, "IR", "Hossein", "Rezaei", "Хосейн Резаи"],
    [NOW, "IL", "Yitzhak", "Cohen", "Ицхак Коэн"],
    [NOW, "IL", "Moshe", "Friedman", "Моше Фридман"],
    [ASIA, "KZ", "Dauren", "Suleimenov", "Даурен Сулейменов"],
    [ASIA, "KG", "Aibek", "Jeenbekov", "Айбек Жээнбеков"],
    [ASIA, "TM", "Gurbanguly", "Berdiyew", "Гурбангулы Бердыев"],
    [ASIA, "TJ", "Khurshed", "Rahmonzoda", "Хуршед Рахмонзода"],
    [ASIA, "KZ", "Dmitry", "Shevchenko", "Дмитрий Шевченко"],
  ] as const)("%s, %s: %s %s", (period, culture, given, second, expected) => {
    expect(name(period, culture, given, second)).toBe(expected);
  });

  it("одно имя у каждого народа своё", () => {
    const one = (culture: string, given: string) => {
      const cell = cellsOf([culture]).find((c) => c.given.includes(given))!;
      return say(cell, { ...secondsOf(cell)[0], given })!.split(" ")[0];
    };
    expect(one("TR", "Hatice")).toBe("Хатидже");
    expect(one("syria", "Khadija")).toBe("Хадиджа");
    expect(one("steppe", "Zaynab")).toBe("Зейнаб");
    expect(one("anatolia_greek", "Theodora")).toBe("Феодора");
  });
});

describe("женская форма", () => {
  const CIS = LANGUAGES.centralAsian;
  const masculine = /(?:[оеё]в|[иы]н|[сц]кий|ый|ой|ич)$/;

  it.each([
    ["KZ", "Akhmetova", "Ахметова"],
    ["UZ", "Karimova", "Каримова"],
    ["TM", "Berdiyewa", "Бердыева"],
    ["TM", "Myradowa", "Мырадова"],
  ])("%s: %s — %s", (culture, latin, expected) => {
    const cell = cellsOf([culture]).find(
      (one) => one.gender === "female" && surnamesOf(one).includes(latin)
    )!;
    expect(say(cell, { second: latin })!.split(" ").at(-1)).toBe(expected);
  });

  it("мужского окончания у женской фамилии нет, и наоборот", () => {
    const wrong = new Set<string>();
    for (const cell of cellsOf(CIS)) {
      for (const { second } of secondsOf(cell)) {
        if (typeof second !== "string") continue;
        // Фамилия другого пола в ячейке — ошибка данных: русское окончание идёт за носителем.
        const sex = surnameGender(cell.culture, second);
        if (sex !== cell.gender) continue;
        const word = say(cell, { second })!;
        if (sex === "female" && masculine.test(word)) wrong.add(`${second} → ${word}`);
        if (sex === "male" && /(?:[оеё]ва|ина|ская)$/.test(word)) wrong.add(`${second} → ${word}`);
      }
    }
    expect([...wrong]).toEqual([]);
  });
});

it("титулы: понятным словом и по роду", () => {
  const titled = (period: RealisticPeriod, culture: string, title: string, gender: Gender = "male") => {
    const cell = at(period, culture, gender);
    const [second] = secondsOf({ ...cell, given: [] });
    const plain = say(cell, second)!;
    return say(cell, { ...second, title })?.slice(0, -plain.length - 1);
  };
  expect(titled(LATE, "ottoman", "Beylerbey")).toBe("Бейлербей");
  expect(titled(LATE, "egypt", "Sultana", "female")).toBe("Султанша");
  expect(titled(OLD, "iraq", "Vizier")).toBe("Визирь");
  expect(titled(OLD, "iraq", "Poet", "female")).toBe("Поэтесса");
  expect(titled(OLD, "syria", "Governor")).toBe("Наместник");
  expect(titled(ASIA, "KZ", "Deputy")).toBe("Депутат");
  expect(titled(ASIA, "KZ", "Teacher", "female")).toBe("Учительница");
  expect(titled("mena_1100_1300", "anatolia_greek", "Basileus")).toBe("Император");
  // «Муфтий» и «Бий» — существительные: по роду, как «Учёный», они не меняются.
  expect(titled(OLD, "iraq", "Mufti", "female")).toBe("Муфтий");
  expect(titled(ASIA, "KZ", "Biy", "female")).toBe("Бий");
  expect(titled(OLD, "iraq", "Scholar", "female")).toBe("Учёная");
});

it("каждой культуре нужны только свои словари", () => {
  for (const [language, cultures] of [...Object.entries(LANGUAGES), ["greek", ["anatolia_greek"]] as const]) {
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
        ...(language === "greek" ? [] : NEIGHBOURS(culture)),
      ]);
    }
  }
});

it("невозможных сочетаний и дурных слов нет ни в словарях, ни в собранных формах", () => {
  const built = new Map<string, string>();
  for (const cell of cellsOf(CULTURES)) {
    const seconds = secondsOf(cell);
    for (const second of seconds) for (const word of say(cell, second)!.split(" ")) built.set(word, word);
    for (const given of cell.given) {
      for (const word of say(cell, { ...seconds[0], given })!.split(" ")) built.set(word, word);
    }
  }
  const words = Object.values(WORDS).flatMap((module) => Object.values<Map<string, string>>(module));
  // Настоящие имена и фамилии, в которых дурное созвучие только на письме.
  const allowed = new RegExp(
    "^(?:(?:аль|ад|ас)-)?(?:Абдель-Кебир|(?:Да|Лут|Нас)[фр]алла|Фаллах|Хамм?уда|Мандах|Мебарек|Небиха|" +
      "Сануси|Амуди|Антеби|Дасуки|Джебали|Махмуди|Масмуди|Мебарки|Мисрати|Тебиб|Верфалли|Эдебали|" +
      "Амандурды|Еркебулан|Кебек|Нусрат|Одилджон|Кенжебаев|Кенжебек|Серкебаев|Энебай|Эстебес|Зебинисо|Нусратулло|Махмудов|Мудир)[ая]?$"
  );
  // «Кыз», «шы» и «хы» тюркские языки по-русски так и пишут: «Мактыбек», «Шынгыс».
  const found = new Set(badWords([...words, titles, built]));
  const turkic = (word: string) =>
    badWords([new Map([["", word.replace(/([гкхжшч])ы/gi, "$1и")]])]).length === 0;
  expect([...found].filter((word) => !turkic(word) && !allowed.test(word))).toEqual([]);
});
