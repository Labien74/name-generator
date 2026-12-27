import { describe, expect, it } from "vitest";
import { generateNamesWithOrigin } from "../generateNames";
import { fantasyRegisterBynames } from "../datasets/fantasyRegisterBynames";
import { fantasyCompoundByname } from "../datasets/fantasyCompoundBynames";
import { realisticDataset } from "../datasets/realistic";
import type { FantasyCultureRequest, NamePiece } from "../types";

const whole = (piece: NamePiece, joiner = "") =>
  typeof piece === "string" ? piece : piece.join(joiner);

describe("части имени", () => {
  it.each(["any", "elvish", "dwarvish", "orcish", "halfling", "draconic", "infernal"] as const)(
    "складываются обратно в латинскую строку: %s",
    (culture) => {
      const joiner = (culture === "any" ? fantasyCompoundByname : fantasyRegisterBynames[culture].compound)
        .joiner;
      for (const { name, parts } of generateNamesWithOrigin({
        setting: "fantasy",
        culture,
        // Общий фонд достаётся только третьему набору, см. `resolveRace`.
        gender: culture === "any" ? "neutral" : "any",
        count: 400,
        includeTitle: true,
        includeNickname: true,
      })) {
        expect(
          [parts.title, whole(parts.given), whole(parts.second), whole(parts.nickname!, joiner)].join(" ")
        ).toBe(name);
      }
    }
  );

  it.each([
    ["realistic", undefined],
    ["fantasy", "human_north"],
    ["fantasy", "human_south"],
  ] as [("realistic" | "fantasy"), FantasyCultureRequest | undefined][])(
    "у посчитанных имён помнят ячейку, культуру и пол: %s %s",
    (setting, culture) => {
      const rules = new Set<string | undefined>();
      for (const { name, parts } of generateNamesWithOrigin({
        setting,
        culture,
        gender: "any",
        count: 1500,
        includeTitle: true,
        includeNickname: true,
      })) {
        const { period, culture: own } = parts.cell!;
        const given = whole(parts.given);
        expect(
          realisticDataset[period][parts.gender].some((e) => e.name === given && e.culture === own),
          name
        ).toBe(true);
        expect(name.startsWith(`${parts.title} ${given} `), name).toBe(true);
        if (parts.nickname) expect(name.endsWith(` ${whole(parts.nickname)}`), name).toBe(true);
        // Второй элемент — слово или пара «частица и место», «отец и отчество».
        const second = parts.second;
        const last = typeof second === "string" ? second : second[1];
        expect(name.toLowerCase(), name).toContain(last.toLowerCase());
        rules.add(parts.rule);
      }
      expect(rules.has("patronymic")).toBe(true);
      expect(rules.has("toponymic")).toBe(true);
    }
  );
});
