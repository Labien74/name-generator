import { describe, expect, it } from "vitest";
import { generateNames, generateNamesWithOrigin, offeredFantasyCultures } from "../generateNames";
import { realisticDataset, realisticPeriodMeta } from "../datasets/realistic";

describe("происхождение имени", () => {
  it("называет ту ячейку и культуру, где личное имя и лежит", () => {
    const names = generateNamesWithOrigin({ setting: "realistic", gender: "any", count: 200 });
    expect(names).toHaveLength(200);
    for (const { name, origin } of names) {
      if (!("period" in origin)) throw new Error(`${name}: нет ячейки`);
      const { male, female } = realisticDataset[origin.period];
      expect(
        [...male, ...female].some(
          (entry) => entry.culture === origin.culture && name.startsWith(`${entry.name} `)
        ),
        `${name} ${origin.period} ${origin.culture}`
      ).toBe(true);
    }
  });

  it("отвечает фильтру", () => {
    for (const { origin } of generateNamesWithOrigin({
      setting: "realistic", gender: "male", count: 20, region: "eastern_europe", country: "greece",
    })) {
      if (!("period" in origin)) throw new Error("нет ячейки");
      expect(realisticPeriodMeta[origin.period].region).toBe("eastern_europe");
      expect(["GR", "byzantium"]).toContain(origin.culture);
    }
  });

  it("у фэнтези несёт расу, и человеческую тоже", () => {
    for (const culture of ["dwarvish", "human_north"] as const) {
      for (const { origin } of generateNamesWithOrigin({
        setting: "fantasy", gender: "any", count: 5, culture,
      })) {
        expect(origin).toEqual({ race: culture });
      }
    }
  });

  it.each(["male", "female", "any"] as const)(
    "при любой расе каждое имя называет свою, и выпадают все восемь: %s",
    (gender) => {
      const seen = new Set<string>();
      for (let round = 0; round < 40; round++) {
        for (const { name, origin } of generateNamesWithOrigin({
          setting: "fantasy", gender, count: 10, culture: "any",
        })) {
          if (!("race" in origin)) throw new Error(`${name}: нет расы`);
          seen.add(origin.race);
        }
      }
      expect([...seen].sort()).toEqual([...offeredFantasyCultures].sort());
    }
  );

  it("generateNames по-прежнему отдаёт строки", () => {
    expect(generateNames({ setting: "realistic", gender: "male", count: 3 })
      .every((name) => typeof name === "string")).toBe(true);
  });
});
