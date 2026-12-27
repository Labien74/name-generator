import { beforeAll, describe, expect, it } from "vitest";
import { generateNamesWithOrigin } from "../generateNames";
import { loadDictionary, russianName } from "../russian";
import { agree, joinRussian } from "../russian/compose";
import { compounds, epithets as russianEpithets, titles as russianTitles, wholeNicknames } from "../russian/fantasyBynames";
import { pieces, words } from "../russian/fantasyWords";
import { fantasyDataset } from "../datasets/fantasy";
import { fantasyCompoundByname } from "../datasets/fantasyCompoundBynames";
import { fantasyCultureMechanisms } from "../datasets/fantasyCultureMechanisms";
import { fantasyRealNames, fantasyRealNamesByCulture } from "../datasets/fantasyRealNames";
import { fantasyRegisterBynames } from "../datasets/fantasyRegisterBynames";
import { fantasySurnames, fantasySurnamesByCulture } from "../datasets/fantasySurnames";
import { fantasyEpithets, fantasyTitles } from "../datasets/fantasyTitlesAndEpithets";
import type { FantasyCultureRequest, Gender, NameParts, NamePiece } from "../types";

/**
 * Всё, что может выдать раса, перебирается целиком, а не выборкой: забытое
 * слово выпадает раз в сотни имён, и случайный прогон его пропустил бы.
 */
const RACES = ["any", "elvish", "dwarvish", "orcish", "halfling", "draconic", "infernal"] as const;
type Race = (typeof RACES)[number];
const GENDERS: Gender[] = ["male", "female", "neutral"];

const pairs = (starts: string[], ends: string[]): NamePiece[] =>
  starts.flatMap((start) => ends.map((end) => [start, end] as const));

function givenOf(race: Race, gender: Gender): NamePiece[] {
  const lattice =
    race === "any" ? fantasyDataset[gender] : fantasyCultureMechanisms[race]!.syllables![gender];
  const curated =
    race === "any" ? fantasyRealNames[gender] : (fantasyRealNamesByCulture[race]![gender] ?? []);
  return [...(lattice ? pairs(lattice.prefixes, lattice.suffixes) : []), ...curated];
}

function surnamesOf(race: Race): NamePiece[] {
  if (race === "any") return fantasySurnames;
  const { stems, heads } = fantasyCultureMechanisms[race]!.compoundSurnames!;
  return [...pairs(stems, heads), ...fantasySurnamesByCulture[race]];
}

function nicknamesOf(race: Race): NamePiece[] {
  const own = race === "any" ? undefined : fantasyRegisterBynames[race];
  const { stems, heads } = own?.compound ?? fantasyCompoundByname;
  return [...pairs(stems, heads), ...fantasyEpithets, ...(own?.epithets ?? [])];
}

function titlesOf(race: Race, gender: Gender): string[] {
  return [...(race === "any" ? [] : fantasyRegisterBynames[race].titles), ...fantasyTitles]
    .filter((title) => title.gender === undefined || title.gender === gender)
    .map(({ text }) => text);
}

/** Одно слово или несколько с заглавной; частицы и предлоги внутри фразы строчные. */
const RUSSIAN = /^[А-ЯЁ][а-яё]*(?:-[А-ЯЁ][а-яё]*)*(?: (?:(?:в|с|на|у|за|по) )?[А-ЯЁ][а-яё]*(?:-[А-ЯЁ][а-яё]*)*)*$/;

const say = (race: FantasyCultureRequest, parts: Partial<NameParts>) =>
  russianName({
    origin: { race },
    parts: { gender: "male", given: "Robin", second: "Brom", ...parts },
  });

beforeAll(() => loadDictionary("fantasy"));

describe.each(RACES)("русские формы полны: %s", (race) => {
  it("имена и фамилии", () => {
    const bad: string[] = [];
    for (const gender of GENDERS) {
      for (const given of givenOf(race, gender)) {
        const name = say(race, { gender, given });
        if (!name || !RUSSIAN.test(name)) bad.push(`${given} → ${name}`);
      }
    }
    for (const second of surnamesOf(race)) {
      const name = say(race, { second });
      if (!name || !RUSSIAN.test(name)) bad.push(`${second} → ${name}`);
    }
    expect(bad).toEqual([]);
  });

  it("титулы и прозвища каждого пола", () => {
    const bad: string[] = [];
    for (const gender of GENDERS) {
      for (const title of titlesOf(race, gender)) {
        const name = say(race, { gender, title });
        if (!name || !RUSSIAN.test(name)) bad.push(`${title} → ${name}`);
      }
      for (const nickname of nicknamesOf(race)) {
        const name = say(race, { gender, nickname });
        if (!name || !RUSSIAN.test(name)) bad.push(`${nickname} → ${name}`);
      }
    }
    expect(bad).toEqual([]);
  });

  it("собранные движком имена пишутся кириллицей целиком", () => {
    for (const made of generateNamesWithOrigin({
      setting: "fantasy",
      culture: race,
      // Общий фонд достаётся только третьему набору, см. `resolveRace`.
      gender: race === "any" ? "neutral" : "any",
      count: 300,
      includeTitle: true,
      includeNickname: true,
    })) {
      expect(russianName(made), made.name).toMatch(RUSSIAN);
    }
  });
});

it("лишних записей в словаре нет", () => {
  const used = { words: new Set<string>(), pieces: new Set<string>() };
  const latin = new Set<string>();
  for (const race of RACES) {
    const all = [...GENDERS.flatMap((gender) => givenOf(race, gender)), ...surnamesOf(race)];
    for (const piece of all) {
      if (typeof piece === "string") used.words.add(piece);
      else {
        latin.add(piece.join(""));
        piece.forEach((part) => used.pieces.add(part));
      }
    }
  }
  expect([...words.keys()].filter((word) => !used.words.has(word) && !latin.has(word))).toEqual([]);
  expect([...pieces.keys()].filter((piece) => !used.pieces.has(piece))).toEqual([]);
  const titles = new Set(RACES.flatMap((race) => GENDERS.flatMap((g) => titlesOf(race, g))));
  expect([...russianTitles.keys()].filter((title) => !titles.has(title))).toEqual([]);
  const epithets = new Set(RACES.flatMap(nicknamesOf).map((n) => String(n).replace("the ", "")));
  expect([...russianEpithets.keys()].filter((epithet) => !epithets.has(epithet))).toEqual([]);
  const paired = new Set(RACES.flatMap(nicknamesOf).map((n) => (typeof n === "string" ? n : n.join(" "))));
  expect([...wholeNicknames.keys()].filter((nickname) => !paired.has(nickname))).toEqual([]);
});

describe("чего русским не пишем", () => {
  // Людей пишут словари реализма, их проверяют `russianGermanic` и `russianEastern`.
  it.each(["human_north", "human_south"] as const)("люди без своих словарей: %s", (culture) => {
    for (const made of generateNamesWithOrigin({
      setting: "fantasy",
      culture,
      gender: "any",
      count: 100,
      includeTitle: true,
      includeNickname: true,
    })) {
      expect(russianName(made)).toBeUndefined();
    }
  });

  it("реализм без своего словаря тоже", () => {
    for (const made of generateNamesWithOrigin({ setting: "realistic", gender: "any", count: 200 })) {
      expect(russianName(made)).toBeUndefined();
    }
  });

  it("одно незнакомое слово оставляет латинским всё имя", () => {
    expect(say("any", {})).toBe("Робин Бром");
    expect(say("any", { given: "Xyzzy" })).toBeUndefined();
    expect(say("any", { second: ["Iron", "xyzzy"] })).toBeUndefined();
    expect(say("any", { title: "Xyzzy" })).toBeUndefined();
    expect(say("any", { nickname: "the Xyzzy" })).toBeUndefined();
  });

  it("испорченная запись из хранилища не роняет экран", () => {
    for (const broken of [{}, { origin: 5 }, { origin: { race: "toString" }, parts: 7 }, { origin: { race: "any" }, parts: { given: {} } }, { origin: { race: "constructor" }, parts: { given: "Robin", second: "Brom", nickname: ["a", "b"] } }]) {
      expect(russianName(broken as never)).toBeUndefined();
    }
  });
});

describe("согласование по роду", () => {
  it.each([
    ["Рыжий", "Рыжая", "Рыжее", "Рыжие"],
    ["Лунный", "Лунная", "Лунное", "Лунные"],
    ["Дикий", "Дикая", "Дикое", "Дикие"],
    ["Золотой", "Золотая", "Золотое", "Золотые"],
    ["Древний", "Древняя", "Древнее", "Древние"],
    ["Тлеющий", "Тлеющая", "Тлеющее", "Тлеющие"],
    ["Капитан", "Капитан", "Капитан", "Капитан"],
    ["Боевой Маг", "Боевой Маг", "Боевой Маг", "Боевой Маг"],
  ])("%s", (m, f, n, pl) => {
    expect([agree(m, "f"), agree(m, "n"), agree(m, "pl")]).toEqual([f, n, pl]);
  });

  it("у каждого эпитета женская форма своя", () => {
    const same = [...russianEpithets.values()].filter((e) => agree(e, "m") === agree(e, "f"));
    expect(same).toEqual([]);
  });

  it("части тела берут свой род, деятели — род носителя", () => {
    const hand = (gender: Gender) => say("any", { gender, nickname: ["Iron", "Hand"] });
    expect(hand("male")).toBe("Робин Бром Железная Рука");
    expect(hand("female")).toBe("Робин Бром Железная Рука");
    const breaker = (gender: Gender) => say("any", { gender, nickname: ["Stone", "Breaker"] });
    expect(breaker("male")).toBe("Робин Бром Сокрушитель Камней");
    expect(breaker("female")).toBe("Робин Бром Сокрушительница Камней");
    expect(say("any", { gender: "female", nickname: ["Moon", "Hunter"] })).toBe("Робин Бром Лунная Охотница");
    expect(say("any", { gender: "female", nickname: ["Bright", "Walker"] })).toBe("Робин Бром Светлая Странница");
    expect(say("elvish", { nickname: ["Star", "Eyes"] })).toBe("Робин Бром Звёздные Глаза");
    expect(say("orcish", { nickname: ["Bone", "Breaker"] })).toBe("Робин Бром Костолом");
    expect(say("draconic", { gender: "female", nickname: ["Keeper", "Oaths"] })).toBe("Робин Бром Хранительница Клятв");
  });

  it("прозвище в другом падеже записано целой фразой", () => {
    const dancer = (gender: Gender) => say("elvish", { gender, nickname: ["Leaf", "Dancer"] });
    expect(dancer("male")).toBe("Робин Бром Танцующий в Листве");
    expect(dancer("female")).toBe("Робин Бром Танцующая в Листве");
    expect(say("elvish", { gender: "female", nickname: ["Star", "Dancer"] })).toBe("Робин Бром Звёздная Танцовщица");
    const broker = (gender: Gender) => say("infernal", { gender, nickname: ["Broker", "Sorrows"] });
    expect(broker("male")).toBe("Робин Бром Торговец Печалями");
    expect(broker("female")).toBe("Робин Бром Торговка Печалями");
  });

  it("титул и эпитет тоже", () => {
    const seer = { title: "Seer", nickname: "the Wise" };
    expect(say("any", seer)).toBe("Провидец Робин Бром Мудрый");
    expect(say("any", { ...seer, gender: "female" })).toBe("Провидица Робин Бром Мудрая");
    expect(say("halfling", { title: "Beadle" })).toBe("Пристав Робин Бром");
  });

  it("у каждой части прозвища есть всё, что нужно сборке", () => {
    for (const { kind, stems, heads } of Object.values(compounds)) {
      if (kind !== "phrase") continue;
      for (const stem of stems.values()) expect(stem).toMatch(/^[А-ЯЁ][а-яё]+(\|[А-ЯЁ][а-яё]+)?$/);
      for (const head of heads.values()) expect(head).toMatch(/^(?:(?:m|f|n|pl):|\+?)[А-ЯЁ]/);
    }
  });
});

describe("стыки", () => {
  it.each([
    ["Мира", "ет", "Мираэт"],
    ["Соли", "ит", "Солит"],
    ["Аэль", "ара", "Аэлара"],
    ["Аэль", "лия", "Аэллия"],
    ["Дель", "вет", "Дельвет"],
    ["Фенн", "вик", "Фенвик"],
    ["Пелл", "лис", "Пеллис"],
    ["Альд", "дун", "Альдун"],
    ["Грим", "мир", "Гриммир"],
    ["Белл", "ина", "Беллина"],
  ])("%s + %s", (start, end, joined) => {
    expect(joinRussian(start, end)).toBe(joined);
  });

  it("невозможных сочетаний и дурных слов нет ни в одной сборке", () => {
    const impossible = /ъ|ь[ьаоуыиэ]|(.)\1\1|[бвгджзйклмнпрстфхцчшщ]([бвгджзйклмнпрстфхцчшщ])\2[бвгджзйклмнпрстфхцчшщ]|[жшчщгкх]ы|[аеёиоуыэюя]е(?!ус|ис|й|я)/i;
    const rude =
      /ху[йеяию]|пизд|(?:^|[^рлсш])еб[аеиулн]|бля|муд[аеиоя]|манд[аеоу]|гонд|говн|жоп|сра[лкт]|^сса|сук[аи]|херн|дроч|^лох|чмо|дерьм|дилд|член|залуп|шлюх|педи|пидо|анус|фалл|сперм|какаш|трах|понос|бздю|^перд|могил/i;
    // «Аманда»: созвучие есть в обычных именах.
    const allowed = new Set(["Кэманда"]);
    const found = new Set<string>();
    for (const race of RACES) {
      for (const piece of [...GENDERS.flatMap((gender) => givenOf(race, gender)), ...surnamesOf(race)]) {
        const spelled = say(race, { given: piece, second: "Brom" })!.replace(" Бром", "");
        if ((impossible.test(spelled) || rude.test(spelled)) && !allowed.has(spelled)) found.add(spelled);
      }
      for (const piece of nicknamesOf(race)) {
        const spelled = say(race, { nickname: piece })!.replace("Робин Бром ", "");
        if (rude.test(spelled)) found.add(spelled);
      }
    }
    expect([...found]).toEqual([]);
  });
});
