import { describe, expect, it } from "vitest";
import {
  FANTASY_GROUP_SIZE,
  compoundProduct,
  countedPool,
  curatedList,
  groupRepeatRate,
  halfCollisionChance,
  latticeAndCurated,
  minimumUniformPool,
} from "../cultureThreshold";
import {
  FANTASY_CULTURE_MAX_REPEAT,
  FANTASY_CULTURE_MIN_POOL,
  fantasyCultureDepth,
  fantasyCultureIsOffered,
  fantasyCultureRepeatRates,
  generateNames,
  offeredFantasyCultures,
} from "../generateNames";

const uniform = (variants: number) => curatedList(variants);

/**
 * Инвариант расчёта: планка не двигается от того, что меняется в данных.
 *
 * Блок написан в v0.31.0, когда порог переписывали со «длины массива» на долю
 * повтора, и тогда он требовал, чтобы список предлагаемых регистров не
 * изменился вовсе. С тех пор он изменился дважды по делу: фаза 3 написала
 * гному 158 слов (v0.32.0) и эльфу 115 (v0.33.0), и порог пропустил обоих.
 * Поэтому проверяется теперь не «список тот же», а «изменился ровно на те
 * регистры, которым написали слова» — остальные стоят там же, где стояли, с
 * теми же числами. В v0.34.0 к ним прибавился полурослик (158 слов), в
 * v0.35.0 — орк, инферно и дракон, и ненабитых не осталось.
 */
describe("инвариант: порог отвечает на данные, а не на правки расчёта", () => {
  it("в селекторе все восемь регистров: два человеческих и шесть набитых фазой 3", () => {
    expect(offeredFantasyCultures).toEqual([
      "elvish",
      "dwarvish",
      "orcish",
      "halfling",
      "draconic",
      "infernal",
      "human_north",
      "human_south",
    ]);
  });

  it("ненабитый регистр по-прежнему отклонён: тридцати слов порогу мало", () => {
    // Живых ненабитых регистров после v0.35.0 не осталось, поэтому состояние
    // фазы 2 собрано руками: 30 фамилий и 7 имён, как лежало у орка. Без этой
    // проверки «открыты все» не отличалось бы от сломанного порога.
    const thirty = curatedList(30);
    const seven = curatedList(7);
    const phaseTwo = {
      surnames: { male: thirty, female: thirty },
      firstNames: { male: seven, female: seven },
    };
    const rates = fantasyCultureRepeatRates(phaseTwo);
    expect(rates.surnames.male).toBeCloseTo(0.4136, 4);
    expect(rates.firstNames.male).toBeGreaterThan(FANTASY_CULTURE_MAX_REPEAT);
    expect(fantasyCultureIsOffered(phaseTwo)).toBe(false);
  });

  it("человеческие регистры проходят с теми же долями, что записаны в фазе 5", () => {
    const north = fantasyCultureRepeatRates(fantasyCultureDepth("human_north"));
    const south = fantasyCultureRepeatRates(fantasyCultureDepth("human_south"));
    // 530 различных женских имён у севера — 2,8%, 444 у юга — 3,3%; до чистки
    // мусора в v0.64.1 было 533 и 446. До
    // v0.55.0 у севера было 363: добавились имена 600–1800 по странам. У юга до
    // v0.48.0 было 279: добавились Италия, Испания и Португалия 1300–1800, а в
    // v0.49.0 — они же в 1100–1300, в v0.51.0 — византийские женщины.
    expect(north.firstNames.female).toBeCloseTo(0.0280, 4);
    expect(south.firstNames.female).toBeCloseTo(0.0334, 4);
    for (const rates of [north, south]) {
      for (const half of ["firstNames", "surnames"] as const) {
        for (const gender of ["male", "female"] as const) {
          expect(rates[half][gender]).toBeLessThanOrEqual(
            FANTASY_CULTURE_MAX_REPEAT
          );
        }
      }
    }
  });

  it("регистр, попавший в селектор, движок умеет выдавать", () => {
    // Заявленный источник и источник, из которого движок реально тянет, — не
    // одно и то же: фаза 3 допишет регистру решётку, и порог пропустит его
    // раньше, чем движок научится её брать. Тогда падает здесь.
    for (const culture of offeredFantasyCultures) {
      for (const gender of ["male", "female"] as const) {
        expect(() =>
          generateNames({ setting: "fantasy", gender, count: 20, culture })
        ).not.toThrow();
      }
    }
  });
});

describe("доля повтора половины имени", () => {
  it("на одном равномерном списке совпадает с замерами фаз 1 и 2", () => {
    expect(FANTASY_GROUP_SIZE).toBe(6);
    expect(groupRepeatRate(uniform(30))).toBeCloseTo(0.4136, 4);
    expect(groupRepeatRate(uniform(60))).toBeCloseTo(0.2274, 4);
    expect(groupRepeatRate(uniform(143))).toBeCloseTo(0.1008, 4);
    expect(groupRepeatRate(uniform(212))).toBeCloseTo(0.0689, 4);
  });

  it("складывает источники по доле выдач, а не по числу слов", () => {
    // Решётка 20×20 берётся в 60% выдач, курированный фонд в 40%:
    // 0,36/400 + 0,16/40.
    const mixed = latticeAndCurated(20, 20, 40);
    expect(halfCollisionChance(mixed)).toBeCloseTo(0.0049, 6);
    expect(groupRepeatRate(mixed)).toBeCloseTo(0.0715, 4);
    expect(mixed).toEqual([
      { variants: 400, chance: 0.6 },
      { variants: 40, chance: 0.4 },
    ]);
    // Тот же фонд в 40 слов, но без решётки, порога не берёт и близко.
    expect(groupRepeatRate(curatedList(40))).toBeCloseTo(0.3253, 4);
  });

  it("произведение словосложения — такой же источник, как список", () => {
    expect(halfCollisionChance(compoundProduct(12, 12))).toBeCloseTo(1 / 144, 8);
    expect(groupRepeatRate(compoundProduct(12, 12))).toBeCloseTo(
      groupRepeatRate(uniform(144)),
      8
    );
  });

  it("источник, заявленный без слов, повторяется всегда", () => {
    expect(groupRepeatRate([])).toBe(1);
    expect(groupRepeatRate(curatedList(0))).toBe(1);
    expect(groupRepeatRate(latticeAndCurated(20, 20, 0))).toBe(1);
  });

  it("считает посчитанную реалистичную ячейку тем же источником", () => {
    expect(groupRepeatRate(countedPool(341))).toBeCloseTo(0.0433, 4);
  });
});

describe("планка", () => {
  it("это та же доля, что даёт список из 143 слов", () => {
    expect(FANTASY_CULTURE_MIN_POOL).toBe(143);
    expect(FANTASY_CULTURE_MAX_REPEAT).toBeCloseTo(0.1008, 4);
    expect(minimumUniformPool(FANTASY_CULTURE_MAX_REPEAT)).toBe(143);
    expect(groupRepeatRate(uniform(142))).toBeGreaterThan(
      FANTASY_CULTURE_MAX_REPEAT
    );
  });

  it("пропускает регистр, только когда обе половины обоих полов ниже планки", () => {
    const deep = { male: countedPool(143), female: countedPool(143) };
    const thin = { male: countedPool(142), female: countedPool(143) };
    expect(fantasyCultureIsOffered({ firstNames: deep, surnames: deep })).toBe(true);
    expect(fantasyCultureIsOffered({ firstNames: thin, surnames: deep })).toBe(false);
    expect(fantasyCultureIsOffered({ firstNames: deep, surnames: thin })).toBe(false);
  });

  it("своя решётка 20×20 снижает цену курированного фонда до 27 слов на пол", () => {
    const withLattice = (names: number) => latticeAndCurated(20, 20, names);
    expect(groupRepeatRate(withLattice(27))).toBeLessThanOrEqual(
      FANTASY_CULTURE_MAX_REPEAT
    );
    expect(groupRepeatRate(withLattice(26))).toBeGreaterThan(
      FANTASY_CULTURE_MAX_REPEAT
    );
  });
});

/**
 * Цена регистра, посчитанная из порога, а не прикинутая. Блок написан до
 * фазы 3 на примере гнома, у которого тогда лежало 30 фамилий, 6 мужских имён
 * и ни одного женского; с v0.32.0 гном набит, поэтому счёт идёт от того же
 * состояния, записанного здесь числами, а не считывается из данных — иначе
 * сравнение двух вариантов исчезло бы вместе с выбором.
 *
 * Эльф от этого состояния не отличается ничем, кроме двух мужских имён и семи
 * женских, так что таблица остаётся живой: ею считается следующий регистр.
 */
describe("сколько слов стоит регистр при этом пороге", () => {
  // Состояние гнома после фазы 2 — вход, на котором выбирали вариант.
  const have = { surnames: 30, male: 6, female: 0 };

  it("вариант (а), обе половины списками: 393 слова", () => {
    const list = FANTASY_CULTURE_MIN_POOL;
    const write =
      list - have.surnames + (list - have.male) + (list - have.female);
    expect([list - have.surnames, list - have.male, list - have.female]).toEqual([
      113, 137, 143,
    ]);
    expect(write).toBe(393);
  });

  it("вариант (б), произведение и решётка: 152 слова при минимуме в 27 имён", () => {
    // Фамилии: 12 основ × 12 вершин = 144 комбинации из 24 написанных слов.
    expect(fantasyCultureIsOffered({
      firstNames: { male: latticeAndCurated(20, 20, 27), female: latticeAndCurated(20, 20, 27) },
      surnames: {
        male: compoundProduct(12, 12),
        female: compoundProduct(12, 12),
      },
    })).toBe(true);
    const compound = 12 + 12;
    const lattice = (20 + 20) * 2;
    const curated = 27 - have.male + (27 - have.female);
    expect([compound, lattice, curated]).toEqual([24, 80, 48]);
    expect(compound + lattice + curated).toBe(152);
  });

  it("гному написано 158: 30 имён на пол вместо минимальных 27", () => {
    // Запас, а не впритык: 27 проходит планку с отрывом 2,3%, 30 — с отрывом
    // 10,5%. Шесть слов за то, чтобы регистр не выпал из селектора от правки
    // долей. Числа самого гнома — в `fantasyDwarvish.test.ts`.
    const dwarvish = fantasyCultureDepth("dwarvish");
    expect(dwarvish.firstNames.male.map((source) => source.variants)).toEqual([400, 30]);
    expect(dwarvish.firstNames.female.map((source) => source.variants)).toEqual([400, 30]);
    expect(dwarvish.surnames.male.map((source) => source.variants)).toEqual([144, 30]);
    const compound = 12 + 12;
    const lattice = (20 + 20) * 2;
    const curated = 30 - have.male + (30 - have.female);
    expect([compound, lattice, curated]).toEqual([24, 80, 54]);
    expect(compound + lattice + curated).toBe(158);
  });

  it("произведение не спасает регистр, если тощий список остаётся наравне", () => {
    // 30 размеченных фамилий рядом с произведением 12×12: пополам — мимо
    // порога, до 34% выдач — ещё проходит. Минимум суммы при этом не в нуле,
    // а на 0,172: два источника сопоставимой глубины разбавляют друг друга,
    // и ровно поэтому гном держит список на 20% выдач, а не выбрасывает его.
    const share = (part: number) => [
      { variants: 144, chance: 1 - part },
      { variants: 30, chance: part },
    ];
    expect(groupRepeatRate(share(0.5))).toBeGreaterThan(FANTASY_CULTURE_MAX_REPEAT);
    expect(groupRepeatRate(share(0.35))).toBeGreaterThan(FANTASY_CULTURE_MAX_REPEAT);
    expect(groupRepeatRate(share(0.3))).toBeLessThanOrEqual(FANTASY_CULTURE_MAX_REPEAT);
    expect(groupRepeatRate(share(0.2))).toBeLessThan(groupRepeatRate(share(0)));
  });
});
