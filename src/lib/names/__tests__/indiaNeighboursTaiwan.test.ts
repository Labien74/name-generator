import { describe, expect, it } from "vitest";
import { generateNamesWithOrigin, hasRealisticPeriod, titlesFor } from "../generateNames";
import { COMMUNITY_SHARE } from "../datasets/communities";
import { countriesByRegion } from "../datasets/countries";
import {
  indianFemaleClassical,
  indianFemaleIndoPersian,
  indianMaleByPeriod,
} from "../datasets/indianHistoricalNames";
import {
  NEIGHBOUR_SECONDS,
  NEIGHBOUR_SOURCES,
  type NeighbourBand,
} from "../datasets/indiaNeighboursTaiwanNames";
import { realisticDataset } from "../datasets/realistic";
import { realisticPeriodSurnames } from "../datasets/realisticPeriodSurnames";
import { surnameGender } from "../datasets/surnameGender";
import { wadeGiles } from "../datasets/wadeGiles";
import { originLabel } from "@/app/labels";
import type { RealisticPeriod } from "../types";

const EARLY = ["600_1100", "1100_1300", "1300_1550", "1550_1800"] as const;
const BANDS: NeighbourBand[] = [...EARLY, "1800_1900", "20th_century", "21st_century"];
const GENDERS = ["male", "female"] as const;
type G = (typeof GENDERS)[number];
const COUNTRIES = ["bangladesh", "nepal", "pakistan", "taiwan"] as const;
type Id = (typeof COUNTRIES)[number];

const regionOf = (id: Id) => (id === "taiwan" ? "china" : "india");
const periodOf = (id: Id, band: NeighbourBand) => `${regionOf(id)}_${band}` as RealisticPeriod;
const rowOf = (id: Id) =>
  countriesByRegion[regionOf(id)].find((country) => country.id === id)!.cultures;
const entries = (id: Id, band: NeighbourBand, gender: G) =>
  realisticDataset[periodOf(id, band)][gender].filter(({ culture }) =>
    rowOf(id).includes(culture!)
  );
const namesOf = (id: Id, band: NeighbourBand, gender: G) =>
  entries(id, band, gender).map(({ name }) => name);
const present = (id: Id, band: NeighbourBand) => [
  ...new Set(entries(id, band, "male").map(({ culture }) => culture!)),
];
const filled = (id: Id, band: NeighbourBand) =>
  id !== "taiwan" || !["600_1100", "1100_1300", "1300_1550"].includes(band);
const CELLS = COUNTRIES.flatMap((id) =>
  BANDS.filter((band) => filled(id, band)).map((band) => [id, band] as const)
);
const FEMALE_SECOND =
  /^(Begum|Khatun|Khanam|Banu|Bibi|Akter|Akhter|Sultana|Devi|Dasi|Kaur)$/;
const poolOf = (id: Id, band: NeighbourBand, culture: string, gender: G) =>
  (realisticPeriodSurnames[periodOf(id, band)]![culture] ?? []).filter((word) => {
    if (culture === "PK") return true;
    const required = surnameGender(culture === "indus_hindu" ? "sikh" : "south_asian", word);
    return !required || required === gender;
  });
const draw = (id: Id, band: NeighbourBand, gender: G, includeTitle = false) =>
  generateNamesWithOrigin({
    setting: "realistic", gender, count: 60, region: regionOf(id), country: id, century: band,
    includeTitle,
  });

/** Было до v0.53.0, муж/жен. */
// У Пакистана XIX века было 90: в v0.64.1 ушёл обломок `Uddin`.
const BEFORE: Partial<Record<Id, Partial<Record<NeighbourBand, [number, number]>>>> = {
  bangladesh: { "1800_1900": [36, 5], "21st_century": [10, 0] },
  nepal: { "1800_1900": [12, 0], "21st_century": [10, 10] },
  pakistan: { "1800_1900": [89, 47], "20th_century": [65, 60], "21st_century": [63, 61] },
  taiwan: { "1800_1900": [27, 0], "21st_century": [10, 10] },
};

/** Пришлые до 1100 года — мусульмане, после — индусы и сикхи. */
const MINORITY = (band: NeighbourBand) => (band === "600_1100" ? "indus_muslim" : "indus_hindu");
/** Нисбы приезжих из Ирана, Аравии и Средней Азии. */
const FOREIGN_NISBAS = [
  "Bukhari", "Ghaznavi", "Sabzwari", "Tirmizi", "Kirmani", "Arghun", "Lodi", "Beg", "Tabrizi",
];

describe("Бангладеш, Непал, Пакистан и Тайвань по векам", () => {
  it("в каждой заполненной клетке не меньше тридцати имён на пол", () => {
    for (const [id, band] of CELLS)
      for (const gender of GENDERS)
        expect.soft(namesOf(id, band, gender).length, `${band} ${id} ${gender}`)
          .toBeGreaterThanOrEqual(30);
  });

  it("местных имён не стало меньше", () => {
    for (const [id, bands] of Object.entries(BEFORE) as [Id, (typeof BEFORE)[Id]][])
      for (const [band, counts] of Object.entries(bands!) as [NeighbourBand, number[]][])
        GENDERS.forEach((gender, index) =>
          expect(namesOf(id, band, gender).length, `${band} ${id} ${gender}`)
            .toBeGreaterThanOrEqual(counts[index])
        );
  });

  it("Тайвань до 1550 года честно пуст: записей ноль", () => {
    for (const id of COUNTRIES)
      for (const band of BANDS)
        expect(hasRealisticPeriod(regionOf(id), band, "any", id), `${band} ${id}`)
          .toBe(filled(id, band));
  });

  it("внутри культуры имя не записано дважды", () => {
    for (const [id, band] of CELLS)
      for (const gender of GENDERS) {
        const keys = entries(id, band, gender).map((e) => `${e.culture} ${e.name}`);
        expect(new Set(keys).size, `${band} ${id} ${gender}`).toBe(keys.length);
      }
  });

  it("доборы отделены от подсчёта и взяты откуда сказано", () => {
    for (const band of BANDS)
      for (const gender of GENDERS) {
        const seen = new Set<string>();
        for (const [source, bands] of Object.entries(NEIGHBOUR_SOURCES))
          for (const [culture, names] of Object.entries(bands[band] ?? {}))
            for (const name of names[gender] ?? []) {
              const key = `${culture} ${name}`;
              expect.soft(seen.has(key), `${source} ${band} ${key}`).toBe(false);
              seen.add(key);
            }
        const fund: string[] =
          gender === "female"
            ? [...indianFemaleClassical, ...indianFemaleIndoPersian]
            : (indianMaleByPeriod[band as (typeof EARLY)[number]] ?? []);
        for (const names of Object.values(NEIGHBOUR_SOURCES.fund[band] ?? {}))
          for (const name of names[gender] ?? []) expect.soft(fund, `${band} ${name}`).toContain(name);
      }
  });

  it("с XIX века имена подсчитаны: вручную не больше пятой части", () => {
    for (const band of ["1800_1900", "20th_century", "21st_century"] as const)
      for (const [culture, names] of Object.entries(NEIGHBOUR_SOURCES.byHand[band] ?? {}))
        for (const gender of GENDERS) {
          const total = realisticDataset[
            `${culture === "TW" ? "china" : "india"}_${band}` as RealisticPeriod
          ][gender].filter((entry) => entry.culture === culture).length;
          expect(((names[gender] ?? []).length) / total, `${band} ${culture}`).toBeLessThan(0.2);
        }
    expect(Object.keys(NEIGHBOUR_SECONDS.byHand)).not.toContain("modern");
  });

  it("все пришлые Пакистана до 1800 года — не больше 30% имён и вторых элементов", () => {
    for (const band of EARLY)
      for (const gender of GENDERS) {
        const minority = MINORITY(band);
        const all = entries("pakistan", band, gender);
        const strangers = all.filter(({ culture }) => culture === minority);
        expect.soft(strangers.length, band).toBeGreaterThan(0);
        expect.soft(strangers.length / all.length, `имена ${band} ${gender}`)
          .toBeLessThanOrEqual(COMMUNITY_SHARE);
        const seconds = present("pakistan", band).flatMap((culture) =>
          poolOf("pakistan", band, culture, gender).map((word) => ({ culture, word }))
        );
        const foreign = seconds.filter(
          ({ culture, word }) => culture === minority || FOREIGN_NISBAS.includes(word)
        );
        expect.soft(foreign.length / seconds.length, `вторые ${band} ${gender}`)
          .toBeLessThanOrEqual(COMMUNITY_SHARE);
      }
  });

  it("пришлых нисб у бенгальцев не больше 30%, до 1100 года мусульман нет", () => {
    expect(present("bangladesh", "600_1100")).toEqual(["bengal_hindu"]);
    for (const band of BANDS)
      for (const culture of present("bangladesh", band))
        for (const gender of GENDERS) {
          const pool = poolOf("bangladesh", band, culture, gender);
          const foreign = pool.filter((word) => FOREIGN_NISBAS.includes(word));
          expect.soft(foreign.length / pool.length, `${band} ${culture}`)
            .toBeLessThanOrEqual(COMMUNITY_SHARE);
        }
    for (const band of ["1300_1550", "1550_1800", "1800_1900", "20th_century", "21st_century"] as const)
      expect(present("bangladesh", band), band).toHaveLength(2);
  });

  it("второй элемент свой: бенгалец-мусульманин не бывает Чакраборти", () => {
    for (const [id, band] of CELLS)
      for (const gender of GENDERS)
        for (const { name, origin } of draw(id, band, gender)) {
          const culture = "culture" in origin! ? origin.culture! : "";
          const fits = entries(id, band, gender).some((entry) => {
            if (entry.culture !== culture || !name.startsWith(`${entry.name} `)) return false;
            const second = name.slice(entry.name.length + 1);
            return poolOf(id, band, culture, gender).some(
              (word) => (id === "taiwan" ? word.toUpperCase() : word) === second
            );
          });
          expect(fits, `${band} ${id}: ${name}`).toBe(true);
        }
  });

  it("Begum, Devi и Kaur — только у женщин, Singh сикха — только у мужчин", () => {
    for (const id of ["bangladesh", "nepal", "pakistan"] as const)
      for (const band of BANDS) {
        if (id === "pakistan" && !(EARLY as readonly string[]).includes(band)) continue;
        for (const { name } of draw(id, band, "male"))
          expect(name.split(" ").at(-1), `${band} ${id}`).not.toMatch(FEMALE_SECOND);
      }
    for (const { name } of draw("pakistan", "1550_1800", "female"))
      expect(name).not.toMatch(/ Singh$/);
  });

  it("имя не повторяет собственный второй элемент", () => {
    for (const [id, band] of CELLS)
      for (const gender of GENDERS)
        for (const { name, culture } of entries(id, band, gender))
          if (culture !== "PK")
            expect.soft(poolOf(id, band, culture!, gender), `${band} ${name}`)
              .not.toContain(name.split(" ").at(-1));
  });

  it("вторых элементов хватает", () => {
    for (const [id, band] of CELLS)
      for (const gender of GENDERS) {
        const all = present(id, band).flatMap((culture) => poolOf(id, band, culture, gender));
        expect.soft(new Set(all).size, `${band} ${id} ${gender}`).toBeGreaterThanOrEqual(20);
      }
    expect(realisticPeriodSurnames.india_1800_1900!.NP.length).toBeGreaterThanOrEqual(30);
  });
});

describe("Тайвань пишется по-островному", () => {
  it("переводит пиньинь", () => {
    const pairs = {
      Zhiming: "Chih-ming", Guangqi: "Kuang-chi", Shuzhen: "Shu-chen", Xiuying: "Hsiu-ying",
      Zhiyuan: "Chih-yuan", Yuemei: "Yueh-mei", Jianguo: "Chien-kuo", Chenggong: "Cheng-kung",
      Rulin: "Ju-lin", Yongji: "Yung-chi", Qiuxiang: "Chiu-hsiang", Ziyi: "Tzu-yi",
    };
    for (const [pinyin, island] of Object.entries(pairs)) expect(wadeGiles(pinyin)).toBe(island);
    expect(wadeGiles("Smith")).toBeUndefined();
  });

  it("имя через дефис, вторая часть строчная, фамилия капсом", () => {
    for (const band of BANDS.filter((band) => filled("taiwan", band)))
      for (const gender of GENDERS)
        for (const { name } of draw("taiwan", band, gender))
          expect(name, band).toMatch(/^[A-Z][a-z]*(-[a-z]+)? [A-Z]+$/);
  });

  it("ни пиньиня, ни японцев и маньчжуров среди фамилий", () => {
    for (const band of BANDS.filter((band) => filled("taiwan", band))) {
      const pool = realisticPeriodSurnames[periodOf("taiwan", band)]![present("taiwan", band)[0]];
      expect(pool, band).toEqual(expect.arrayContaining(["Chen", "Lin", "Huang", "Tsai", "Hsieh"]));
      for (const word of ["Zhang", "Xu", "Nomura", "Aisin Gioro", "Islamuly", "Tân"])
        expect(pool, band).not.toContain(word);
    }
  });
});

describe("титулы соседей Индии и Тайваня", () => {
  const texts = (id: Id, band: NeighbourBand, gender: G, culture: string) =>
    titlesFor(periodOf(id, band), gender, culture).map(({ text }) => text);

  it("у каждого пола не меньше шести, и титул не совпадает с именем", () => {
    for (const [id, band] of CELLS)
      for (const culture of present(id, band))
        for (const gender of GENDERS) {
          const own = texts(id, band, gender, culture);
          expect.soft(own.length, `${band} ${culture} ${gender}`).toBeGreaterThanOrEqual(6);
          const names = entries(id, band, gender).filter((e) => e.culture === culture);
          for (const { name } of names) expect.soft(own, `${band} ${culture}`).not.toContain(name);
        }
  });

  it("титул не повторяет второй элемент: `Begum Razia Begum` не выходит", () => {
    for (const [id, band] of CELLS.filter(([, band]) => band !== "21st_century"))
      for (const gender of GENDERS)
        for (let batch = 0; batch < 8; batch++)
          for (const { name } of draw(id, band, gender, true)) {
            const words = name.split(" ");
            expect(words[0], `${band} ${id}: ${name}`).not.toBe(words.at(-1));
          }
  });

  it("титул стоит в своей вере, стране и веке", () => {
    for (const band of ["1800_1900", "20th_century"] as const) {
      expect(texts("bangladesh", band, "male", "BD")).toContain("Maulvi");
      for (const [id, culture] of [["bangladesh", "BD"], ["pakistan", "PK"]] as const)
        for (const word of ["Swami", "Mahant", "Pandit", "Guru"])
          expect(texts(id, band, "male", culture), `${band} ${culture}`).not.toContain(word);
      expect(texts("bangladesh", band, "male", "bengal_hindu")).not.toContain("Maulvi");
    }
    expect(texts("nepal", "1550_1800", "male", "nepal")).toContain("Kaji");
    expect(texts("nepal", "600_1100", "male", "nepal")).not.toContain("Kaji");
    expect(texts("nepal", "1800_1900", "male", "NP")).not.toContain("Nawab");
    expect(texts("pakistan", "600_1100", "male", "indus_hindu")).not.toContain("Sultan");
    expect(texts("pakistan", "1550_1800", "male", "indus_hindu")).toContain("Sardar");
    for (const gender of GENDERS)
      for (const word of ["Comrade", "Cadre", "Commissar", "Warlord"])
        expect(texts("taiwan", "20th_century", gender, "TW")).not.toContain(word);
    expect(texts("taiwan", "1550_1800", "male", "taiwan")).not.toContain("Bannerman");
  });
});

describe("подписи происхождения", () => {
  it("называют общину и страну", () => {
    const label = (period: string, culture: string) =>
      originLabel({ period: period as RealisticPeriod, culture });
    expect(label("india_1300_1550", "bengal_hindu")).toBe("Bengal · 1300–1550");
    expect(label("india_1300_1550", "bengal_muslim")).toBe("Bengal · 1300–1550");
    expect(label("india_20th_century", "bengal_hindu")).toContain("Bengal");
    expect(label("india_1550_1800", "indus_muslim")).toBe("Sindh & Punjab · 1550–1800");
    expect(label("china_1550_1800", "taiwan")).toBe("Taiwan · 1550–1800");
  });
});
