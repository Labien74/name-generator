import { describe, expect, it } from "vitest";
import { hasRealisticPeriod, titlesFor } from "../generateNames";
import { cleaned, type NameField } from "../datasets/cleanup";
import { countriesByRegion } from "../datasets/countries";
import { realisticDataset } from "../datasets/realistic";
import type { Gender, RealisticPeriod } from "../types";
import { cellsOf, PERIODS, secondsOf, surnamesOf } from "./russianCells";

/**
 * Виды мусора, а не список найденных слов: новый импорт с тем же браком должен
 * упасть здесь, даже если слова в нём другие. Исключения — настоящие имена,
 * которые под правило попадают случайно; каждое проверено глазами.
 */
interface List {
  period: RealisticPeriod;
  culture: string;
  field: NameField;
  names: string[];
}

const LISTS: List[] = PERIODS.flatMap((period) => {
  const cultures = [
    ...new Set(
      (["male", "female"] as const).flatMap((gender) =>
        realisticDataset[period][gender].map(({ culture }) => culture ?? "")
      )
    ),
  ].filter(Boolean);
  return cultures.flatMap((culture): List[] => [
    ...(["male", "female"] as const).map((field) => ({
      period,
      culture,
      field,
      names: realisticDataset[period][field]
        .filter((entry) => entry.culture === culture)
        .map(({ name }) => name),
    })),
    { period, culture, field: "surnames", names: surnamesOf({ period, culture }) },
  ]);
});

/** Слова, на которых правило сработало: «культура поле: слово», без повторов. */
const found = (bad: (name: string, list: List) => boolean, only?: (list: List) => boolean) => [
  ...new Set(
    LISTS.filter((list) => !only || only(list)).flatMap((list) =>
      list.names
        .filter((name) => bad(name, list))
        .map((name) => `${list.culture} ${list.field}: ${name}`)
    )
  ),
];

const words = (text: string) => new Set(text.trim().split(/\s+/));
const given = ({ field }: List) => field !== "surnames";
const surnames = ({ field }: List) => field === "surnames";
const inCultures = (text: string) => {
  const cultures = words(text);
  return ({ culture }: List) => cultures.has(culture);
};
const arabic = inCultures(
  "mena arab_persian iran iraq egypt syria EG SY LB IQ IR JO PS SA YE OM AE QA BH KW MA DZ TN LY SD"
);

describe("не имена", () => {
  it("личное имя начинается с прописной, фамилия — тоже или с частицы", () => {
    expect(found((name) => /^(?!al-)\P{Lu}/u.test(name), given)).toEqual([]);
    const PARTICLES =
      /^(?:(?:al|az|ibn|bint|bin|de|los|las|del|della|dela|di|da|das|do|dos|du|des|degli|dei|d|e|y|i|la|le|les|van|von|der|den|dem|ten|ter|te|zu|zur|zum|af|av|of|ap|ferch|am|im|vom|op|ni|ny|mac|o)(?:[ '’-]|$))+\p{Lu}/u;
    expect(
      found((name) => /^\P{Lu}/u.test(name) && !PARTICLES.test(name), surnames)
    ).toEqual([]);
  });

  it("нет частиц без имени", () => {
    // «Neto» у португальцев и «Junior» у африканцев — настоящие фамилия и имя.
    const bare =
      /^(?:Abd|Abdus|Abu|Abi|Abw|Abil|Ibn|Umm|Bint|Uddin|Din|Dīn|ush|Dos|Von|Mc|Ap|Of|Júnior|Filho|Hijo)$/i;
    expect(found((name) => bare.test(name))).toEqual([]);
    // Арабское имя после «раб» обязательно; вне арабских стран Abdul живёт сам.
    expect(found((name) => /^Abd[ue]l$/.test(name), arabic)).toEqual([]);
  });

  it("нет обычных слов: вывески, сословия, вещи", () => {
    const common =
      /^(?:Limited|Ltd|Private|Company|Co|Inc|Corporation|Organi[sz](?:ation|ors?|ers?)|Founder|General|House|Group|Trust|School|College|Kinetic|Last|First|Trip|Unknown|Anonymous|None|Null|Test|Blacksmith|Family|Brothers|Sons|The|And|Of|Not|Name|Surname)$/i;
    expect(found((name) => name.split(" ").some((word) => common.test(word)))).toEqual([]);
  });

  it("нет цифр, скобок и прочих знаков", () => {
    expect(found((name) => /[^\p{L}\p{M} '’‘ʻʼʿʾ·.-]/u.test(name))).toEqual([]);
  });

  it("обращение и чин не стоят именем", () => {
    // Только личные имена: Khatib, Hajj и Pandit — обычные фамилии.
    const address = words(
      `Mr Mrs Miss Ms Dr Sir Madam Lady Saint Father Mother Woizero Abune Emahoy Shaykh Sheikh
       Sheikha Hajj Hajji Hajib Qadi Khatib Pasha Efendi Effendi Bey Aqa Khanum Hanim Ustad
       Sahibzada Mulla Maulana Jathedar Pandit Padre Obispo Bispo Cheba Naw Saw`
    );
    expect(
      found((name) => name.split(/[ -]/).some((word) => address.has(word)), given)
    ).toEqual([]);
    // Принцессами и принцами называют детей в англоязычной Африке, в Эфиопии это титул.
    expect(
      found((name) => /^(?:Prince|Princess|Queen)$/.test(name), (list) =>
        given(list) && !inCultures("GH NG KE CD ZW")(list))
    ).toEqual([]);
    // Титул своей же культуры: движок поставил бы «Amir Amir». Эти слова у своих
    // народов — ещё и частые личные имена.
    const REAL = words("Amir Sultan Mirza Khan Lalla Raja");
    expect(
      found(
        (name, { period, field, culture }) =>
          !REAL.has(name) &&
          titlesFor(period, field as Gender, culture).some(({ text }) => text === name),
        given
      )
    ).toEqual([]);
  });
});

describe("чужая запись", () => {
  it("в Китае без тонов и без `Lv`", () => {
    const china = inCultures("CN china TW taiwan");
    expect(found((name) => /[āáǎàēéěèīíǐìōóǒòūúǔùǖǘǚǜ]/i.test(name), china)).toEqual([]);
    expect(found((name) => /\b[LN]v/.test(name), china)).toEqual([]);
  });

  it("арабские, персидские и еврейские имена без знаков научной записи", () => {
    expect(found((name) => /[āēīōūḥṣṭḍẓḫẖḏṯġʿʾ]/i.test(name), (list) => arabic(list) || list.culture === "IL")).toEqual([]);
  });

  it("славянские и тюркские имена не по-немецки и не по-польски", () => {
    // Туркмены пишут `-ow` и `-ew` сами, поэтому в общем советском списке они остаются.
    const TURKMEN = /^(?:Berdiyew|Atayew|Berdimuhamedow|Sagulyyew)a?$/;
    const slavic = inCultures("RU SU UA BG KZ KG TJ UZ central_asia steppe");
    expect(
      found(
        (name) =>
          !TURKMEN.test(name) &&
          /tsch|[^aeiou]jew|(?:ow|ew|owa|ewa)$|^(?:Alexandr|Andrej|Siergiej|Witalij)$/.test(name),
        slavic
      )
    ).toEqual([]);
  });

  it("одно имя не записано дважды — с чертой над буквой и без неё", () => {
    // Обе записи живые: их выбирают родители. Испании и французских фамилий здесь
    // нет: `Lluís` и `Luis`, `Faure` и `Fauré` — разные имена.
    const BOTH = words(
      "Elisabeth Laetitia Kevin Jeremy Michael Leila Nelson Niels Samuel Þorbergur"
    );
    const plain = (name: string) => name.normalize("NFD").replace(/\p{M}/gu, "");
    expect(
      found(
        (name, { names }) =>
          name === plain(name) &&
          !BOTH.has(name) &&
          names.some((other) => other !== name && plain(other) === name),
        (list) =>
          !(list.culture === "FR" && surnames(list)) &&
          inCultures("FR PT BR IS TR brazil MX AR CL CO PE VE CU UY EC BO PY CR DO PR")(list)
      )
    ).toEqual([]);
  });

  it("одна арабская фамилия не записана дважды, с `Al-` и с `al-`", () => {
    expect(
      found((name, { names }) => name.startsWith("Al-") && names.includes(`al-${name.slice(3)}`))
    ).toEqual([]);
  });
});

describe("чужой пол и чужое поле", () => {
  it("славянки не с мужским окончанием, а славяне не с женским", () => {
    const slavic = inCultures("RU UA BG PL CZ SK RS HR SI");
    expect(
      found(
        (name) => /(?:slav|[mM][iy]r|[^bB]ov|ev|ij|iy|[aeo]k|us|[ay]n|or)$/.test(name),
        (list) => slavic(list) && list.field === "female"
      )
    ).toEqual([]);
    const MEN = words(
      `Isaiia Luka Chaka Yeremiia Yeremiya Ilya Iliya Illia Grujica Ivica Jurica Jaka Dragiya`
    );
    expect(
      found(
        (name) => /(?:ica|slava|mira|ina|[iy]a|ka)$/.test(name) && !MEN.has(name),
        (list) => slavic(list) && list.field === "male"
      )
    ).toEqual([]);
  });

  it("испанские, португальские и итальянские имена не чужого пола", () => {
    const MEN = words(
      `Vamba Echega Garcia Vímara Fáfila Andrea Nicola Giambattista Ventura Luca Gianluca Battista
       Joseba Luka Borja Gorka Kepa Gaizka Mattia Elia Gianmaria Gionata Bautista Bonaventura
       Buenaventura Numa`
    );
    const romance = inCultures("ES PT IT BR brazil MX AR CL CO PE VE CU UY EC BO PY CR DO PR");
    expect(
      found(
        (name) => /a$/.test(name) && !MEN.has(name) && !/ (?:Mar[ií]a|B(?:p|au?t)tista|Bautista|de Paula)$/.test(name),
        (list) => romance(list) && list.field === "male"
      )
    ).toEqual([]);
    expect(
      found(
        (name) =>
          /o$/.test(name) &&
          // Имена Богородицы и святынь мужского рода носят женщины; баскские Izaro и Itxaso — тоже.
          !/(?:Consuelo|Amparo|Rosario|Rosário|Rocío|Sagrario|Loreto|Tránsito|Socorro|Carmo|Conceição|Izaro|Itxaso|^Maria João)$/.test(name),
        (list) => romance(list) && list.field === "female"
      )
    ).toEqual([]);
  });

  it("фамилия и отчество не стоят личным именем", () => {
    const REAL = words(
      "Lev Yakov Jakov Yov Lyubov Liubov Borić Dobrić Zdenko Milenko Franziska Ruska Mileva Yeva"
    );
    expect(
      found(
        (name) =>
          !REAL.has(name) &&
          /(?:ev|o[vw]|eva|ova|ić|enko|sk[iy]|ska|d[óo]ttir|sson)$/.test(name),
        (list) => given(list) && inCultures("RU SU UA BG PL CZ SK RS HR SI IS AM KZ KG TJ UZ TM")(list)
      )
    ).toEqual([]);
  });

  it("сербские дочери не на `-ić`", () => {
    for (const period of ["eastern_europe_1100_1300", "eastern_europe_1300_1550"] as const) {
      const [cell] = cellsOf(["serbia"]).filter(
        (one) => one.period === period && one.gender === "female"
      );
      const seconds = secondsOf(cell).map(({ second }) => [second].flat()[0]);
      expect(seconds.length, period).toBeGreaterThan(20);
      expect(seconds.filter((word) => /ić$/.test(word)), period).toEqual([]);
    }
  });
});

describe("титулы на своём месте", () => {
  const latin = Object.values(countriesByRegion.latin_america).flatMap(({ cultures }) => cultures);

  it("в колониальной Америке женщина не падре и не епископ", () => {
    for (const culture of latin) {
      const titles = titlesFor("latin_america_1550_1800", "female", culture).map((t) => t.text);
      for (const clergy of ["Padre", "Obispo", "Bispo", "Vigário", "Cônego"])
        expect(titles, culture).not.toContain(clergy);
    }
  });

  it("в Бразилии XIX века титулы португальские", () => {
    for (const gender of ["male", "female"] as const) {
      const titles = titlesFor("latin_america_1800_1900", gender, "BR").map((t) => t.text);
      expect(titles.length).toBeGreaterThanOrEqual(10);
      for (const spanish of ["Don", "Doña", "Capitán", "Doctor", "Hacendado", "Licenciado"])
        expect(titles, gender).not.toContain(spanish);
    }
  });
});

describe("после чистки", () => {
  it("ни одно слово из реестра не вернулось", () => {
    for (const { culture, field, names } of LISTS)
      expect(cleaned(culture, field, names), `${culture} ${field}`).toEqual(names);
    // Соседняя запись проверяет, что реестр вообще подключён.
    expect(cleaned("GH", "surnames", ["Last", "Mensah", "Trip"])).toEqual(["Mensah"]);
  });

  it("ни одна страна не потеряла век", () => {
    expect(hasRealisticPeriod("eastern_europe", "1800_1900", "female", "cyprus")).toBe(true);
    const cyprus = realisticDataset.eastern_europe_1800_1900.female.filter(
      ({ culture }) => culture === "CY"
    );
    expect(cyprus.length).toBeGreaterThanOrEqual(30);
  });
});
