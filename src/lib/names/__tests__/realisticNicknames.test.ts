import { beforeAll, describe, expect, it } from "vitest";
import { nicknameEraOf, nicknamesFor, realisticNicknames } from "../datasets/realisticNicknames";
import { realisticPeriodMeta } from "../datasets/realistic";
import { generateNamesWithOrigin } from "../generateNames";
import { dictionaries, loadDictionary } from "../russian";
import { epithets, streetNames } from "../russian/realisticWords";
import type { Gender, RealisticCentury } from "../types";
import { PERIODS, RUSSIAN, at, badWords, say } from "./russianCells";

/**
 * Прозвища реализма: три списка по эпохам вместо двенадцати слов на все века.
 * Русские формы проверяются здесь же: языки пишутся вместе.
 */
beforeAll(() => Promise.all(dictionaries.map(loadDictionary)));

const ERAS = ["medieval", "earlyModern", "contemporary"] as const;
const BEARERS = ["male", "female"] as const;
const CENTURIES: Record<(typeof ERAS)[number], RealisticCentury[]> = {
  medieval: ["600_1100", "1100_1300", "1300_1550"],
  earlyModern: ["1550_1800", "1800_1900"],
  contemporary: ["20th_century", "21st_century"],
};
const SAMPLE = {
  medieval: "western_europe_1300_1550",
  earlyModern: "western_europe_1800_1900",
  contemporary: "western_europe_20th_century",
} as const;
const CULTURE = { medieval: "england", earlyModern: "GB", contemporary: "GB" } as const;
/** Список, который до v1.0.4 был один на всё: эти слова лежат в сохранённых именах. */
const BEFORE = [
  "the Great", "the Bold", "the Wise", "the Fair", "the Lionheart", "the Terrible",
  "the Younger", "the Elder", "the Conqueror", "the Good", "the Just", "the Unready",
];

const texts = (era: (typeof ERAS)[number]) => realisticNicknames[era].map(({ text }) => text);
const russianOf = (era: (typeof ERAS)[number], gender: Gender, nickname: string) =>
  say(at(SAMPLE[era], CULTURE[era], gender), { nickname, second: "Smith" })?.split(" Смит ")[1];
const made = (century: RealisticCentury, gender: Gender, count = 400) =>
  generateNamesWithOrigin({
    setting: "realistic", century, gender, count, includeTitle: true, includeNickname: true,
  });

describe("списки", () => {
  it.each(ERAS)("%s: около восьмидесяти слов, без повторов", (era) => {
    expect(texts(era).length).toBeGreaterThanOrEqual(75);
    expect(new Set(texts(era)).size).toBe(texts(era).length);
  });

  it("до 1900 года «the …», позже — кличка в кавычках", () => {
    for (const text of [...texts("medieval"), ...texts("earlyModern")]) {
      expect(text).toMatch(/^the [A-Z][a-z]+(?:[- ][A-Z][a-z]+)*$/);
    }
    for (const text of texts("contemporary")) expect(text).toMatch(/^"[A-Z][a-z]+(?: [A-Z][a-z]+)*"$/);
  });

  it("каждый период знает свою эпоху", () => {
    for (const period of PERIODS) {
      expect(CENTURIES[nicknameEraOf(period)], period).toContain(realisticPeriodMeta[period].century);
    }
  });

  it("слово с полом внутри достаётся только своему полу", () => {
    const of = (era: (typeof ERAS)[number], gender: Gender) =>
      nicknamesFor(SAMPLE[era], gender).map(({ text }) => text);
    expect(of("earlyModern", "female")).toContain("the Widow");
    expect(of("earlyModern", "female")).not.toContain("the Widower");
    expect(of("earlyModern", "male")).not.toContain("the Widow");
    expect(of("medieval", "female")).not.toContain("the Bearded");
    expect(of("contemporary", "male")).toContain('"Duke"');
    expect(of("contemporary", "female")).not.toContain('"Duke"');
    expect(of("contemporary", "female")).toContain('"Duchess"');
    // Пол стоит только там, где он в слове: остальное доступно женщинам целиком.
    for (const era of ERAS) expect(of(era, "female").length, era).toBeGreaterThanOrEqual(70);
  });

  it("прежние двенадцать не пропали", () => {
    const now = new Set(ERAS.flatMap(texts));
    expect(BEFORE.filter((text) => !now.has(text))).toEqual([]);
  });
});

describe("выдача", () => {
  it.each(ERAS.flatMap((era) => CENTURIES[era].flatMap((century) => BEARERS.map((g) => [era, century, g] as const))))(
    "%s, %s, %s: только свои слова",
    (era, century, gender) => {
      const allowed = new Set(nicknamesFor(SAMPLE[era], gender).map(({ text }) => text));
      for (const { name, parts } of made(century, gender)) {
        const described = parts.rule === "descriptive" || parts.rule === "compound";
        expect(parts.nickname === undefined, name).toBe(described);
        if (described) continue;
        expect(allowed.has(parts.nickname as string), name).toBe(true);
        expect(name.endsWith(` ${parts.nickname}`), name).toBe(true);
      }
    }
  );

  it("люди фэнтези берут прозвище своей ячейки", () => {
    for (const culture of ["human_north", "human_south"] as const) {
      for (const { name, parts } of generateNamesWithOrigin({
        setting: "fantasy", culture, gender: "any", count: 600, includeNickname: true,
      })) {
        if (!parts.nickname) continue;
        const own = nicknamesFor(parts.cell!.period, parts.gender).map(({ text }) => text);
        expect(own, name).toContain(parts.nickname);
      }
    }
  });

  it("не повторяет слово, которое в имени уже есть", () => {
    for (const { name, parts } of ERAS.flatMap((era) => BEARERS.flatMap((gender) => made(CENTURIES[era].at(-1)!, gender, 2000)))) {
      if (!parts.nickname) continue;
      const word = (parts.nickname as string).replace(/^the |"/g, "").toLowerCase();
      const second = typeof parts.second === "string" ? parts.second : parts.second[1];
      expect([parts.title, parts.given, second].map((one) => String(one).toLowerCase()), name).not.toContain(word);
    }
  });
});

describe("по-русски", () => {
  it.each(ERAS.flatMap((era) => BEARERS.map((gender) => [era, gender] as const)))(
    "%s, %s: форма есть у каждого слова, и двух одинаковых нет",
    (era, gender) => {
      const list = nicknamesFor(SAMPLE[era], gender).map(({ text }) => text);
      const russian = list.map((text) => russianOf(era, gender, text));
      const missing = list.filter((_, index) => !russian[index]);
      expect(missing).toEqual([]);
      expect(russian.filter((word, index) => russian.indexOf(word) !== index)).toEqual([]);
      for (const word of russian) expect(`Джон Смит ${word}`).toMatch(RUSSIAN);
      const quoted = russian.filter((word) => /^«.+»$/.test(word!));
      expect(quoted).toHaveLength(era === "contemporary" ? list.length : 0);
    }
  );

  it("согласованы с носителем", () => {
    const pair = (era: (typeof ERAS)[number], text: string) =>
      BEARERS.map((gender) => russianOf(era, gender, text));
    expect(pair("medieval", "the Landless")).toEqual(["Безземельный", "Безземельная"]);
    expect(pair("medieval", "the Broad-Shouldered")).toEqual(["Широкоплечий", "Широкоплечая"]);
    expect(pair("earlyModern", "the Gambler")).toEqual(["Картёжник", "Картёжница"]);
    expect(pair("earlyModern", "the Survivor")).toEqual(["Уцелевший", "Уцелевшая"]);
    expect(pair("contemporary", '"Lefty"')).toEqual(["«Левша»", "«Левша»"]);
    expect(pair("contemporary", '"Wolf"')).toEqual(["«Волк»", "«Волчица»"]);
  });

  it("кличка стоит последней и там, где фамилия впереди", () => {
    const more = { nickname: '"Lefty"' };
    expect(say(at("western_europe_20th_century", "GB"), { ...more, given: "John", second: "Baker" })).toBe(
      "Джон Бейкер «Левша»"
    );
    expect(say(at("china_20th_century", "CN"), { ...more, given: "Wei", second: "Li" })).toBe("Ли Вэй «Левша»");
  });

  it("сохранённые до v1.0.4 имена пишутся по-русски в любом веке", () => {
    for (const era of ERAS) {
      for (const gender of BEARERS) {
        for (const text of BEFORE) expect(russianOf(era, gender, text), text).toMatch(/^[А-ЯЁ]/);
      }
    }
    expect(russianOf("contemporary", "female", "the Conqueror")).toBe("Завоевательница");
  });

  it("обидные прозвища есть в каждой эпохе, по-русски — в обоих родах", () => {
    const harsh = {
      medieval: { "the Lame": "Хромой Хромая", "the Cross-Eyed": "Косой Косая", "the Hunchbacked": "Горбатый Горбатая",
        "the Accursed": "Окаянный Окаянная", "the Drunkard": "Пьяница Пьяница", "the Bad": "Злой Злая",
        "the Scoundrel": "Негодяй Негодяйка", "the Dog": "Пёс Псина", "the Coward": "Трус Трусиха" },
      earlyModern: { "the Lame": "Хромой Хромая", "the Cross-Eyed": "Косой Косая", "the Toothless": "Беззубый Беззубая",
        "the Pockmarked": "Рябой Рябая", "the Liar": "Лжец Лгунья", "the Cowardly": "Трусливый Трусливая",
        "the Rogue": "Мерзавец Мерзавка", "the Vermin": "Гнида Гнида", "the Freeloader": "Дармоед Дармоедка" },
      contemporary: { '"Limpy"': "«Хромой» «Хромая»", '"Squint"': "«Косой» «Косая»", '"Rat"': "«Крыса» «Крыса»",
        '"Snitch"': "«Стукач» «Стукачка»", '"Loser"': "«Неудачник» «Неудачница»",
        '"Scumbag"': "«Подонок» «Подонок»", '"Idiot"': "«Идиот» «Идиотка»", '"Bastard"': "«Сволочь» «Сволочь»" },
    };
    for (const era of ERAS) {
      for (const [text, russian] of Object.entries(harsh[era])) {
        expect(texts(era), era).toContain(text);
        expect(BEARERS.map((gender) => russianOf(era, gender, text)).join(" ")).toBe(russian);
      }
    }
    expect(nicknamesFor(SAMPLE.medieval, "female").map(({ text }) => text)).not.toContain("the Beardless");
    expect(nicknamesFor(SAMPLE.earlyModern, "female").map(({ text }) => text)).not.toContain("the Cuckold");
    for (const text of ["the Hag", "the Witch"]) {
      expect(nicknamesFor(SAMPLE.earlyModern, "male").map((one) => one.text)).not.toContain(text);
    }
  });

  it("незнакомая кличка оставляет имя латинским", () => {
    expect(russianOf("contemporary", "male", '"Xyzzy"')).toBeUndefined();
    expect(russianOf("contemporary", "male", '"Landless"')).toBeUndefined();
  });

  it("лишних и неблагозвучных слов нет", () => {
    const used = new Set(texts("contemporary").map((text) => text.replaceAll('"', "")));
    expect([...streetNames.keys()].filter((word) => !used.has(word))).toEqual([]);
    expect(badWords([epithets, streetNames])).toEqual([]);
  });
});
