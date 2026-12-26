import { beforeAll, describe, expect, it } from "vitest";
import { generateNamesWithOrigin, titlesFor } from "../generateNames";
import {
  dictionariesFor,
  hasRussianSpelling,
  loadDictionary,
  russianCoverage,
  russianName,
} from "../russian";
import * as english from "../russian/englishWords";
import { epithets, medievalTitles, titles } from "../russian/realisticWords";
import { epithets as fantasyEpithets, titles as fantasyTitles } from "../russian/fantasyBynames";
import { genitive } from "../russian/compose";
import { countriesByRegion } from "../datasets/countries";
import { realisticBynames } from "../datasets/realisticBynames";
import { realisticDataset, realisticPeriodMeta } from "../datasets/realistic";
import { realisticPeriodSurnames } from "../datasets/realisticPeriodSurnames";
import { realisticSurnamesByCulture } from "../datasets/realisticSurnames";
import { realisticEpithets } from "../datasets/realisticTitlesAndEpithets";
import { patronymicOf } from "../compose";
import type { Gender, NameParts, NamePiece, RealisticPeriod } from "../types";

/**
 * Английские и ирландские имена кириллицей, этап 2. Перебирается всё, что движок
 * может выдать этим культурам, а не выборка: редкое слово прогон пропустил бы.
 */
const CULTURES = ["GB", "IE", "US", "canada_en", "england", "anglo_saxon", "gaelic", "british_america"];
const GENDERS: Gender[] = ["male", "female", "neutral"];
const PERIODS = Object.keys(realisticDataset) as RealisticPeriod[];

beforeAll(() => Promise.all((["realistic", "english"] as const).map(loadDictionary)));

interface Cell {
  period: RealisticPeriod;
  culture: string;
  gender: Gender;
  given: string[];
}
const cells: Cell[] = PERIODS.flatMap((period) =>
  CULTURES.flatMap((culture) =>
    GENDERS.map((gender) => ({
      period,
      culture,
      gender,
      given: realisticDataset[period][gender]
        .filter((entry) => entry.culture === culture)
        .map(({ name }) => name),
    }))
  )
).filter(({ given }) => given.length > 0);

const surnamesOf = ({ period, culture }: Pick<Cell, "period" | "culture">): string[] =>
  (realisticPeriodSurnames[period] ??
    realisticSurnamesByCulture[realisticPeriodMeta[period].region])[culture] ?? [];

type Second = Pick<NameParts, "second" | "rule">;
/** Все вторые элементы ячейки: по правилам, а без них — фамилии. */
function secondsOf({ period, culture, gender }: Cell): Second[] {
  const rules = realisticBynames[period]?.[culture];
  if (!rules) return surnamesOf({ period, culture }).map((second) => ({ second }));
  return rules.flatMap((rule): Second[] => {
    if (rule.kind === "toponymic" || rule.kind === "descriptive") {
      const words = rule.kind === "toponymic" ? rule.places : rule.epithets;
      return words.map((word) => ({ rule: rule.kind, second: [rule.particle, word] }));
    }
    if (rule.kind !== "patronymic") throw new Error(`Unexpected rule ${rule.kind}`);
    return realisticDataset[period].male
      .filter((entry) => entry.culture === culture)
      .map(({ name }) => ({
        rule: rule.kind,
        second: [name, patronymicOf(name, gender === "female" ? rule.female : rule.male)],
      }));
  });
}

const PARTICLES = "из|де|сын|дочь|мак|уа|инген";
const WORD = "(?:О')?[А-ЯЁ][а-яё]*(?:-[А-ЯЁ][а-яё]*)*";
const RUSSIAN = new RegExp(`^${WORD}(?: (?:(?:${PARTICLES}) )?${WORD})*$`);

function say(
  { period, culture, gender }: Pick<Cell, "period" | "culture" | "gender">,
  parts: Partial<NameParts>
) {
  const known = realisticDataset[period].male.find((entry) => entry.culture === culture)!.name;
  return russianName({
    origin: { period, culture },
    parts: {
      gender,
      given: known,
      second: surnamesOf({ period, culture })[0] ?? "",
      cell: { period, culture },
      ...parts,
    },
  });
}
const at = (period: RealisticPeriod, culture: string, gender: Gender = "male") => ({
  period,
  culture,
  gender,
});

describe("русские формы полны", () => {
  it.each(CULTURES)("%s", (culture) => {
    const bad = new Set<string>();
    const check = (what: NamePiece | undefined, name: string | undefined) => {
      if (!name || !RUSSIAN.test(name)) bad.add(`${what} → ${name}`);
    };
    const own = cells.filter((cell) => cell.culture === culture);
    expect(own.length).toBeGreaterThan(0);
    for (const cell of own) {
      const seconds = secondsOf(cell);
      expect(seconds.length).toBeGreaterThan(0);
      for (const given of cell.given) check(given, say(cell, { ...seconds[0], given }));
      for (const second of seconds) check(second.second, say(cell, second));
      for (const { text } of titlesFor(cell.period, cell.gender, culture)) {
        check(text, say(cell, { ...seconds[0], title: text }));
      }
      for (const nickname of realisticEpithets) {
        check(nickname, say(cell, { ...seconds[0], nickname }));
      }
    }
    expect([...bad]).toEqual([]);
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
    const places = new Set<string>();
    const descriptive = new Set(realisticEpithets.map((text) => text.replace("the ", "")));
    for (const cell of cells) {
      for (const { rule, second } of secondsOf(cell)) {
        if (rule === "toponymic") places.add(second[1]);
        if (rule === "descriptive") descriptive.add(second[1]);
      }
    }
    const extra = (words: Map<string, string>, known: Set<string>) =>
      [...words.keys()].filter((word) => !known.has(word));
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
    const reachable = new Set(
      cells.flatMap((c) => titlesFor(c.period, c.gender, c.culture).map(({ text }) => text))
    );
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
    const french = realisticSurnamesByCulture.western_europe.FR;
    const english = new Set([...surnamesOf(london), ...surnamesOf({ ...london, culture: "IE" })]);
    const foreign = french.filter((surname) => !english.has(surname));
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
    expect(realistic("canada_fr")).toEqual([]);
    expect(dictionariesFor({ origin: { race: "elvish" }, parts })).toEqual(["fantasy"]);
    expect(dictionariesFor({ origin: { race: "human_north" }, parts })).toEqual([]);
    expect(dictionariesFor({ origin: { race: "elvish" } })).toEqual([]);
    expect(dictionariesFor({})).toEqual([]);
  });

  it("настройкам экрана — тоже только свои", () => {
    const english = ["realistic", "english"];
    expect(russianCoverage({ race: "any" })).toEqual({ names: "all", dictionaries: ["fantasy"] });
    expect(russianCoverage({ race: "human_south" })).toEqual({ names: "none", dictionaries: [] });
    expect(russianCoverage({})).toEqual({ names: "some", dictionaries: english });
    expect(russianCoverage({ region: "north_america" })).toEqual({ names: "some", dictionaries: english });
    expect(russianCoverage({ region: "japan" })).toEqual({ names: "none", dictionaries: [] });
    const country = (id: string) => russianCoverage({ region: "western_europe", country: id }).names;
    expect(["britain", "ireland", "france"].map(country)).toEqual(["all", "all", "none"]);
  });

  it("страны, где кириллица есть целиком", () => {
    const full = Object.values(countriesByRegion)
      .flat()
      .filter(({ cultures }) => cultures.every(hasRussianSpelling))
      .map(({ id }) => id);
    expect(full).toEqual(["britain", "ireland", "united_states", "canada_english"]);
  });
});

it("невозможных сочетаний и дурных слов в словаре нет", () => {
  const impossible = /ъ|ь[ьаоуыиэ]|(.)\1\1|[жшчщгкх]ы|[а-яё][А-ЯЁ]|[A-Za-z]/;
  const rude =
    /ху[йеяию]|пизд|(?:^|[^рлсш])еб[аеиулн]|бля|муд[аеиоя]|манд[аеоу]|гонд|говн|жоп|сра[лкт]|^сса|сук[аи]|херн|дроч|^лох|чмо|дерьм|дилд|член|залуп|шлюх|педи|пидо|анус|фалл|сперм|какаш|трах|понос|бздю|^перд|могил|секс|^вас$|^мурен/i;
  // Созвучие внутри обычного имени: «Манус», «Ахерн», «Уэссекса».
  const allowed = /^(?:Аманда|Лохланн|Манус|Макманус|Хильдебурга|Бебинн|Ахерн|Вебер|Уэссекса)$/;
  const all = [english.given, english.surnames, english.places, ...Object.values(english.givenByCulture)]
    .flatMap((words) => [...words.values()])
    .flatMap((word) => word.split("/"));
  expect(all.filter((word) => (impossible.test(word) || rude.test(word)) && !allowed.test(word))).toEqual([]);
});
