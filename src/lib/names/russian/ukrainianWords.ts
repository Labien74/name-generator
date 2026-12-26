import { dictionary } from "./compose";

/**
 * Украина — так, как украинские имена пишут по-русски: «Микола», «Олександр»,
 * «Левицкий». Русские и польские формы (`Aleksandr`, `Jerzy`) лежат в своих словарях.
 */
export const given = dictionary(`
  Marie=Мария, Eva=Ева, Fanny=Фанни, Sara=Сара, Afanasii=Афанасий, Ahapii=Агапий
  Ahapit=Агапит, Akindyn=Акиндин, Andrii=Андрий, Andriy=Андрий, Antin=Антин
  Antonii=Антоний, Arefa=Арефа, Avraamii=Авраамий, Bohdan=Богдан, Bohush=Богуш
  Borys=Борис, Danylo=Данило, Denys=Денис, Dionisii=Дионисий, Dmytro=Дмитро, Fedir=Федир
  Fedko=Федко, Feodosii=Феодосий, Havrylo=Гаврило, Hedeon=Гедеон, Herasym=Герасим
  Heronim=Героним, Hlib=Глеб, Hryhorii=Григорий, Ihnatii=Игнатий, Ihor=Игорь, Illia=Илья
  Isaiia=Исайя, Iziaslav=Изяслав, Kasiian=Касиян, Kostiantyn=Костянтин, Kuzma=Кузьма
  Kyryk=Кирик, Kyrylo=Кирило, Lukiian=Лукиян, Makarii=Макарий, Maksym=Максим
  Martyn=Мартин, Mefodii=Мефодий, Meletii=Мелетий, Mstyslav=Мстислав, Mykhailo=Михайло
  Mykhaylo=Михайло, Mykolai=Миколай, Mykyta=Микита, Nifont=Нифонт, Nykodym=Никодим
  Oleh=Олег, Oleksandr=Олександр, Oleksii=Олексий, Olelko=Олелько, Omelian=Омелян
  Onysyfor=Онисифор, Ostafii=Остафий, Osyp=Осип, Pavlo=Павло, Petro=Петро
  Polikarp=Поликарп, Predslav=Предслав, Pymen=Пимен, Riuryk=Рюрик, Rostyslav=Ростислав
  Samiilo=Самийло, Sasko=Сасько, Semen=Семён, Serhii=Сергий, Severyn=Северин
  Shvarno=Шварно, Spyrydon=Спиридон, Sudyslav=Судислав, Sviatopolk=Святополк
  Sviatoslav=Святослав, Sylvestr=Сильвестр, Taras=Тарас, Tykhon=Тихон, Tyt=Тит
  Vadym=Вадим, Valentii=Валентий, Valeriy=Валерий, Vasyl=Василь, Vasylko=Василько
  Viacheslav=Вячеслав, Viktoryn=Викторин, Vitalii=Виталий, Vladyslav=Владислав
  Volodymyr=Володимир, Yakiv=Яков, Yelysei=Елисей, Yeremiia=Иеремия, Yevhen=Евген
  Yosyp=Йосип, Yov=Иов, Yurii=Юрий, Zakhar=Захар, Zhyhymont=Жигимонт, István=Иштван

  Ahafiia=Агафия, Ahrafena=Аграфена, Ahrypyna=Агрипина, Aliona=Алёна
  Anastasiia=Анастасия, Dobrodiia=Добродея, Dobroneha=Добронега, Fedora=Федора
  Fevroniia=Феврония, Halshka=Гальшка, Halyna=Галина, Hanna=Ганна, Iryna=Ирина
  Ivanna=Иванна, Kateryna=Катерина, Khrystyna=Христина, Konstantsiia=Констанция
  Kseniia=Ксения, Kunihunda=Кунигунда, Leah=Лия, Lesia=Леся, Liubov=Любовь
  Liudmyla=Людмила, Malfryda=Малфрида, Melaniia=Мелания, Motrona=Мотрона
  Mstyslava=Мстислава, Mykhailyna=Михайлина, Nadiya=Надия, Nadiyah=Надия
  Nastasiia=Настасья, Oleksandra=Олександра, Olesia=Олеся, Olha=Ольга
  Pereiaslava=Переяслава, Priamyslava=Прямислава, Rohneda=Рогнеда, Rozaliia=Розалия
  Sofiia=София, Solomiya=Соломия, Sviatoslava=Святослава, Svitlana=Светлана
  Teodosiia=Феодосия, Tetiana=Тетяна, Ustyniia=Устинья, Vasylyna=Василина
  Vasylysa=Василиса, Vira=Вера, Yadviha=Ядвига, Yana=Яна, Yefrosyniia=Ефросинья
  Yelyzaveta=Елизавета, Yevdokiia=Евдокия, Yevfymiia=Евфимия, Yevheniia=Евгения
  Yevpraksiia=Евпраксия, Yuliana=Юлиана, Yuliia=Юлия, Zbyslava=Збыслава, Zinayida=Зинаида
  Zvenyslava=Звенислава, Zsuzsanna=Жужанна, Rachel=Рахиль
`);

export const surnames = dictionary(`
  Borkowski=Борковский
  Babii=Бабий, Bachynskyi=Бачинский, Balaban=Балабан, Barącz=Баронч
  Barvinskyi=Барвинский, Bazylevych=Базилевич, Bernstein=Бернштейн, Bilyk=Билык
  Boiko=Бойко, Bondar=Бондарь, Bondarenko=Бондаренко, Boyko=Бойко, Buchatskyi=Бучацкий
  Buryak=Буряк, Chortoryiskyi=Чорторыйский, Chumak=Чумак, Dashkevych=Дашкевич
  Denysenko=Денисенко, Doroshenko=Дорошенко, Dyachenko=Дьяченко, Feldman=Фельдман
  Franko=Франко, Friedman=Фридман, Friedmann=Фридман, Hager=Гагер, Halpern=Гальперн
  Hankevych=Ганкевич, Herburt=Гербурт, Hirniak=Гирняк, Hoiskyi=Гойский, Holovko=Головко
  Holshanskyi=Гольшанский, Holub=Голуб, Hryhorovych=Григорович, Humeniuk=Гуменюк
  Huzar=Гузар, Ishchenko=Ищенко, Kapnist=Капнист, Karpenko=Карпенко, Katz=Кац
  Kerdei=Кердей, Khodkevych=Ходкевич, Klymenko=Клименко, Korybutovych=Корибутович
  Kossak=Коссак, Kostiuk=Костюк, Koval=Коваль, Kovalchuk=Ковальчук, Kovalenko=Коваленко
  Kravchenko=Кравченко, Kryzhanivskyi=Крыжановский, Kushnir=Кушнир, Leontovych=Леонтович
  Lepkyi=Лепкий/Лепкая, Levitsky=Левицкий, Levytskyi=Левицкий, Lutsenko=Луценко
  Lysenko=Лысенко, Lytvynenko=Литвиненко, Marchenko=Марченко, Melnik=Мельник
  Melnyk=Мельник, Moroz=Мороз, Moskalenko=Москаленко, Navrotskyi=Навроцкий
  Nazarenko=Назаренко, Ohonovskyi=Огоновский, Olelkovych=Олелькович, Oliynyk=Олейник
  Parkhomenko=Пархоменко, Pasternak=Пастернак, Pavlenko=Павленко, Petrenko=Петренко
  Petrushevych=Петрушевич, Pinchuk=Пинчук, Polishchuk=Полищук, Ponomarenko=Пономаренко
  Popović=Попович, Pototskyi=Потоцкий, Rabinovich=Рабинович, Ripetskyi=Рипецкий
  Rozwadowski=Розвадовский, Rudenko=Руденко, Ruzhynskyi=Ружинский, Sadovskyi=Садовский
  Sanhushko=Сангушко, Savchenko=Савченко, Savchuk=Савчук, Schwarz=Шварц, Serdiuk=Сердюк
  Shashkevych=Шашкевич, Shcherbyna=Щербина, Shevchenko=Шевченко, Shevchuk=Шевчук
  Shukhevych=Шухевич, Sichynskyi=Сичинский, Siniavskyi=Синявский, Smotrytskyi=Смотрицкий
  Sokolovskyi=Соколовский, Soroka=Сорока, Sydorenko=Сидоренко, Szeptycki=Шептицкий
  Tereshchenko=Терещенко, Tkachenko=Ткаченко, Tkachuk=Ткачук, Tobilevych=Тобилевич
  Tsehelskyi=Цегельский, Tyshchenko=Тищенко, Vasilenko=Василенко
  Vereshchynskyi=Верещинский, Vitoshynskyi=Витошинский, Vyshnevetskyi=Вишневецкий
  Wassilko=Василько, Yakovenko=Яковенко, Yavorskyi=Яворский, Yazlovetskyi=Язловецкий
  Yurchenko=Юрченко, Zaklynskyi=Заклинский, Zaslavskyi=Заславский, Zborovskyi=Зборовский
  Zholkevskyi=Жолкевский, Zhuravnytskyi=Журавницкий, Szabó=Сабо, Adler=Адлер
  Landau=Ландау, Reich=Райх, Schmidt=Шмидт, Weiss=Вайс

  Volodymyrovych=Володимирович, Hlibovych=Глебович, Borysovych=Борисович
  Romanovych=Романович, Ivanovych=Иванович, Olhovych=Ольгович, Vsevolodovych=Всеволодович
  Yaropolkovych=Ярополкович, Sviatopolkovych=Святополкович, Kostiantynovych=Костянтинович
  Davydovych=Давыдович, Ihorevych=Игоревич, Yaroslavych=Ярославич
  Sviatoslavych=Святославич, Mstyslavych=Мстиславич, Iziaslavych=Изяславич
  Rostyslavych=Ростиславич, Viacheslavych=Вячеславич, Sudyslavych=Судиславич
  Vasylkovych=Василькович, Oleksandrovych=Олександрович, Mykhailovych=Михайлович
  Danylovych=Данилович, Petrovych=Петрович, Pavlovych=Павлович, Yuriovych=Юрьевич
  Andriovych=Андриевич, Fedorovych=Фёдорович, Stefanovych=Стефанович
  Semenovych=Семёнович, Bernardovych=Бернардович, Antonovych=Антонович
  Dmytrovych=Дмитрович, Zakharovych=Захарович, Prokopovych=Прокопович
`);

export const places = dictionary(`
  Kyiv=Киева, Chernihiv=Чернигова, Pereiaslav=Переяслава, Halych=Галича, Turiv=Турова
  Volodymyr=Владимира, Peremyshl=Перемышля, Terebovlia=Теребовли, Vyshhorod=Вышгорода
  Bilhorod=Белгорода, Zvenyhorod=Звенигорода, Belz=Белза, Lutsk=Луцка, Buzk=Бужска
  Kholm=Холма, Dorohobuzh=Дорогобужа, Lviv=Львова, Putyvl=Путивля
`);

export const titles = dictionary("");
