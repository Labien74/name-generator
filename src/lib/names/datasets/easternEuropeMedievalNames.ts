/**
 * Восточная Европа, 600–1550, по странам: Wikidata (CC0), 25 декабря 2026.
 * Запросы, размер когорт и решения — в README импорта.
 *
 * До v0.51.0 здесь были семь культур по 5–18 имён на пол (Византия — 12–70).
 * Их имена остались, подсчёт добавлен к ним.
 *
 * - **Отобрано чтением** и сверено с выгрузкой своей страны, века и пола. Не
 *   взяты титулы, `svatý`, иноземные невесты, немецкие горожане, Лузиньяны,
 *   венецианцы и османы.
 * - **Культуры прежние** (`poland`, `bohemia`, `hungary`, `rus`, `serbia`,
 *   `albania`, `byzantium`), новые страны — под кодом. Русь у России и Украины
 *   записана дважды, каждая своим языком: `Vladimir` и `Volodymyr`.
 * - **Кипр отвечает культурой `byzantium`**: его греки носили те же имена.
 * - **Пусто, потому что записей почти нет** (мужчин/женщин): Словакия — 12/3 и
 *   5/4, Словения — 7/5 и 9/2, Румыния — 3/1 и 12/8, Литва — 0/0 и 8/4 до 1100
 *   года и в 1100–1300. Албания до 1300 года закрыта раньше.
 */
import data from "../data-import/eastern-europe-medieval-names.json";

type ByCulture = Record<string, string[]>;
type Band = "600_1100" | "1100_1300" | "1300_1550";
type ByGender = Record<"male" | "female", ByCulture>;

const words = (text: string) => text.trim().split(/\s+/);

/**
 * Добор — не подсчёт этой ячейки: имена той же страны, записанные в соседнем
 * веке. Для 1300–1550 годов сосед — ещё и 1550–1800.
 *
 * Хорватия — исключение: в 1100–1300 годах там не записано ни одной местной
 * женщины, поэтому обе ранние полосы берут и из 1300–1550.
 */
export const EASTERN_MEDIEVAL_FROM_NEIGHBOUR: Record<Band, ByGender> = {
  "600_1100": {
    male: {
      serbia: words(`
        Nemanja Vukan Sava Uroš Radoslav Vladislav Dragutin Milutin Rastko
        Miroslav Grubeša Dmitar Strez
      `),
    },
    female: {
      BG: words(`
        Mariya Teodora Filoteya Irina Tamara Evdokiya Desislava Beloslava Marina
        Elena Efrosina
      `),
      HR: words("Katarina Elizabeta Barbara Magdalena Margita Juliana Julija Ivana Uršula"),
      UA: words(`
        Ahafiia Yefrosyniia Kseniia Olena Zvenyslava Boleslava Yaroslava Teodosiia
        Pereiaslava Yevdokiia Ustyniia Ahrypyna Rohneda Ahrafena
      `),
      bohemia: words(`
        Gertruda Anna Anežka Zdislava Kunhuta Eliška Markéta Blanka Marie Božislava
        Alžběta Dagmar Richsa Viola
      `),
      hungary: words(`
        Konstancia Anna Mária Erzsébet Jolán Kinga Ágnes Odola Gertrúd Kunigunda
        Katalin Izabella Fenenna Beatrix Eufrozina
      `),
      poland: words(`
        Bronisława Eufrozyna Anna Jadwiga Agata Adelajda Zbysława Anastazja
        Maria Dobrosława Stanisława Wojsława Ludgarda
      `),
      rus: words("Evdokia Rostislava Feodosia Evfrosinia Agafia Ksenia Vasilisa Elena"),
      serbia: words(`
        Ana Vojslava Komnena Brnča Teodora Beloslava Jelisaveta Marija Jevdokija
        Vukosava Katarina
      `),
    },
  },
  "1100_1300": {
    male: {
      // Первая строка — 600–1100, вторая — 1300–1550.
      BG: words(`
        Simeon Boris Teodor Dimitar Roman
        Konstantin Grigoriy Evtimiy Radan
      `),
      HR: words(`
        Vladislav Krešimir Dmitar Mihajlo Petar
        Stjepan Grgur Nikola Marko Andrija Mladen
      `),
      UA: words("Roman"),
      serbia: words("Petar Pavle Jovan Konstantin"),
    },
    female: {
      BG: words(`
        Miroslava Petka Evpraksiya Ekaterina
        Kera Kseniya Vasilisa Stana Mara Doroteya Yana Keratsa Kira Petritsa
      `),
      HR: words(`
        Jelena Čika Vekenega Klaudija Lanka
        Katarina Elizabeta Barbara Magdalena Margita Juliana Julija Ivana Uršula
      `),
      UA: words(`
        Predslava Mstyslava Vysheslava Zbyslava
        Uliana Maryna Vasylysa
      `),
      byzantium: words(`
        Eupraxia Theodote Thekla Kassia Thomais Agathe Athanasia Paraskeve Gregoria
        Theodosia Despina Alexia Maroula Angelina
      `),
      hungary: words(`
        Sarolt Hedvig Eufémia
        Klára Borbála Krisztina Márta Dorottya Orsolya Apollónia
      `),
      serbia: words(`
        Milica Olivera Mara Dragana Stana Kujava Ruđina Vučica Jerina Jefimija Vojača
        Vlajka Neda Angelina
      `),
    },
  },
  "1300_1550": {
    male: {
      BG: words("Petar Aleksiy Kaloyan Ivaylo Momchil Svetoslav"),
      SK: words("Jozef Daniel Gabriel Karol Benedikt Joachim"),
    },
    female: {
      // Первая строка — 1100–1300, вторая — 1550–1800.
      BG: words(`
        Irina Evdokiya Filoteya Beloslava Marina Efrosina
        Eva Raina Rada Vela Gyurga Nevena
      `),
      HR: words("Maria Helena Mila Klara Ana Magda Anka Milica Sofija Regina Zlata Mara Nasta"),
      LT: words("Veronika Salomėja Zuzana Monika"),
      RO: words("Ecaterina Magdalena Sofia Margareta Ioana Lucia Paula Zoe Regina"),
      SI: words("Urša Neža Helena Cecilija Agnes Meta Mara Anica Rozalija Eleonora Terezija Minka"),
      SK: words("Mária Zuzana Juliana Helena Klára Regina Johanna Ľudmila Eleonóra Hana Marína Apollónia"),
      UA: words(`
        Ahafiia Yefrosyniia Teodosiia Rohneda Kseniia
        Varvara Motrona Oksana Marianna
      `),
      byzantium: words("Eugenia Marina Thamar Konstantia Theophano"),
      rus: words(`
        Agafia Rostislava
        Varvara Darya Arina Akulina Matryona Ustinya
      `),
      serbia: words("Komnena Vukosava Beloslava Jevdokija Vojslava Brnča"),
    },
  },
};

/** Только подсчёт, без добора. */
export const easternMedievalNames: Record<Band, ByGender> = data;

const joined = (counted: ByCulture, borrowed: ByCulture): ByCulture =>
  Object.fromEntries(
    [...new Set([...Object.keys(counted), ...Object.keys(borrowed)])].map((culture) => [
      culture,
      [...(counted[culture] ?? []), ...(borrowed[culture] ?? [])],
    ])
  );

const band = (century: Band): ByGender => ({
  male: joined(data[century].male, EASTERN_MEDIEVAL_FROM_NEIGHBOUR[century].male),
  female: joined(data[century].female, EASTERN_MEDIEVAL_FROM_NEIGHBOUR[century].female),
});

export const easternEuropeMedieval: Record<Band, ByGender> = {
  "600_1100": band("600_1100"),
  "1100_1300": band("1100_1300"),
  "1300_1550": band("1300_1550"),
};
