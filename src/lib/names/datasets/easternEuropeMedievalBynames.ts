/**
 * Второй элемент Восточной Европы, 600–1550 (v0.51.0).
 *
 * Патроним собран из основы отца и пары окончаний, сыну и дочери: простая
 * приставка суффикса к имени давала `Mieszkoowic` и `Dobrynyaovich`. Места взяты
 * из подписей той же выгрузки Wikidata, что и имена, и дополнены городами своей
 * страны; те, что требуют `ze` и `zo` вместо `z`, пропущены. Описательные прозвища 600–1100 годов — короткий список, написанный
 * руками: `the` с английским словом, как у соседей по ячейке.
 */
import type { BynameRule } from "../types";

type Rules = Record<string, BynameRule[]>;

const words = (text: string) => text.trim().split(/\s+/);
const places = (particle: string, text: string): BynameRule => ({
  kind: "toponymic",
  particle,
  places: words(text),
});
const epithets = (text: string): BynameRule => ({
  kind: "descriptive",
  particle: "the",
  epithets: words(text),
});
/** Ключ — «окончание сына/окончание дочери», значения — «отец» или «отец:основа». */
const patronymics = (groups: Record<string, string>): BynameRule => {
  const male: Record<string, string> = {};
  const female: Record<string, string> = {};
  for (const [endings, fathers] of Object.entries(groups)) {
    const [son, daughter] = endings.split("/");
    for (const pair of words(fathers)) {
      const [father, stem = father] = pair.split(":");
      male[father] = stem + son;
      female[father] = stem + daughter;
    }
  }
  return { kind: "patronymic", male: {}, female: {}, formsByGender: { male, female } };
};
/** Своя фамилия из realisticPeriodSurnames, без доли из общего списка ячейки. */
const ownSurname: BynameRule = { kind: "surname" };
/** Венгерский ставит отца первым: `István fia` — сын Иштвана. */
const hungarianPatronymic: BynameRule = {
  kind: "patronymic",
  male: { suffix: " fia" },
  female: { suffix: " leánya" },
};

export const easternEuropeEarlyBynames: Rules = {
  rus: [
    patronymics({
      "ovich/ovna": `
        Vladimir Gleb Boris Roman Ivan Konstantin Oleg:Olg Rurik Ratibor Vsevolod
        Yaropolk Svyatopolk Davyd
      `,
      "evich/evna": "Igor",
      "ich/na": `
        Yaroslav Svyatoslav Mstislav Izyaslav Rostislav Vyacheslav Bryachislav
        Sudislav Vseslav Vysheslav Stanislav
      `,
    }),
    places("of", `
      Kiev Novgorod Chernigov Polotsk Smolensk Pereyaslavl Rostov Tmutarakan Galich
      Vladimir Murom Pskov
    `),
    epithets("Wise Bold Great Blessed Red Elder Younger Lame Proud"),
  ],
  UA: [
    patronymics({
      "ovych/ivna": `
        Volodymyr Hlib Borys Roman Ivan Oleh:Olh Vsevolod Yaropolk Sviatopolk
        Kostiantyn Davyd
      `,
      "evych/ivna": "Ihor",
      "ych/na": `
        Yaroslav Sviatoslav Mstyslav Iziaslav Rostyslav Viacheslav Sudyslav
      `,
    }),
    places("of", `
      Kyiv Chernihiv Pereiaslav Halych Turiv Volodymyr Peremyshl Terebovlia Vyshhorod
      Bilhorod Zvenyhorod Belz Lutsk Buzk
    `),
    epithets("Wise Bold Great Blessed Red Elder Younger Lame Proud"),
  ],
  poland: [
    patronymics({
      "owic/ówna": `
        Mieszko:Mieszk Bolesław Władysław Kazimierz Siemowit Lestek:Lestk Przemysł
        Radzim Stanisław Piotr Jan Skarbimir Żyrosław Bogumił Światopełk Siemomysł
        Dobromir Sobiesław Wszebor Gniewomir Warcisław
      `,
      "ewic/ówna": "Andrzej",
    }),
    places("z", `
      Krakowa Gniezna Poznania Płocka Wrocławia Sandomierza Łęczycy Kalisza Giecza
      Kruszwicy Tyńca Opola
    `),
  ],
  bohemia: [
    patronymics({
      "ovic/ova": `
        Boleslav Břetislav Vratislav Spytihněv Vladislav Svatopluk Mojmír Oldřich
        Soběslav Konrád Jaromír Slavník Václav Rostislav Slavomír Jan
      `,
    }),
    places("z", `
      Prahy Brna Olomouce Plzně Litomyšle Libice Děčína Mělníka Kouřimi Litoměřic
      Chrudimi Vyšehradu Boleslavi
    `),
  ],
  hungary: [
    hungarianPatronymic,
    places("de", `
      Esztergom Fehérvár Veszprém Bihar Zala Somogy Nyitra Sopron Pécs Győr Csanád Vác
    `),
  ],
  serbia: [
    patronymics({
      "ović/ova": `
        Vlastimir Mutimir Strojimir Gojnik Klonimir Tihomir Petar:Petr Stefan
        Dragimir Vladimir Jovan Konstantin Bodin Pavle:Pavl
      `,
      "ljević/ljeva": "Prvoslav Pribislav Višeslav",
    }),
    places("of", "Ras Raška Duklja Zahumlje Travunija Hum Paganija Bosna Zeta"),
    epithets("Grey Bold Silent Elder Younger Stern"),
  ],
  HR: [
    // `-ić` не меняется для дочери.
    patronymics({
      "ović/ović": `
        Trpimir Krešimir Branimir Muncimir Zvonimir Stjepan Petar:Petr Dmitar:Dmitr
        Donat
      `,
      "ević/ević": "Domagoj Grgur",
      "ić/ić": "Mislav Držislav Vladislav Zdeslav Miroslav",
    }),
    places("of", `
      Nin Knin Split Zadar Trogir Šibenik Biograd Solin Klis Skradin Krk Osor Rab Sisak
    `),
    epithets("Black Bold Great Elder Younger Pious"),
  ],
  BG: [
    patronymics({
      "ov/ova": `
        Asparuh Krum Omurtag Simeon Samuil Ivan Boris Roman Aron David Gavril Bogomil
        Kliment Vladimir Konstantin Mihail Dimitar:Dimitr Vladislav Radomir
      `,
    }),
    places("of", `
      Pliska Preslav Ohrid Pernik Rila Sredets Drastar Prespa Bitola Vidin Skopie Devol
    `),
    epithets("Bold Great Fearsome Elder Younger Pious"),
  ],
};

export const easternEuropeHighBynames: Rules = {
  rus: [
    patronymics({
      "ovich/ovna": `
        Vsevolod Roman Konstantin Vasilko:Vasilk Rurik Aleksandr Fyodor Mikhail Ivan
        Gleb Vladimir Boris Davyd Maksim Daniil:Danil Yaropolk
      `,
      "evich/evna": "Ingvar Dmitri:Dmitriy Andrei:Andrey Yuri:Yury Vasily",
      "ich/na": "Yaroslav Svyatoslav Mstislav Izyaslav Rostislav",
    }),
    places("of", `
      Vladimir Suzdal Ryazan Galich Volyn Pskov Murom Novgorod Smolensk Tver Rostov
      Yaroslavl Uglich Kostroma Polotsk Torzhok
    `),
  ],
  UA: [
    patronymics({
      "ovych/ivna": `
        Vsevolod Volodymyr Roman Kostiantyn Vasylko:Vasylk Oleksandr Mykhailo:Mykhail
        Ivan Hlib Borys Davyd Danylo:Danyl Petro:Petr Oleh:Olh Pavlo:Pavl
      `,
      "iovych/ivna": "Yurii:Yur Andrii:Andr",
      "evych/ivna": "Ihor",
      "ych/na": "Yaroslav Sviatoslav Mstyslav Iziaslav Rostyslav Viacheslav",
    }),
    places("of", `
      Halych Volodymyr Kyiv Chernihiv Kholm Peremyshl Lutsk Zvenyhorod Terebovlia
      Pereiaslav Belz Dorohobuzh Lviv Putyvl
    `),
  ],
  poland: [
    patronymics({
      "owic/ówna": `
        Mieszko:Mieszk Bolesław Władysław Kazimierz Przemysł Konrad Henryk
        Leszek:Leszk Jarosław Piotr Jan Stefan Tomisław Pakosław Dobiesław Sobiesław
        Warcisław Świętopełk
      `,
      "ic/ówna": "Odon",
    }),
    places("z", `
      Krakowa Mazowsza Wielkopolski Kujaw Opola Sieradza Głogowa Raciborza Legnicy
      Cieszyna Kościelca Kalisza Ruszczy Szamotuł Bogorii Płocka Falkowa Brzeźnicy
    `),
  ],
  bohemia: [
    patronymics({
      "ovic/ova": `
        Přemysl Václav Vladislav Soběslav Konrád Petr Jan Jindřich Oldřich Vratislav
        Vítek:Vítk Hynek:Hynk Jaroslav Záviš Beneš Bavor Vok Zdeslav Slávek:Slávk
      `,
    }),
    places("z", `
      Rožmberka Krumlova Pardubic Lipé Hradce Dobrušky Rokycan Dražic Vartenberka
      Valdštejna Divišova Lokte Kolovrat Pernštejna Benešova Dubé Křižanova Kroměříže
      Lemberka
    `),
  ],
  hungary: [
    hungarianPatronymic,
    places("de", `
      Zala Nyitra Somogy Bihar Veszprém Sopron Esztergom Csanád Győr Vác Kalocsa Kéza
      Szepes Pozsony
    `),
  ],
  // Династия зовётся тем же способом: Неманичи — сыновья Немани. Дочь зовётся по отцу
  // притяжательным, как в 600–1100: Stefanova, а от имени на -a — Nemanjina.
  serbia: [
    patronymics({
      "ović/ova": `
        Stefan Vukan Dragutin Milutin Tihomir Rastko:Rastk Strez Dmitar:Dmitr Danilo:Danil
        Mladen
      `,
      "ević/eva": "Uroš Đorđe:Đorđ",
      "ljević/ljeva": "Radoslav:Radosav Vladislav Miroslav Prvoslav",
      "ić/ina": "Nemanja:Nemanj Zavida:Zavid Desa:Des Grubeša:Grubeš Sava:Sav Grdeša:Grdeš",
    }),
    places("of", `
      Ras Zeta Hum Travunija Duklja Raška Kotor Prizren Peć Braničevo Studenica Mačva
    `),
  ],
  BG: [
    patronymics({
      "ov/ova": `
        Asen Ivan Petar:Petr Mihail Kaloyan Aleksandar:Aleksandr Yakov Shishman
        Smilets:Smilts Ivaylo:Ivayl Momchil Koloman Svetoslav Simeon Boris Roman Radan
        Konstantin
      `,
      "ev/eva": "Georgi",
    }),
    places("of", `
      Tarnovo Vidin Cherven Lovech Sredets Sliven Varna Nesebar Melnik Ohrid Drastar
      Plovdiv Skopie
    `),
  ],
  HR: [
    patronymics({
      "ović/ović": `
        Radovan Ivan Petar:Petr Prodan Dujam:Dujm Damjan Višan Herman Koloman Stjepan
        Krešimir Dmitar:Dmitr
      `,
      "ević/ević": "Juraj:Jurj Grgur Marko:Marč",
      "ić/ić": "Prijezda:Prijezd Pribislav Budislav Toma:Tom Nikola:Nikol Vladislav",
    }),
    places("of", `
      Split Trogir Zadar Šibenik Bribir Krk Knin Nin Senj Zagreb Dubrovnik Klis Omiš
      Skradin
    `),
  ],
};

/** Один и тот же отец даёт и `Ivanov`, и `Ivanovich`. */
const RUSSIAN_STEMS = `
  Bogdan:Bogdanov Ivan:Ivanov Vasily:Vasilyev Fyodor:Fyodorov Andrei:Andreyev
  Mikhail:Mikhailov Semyon:Semyonov Timofey:Timofeyev Dmitri:Dmitriyev
  Aleksandr:Aleksandrov Daniil:Danilov Roman:Romanov Boris:Borisov
  Konstantin:Konstantinov Grigory:Grigoryev Stefan:Stefanov Maksim:Maksimov Gleb:Glebov
  Kirill:Kirillov Artemy:Artemyev Filipp:Filippov Matvey:Matveyev Prokofy:Prokofyev
  Pavel:Pavlov Yefrem:Yefremov
`;

/**
 * Польша, Чехия и Венгрия сюда не входят: у них к этому времени фамилии. Албания и
 * Византия держат дома в realisticPeriodSurnames.
 */
export const easternEuropeLateBynames: Rules = {
  rus: [patronymics({ "/a": RUSSIAN_STEMS }), patronymics({ "ich/na": RUSSIAN_STEMS })],
  serbia: [
    patronymics({
      "ović/ova": `
        Stefan Jovan Ivan Vuk Vukašin Teodor Pavle:Pavl Mihailo:Mihail Stanko:Stank
        Branko:Brank Marko:Mark Tvrtko:Tvrtk Konstantin
      `,
      "ević/eva": "Lazar Miloš Đurađ:Đurđ Đorđe:Đorđ Radič Ivaniš Grgur Hrvoje:Hrvoj",
      "ljević/ljeva": "Vladislav",
      "ić/ina": "Nikola:Nikol Balša:Balš Ostoja:Ostoj Dragiša:Dragiš",
    }),
    places("of", `
      Zeta Raška Hum Braničevo Mačva Podrinje Smederevo Kruševac Prizren Kotor Kosovo
      Rudnik
    `),
  ],
  BG: [
    patronymics({
      "ov/ova": `
        Ivan Konstantin Mihail Dimitar:Dimitr Roman Yakov Radan Stefan
        Aleksandar:Aleksandr Shishman Vlad Asen Petar:Petr Momchil
      `,
      "ev/eva": "Georgi",
    }),
    places("of", `
      Tarnovo Vidin Sofia Kostenets Rila Lovech Nikopol Cherven Plovdiv Varna Drastar
      Sliven Melnik
    `),
  ],
  RO: [
    { kind: "patronymic", male: { prefix: "fiul lui" }, female: { prefix: "fiica lui" } },
    places("din", `
      Argeș Târgoviște Suceava Hunedoara Severin Afumați Câmpulung Buzău Iași Baia Siret
      Hotin Brăila Tismana
    `),
    ownSurname,
  ],
  SK: [
    places("z", `
      Košíc Púchova Madočian Turca Trenčína Levoče Bardejova Prešova Trnavy Nitry
      Kežmarku Modry Pezinka Krupiny Bojníc
    `),
    ownSurname,
  ],
  UA: [
    patronymics({
      "ovych/ivna": `
        Ivan Fedir:Fedor Stefan Petro:Petr Oleksandr Mykhailo:Mykhail Roman Kostiantyn
        Davyd Semen Bernard Anton Dmytro:Dmytr Zakhar Prokop
      `,
    }),
    ownSurname,
  ],
  HR: [ownSurname],
  LT: [ownSurname],
  SI: [ownSurname],
};

/** Фамилии 1300–1550 годов: подписи людей той же выгрузки. */
export const easternEuropeLateSurnames: Record<string, string[]> = {
  HR: words(`
    Frankopan Cipiko Vrančić Keglević Ranjina Marulić Držić Đurđević Menčetić Lukarević
    Vranjanin Kotruljević Talovac Pribojević Vidulić Divnić Hranković Tavelić Statilić
    Bedričić Gapić Berislavić Crijević Jurišić Zoranić Nalješković Baraković Zavorović
    Pracat Budinić Vramec Gubec Brodarić Lucić Hektorović Vetranović Skalić Karnarutić
    Pelegrinović Karlović Petančić Andrijić Dimitrović Sasin Gregorić Komulović Šubić Bunić
  `),
  LT: words(`
    Astikas Goštautas Giedraitis Kęsgaila Radvila Valimantaitis Chodkevičius Sapiega Kiška
    Sanguška Alšėniškis Manvydas Pacas Daukša Mažvydas Kulvietis Vilentas Petkūnas
    Bilevičius Albinas Nemira Tiškevičius Čartoriskis Hornostajus Iljiničius Radvanas
    Žygimantaitis Kęstutaitis Aleksandraitis
    Radvilaitė Kęsgailaitė
  `),
  // Женских форм на `-ska` и `-ová` в списках нет: их строит realisticPeriodSurnames.
  RO: words(`
    Basarab Rareș Lăpușneanu Băleanu Arbore Moldoveanul Cornea Potcoavă Răzvan Joldea
    Roșca Sasul
  `),
  SI: words(`
    Posch Baumkircher Pergerl Koprčan Trubar Bohorič Žitnik Nepokoj Slatkonja Dalmatin
    Krelj Kuripečič Radlič Glušič Budina Lenković Fašank Živčič Tuškanič Rokavec Prelokar
    Ferligoj Dolinar
  `),
  SK: words(`
    Turzo Hlavatý Kolár Burian Zápoľský Mošovský Rakovský Sečovský Kocko Koler
    Stöckel Henckel
  `),
  UA: words(`
    Vyshnevetskyi Buchatskyi Siniavskyi Pototskyi Zholkevskyi Chortoryiskyi Ruzhynskyi
    Holshanskyi Zaslavskyi Hoiskyi Yazlovetskyi Zborovskyi Smotrytskyi Vereshchynskyi
    Zhuravnytskyi Sanhushko Khodkevych Herburt Dashkevych Balaban Kerdei Korybutovych
    Olelkovych Holub
  `),
};
