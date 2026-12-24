/**
 * Западная Европа, 600–1100 и 1100–1300: одиннадцать стран, Wikidata (CC0), 24
 * декабря 2026. Запросы, размер когорт и решения — в README импорта.
 *
 * До v0.49.0 здесь были три культуры по 14–24 имени в 600–1100 и пять по 9–22 в
 * 1100–1300. Их имена остались, подсчёт добавлен к ним.
 *
 * - **Отобрано чтением** и сверено с выгрузкой своей страны, века и пола. Не
 *   взяты титулы, `Saint` и `Naomh`, латинские формы монахов и гости: римские
 *   папы, норвежские ярлы, валлийцы и скотты в английском списке.
 * - **Культуры прежние** (`anglo_saxon`, `frankish`, `gaelic`, `england`,
 *   `france`, `german`, `italy`, `iberia`), новые страны — под кодом. `german`
 *   общий у Австрии и Германии. Ирландия 1100–1300 — это `gaelic` и `IE`,
 *   англо-нормандцы: вторые элементы у них разные.
 * - **Мусульмане и евреи Испании и Португалии не взяты**: патроним на `-ez` им не
 *   подходит. Арабские имена эпохи даёт строка «Arab & Persian lands».
 * - **Мальты и Люксембурга нет**: записей почти нет.
 */
import data from "../data-import/western-europe-early-medieval-names.json";

type ByCulture = Record<string, string[]>;
type Band = "600_1100" | "1100_1300";

const words = (text: string) => text.trim().split(/\s+/);

/**
 * Добор из соседнего века той же страны — не подсчёт этой ячейки. Женщин эпохи
 * почти не записывали: до 1100 года своих имён у Швейцарии 5, у Португалии 7, у
 * Нидерландов 8. Соседа не хватило трём этим странам и Ирландии, и
 * они остались тонкими.
 */
export const EARLY_MEDIEVAL_FROM_NEIGHBOUR: Record<Band, ByCulture> = {
  // Записаны в 1100–1300 годах.
  "600_1100": {
    BE: words("Adelheid Oda Agnes Richilde Heilwige Beatrix Juliana Ermentrude Gisèle Christina"),
    CH: words("Judenta Katharina Agnes Hedwig Guta Mechtild Elisabeth"),
    NL: words("Maria Richardis Ada Aleid Elisabeth Jutta Margaretha Richarda"),
    PT: words(`
      Mafalda Berengária Constança Maria Branca Madragana Matilde Dordia Elvira
      Mor Dulce Beatriz Violante Isabel
    `),
    gaelic: words("Aoife"),
    italy: words("Costanza Agnese Caterina Benedetta Richilda Colomba"),
  },
  // Первая строка каждого списка — 600–1100, остальное — 1300–1550.
  "1100_1300": {
    BE: words("Goedele Gertrudis Judith Begga Alena Landrada Geertruida Gerberga"),
    CH: words(`
      Wiborada Ita Regelinda
      Anna Dorothea Barbara Gret Nesa Johanna Magdalena Margaretha Regula Verena
      Agatha Benedikta Sibylla Fides Trina Beatrix Elsa Anastasia
    `),
    NL: words(`
      Hildegard Lutgardis Petronilla Mathilde
      Agnes Mechteld Griete Liesbeth Alijt Dymme Elsebe Katharina Liduina
      Geertrui Clara Machteld Heylwige Badeloge Beerte Swedera Catharina Haesje
    `),
    PT: words(`
      Senhorinha Engrácia Mumadona Iria
      Leonor Joana Catarina Filipa Margarida Justa Inês Vicência Ana
    `),
    gaelic: words(`
      Gormlaith Sadb Órlaith Lassar Muirenn Ailbe Étaín Eithne Bébinn Rónnat
      Finola Siobhán Gráinne Maighréad Cobhlair
    `),
    // Все пять записаны в 1300–1550 годах.
    IE: words("Margaret Grace Elizabeth Katherine Eleanor"),
  },
};

/** Мужчин до 1100 года у Португалии 25, остальные записаны в 1100–1300. */
const PORTUGUESE_MEN = words(
  "Afonso Fernando Raimundo Fernão Gualdim Vasco Aires Egas Bermudo Gil"
);

/** Только подсчёт, без добора. */
export const earlyMedievalNames: Record<Band, Record<"male" | "female", ByCulture>> = data;

const joined = (counted: ByCulture, borrowed: ByCulture): ByCulture =>
  Object.fromEntries(
    Object.entries(counted).map(([culture, names]) => [
      culture,
      [...names, ...(borrowed[culture] ?? [])],
    ])
  );

export const westernEuropeEarlyMedieval: Record<"male" | "female", ByCulture> = {
  male: joined(data["600_1100"].male, { PT: PORTUGUESE_MEN }),
  female: joined(data["600_1100"].female, EARLY_MEDIEVAL_FROM_NEIGHBOUR["600_1100"]),
};

export const westernEuropeHighMedieval: Record<"male" | "female", ByCulture> = {
  male: data["1100_1300"].male,
  female: joined(data["1100_1300"].female, EARLY_MEDIEVAL_FROM_NEIGHBOUR["1100_1300"]),
};
