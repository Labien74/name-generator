import { describe, expect, it } from "vitest";
import type { CompoundByname } from "../types";
import {
  compoundOf,
  generateNames,
  FANTASY_CULTURE_MIN_POOL,
} from "../generateNames";
import {
  fantasyCompoundByname,
  fantasyCompoundStems,
  fantasyCompoundHeads,
} from "../datasets/fantasyCompoundBynames";
import { norseCompoundByname } from "../datasets/nordicHistorical";

/**
 * Прозвище-словосложение: `Iron-Hand`, `Bloodaxe`.
 *
 * Зачем оно вообще, когда эпитеты уже есть: готовых эпитетов 42 в фэнтези и
 * 12 в реалистике, и список растёт только тем, что в него впишут. Основа плюс
 * вершина дают произведение, а не сумму, — тот же приём, которым патронимы
 * дают бинамы из имён (см. realisticBynames).
 *
 * Канон за обеими руками: у нордов TES `Deep-Raed`, `Hearth-Healer`,
 * `Long-Leg`, `Red-tooth` — 143 прозвища из 848; в истории Harald Bluetooth,
 * Eirik Bloodaxe, Ivar Ironside, Harald Fairhair, Svein Forkbeard.
 */
describe("прозвище-словосложение", () => {
  it("собирается из основы и вершины правила", () => {
    const rule = {
      kind: "compound",
      stems: ["Iron"],
      heads: ["Hand"],
      joiner: "-",
    } satisfies CompoundByname;
    expect(compoundOf(rule)).toBe("Iron-Hand");
  });

  it("склейка без разделителя даёт слитную форму историографии", () => {
    const rule = {
      kind: "compound",
      stems: ["Blood"],
      heads: ["axe"],
      joiner: "",
    } satisfies CompoundByname;
    expect(compoundOf(rule)).toBe("Bloodaxe");
  });

  it("берёт обе половины только из своих списков", () => {
    for (let i = 0; i < 200; i += 1) {
      const text = compoundOf(fantasyCompoundByname);
      const [stem, head] = text.split("-");
      expect(fantasyCompoundStems, text).toContain(stem);
      expect(fantasyCompoundHeads, text).toContain(head);
    }
  });

  /**
   * Тот же порог, что у фамилий: группа из шести, ниже 10% совпадений.
   * Произведение двух списков обязано его брать с запасом — иначе механизм не
   * окупает себя против готового списка.
   */
  it("перемножением берёт порог с запасом", () => {
    const fantasy = fantasyCompoundStems.length * fantasyCompoundHeads.length;
    const norse =
      norseCompoundByname.stems.length * norseCompoundByname.heads.length;
    expect(fantasy).toBeGreaterThanOrEqual(FANTASY_CULTURE_MIN_POOL);
    expect(norse).toBeGreaterThanOrEqual(FANTASY_CULTURE_MIN_POOL);
  });

  it("в фэнтези прозвище бывает и составным, и прежним «the X»", () => {
    const names = generateNames({
      setting: "fantasy",
      gender: "neutral",
      count: 400,
      includeNickname: true,
    });
    const compound = names.filter((name) => {
      const [stem, head] = (name.split(" ").at(-1) ?? "").split("-");
      return fantasyCompoundStems.includes(stem) && fantasyCompoundHeads.includes(head);
    });
    const classic = names.filter((name) => / the [A-Z]/.test(name));
    expect(compound.length, "составных не выпало ни одного").toBeGreaterThan(20);
    expect(classic.length, "прежняя форма пропала").toBeGreaterThan(20);
  });

  it("у скандинавов прозвище составное наравне с «the Red»", () => {
    const names = generateNames({
      setting: "realistic",
      gender: "male",
      count: 600,
      region: "northern_europe",
      century: "1100_1300",
    });
    const compound = names.filter((name) =>
      norseCompoundByname.heads.some((head) => name.endsWith(head))
    );
    expect(compound.length, "слитных прозвищ не выпало").toBeGreaterThan(5);
  });
});
