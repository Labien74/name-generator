/**
 * Восточная Европа, 1550–1800: тринадцать стран, Wikidata (CC0), 23 декабря
 * 2026. Запрос, чистка и размер когорт — в README импорта.
 *
 * До v0.43.0 здесь были четыре страны по 8–12 имён, а у девяти — пусто.
 *
 * - **Якорь — место рождения**, потому что гражданств этих стран тогда не
 *   было. Греков так 1088, а по греческому происхождению — 43.
 * - **Чужих общин не больше 30%**, см. communities.ts.
 * - **Где записей эпохи мало, список добран местными именами XIX века** этой же
 *   страны: у женщин почти везде, у мужчин заметнее всего в Болгарии и Литве.
 *   Это добор, а не подсчёт. Явно поздние имена в него не пущены.
 * - **Кипр берёт греческий список**: своих записей там 15.
 * - **Османские имена не взяты**: под `BG`, `GR` и `CY` они получили бы местную
 *   фамилию.
 */
import data from "../data-import/eastern-europe-premodern-names.json";

export const easternEuropePremodernNames = data["1550_1800"];

const words = (text: string) => text.trim().split(/\s+/);

/**
 * Сербия и Албания под османами. Первая строка каждого списка — прежний фонд,
 * написанный руками: патриархи Печа и гайдуки песен у сербов; мусульмане,
 * католики севера и православные юга у албанцев. Женщин этих веков почти не
 * записывали, поэтому своих у них 10 и 8.
 *
 * Остальное добрано в v1.0.3 из соседних веков той же страны, это добор, а не
 * подсчёт. Мужчины взяты из XIX века, женщины из XIX и из 1300–1550. Не взяты
 * иностранцы (`Carl`, `Friedrich`), греческие написания (`Ioannis`) и явно
 * поздние имена (`Velibor`, `Desanka`, `Albina`).
 */
export const ottomanBalkanNames = {
  male: {
    RS: words(`
      Arsenije Maksim Jovan Pavle Petar Vuk Stanoje Stojan Novak Grujica Radivoje Mihailo Đorđe
      Nikola Vasilije Gavrilo Sava Lazar Milutin Dositej
      Milan Dušan Stevan Vladimir Dimitrije Miloš Ilija Dragutin Aleksandar Kosta Ivan Svetozar
      Stefan Marko Vojislav Branko Teodor Živko Božidar Filip Bogdan Konstantin Dragiša Mladen
      Danilo Stanislav Sreten Aleksa Radomir Sima Josif Miroslav Vojin Veljko Radovan Jevrem
      Milenko Grigorije Ignjat Isidor
    `),
    AL: words(`
      Ali Mehmet Mahmud Mustafa Kurt Sulejman Ibrahim Hasan Pjetër Gjon Frang Nikollë Dhimitër
      Kostandin Jani Spiro Ahmet Omer Veli Teodor
      Xhemal Sotir Ndoc Xhelal Qazim Rexhep Andrea Kolë Riza Mihal Pandeli Kristo Shefqet Qemal
      Salih Anton Koço Haxhi Filip Ymer Ismail Luigj Musa Xhemil Abedin Stavro Muharrem Thoma
      Milto Aziz Sami Abdyl Kadri Hajredin Dervish Anastas Petro Atanas Aqif Malik
    `),
  },
  female: {
    RS: words(`
      Jelena Jovana Milica Stana Smiljana Anđelija Jela Ruža Mileva Stanija
      Katarina Ljubica Mara Draga Milena Anka Danica Jelisaveta Sofija Milka Ksenija Marija Jelka
      Isidora Teodora Mila Lenka Kosara Poleksija Bosiljka Vukosava Stojana
      Ana Angelina Neda Jevdokija Despina Jerina
    `),
    AL: words(`
      Hatixhe Emine Ajshe Marie Drande Tereze Sofia Vangjelia
      Parashqevi Sevasti Hava Marigo Nafije Adile Shaqe Zije Shote Sadije Tringe Urani Kushe Dila
      Katerina Melek Ruhije Faika Evdhoksi Habibe Hashibe Naxhije Xhemile
      Mara Donika Angjelina Elena Despina
    `),
  },
};
