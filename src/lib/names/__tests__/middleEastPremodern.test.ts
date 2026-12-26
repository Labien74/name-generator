import { describe, expect, it } from "vitest";
import { originLabel } from "../../../app/labels";
import { patronymicOf } from "../compose";
import { COMMUNITY_SHARE } from "../datasets/communities";
import { countriesByRegion } from "../datasets/countries";
import { menaFemaleClassical, menaFemaleOttoman, menaMaleByPeriod } from "../datasets/menaNames";
import {
  ARAB_MEN,
  ARAB_WOMEN,
  middleEastCounted,
  middleEastPremodern,
  MIDDLE_EAST_FROM_FUND,
  MIDDLE_EAST_FROM_NEIGHBOUR,
  MIDDLE_EAST_WOMEN_BY_HAND,
  type MiddleEastBand,
} from "../datasets/middleEastPremodernNames";
import { realisticBynames } from "../datasets/realisticBynames";
import { realisticDataset } from "../datasets/realistic";
import { realisticPeriodSurnames } from "../datasets/realisticPeriodSurnames";
import { surnameGender } from "../datasets/surnameGender";
import { generateNamesWithOrigin, hasRealisticPeriod, titlesFor } from "../generateNames";
import type { Gender, RealisticPeriod } from "../types";

/**
 * Ближний Восток и Северная Африка, 600–1800: страны отвечают своими именами,
 * вторыми элементами и титулами. До v0.52.0 на регион было две строки — «Arab &
 * Persian lands before 1800» и «Turkey & Ottomans» с 1300 года.
 */
const GENDERS = ["male", "female"] as const;
const BANDS: MiddleEastBand[] = ["600_1100", "1100_1300", "1300_1550", "1550_1800"];
const periodOf = (band: MiddleEastBand): RealisticPeriod => `mena_${band}`;

/** Страны, у которых записей хватило; остальные пусты, цифры — в README. */
const FILLED: Record<MiddleEastBand, string[]> = {
  "600_1100": [
    "algeria", "egypt", "iran", "iraq", "morocco", "palestine", "saudi_arabia", "syria",
    "tunisia", "turkey", "yemen",
  ],
  "1100_1300": [
    "algeria", "egypt", "iran", "iraq", "morocco", "palestine", "saudi_arabia", "syria", "turkey",
    "yemen",
  ],
  "1300_1550": [
    "algeria", "egypt", "iran", "iraq", "lebanon", "morocco", "palestine", "saudi_arabia",
    "syria", "tunisia", "turkey", "yemen",
  ],
  "1550_1800": [
    "algeria", "egypt", "iran", "iraq", "lebanon", "morocco", "oman", "palestine",
    "saudi_arabia", "syria", "tunisia", "turkey", "yemen",
  ],
};
const ROWS = countriesByRegion.mena.filter(({ id }) => id !== "arab_persian");
const rowOf = (id: string) => countriesByRegion.mena.find((row) => row.id === id)!;

const ENOUGH = 30;
/** Где записей не хватило даже с добором, стоит замер, а не цель. */
const THIN: Record<string, number> = {};

/**
 * Имён до v0.52.0, мужских и женских: меньше стать не должно. Мужские 400, 218,
 * 162 и 171 уменьшены в v0.64.1: ушли титулы, обломки и двойники одного имени
 * (`Qadi`, `Abw`, `Abi Bakr` рядом с `Abu Bakr`).
 */
const BEFORE: Record<MiddleEastBand, Record<string, [number, number]>> = {
  "600_1100": { arab_persian: [385, 136] },
  "1100_1300": { arab_persian: [213, 136] },
  "1300_1550": { arab_persian: [152, 136], turkey: [57, 209] },
  "1550_1800": { arab_persian: [163, 136], turkey: [91, 209] },
};

const own = (band: MiddleEastBand, gender: Gender, cultures: string[]) => [
  ...new Set(
    realisticDataset[periodOf(band)][gender]
      .filter(({ culture }) => culture !== undefined && cultures.includes(culture))
      .map(({ name }) => name)
  ),
];
const present = (band: MiddleEastBand, cultures: string[]) =>
  cultures.filter((culture) => own(band, "male", [culture]).length > 0);

const GREEK = "anatolia_greek";
const codeOf = (culture: string) => (culture === GREEK ? "byzantium" : "arabic");
const poolOf = (band: MiddleEastBand, gender: Gender, culture: string) =>
  (realisticPeriodSurnames[periodOf(band)]?.[culture] ?? []).filter((surname) => {
    const required = surnameGender(codeOf(culture), surname);
    return required === undefined || required === gender;
  });
const secondsOf = (band: MiddleEastBand, gender: Gender, culture: string): Set<string> =>
  new Set(
    (realisticBynames[periodOf(band)]?.[culture] ?? []).flatMap((rule) => {
      if (rule.kind === "surname") return poolOf(band, gender, culture);
      if (rule.kind !== "patronymic") return [];
      return own(band, "male", [culture]).map((father) =>
        patronymicOf(father, gender === "female" ? rule.female : rule.male)
      );
    })
  );

/** Написания, по которым чужой язык виден сразу; общие мусульманские сюда не входят. */
const MARKERS: Record<string, string[]> = {
  turkic: [
    "Aybak", "Baybars", "Qalawun", "Lajin", "Sanjar", "Balaban", "Balban", "Qaitbay", "Inal",
    "Jaqmaq", "Barquq", "Tuman", "Sudun", "Qutlubugha", "Altinbugha", "Qurqmas", "Qurqmaz",
    "Zengi", "Anushtakin", "Tankiz", "Arslan", "Budaq", "Bugha", "Gokbori", "Askar", "Khumarawayh",
    "Tulun", "Kaydar", "Togha", "Tapduk", "Barkiyaruq", "Turgut", "Kilij", "Ertugrul", "Shajar",
    "Tunshuq", "Khawand", "Qaratis", "Chichek", "Selcan", "Mehmed", "Murad", "Terken", "Qutlugh",
  ],
  mongol: ["Arghun", "Ghazan", "Oljaitu", "Suyurghatmish", "Sorghaghtani", "Bagdat", "Buluqhan"],
  persian: [
    "Rustam", "Rustum", "Bahram", "Shapur", "Khaqan", "Shahriyar", "Jamshid", "Tahmasp", "Behzad",
    "Iskandar", "Bakhtiyar", "Asfandyar", "Ispand", "Najafqulu", "Turan-Shah", "Shirkuh", "Marzuban",
    "Marjan", "Mardavij", "Firuz", "Fayruz", "Shahrukh", "Manuchehr", "Farhad", "Buran", "Boran",
    "Banafsha", "Dilshad", "Shirin", "Gulnar", "Parikhan", "Mahinbanu", "Roshanak", "Shahrbanu",
    "Narjis", "Kaykhusraw", "Kaykaus", "Kayqubad", "Pehlivan",
  ],
  greek: ["Ioannes", "Georgios", "Theodoros", "Konstantinos", "Manuel", "Eirene", "Eudokia", "Anna"],
  crusader: ["Baldwin", "Raymond", "Bohemond", "Guy", "Isabelle", "Sibylla", "Hugh", "Jean"],
  arabicTribal: ["Quraysh", "Tamim", "Kab", "Wahb", "Mudar", "Uqba", "Muawiya", "Hujr"],
};
const FOREIGN: Record<string, string[]> = {
  iran: ["turkic", "mongol", "greek", "crusader", "arabicTribal"],
  turkey: ["mongol", "greek", "crusader", "arabicTribal"],
};
const ARAB_FOREIGN = ["turkic", "mongol", "persian", "greek", "crusader"];

/** Нисбы по краю, откуда человек пришёл. */
const NISBAS: Record<string, string[]> = {
  iran: [
    "Razi", "Isfahani", "Shirazi", "Qazwini", "Tusi", "Tabrizi", "Suhrawardi", "Khurasani",
    "Horasani", "Tabatabai", "Ajami", "Jurjani", "Hamadani",
  ],
  centralAsia: ["Balkhi", "Khwarazmi", "Marwazi", "Farghani", "Turkumani", "Bukhari"],
  india: ["Hindi", "Sindi"],
  anatolia: ["Rumi", "Anadoli", "Konevi", "Qunawi"],
  kurdistan: ["Kurdi", "Barzanji"],
  iraq: ["Baghdadi", "Mawsili", "Basri", "Askari"],
  syria: ["Dimashqi", "Halabi", "Karaki", "Nabulsi", "Amili"],
  egypt: ["Misri", "Haytami", "Sakhawi", "Samhudi"],
  maghreb: ["Maghribi", "Fasi", "Tilimsani", "Tazi", "Miknasi", "Tarabulusi", "Waghlisi"],
  andalus: ["Andalusi", "Ishbili", "Rundi", "Shatibi"],
  arabia: ["Hijazi", "Najdi", "Makki", "Madani", "Bahrani", "Ahsai", "Khatti", "Yafii"],
  africa: ["Zaylai"],
  arabTribes: ["Tamimi", "Sulami", "Qushayri", "Khuzai", "Kindi", "Ansari"],
};
const HOME: Record<string, string[]> = {
  algeria: ["maghreb", "arabTribes"],
  morocco: ["maghreb", "arabTribes"],
  tunisia: ["maghreb", "arabTribes"],
  egypt: ["egypt", "arabTribes"],
  iran: ["iran", "centralAsia"],
  iraq: ["iraq", "arabTribes"],
  lebanon: ["syria", "maghreb", "arabTribes"],
  oman: ["arabia", "arabTribes"],
  palestine: ["syria", "arabTribes"],
  saudi_arabia: ["arabia", "arabTribes"],
  syria: ["syria", "arabTribes"],
  turkey: ["anatolia"],
  yemen: ["arabia", "arabTribes"],
};
const bare = (nisba: string) => nisba.replace(/^al-/, "").replace(/iyya$/, "i");

describe("Ближний Восток и Северная Африка 600–1800 по странам", () => {
  it("у каждой заполненной страны хватает имён обоих полов", () => {
    for (const band of BANDS)
      for (const id of FILLED[band])
        for (const gender of GENDERS) {
          const label = `${band} ${id} ${gender}`;
          expect
            .soft(own(band, gender, rowOf(id).cultures).length, label)
            .toBeGreaterThanOrEqual(THIN[label] ?? ENOUGH);
        }
  });

  it("местных имён не стало меньше", () => {
    for (const band of BANDS)
      for (const [id, counts] of Object.entries(BEFORE[band]))
        GENDERS.forEach((gender, index) =>
          expect(own(band, gender, rowOf(id).cultures).length, `${band} ${id} ${gender}`)
            .toBeGreaterThanOrEqual(counts[index])
        );
  });

  it("клетки без записей честно пусты", () => {
    for (const band of BANDS)
      for (const { id } of ROWS)
        expect(hasRealisticPeriod("mena", band, "any", id), `${band} ${id}`)
          .toBe(FILLED[band].includes(id));
  });

  it("клетка держится не меньше чем на десяти подсчитанных мужских именах", () => {
    for (const band of BANDS)
      for (const [culture, names] of Object.entries(middleEastCounted[band].male))
        expect.soft(names.length, `${band} ${culture}`).toBeGreaterThanOrEqual(10);
  });

  it("внутри культуры имя не записано дважды", () => {
    for (const band of BANDS)
      for (const gender of GENDERS) {
        const keys = realisticDataset[periodOf(band)][gender].map((e) => `${e.culture} ${e.name}`);
        expect(new Set(keys).size, `${band} ${gender}`).toBe(keys.length);
      }
  });

  it("доборы отделены от подсчёта и взяты откуда сказано", () => {
    const sources: Record<Gender, (band: MiddleEastBand) => string[]> = {
      male: (band) => menaMaleByPeriod[band],
      female: () => [...menaFemaleClassical, ...menaFemaleOttoman],
      neutral: () => [],
    };
    for (const band of BANDS)
      for (const gender of GENDERS) {
        const counted = middleEastCounted[band][gender];
        const borrowed = [MIDDLE_EAST_FROM_NEIGHBOUR, MIDDLE_EAST_FROM_FUND].map(
          (table) => table[band][gender]
        );
        if (gender === "female") borrowed.push(MIDDLE_EAST_WOMEN_BY_HAND[band]);
        for (const table of borrowed)
          for (const [culture, names] of Object.entries(table)) {
            expect(middleEastPremodern[band][gender][culture], `${band} ${culture}`).toBeDefined();
            for (const name of names)
              expect.soft(counted[culture] ?? [], `${band} ${culture}`).not.toContain(name);
          }
        for (const [culture, names] of Object.entries(MIDDLE_EAST_FROM_FUND[band][gender]))
          for (const name of names)
            expect.soft(sources[gender](band), `${band} ${culture} ${name}`).toContain(name);
      }
  });

  it("арабский костяк — имена всех арабских стран, персидских и тюркских в нём нет", () => {
    for (const band of BANDS)
      for (const name of [...ARAB_MEN[band], ...ARAB_WOMEN[band]])
        for (const language of ARAB_FOREIGN)
          expect(MARKERS[language], `${band} ${name}`).not.toContain(name);
  });

  it("все пришлые вместе — не больше 30% имён", () => {
    for (const band of BANDS)
      for (const id of FILLED[band])
        for (const gender of GENDERS) {
          const names = own(band, gender, rowOf(id).cultures);
          const strange = new Set((FOREIGN[id] ?? ARAB_FOREIGN).flatMap((key) => MARKERS[key]));
          // В 600–1100 годах Анатолия и есть греческая.
          if (id === "turkey") {
            if (band === "600_1100") continue;
            for (const name of own(band, gender, [GREEK])) strange.add(name);
          }
          const foreign = names.filter((name) => strange.has(name));
          expect
            .soft(foreign.length / names.length, `${band} ${id} ${gender}: ${foreign.join(", ")}`)
            .toBeLessThanOrEqual(COMMUNITY_SHARE);
        }
  });

  it("все пришлые вместе — не больше 30% вторых элементов", () => {
    for (const band of BANDS)
      for (const id of FILLED[band])
        for (const gender of GENDERS) {
          if (id === "turkey" && band === "600_1100") continue;
          const cultures = present(band, rowOf(id).cultures);
          const nisbas = cultures.flatMap((culture) => poolOf(band, gender, culture));
          const strange = new Set(
            Object.entries(NISBAS)
              .filter(([origin]) => !HOME[id].includes(origin))
              .flatMap(([, list]) => list)
          );
          const greek = new Set(cultures.includes(GREEK) ? poolOf(band, gender, GREEK) : []);
          const foreign = nisbas.filter((nisba) => strange.has(bare(nisba)) || greek.has(nisba));
          expect
            .soft(foreign.length / nisbas.length, `${band} ${id} ${gender}: ${foreign.join(", ")}`)
            .toBeLessThanOrEqual(COMMUNITY_SHARE);
        }
  });

  it("перс не выпадает в Египте, а греки Анатолии живут только до 1300 года", () => {
    const persian = new Set(MARKERS.persian);
    for (const band of BANDS)
      for (const id of ["egypt", "morocco", "tunisia", "algeria", "yemen"].filter((country) =>
        FILLED[band].includes(country)
      ))
        for (const gender of GENDERS)
          expect(
            own(band, gender, rowOf(id).cultures).filter(
              // Фатимидские и йеменские персы записаны, но это одно имя на список.
              (name) => persian.has(name) && name !== "Fayruz"
            ),
            `${band} ${id}`
          ).toEqual([]);
    expect(present("600_1100", rowOf("turkey").cultures)).toEqual([GREEK]);
    expect(present("1100_1300", rowOf("turkey").cultures).sort()).toEqual([GREEK, "seljuk"]);
    expect(present("1300_1550", rowOf("turkey").cultures)).toEqual(["ottoman"]);
  });

  it("вторых элементов хватает: нисб двадцать, у оманцев и сельджуков тоже", () => {
    for (const band of BANDS)
      for (const id of FILLED[band])
        for (const culture of present(band, rowOf(id).cultures)) {
          if (culture === GREEK) continue;
          for (const gender of GENDERS)
            expect.soft(poolOf(band, gender, culture).length, `${band} ${culture} ${gender}`)
              .toBeGreaterThanOrEqual(18);
        }
  });

  it("нисба согласована с полом: у араба по-арабски, у перса и турка неизменна", () => {
    for (const band of BANDS)
      for (const id of FILLED[band])
        for (const culture of present(band, rowOf(id).cultures)) {
          if (culture === GREEK) continue;
          const women = poolOf(band, "female", culture);
          const men = poolOf(band, "male", culture);
          expect.soft(women.filter((nisba) => /^al-.*[^y]i$/.test(nisba)), `${band} ${culture}`)
            .toEqual([]);
          expect.soft(men.filter((nisba) => /iyya$/.test(nisba)), `${band} ${culture}`).toEqual([]);
          const articled =
            !["seljuk", "ottoman"].includes(culture) && (culture !== "iran" || band === "600_1100");
          if (articled) for (const nisba of men) expect(nisba, `${band} ${culture}`).toMatch(/^al-/);
          else expect(men, `${band} ${culture}`).toEqual(women);
        }
  });

  it("выбранная страна отвечает своим именем и своим вторым элементом", () => {
    for (const band of BANDS)
      for (const id of FILLED[band])
        for (const gender of GENDERS) {
          const cultures = present(band, rowOf(id).cultures);
          const names = own(band, gender, cultures);
          const seconds = new Set(
            cultures.flatMap((culture) => [...secondsOf(band, gender, culture)])
          );
          for (const { name } of generateNamesWithOrigin({
            setting: "realistic", gender, count: 20, region: "mena", country: id, century: band,
          })) {
            const fits = names.some(
              (given) => name.startsWith(`${given} `) && seconds.has(name.slice(given.length + 1))
            );
            expect(fits, `${band} ${id}: ${name}`).toBe(true);
          }
        }
  });

  it("регион без страны по-прежнему отвечает и общим списком, и странами", () => {
    for (const band of BANDS) {
      const cultures = new Set(
        realisticDataset[periodOf(band)].male.map(({ culture }) => culture)
      );
      expect(cultures.has("mena"), band).toBe(true);
      expect(cultures.has("egypt"), band).toBe(true);
    }
    const origin = (culture: string) => originLabel({ period: "mena_1100_1300", culture });
    expect(origin("seljuk")).toBe("Seljuk Anatolia · 1100–1300");
    expect(origin("anatolia_greek")).toBe("Byzantine Anatolia · 1100–1300");
    expect(origin("hejaz")).toBe("Hejaz & Arabia · 1100–1300");
    expect(origin("egypt")).toBe("Egypt · 1100–1300");
  });
});

describe("титулы Ближнего Востока", () => {
  const texts = (band: MiddleEastBand, gender: Gender, culture: string) =>
    titlesFor(periodOf(band), gender, culture).map(({ text }) => text);
  const CELLS = BANDS.flatMap((band) =>
    FILLED[band].flatMap((id) =>
      present(band, rowOf(id).cultures).map((culture) => [band, culture] as const)
    )
  );

  it("у каждого пола не меньше шести слов", () => {
    for (const [band, culture] of CELLS)
      for (const gender of GENDERS)
        expect.soft(texts(band, gender, culture).length, `${band} ${culture} ${gender}`)
          .toBeGreaterThanOrEqual(6);
  });

  it("титул не совпадает с личным именем той же культуры", () => {
    for (const [band, culture] of CELLS)
      for (const gender of GENDERS) {
        const names = own(band, gender, [culture]);
        for (const text of texts(band, gender, culture))
          expect.soft(names, `${band} ${culture} ${text}`).not.toContain(text);
      }
  });

  it("титул стоит в своей стране и в своём веке", () => {
    expect(texts("1300_1550", "male", "egypt")).toContain("Mamluk");
    expect(texts("1300_1550", "male", "morocco")).not.toContain("Mamluk");
    expect(texts("1550_1800", "female", "morocco")).toContain("Lalla");
    for (const culture of ["egypt", "syria", "iraq", "yemen", "hejaz", "iran", "ottoman"])
      expect(texts("1550_1800", "female", culture), culture).not.toContain("Lalla");
    expect(texts("1550_1800", "male", "algeria")).toContain("Dey");
    for (const culture of ["egypt", "morocco", "iran", "ottoman"])
      expect(texts("1550_1800", "male", culture), culture).not.toContain("Dey");
    expect(texts("1550_1800", "male", "iran")).toEqual(expect.arrayContaining(["Shah", "Khan", "Mirza"]));
    expect(texts("600_1100", "male", "iran")).toEqual(expect.arrayContaining(["Marzban", "Dihqan"]));
    expect(texts("600_1100", "male", "iran")).not.toContain("Shah");
    expect(texts("600_1100", "male", "iran")).not.toContain("Caliph");
    expect(texts("1100_1300", "male", "seljuk")).toContain("Atabeg");
    expect(texts("1100_1300", "female", "seljuk")).toContain("Hatun");
    expect(texts("1550_1800", "male", "yemen")).toContain("Imam");
    expect(texts("600_1100", "male", GREEK)).toContain("Strategos");
    expect(texts("600_1100", "male", GREEK)).not.toContain("Qadi");
  });

  it("османец — кадий, а не кади по-арабски", () => {
    for (const band of ["1300_1550", "1550_1800"] as const) {
      expect(texts(band, "male", "ottoman"), band).toContain("Kadi");
      expect(texts(band, "male", "ottoman"), band).not.toContain("Qadi");
      expect(texts(band, "female", "ottoman"), band).toContain("Hatun");
    }
  });
});
