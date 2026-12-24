/**
 * Западная Европа, 1300–1550 и 1550–1800: тринадцать стран, Wikidata (CC0), 24
 * декабря 2026. Запрос, размер когорт и решения — в README импорта.
 *
 * До v0.48.0 здесь были пять культур по 8–24 имени в 1300–1550 и семь стран по
 * 10–20 в 1550–1800, а Бельгия, Люксембург, Мальта, Португалия и Швейцария не
 * отвечали вовсе.
 *
 * - **Якорь — место рождения** (`P19`), а для 1300–1550 ещё и место смерти,
 *   если место рождения не записано.
 * - **Имя — первое слово подписи на языке страны**: `João`, а не `John`.
 * - **Отобрано чтением**: титулы, латинские формы монашеских записей
 *   (`Franciscus`, `Joannes`) и династические невесты других дворов не взяты.
 * - **1300–1550 лежит под прежними культурами** (`england`, `france`,
 *   `german`, `italy`, `iberia`), новые страны — под кодом. Написанные руками
 *   имена этой ячейки остались, подсчёт добавлен к ним.
 */
import data from "../data-import/western-europe-premodern-names.json";

type ByCulture = Record<string, string[]>;

const words = (text: string) => text.trim().split(/\s+/);

/**
 * Добор из соседнего века той же страны — не подсчёт этой ячейки. Нужен там,
 * где женщин эпохи почти не записывали: своих имён у Португалии 15 до 1550 года
 * и 28 после, у Ирландии до 1550 года 13, у Люксембурга после 1550 года 3, у
 * Мальты одно.
 */
const FROM_NEIGHBOUR_CENTURY = {
  late: {
    // Шесть первых записаны в 1100–1300 годах, остальные — в 1550–1800.
    PT: words(`
      Urraca Mafalda Sancha Matilde Berengária Violante Francisca Luísa Bárbara
      Antónia Clara Guiomar Brianda Mariana Bernarda Ângela
    `),
    // Записаны в 1550–1800 годах.
    IE: words(`
      Nuala Honora Máire Mary Anne Catherine Cecily Bridget Alice Jane Ellen
      Rose Dorothy Isabella Frances Johanna Lucy
    `),
  },
  earlyModern: {
    // Записаны в 1300–1550 годах.
    PT: words("Constança Branca Inês Justa Vicência"),
    // XIX век. Португальские имена того списка — приезжие, их здесь нет.
    LU: words(`
      Anne Catherine Maria Elisabeth Françoise Anna Henriette Joséphine Louise
      Caroline Sophie Rosalie Marie-Thérèse Marie-Louise Marie-Adélaïde
      Madeleine Karoline Claudine Charlotte Cécile Barbe Antoinette Agnès
      Adrienne Margaretha Hélène Victorine Séraphine
    `),
    // XIX век, кроме `Caterina`: она родилась около 1600 года. Английских нет.
    MT: words(`
      Caterina Teresa Rosa Vincenza Elena Giovanna Francesca Anna Carmela
      Concetta Rita Agatha Virginia Paula Antida Klara Marija Anġela Ġemma
    `),
  },
} satisfies Record<string, ByCulture>;

const withBorrowed = (counted: ByCulture, borrowed: ByCulture): ByCulture => ({
  ...counted,
  ...Object.fromEntries(
    Object.entries(borrowed).map(([country, names]) => [
      country,
      [...new Set([...(counted[country] ?? []), ...names])],
    ])
  ),
});

export const westernEuropeLateMedieval: Record<
  "male" | "female" | "surnames",
  ByCulture
> = {
  ...data["1300_1550"],
  female: withBorrowed(data["1300_1550"].female, FROM_NEIGHBOUR_CENTURY.late),
};

export const westernEuropeEarlyModern: Record<"male" | "female", ByCulture> = {
  ...data["1550_1800"],
  female: withBorrowed(data["1550_1800"].female, FROM_NEIGHBOUR_CENTURY.earlyModern),
};

/** Написанные руками фамилии ячейки и подсчитанные, без повторов. */
export const withLateMedievalSurnames = (written: ByCulture): ByCulture => {
  const { surnames } = westernEuropeLateMedieval;
  return Object.fromEntries(
    [...new Set([...Object.keys(written), ...Object.keys(surnames)])].map((culture) => [
      culture,
      [...new Set([...(written[culture] ?? []), ...(surnames[culture] ?? [])])],
    ])
  );
};
