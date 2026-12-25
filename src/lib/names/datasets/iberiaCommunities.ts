/**
 * Мусульмане (аль-Андалус) и евреи (сефарды) Испании и Португалии, 600–1100 и
 * 1100–1300. Wikidata (CC0), 24 декабря 2026; запросы и решения — в README
 * импорта.
 *
 * - **Культур четыре, а не две**: потолок 30% держится в каждой стране отдельно,
 *   а местных имён в Португалии вдвое меньше.
 * - **Списки короткие нарочно**: их длина — это и есть доля общины, потому что
 *   имя выбирается равномерно. Дописать имя можно, только пока держится
 *   `COMMUNITY_SHARE`; за этим следит тест.
 * - **Второй элемент**: мусульмане — `ibn` / `bint` или нисба по местам
 *   полуострова, евреи — `ben` / `bat` или фамильная форма. Правила — в
 *   realisticBynames.ts, женская нисба — в surnameGender.ts.
 */
import data from "../data-import/iberia-communities-names.json";

type Band = "600_1100" | "1100_1300";
type ByCulture = Record<string, string[]>;
type Kind = "male" | "female" | "second";

/**
 * Откуда добрано: `peninsula` — другая сторона нынешней границы или соседний
 * век полуострова, `mena` — посчитанный домодерновый фонд Ближнего Востока,
 * `later` — записи евреек Пиренеев 1470–1510 годов.
 */
type Sources = Partial<Record<"peninsula" | "mena" | "later", string[]>>;

const words = (text: string) =>
  text.trim().split(/\s+/).map((word) => word.replaceAll("_", " "));

export const IBERIA_COMMUNITIES: string[] = ["andalusi", "andalusi_pt", "sephardi", "sephardi_pt"];

/** Только подсчёт: записан в этой стране в этом веке. */
export const iberiaCommunityNames: Record<Band, Record<Kind, ByCulture>> = data;

/** Записанная еврейка Пиренеев до 1300 года одна, Касмуна. */
const LATER_JEWISH_WOMEN = words("Benvenida Gracia");

/** Добор — не подсчёт этой клетки. */
export const IBERIA_FROM_ELSEWHERE: Record<Band, Record<Kind, Record<string, Sources>>> = {
  "600_1100": {
    male: {
      andalusi_pt: { peninsula: ["Muhammad", "Abdallah", "Yahya", "Abd al-Rahman"] },
      sephardi_pt: { peninsula: words("Joseph Isaac Judah") },
    },
    female: {
      andalusi_pt: { peninsula: words("Aisha Jamila Lubna Muhja") },
      sephardi: { later: LATER_JEWISH_WOMEN },
      sephardi_pt: { peninsula: ["Qasmuna"], later: LATER_JEWISH_WOMEN },
    },
    second: {
      andalusi_pt: { peninsula: words("al-Baji al-Batalyawsi") },
      sephardi_pt: { peninsula: words("Halevi ibn_Ezra") },
    },
  },
  "1100_1300": {
    male: {
      andalusi_pt: { peninsula: words("Abdallah Ali Idris Ibrahim Abd_al-Malik Rashid") },
      sephardi_pt: { peninsula: words("Abraham Judah Isaac Moses") },
    },
    female: {
      andalusi: {
        peninsula: words("Aisha Wallada Lubna Jamila"),
        mena: words("Maryam Khadija Amina"),
      },
      andalusi_pt: {
        peninsula: words("Zaynab Hafsa Fatima Nazhun Buthaina Sara"),
        mena: words("Maryam Khadija Amina"),
      },
      sephardi: { peninsula: ["Qasmuna"], later: LATER_JEWISH_WOMEN },
      sephardi_pt: { peninsula: ["Qasmuna"], later: LATER_JEWISH_WOMEN },
    },
    second: {
      andalusi_pt: { peninsula: words("al-Baji al-Shantamari al-Shantarini al-Batalyawsi") },
      sephardi_pt: { peninsula: words("Halevi ibn_Ezra") },
    },
  },
};

const joined = (band: Band, kind: Kind): ByCulture =>
  Object.fromEntries(
    IBERIA_COMMUNITIES.map((culture) => [
      culture,
      [
        ...(iberiaCommunityNames[band][kind][culture] ?? []),
        ...Object.values(IBERIA_FROM_ELSEWHERE[band][kind][culture] ?? {}).flat(),
      ],
    ])
  );

const cell = (band: Band): Record<Kind, ByCulture> => ({
  male: joined(band, "male"),
  female: joined(band, "female"),
  second: joined(band, "second"),
});

export const iberiaCommunities: Record<Band, Record<Kind, ByCulture>> = {
  "600_1100": cell("600_1100"),
  "1100_1300": cell("1100_1300"),
};
