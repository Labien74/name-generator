import { dictionary } from "./compose";

/**
 * Польша: «Станислав», «Кшиштоф», «Ежи», «Домбровский». Женскую фамилию из мужской
 * собирает `eastern.ts`. Польские имена и фамилии Литвы и Украины лежат здесь же.
 */
export const given = dictionary(`
  Aleksander=Александр, Andrzej=Анджей, Antoni=Антоний, Arkadiusz=Аркадиуш
  Bartłomiej=Бартломей, Bartosz=Бартош, Benedykt=Бенедикт, Bernard=Бернард, Błażej=Блажей
  Bogdan=Богдан, Boguchwał=Богухвал, Bogufał=Богуфал, Bogumił=Богумил, Bogusław=Богуслав
  Bogusz=Богуш, Bolesław=Болеслав, Bolko=Болько, Bossuta=Боссута, Bronisław=Бронислав
  Cezary=Цезарий, Czcibor=Чцибор, Czesław=Чеслав, Damian=Дамиан, Dariusz=Дариуш
  Dawid=Давид, Dobiesław=Добеслав, Dobrogost=Доброгост, Dobromir=Добромир, Edmund=Эдмунд
  Edward=Эдвард, Erazm=Эразм, Eugeniusz=Евгениуш, Feliks=Феликс, Filip=Филип
  Florian=Флориан, Franciszek=Францишек, Fryderyk=Фридерик, Gedko=Гедко
  Gniewomir=Гневомир, Gotszalk=Готшальк, Grzegorz=Гжегож, Gustaw=Густав, Henryk=Генрик
  Hieronim=Иероним, Hipolit=Ипполит, Hugo=Гуго, Ignacy=Игнаций, Igor=Игорь, Iwo=Иво
  Jacek=Яцек, Jaksa=Якса, Jakub=Якуб, Jan=Ян, Janusz=Януш, Jarosław=Ярослав, Jerzy=Ежи
  Jordan=Йордан, Józef=Юзеф, Julian=Юлиан, Juliusz=Юлиуш, Kacper=Кацпер, Kajetan=Каетан
  Kamil=Камил, Karol=Кароль, Kasper=Каспер, Kazimierz=Казимеж, Konstanty=Константы
  Krystian=Кристиан, Krzysztof=Кшиштоф, Lech=Лех, Lestek=Лестек, Leszek=Лешек
  Lucjan=Люциан, Ludwik=Людвик, Łukasz=Лукаш, Maciej=Мацей, Maksymilian=Максимилиан
  Marcin=Марцин, Marek=Марек, Marian=Мариан, Mariusz=Мариуш, Mateusz=Матеуш
  Maurus=Маврус, Maurycy=Маврикий, Michał=Михал, Miecław=Мецлав, Mieczysław=Мечислав
  Mieszko=Мешко, Mikołaj=Миколай, Miłosz=Милош, Mirosław=Мирослав, Mściwoj=Мстивой
  Nikodem=Никодем, Odon=Одон, Otton=Оттон, Pakosław=Пакослав, Patryk=Патрик, Paweł=Павел
  Pełka=Пелка, Peregryn=Перегрин, Piotr=Пётр, Prokop=Прокоп, Prokulf=Прокульф
  Przecław=Пшецлав, Przemysł=Пшемысл, Przemysław=Пшемыслав, Przybysław=Пшибыслав
  Radosław=Радослав, Radost=Радост, Radzim=Радзим, Rafał=Рафал, Romuald=Ромуальд
  Ryszard=Рышард, Sąd=Сонд, Samuel=Самуэль, Ścibor=Сцибор, Sebastian=Себастьян
  Sędziwój=Сендзивой, Seweryn=Северин, Sieciech=Сецех, Siemomysł=Семомысл
  Siemowit=Семовит, Skarbimir=Скарбимир, Sławomir=Славомир, Sobiesław=Собеслав
  Spytek=Спытек, Stanisław=Станислав, Stefan=Стефан, Światopełk=Святополк
  Świętobor=Свентобор, Świętopełk=Святополк, Świętosław=Свентослав, Szymon=Шимон
  Tadeusz=Тадеуш, Teodor=Теодор, Teofil=Теофил, Tomasz=Томаш, Tomisław=Томислав
  Trojden=Тройден, Wacław=Вацлав, Walenty=Валентий, Warcisław=Варцислав
  Wawrzyniec=Вавжинец, Wiesław=Веслав, Wiktor=Виктор, Wincenty=Винцентий, Wisław=Вислав
  Wit=Вит, Witold=Витольд, Władysław=Владислав, Włodzimierz=Влодзимеж, Wojciech=Войцех
  Wszebor=Вшебор, Zawisza=Завиша, Zbigniew=Збигнев, Zdzisław=Здислав, Zygmunt=Зигмунт
  Żyrosław=Жирослав

  Adelajda=Аделаида, Agata=Агата, Agnieszka=Агнешка, Aleksandra=Александра, Alicja=Алиция
  Anastazja=Анастазия, Aneta=Анета, Aniela=Анеля, Antonina=Антонина, Apolonia=Аполония
  Beata=Беата, Beatrycze=Беатриче, Berta=Берта, Bogna=Богна, Bożena=Божена
  Bronisława=Бронислава, Burneta=Бурнета, Cudka=Цудка, Cymbarka=Цимбарка
  Czesława=Чеслава, Dagmara=Дагмара, Damroka=Дамрока, Danuta=Данута, Daria=Дария
  Dobrawa=Добрава, Dobrochna=Доброхна, Dobroniega=Добронега, Dobrosława=Доброслава
  Dominika=Доминика, Dorota=Дорота, Edyta=Эдита, Eleonora=Элеонора, Elżbieta=Эльжбета
  Emnilda=Эмнильда, Eufemia=Евфимия, Eufrozyna=Ефрозина, Eugenia=Евгения, Eva=Эва
  Ewa=Эва, Ewelina=Эвелина, Felicja=Фелиция, Franciszka=Францишка, Genowefa=Геновефа
  Gertruda=Гертруда, Grażyna=Гражина, Gryzelda=Гризельда, Grzymisława=Гжимислава
  Halina=Галина, Halszka=Гальшка, Helena=Хелена, Henryka=Генрика, Ilona=Илона
  Irena=Ирена, Iwona=Ивона, Izabela=Изабела, Jadwiga=Ядвига, Janina=Янина, Joanna=Иоанна
  Jolanta=Иоланта, Jolenta=Иолента, Józefa=Юзефа, Judyta=Юдита, Justyna=Юстина
  Kamila=Камила, Karolina=Каролина, Katarzyna=Катажина, Kazimiera=Казимера, Kinga=Кинга
  Klara=Клара, Klaudia=Клаудия, Klementyna=Клементина, Konstancja=Констанция
  Krystyna=Кристина, Kunegunda=Кунегунда, Laura=Лаура, Lidia=Лидия, Lucyna=Люцина
  Ludgarda=Людгарда, Ludmiła=Людмила, Ludwika=Людвика, Magda=Магда, Małgorzata=Малгожата
  Marlena=Марлена, Martyna=Мартина, Maryna=Марина, Marzena=Мажена, Matylda=Матильда
  Michalina=Михалина, Miłosława=Милослава, Mirosława=Мирослава, Nastazja=Настазия
  Natalia=Наталия, Oliwia=Оливия, Patrycja=Патриция, Petronela=Петронела
  Petronella=Петронелла, Pola=Поля, Renata=Рената, Rozalia=Розалия, Rycheza=Рихеза
  Ryksa=Рикса, Salomea=Саломея, Scholastyka=Схоластика, Sieciecha=Сецеха, Sławina=Славина
  Stanisława=Станислава, Stefania=Стефания, Swatawa=Сватава, Świętosława=Свентослава
  Świnisława=Свенислава, Sylwia=Сильвия, Tekla=Текла, Teresa=Тереса, Urszula=Уршула
  Waleria=Валерия, Weronika=Вероника, Wierzchosława=Верхослава, Wiesława=Веслава
  Wiktoria=Виктория, Władysława=Владислава, Wojsława=Войслава, Wyszesława=Вышеслава
  Zbysława=Збыслава, Zofia=Зофья, Zuzanna=Зузанна, Zwinisława=Звинислава
  Zygmunta=Зигмунта
`);

/** Фамилии и отчества средневековой Польши: `Mieszkowic`, у дочери `Mieszkówna`. */
export const surnames = dictionary(`
  Friedländer=Фридлендер, Goldstein=Гольдштейн, Jacobsohn=Якобсон, Adamczyk=Адамчик
  Bąk=Бонк, Baran=Баран, Bednarz=Беднаж, Borowski=Боровский
  Chmielewski=Хмелевский, Cieśla=Цесля, Cieślak=Цесляк, Czarnecki=Чарнецкий
  Dąbrowski=Домбровский, Dobrowolski=Добровольский, Duda=Дуда, Garncarz=Гарнцаж
  Godlewski=Годлевский, Górski=Гурский, Grabowski=Грабовский
  Jabłoński=Яблонский, Jakubowski=Якубовский, Jankowski=Янковский, Jarosz=Ярош
  Jasiński=Ясинский, Jaworski=Яворский, Kaczmarek=Качмарек, Kamiński=Каминский
  Klimek=Климек, Koniecpolski=Конецпольский, Kowal=Коваль, Kowalczyk=Ковальчик
  Kowalski=Ковальский, Kozłowski=Козловский, Krawczyk=Кравчик, Krawiec=Кравец, Król=Круль
  Krzyżanowski=Кшижановский, Kurozwęcki=Курозвенцкий, Kwiatkowski=Квятковский
  Lewandowski=Левандовский, Lubomirski=Любомирский, Majewski=Маевский
  Malinowski=Малиновский, Marciniak=Марциняк, Markiewicz=Маркевич, Mazur=Мазур
  Melsztyński=Мельштынский, Michalski=Михальский, Młynarz=Млынаж, Morawski=Моравский
  Moses=Мозес, Myszkowski=Мышковский, Nowakowski=Новаковский, Nowicki=Новицкий
  Oleśnicki=Олесницкий, Olszewski=Ольшевский, Orłowski=Орловский, Ostrogski=Острожский
  Ostrowski=Островский, Pawlak=Павляк, Pawłowski=Павловский, Piekarz=Пекаж
  Piotrowski=Пиотровский, Potocki=Потоцкий, Rudnicki=Рудницкий, Rutkowski=Рутковский
  Rybak=Рыбак, Rytwiański=Рытвянский, Sawicki=Савицкий, Sieniawski=Сенявский
  Sikora=Сикора, Sikorski=Сикорский, Sokołowski=Соколовский, Sołtys=Солтыс
  Stępień=Стемпень, Stolarz=Столяж, Szczepański=Щепанский, Szewc=Шевц, Szewczyk=Шевчик
  Szymański=Шиманский, Tarnowski=Тарновский, Tęczyński=Тенчинский, Tkacz=Ткач
  Tomaszewski=Томашевский, Walczak=Вальчак, Wieczorek=Вечорек, Wilk=Вильк
  Wiśniewski=Вишневский, Witkowski=Витковский, Włodarczyk=Влодарчик
  Wojciechowski=Войцеховский, Wójcik=Вуйцик, Woźniak=Возняк, Wróbel=Врубель
  Wróblewski=Врублевский, Zając=Заёнц, Zakrzewski=Закшевский, Zaleski=Залеский
  Zalewski=Залевский, Zamoyski=Замойский, Zawadzki=Завадский, Zebrzydowski=Зебжидовский
  Zieliński=Зелинский

  Mieszkowic=Мешкович, Bolesławowic=Болеславович, Władysławowic=Владиславович
  Kazimierzowic=Казимежович, Siemowitowic=Семовитович, Lestkowic=Лесткович
  Przemysłowic=Пшемыслович, Radzimowic=Радзимович, Stanisławowic=Станиславович
  Piotrowic=Петрович, Janowic=Янович, Skarbimirowic=Скарбимирович
  Żyrosławowic=Жирославович, Bogumiłowic=Богумилович, Światopełkowic=Святополкович
  Siemomysłowic=Семомыслович, Dobromirowic=Добромирович, Sobiesławowic=Собеславович
  Wszeborowic=Вшеборович, Gniewomirowic=Гневомирович, Warcisławowic=Варциславович
  Andrzejewic=Анджеевич, Konradowic=Конрадович, Henrykowic=Генрикович, Leszkowic=Лешкович
  Jarosławowic=Ярославович, Stefanowic=Стефанович, Tomisławowic=Томиславович
  Pakosławowic=Пакославович, Dobiesławowic=Добеславович, Świętopełkowic=Святополкович
  Odonic=Одонович, Odonówna=Одоновна
`);

export const places = dictionary(`
  Krakowa=Кракова, Gniezna=Гнезно, Poznania=Познани, Płocka=Плоцка, Wrocławia=Вроцлава
  Sandomierza=Сандомира, Łęczycy=Ленчицы, Kalisza=Калиша, Giecza=Геча, Kruszwicy=Крушвицы
  Tyńca=Тынца, Opola=Ополе, Mazowsza=Мазовии, Wielkopolski=Великой Польши, Kujaw=Куявии
  Sieradza=Серадза, Głogowa=Глогова, Raciborza=Рацибужа, Legnicy=Легницы, Cieszyna=Цешина
  Kościelca=Косцельца, Ruszczy=Рущи, Szamotuł=Шамотул, Bogorii=Богории, Falkowa=Фалькова
  Brzeźnicy=Бжезницы
`);

export const titles = dictionary(`Pan=Пан, Pani=Пани`);
