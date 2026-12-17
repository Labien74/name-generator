import { describe, expect, it } from "vitest";

import { fantasyDataset } from "../datasets/fantasy";
import { fantasyRealNames, fantasyRealNamesByCulture } from "../datasets/fantasyRealNames";
import { fantasySurnames, fantasySurnamesByCulture } from "../datasets/fantasySurnames";
import { curatedList } from "../cultureThreshold";
import {
  FANTASY_CULTURE_MIN_POOL,
  fantasyCultureDepth,
  fantasyCultureIsOffered,
  generateNames,
  offeredFantasyCultures,
} from "../generateNames";
import type { FantasyCulture, Gender } from "../types";

/**
 * Фаза 2 фэнтези: ось деления — фонетический регистр (ROADMAP, «Ось деления —
 * фонетический регистр, а не вселенная»). Здесь под тестом три вещи:
 * разметка данных, порог, по которому регистр попадает в селектор, и
 * неприкосновенность запроса «любой регистр».
 */

const TAGGED: FantasyCulture[] = [
  "elvish",
  "dwarvish",
  "orcish",
  "halfling",
  "draconic",
  "infernal",
];

const GENDERS: Gender[] = ["male", "female", "neutral"];

describe("разметка фамилий по регистрам", () => {
  it.each(TAGGED)("регистр %s держит ровно 30 фамилий фазы 1", (culture) => {
    expect(fantasySurnamesByCulture[culture]).toHaveLength(30);
  });

  it("не делит ни одной фамилии между регистрами", () => {
    const all = TAGGED.flatMap((culture) => fantasySurnamesByCulture[culture]);
    expect(new Set(all).size).toBe(all.length);
  });

  it("оставляет импортированные 32 фамилии без регистра", () => {
    // Решено в v0.27.1 и заново не открывается: импортированный блок
    // достаётся только запросу «любой».
    const tagged = new Set(TAGGED.flatMap((c) => fantasySurnamesByCulture[c]));
    const untagged = fantasySurnames.filter((surname) => !tagged.has(surname));
    expect(untagged).toHaveLength(32);
  });

  it("в сумме с импортированными даёт тот же плоский пул из 212", () => {
    // Запрос «любой» обязан выдавать ровно то же, что и до фазы 2, поэтому
    // плоский массив — по-прежнему весь фонд, а не склейка размеченного.
    const tagged = TAGGED.flatMap((culture) => fantasySurnamesByCulture[culture]);
    expect(fantasySurnames).toHaveLength(212);
    for (const surname of tagged) {
      expect(fantasySurnames).toContain(surname);
    }
  });
});

describe("разметка курированных имён по регистрам", () => {
  /**
   * Шесть имён, у которых поле под регистром и поле в плоском фонде разошлись
   * сознательно, — единственное исключение из инварианта ниже, и оно
   * перечислено поимённо, чтобы исключение не превратилось в дыру.
   *
   * Разметка фазы 2 положила их в третий набор, а замер фазы 3 (v0.34.0)
   * переложил под регистром в **мужское** поле: ни одно не кончается
   * произносимой гласной, а этим признаком посчитанный английский фонд
   * приложения делит пол в отношении 17,9% к 57,4%
   * (`datasets/fantasyHalfling.ts`). В плоском фонде они остались третьей
   * палитрой, потому что там это эпиценные английские имена, а не
   * полуросличьи мужские: третий набор — звучание, а не пол, и запросу
   * «любой» он нужен целиком.
   */
  const HALFLING_FROM_THIRD_SET = ["Robin", "Rowan", "Ashwyn", "Sage", "Wren", "Briar"];

  it("размечает только те имена, что уже лежат в фонде своего пола", () => {
    for (const culture of TAGGED) {
      for (const gender of GENDERS) {
        for (const name of fantasyRealNamesByCulture[culture]?.[gender] ?? []) {
          if (HALFLING_FROM_THIRD_SET.includes(name)) {
            expect(fantasyRealNames.neutral, name).toContain(name);
            continue;
          }
          expect(fantasyRealNames[gender]).toContain(name);
        }
      }
    }
  });

  it("исключение из этого инварианта ровно одно — шесть имён полурослика", () => {
    const mismatched = TAGGED.flatMap((culture) =>
      GENDERS.flatMap((gender) =>
        (fantasyRealNamesByCulture[culture]?.[gender] ?? []).filter(
          (name) => !fantasyRealNames[gender].includes(name)
        )
      )
    );
    expect(mismatched.sort()).toEqual([...HALFLING_FROM_THIRD_SET].sort());
  });

  it("не записывает одно имя в два регистра", () => {
    const all = TAGGED.flatMap((culture) =>
      GENDERS.flatMap((gender) => fantasyRealNamesByCulture[culture]?.[gender] ?? [])
    );
    expect(new Set(all).size).toBe(all.length);
  });

  /**
   * Перепись, как `poolCensus.test.ts` у реалистичной части: числа взяты из
   * замера фазы 2 (ROADMAP) и падение любого из них означает, что замер
   * больше не верен, а не что тест устарел.
   *
   * Три строки сдвинула фаза 3, и в них уже не разметка импортированного
   * фонда, а написанные слова: гномья (v0.32.0) — 6 → 30 мужских и 0 → 30
   * женских, эльфийская (v0.33.0) — 2 → 30 и 7 → 30, полуросличья (v0.34.0) —
   * 0 → 28 и 0 → 32: шесть имён переложены из третьего набора в поля пола,
   * четыре в мужское и два в женское. Остальные три строки — по-прежнему
   * замер фазы 2.
   */
  it("совпадает с числами замера", () => {
    const census: Record<FantasyCulture, Partial<Record<Gender, number>>> = {
      elvish: { male: 30, female: 30 },
      dwarvish: { male: 30, female: 30 },
      orcish: { male: 7, female: 2 },
      halfling: { male: 28, female: 32 },
      draconic: {},
      infernal: { male: 6 },
      human_north: {},
      human_south: {},
    };
    for (const culture of TAGGED) {
      for (const gender of GENDERS) {
        expect(
          fantasyRealNamesByCulture[culture]?.[gender]?.length ?? 0,
          `${culture}/${gender}`
        ).toBe(census[culture][gender] ?? 0);
      }
    }
  });
});

describe("порог, по которому регистр попадает в селектор", () => {
  it("это тот же порог, что выбирал 212 фамилий в фазе 1", () => {
    // Группа из шести, ниже 10% совпадений: точная формула дней рождения
    // `1 - ∏(1 - k/N)` даёт 10,1% при N = 143. С v0.31.0 порог сравнивает
    // саму долю, а 143 осталось якорем, из которого доля считается.
    expect(FANTASY_CULTURE_MIN_POOL).toBe(143);
  });

  it("пропускает регистр, только когда обе половины имени глубоки", () => {
    const deep = curatedList(FANTASY_CULTURE_MIN_POOL);
    const thin = curatedList(FANTASY_CULTURE_MIN_POOL - 1);
    const both = (sources: typeof deep) => ({ male: sources, female: sources });
    expect(
      fantasyCultureIsOffered({ surnames: both(deep), firstNames: both(deep) })
    ).toBe(true);
    expect(
      fantasyCultureIsOffered({ surnames: both(thin), firstNames: both(deep) })
    ).toBe(false);
    expect(
      fantasyCultureIsOffered({ surnames: both(deep), firstNames: both(thin) })
    ).toBe(false);
    // Один пол ниже порога — регистр не проходит: повторяется та половина,
    // которая мельче, а не их среднее.
    expect(
      fantasyCultureIsOffered({
        surnames: both(deep),
        firstNames: { male: deep, female: curatedList(8) },
      })
    ).toBe(false);
  });

  it("считает глубину регистра по его собственным словам", () => {
    const sizes = (depth: ReturnType<typeof fantasyCultureDepth>) => ({
      surnames: depth.surnames.female.map((source) => source.variants),
      male: depth.firstNames.male.map((source) => source.variants),
      female: depth.firstNames.female.map((source) => source.variants),
    });

    // Каждая половина описана источниками, а не одним числом: у эльфа после
    // фазы 3 это произведение 12×12 с размеченным списком на 30 слов и
    // решётка 20×20 с курированным фондом на 30. Минимума по полам больше
    // нет — порог проверяет оба поля сам.
    expect(sizes(fantasyCultureDepth("elvish"))).toEqual({
      surnames: [144, 30],
      male: [400, 30],
      female: [400, 30],
    });

    // У орков размечены оба пола: 7 мужских и 2 женских.
    expect(sizes(fantasyCultureDepth("orcish"))).toEqual({
      surnames: [30],
      male: [7],
      female: [2],
    });

    // Полурослик после фазы 3 (v0.34.0) описан так же, как гном: решётка
    // 20×20 с курированным фондом в каждом поле и произведение 12×12 с
    // размеченным списком. Третьего набора у него больше нет — шесть его имён
    // переложены в поля пола (4 + 2), и порог их наконец видит. Поля вышли
    // неравными, 28 и 32, и порог сравнивает каждое само по себе.
    expect(sizes(fantasyCultureDepth("halfling"))).toEqual({
      surnames: [144, 30],
      male: [400, 28],
      female: [400, 32],
    });

    // Человеческие регистры фэнтезийных слов не имеют вовсе, и глубину им
    // даёт не этот фонд, а названные ячейки реалистичной части (фаза 5).
    expect(sizes(fantasyCultureDepth("human_north")).female).toEqual([341]);
    expect(sizes(fantasyCultureDepth("human_south")).female).toEqual([279]);
  });

  it("выпускает в селектор человеческие регистры и набитые фазой 3", () => {
    // Три ненабитых регистра порога не берут: у каждого 30 фамилий, то есть
    // 41,4% однофамильцев в группе из шести — вчетверо выше порога и тоньше
    // самой тощей реалистичной ячейки (35 фамилий). Гном (v0.32.0), эльф
    // (v0.33.0) и полурослик (v0.34.0) набиты механизмами и добавились в
    // селектор сами, одними данными: ни экран, ни этот список руками не
    // правились.
    expect(offeredFantasyCultures).toEqual([
      "elvish",
      "dwarvish",
      "halfling",
      "human_north",
      "human_south",
    ]);
    for (const culture of ["orcish", "draconic", "infernal"] as const) {
      expect(offeredFantasyCultures).not.toContain(culture);
    }
  });
});

describe("запрос «любой регистр» выдаёт ровно то же, что и до фазы 2", () => {
  const anySurnames = new Set(fantasySurnames);
  const anyFirstNames = new Set([
    ...GENDERS.flatMap((gender) => fantasyRealNames[gender]),
    ...GENDERS.flatMap((gender) =>
      fantasyDataset[gender].prefixes.flatMap((prefix) =>
        fantasyDataset[gender].suffixes.map((suffix) => `${prefix}${suffix}`)
      )
    ),
  ]);

  it("без указания регистра берёт весь фонд, импортированные фамилии включая", () => {
    const seen = new Set<string>();
    for (let round = 0; round < 400; round++) {
      for (const name of generateNames({ setting: "fantasy", gender: "any", count: 10 })) {
        // Фамилия — всё после первого пробела: одна импортированная записана
        // в два слова (`Van Tahl`), и split(" ")[1] на ней врёт.
        const space = name.indexOf(" ");
        expect(anyFirstNames).toContain(name.slice(0, space));
        expect(anySurnames).toContain(name.slice(space + 1));
        seen.add(name.slice(space + 1));
      }
    }
    // 4000 выдач: ни одна фамилия из 212 не должна оказаться недостижимой.
    expect(seen.size).toBe(212);
  });

  it('"any" значит то же самое, что и отсутствие параметра', () => {
    const names = generateNames({
      setting: "fantasy",
      gender: "male",
      count: 10,
      culture: "any",
    });
    for (const name of names) {
      expect(anySurnames).toContain(name.slice(name.indexOf(" ") + 1));
    }
  });
});

describe("запрос конкретного регистра", () => {
  // Из интерфейса в фазе 2 недостижим — порог пуст, — но движок обязан быть
  // верным до того, как фаза 3 допишет слова, иначе фаза 3 окажется не
  // набивкой данных, а новой работой по движку.
  it("берёт фамилию только из этого регистра", () => {
    // Орки: у них размечены оба пола (7 и 2) и нет своих механизмов, так что
    // фамилия обязана прийти из размеченного списка целиком. У гнома и эльфа
    // её теперь собирает ещё и произведение — это проверяют их собственные
    // файлы, где лежит расчёт доли.
    const names = generateNames({
      setting: "fantasy",
      gender: "female",
      count: 10,
      culture: "orcish",
    });
    expect(names.length).toBeGreaterThan(0);
    for (const name of names) {
      expect(fantasySurnamesByCulture.orcish).toContain(
        name.slice(name.indexOf(" ") + 1)
      );
    }
  });

  it("берёт имя только из размеченных имён этого регистра", () => {
    const names = generateNames({
      setting: "fantasy",
      gender: "male",
      count: 5,
      culture: "infernal",
    });
    for (const name of names) {
      expect(fantasyRealNamesByCulture.infernal?.male).toContain(name.split(" ")[0]);
    }
  });

  it("говорит, чего нет, вместо того чтобы подсунуть чужое звучание", () => {
    // У `draconic` размеченных имён нет ни в одном поле, и подставить ему
    // решётку пола нельзя: замер показал, что мужская решётка звучит
    // гномом, женская эльфом, а третья полуросликом — драконьей нет ни
    // одной. Молчаливая подстановка выдала бы «Thorgard» за дракона.
    expect(() =>
      generateNames({ setting: "fantasy", gender: "male", count: 1, culture: "draconic" })
    ).toThrow(/draconic/);
  });

  it("не трогает реалистичную сторону", () => {
    const names = generateNames({
      setting: "realistic",
      gender: "male",
      count: 5,
      culture: "elvish",
    });
    expect(names).toHaveLength(5);
  });
});
