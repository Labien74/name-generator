import { dictionary } from "./compose";

/**
 * Чехия с Богемией и Словакия: «Иржи», «Вацлав», «Гавел». Женскую фамилию из
 * мужской собирает `eastern.ts`: «Новак» — «Новакова», «Новотный» — «Новотная».
 */
export const given = dictionary(`
  Aloysia=Алоизия, Kamilla=Камилла, Ruprecht=Рупрехт, Adrián=Адриан, Aleš=Алеш
  Alexej=Алексей, Alojz=Алойз, Ambrož=Амброж, Antonín=Антонин, Arnošt=Арношт
  Bartoloměj=Бартоломей, Bavor=Бавор, Bedřich=Бедржих, Beneš=Бенеш, Blažej=Блажей
  Boček=Бочек, Bohdan=Богдан, Bohumil=Богумил, Bohumír=Богумир, Bohuslav=Богуслав
  Boleslav=Болеслав, Bořivoj=Борживой, Božetěch=Божетех, Branislav=Бранислав
  Břetislav=Бржетислав, Brikcí=Брикций, Budilov=Будилов, Čeněk=Ченек, Ctibor=Ктибор
  Cyril=Кирилл, Dalibor=Далибор, Dětmar=Детмар, Dětřich=Детржих, Diviš=Дивиш, Dušan=Душан
  Edvard=Эдвард, Ervín=Эрвин, Eugen=Эуген, Fedor=Фёдор, Gustáv=Густав, Hanuš=Гануш
  Havel=Гавел, Heřman=Герман, Hirzo=Гирзо, Hostivít=Гостивит, Hroznata=Грозната
  Hubert=Губерт, Hugo=Гуго, Hynek=Гинек, Ignác=Игнац, Igor=Игорь, Imrich=Имрих
  Jáchym=Яхим, Jakub=Якуб, Ján=Ян, Janko=Янко, Jarloch=Ярлох, Jaromír=Яромир
  Jaroslav=Ярослав, Jeroným=Йероним, Jindřich=Йиндржих, Jiří=Иржи, Jošt=Йошт, Jozef=Йозеф
  Július=Юлиус, Jur=Юр, Juraj=Юрай, Kamil=Камил, Karol=Кароль, Kašpar=Кашпар
  Koloman=Коломан, Konrád=Конрад, Kosmas=Козьма, Kristián=Кристиан, Krok=Крок
  Kryštof=Криштоф, Ladislav=Ладислав, Letoslav=Летослав, Libor=Либор, Litold=Литольд
  Ľubomír=Любомир, Lubomír=Любомир, Luboš=Любош, Ľuboš=Любош, Luděk=Людек
  Ľudovít=Людовит, Ludvík=Людвик, Lukáš=Лукаш, Lutold=Лютольд, Marek=Марек, Marián=Мариан
  Mário=Марио, Maroš=Марош, Matěj=Матей, Matej=Матей, Matouš=Матоуш, Matúš=Матуш
  Matyáš=Матиаш, Meinhard=Мейнгард, Metoděj=Методий, Michal=Михал, Mikuláš=Микулаш
  Miloslav=Милослав, Miroslav=Мирослав, Mnata=Мната, Mojmír=Моймир, Mořic=Мориц
  Nezamysl=Незамысл, Oldřich=Олдржих, Ondřej=Ондржей, Ondrej=Ондрей, Ota=Ота
  Otakar=Отакар, Pavel=Павел, Pavol=Павол, Pelhřim=Пельгржим, Petr=Петр, Plichta=Плихта
  Přemysl=Пржемысл, Přibík=Пржибик, Přibyslav=Пржибислав, Prokop=Прокоп, Racek=Рацек
  Radek=Радек, Radim=Радим, Radoslav=Радослав, Radovan=Радован, Rastislav=Растислав
  Řehoř=Ржегорж, Rostislav=Ростислав, Sámuel=Самуэль, Šebestián=Шебестиан, Šebíř=Шебирж
  Šimon=Шимон, Slávek=Славек, Slavník=Славник, Slavomír=Славомир, Smil=Смил
  Soběslav=Собеслав, Spytihněv=Спытигнев, Stanislav=Станислав, Štefan=Штефан
  Štěpán=Штепан, Stibor=Стибор, Strachkvas=Страхквас, Svatopluk=Святополк, Teofil=Теофил
  Tobiáš=Тобиаш, Tomáš=Томаш, Václav=Вацлав, Valentín=Валентин, Vavřinec=Вавржинец
  Viktorín=Викторин, Vilém=Вилем, Viliam=Вилиам, Vincenc=Винценц, Vít=Вит, Vítek=Витек
  Vítězslav=Витезслав, Vladimír=Владимир, Vladislav=Владислав, Vladivoj=Владивой
  Vlastimil=Властимил, Vojen=Воен, Vojtěch=Войтех, Vok=Вок, Vratislav=Вратислав
  Zachariáš=Захариаш, Záviš=Завиш, Zbyněk=Збынек, Zdeněk=Зденек, Zdeslav=Здеслав
  Žigmund=Жигмунд, Zikmund=Зикмунд

  Adéla=Адела, Adléta=Адлета, Alena=Алена, Alica=Алица, Aloisie=Алоизия, Alžběta=Альжбета
  Alžbeta=Альжбета, Amálie=Амалия, Aneta=Анета, Anežka=Анежка

  Apolena=Аполена, Arnoštka=Арноштка, Augusta=Августа, Barbora=Барбора, Beata=Беата
  Beáta=Беата, Bedřiška=Бедржишка, Blanka=Бланка, Bohunka=Богунка, Bohuslava=Богуслава
  Božena=Божена, Božislava=Божислава, Chava=Хава, Denisa=Дениса, Dobrava=Добрава
  Dominika=Доминика, Dorota=Дорота, Doubravka=Доубравка, Drahomíra=Драгомира, Edita=Эдита
  Eliška=Элишка, Ema=Эма, Eufemie=Евфимия, Eufrozina=Ефрозина, Františka=Франтишка
  Gertruda=Гертруда, Gizela=Гизела, Hana=Гана, Hedviga=Гедвига, Hedvika=Гедвика
  Helena=Гелена, Henrieta=Генриетта, Hermína=Гермина, Hilda=Гильда, Irena=Ирена, Iva=Ива
  Ivana=Ивана, Iveta=Ивета, Izabela=Изабела, Jarmila=Ярмила, Jaroslava=Ярослава
  Jiřina=Иржина, Jitka=Йитка, Johana=Йогана, Josefina=Йозефина, Jozefa=Йозефа
  Jozefina=Йозефина, Judita=Юдита, Kamila=Камила, Karolina=Каролина, Karolína=Каролина
  Katarína=Катарина, Kateřina=Катержина, Kazi=Кази, Klára=Клара, Klaudia=Клаудия
  Konstancie=Констанция, Kristína=Кристина, Kristýna=Кристина, Kunhuta=Кунгута
  Květa=Квета, Lenka=Ленка, Libuše=Либуше, Lidmila=Лидмила, Ľuba=Люба, Ľubica=Любица
  Lucia=Луция, Lucie=Луция, Ludmila=Людмила, Ľudmila=Людмила, Ludovika=Людовика
  Magdaléna=Магдалена, Małgorzata=Малгожата, Marcela=Марцела, Margita=Маргита
  Marie=Мария, Marína=Марина, Markéta=Маркета, Matylda=Матильда, Mechtilda=Мехтильда
  Mia=Миа, Milada=Милада, Miroslava=Мирослава, Mlada=Млада, Naděžda=Надежда
  Natália=Наталия, Natálie=Наталия, Nela=Нела, Oľga=Ольга, Otýlie=Отилия
  Patrícia=Патриция, Paulína=Паулина, Pavla=Павла, Pavlína=Павлина, Perchta=Перхта
  Přibyslava=Пржибислава, Radka=Радка, Rebeka=Ребека, Renata=Рената, Renáta=Рената
  Richsa=Рихса, Rozina=Розина, Růžena=Ружена, Sára=Сара, Šárka=Шарка, Sibyla=Сибилла
  Silvie=Сильвия, Simona=Симона, Sofie=София, Soňa=Соня, Stanislava=Станислава
  Střezislava=Стржезислава, Svatava=Сватава, Tatiana=Татьяна, Tekla=Текла, Tereza=Тереза
  Terezie=Терезия, Teta=Тета, Uršula=Уршула, Valerie=Валерия, Vendula=Вендула, Věra=Вера
  Viera=Вера, Viktorie=Виктория, Vilemína=Вильгельмина, Vladimíra=Владимира
  Vlasta=Власта, Vratislava=Вратислава, Zdenka=Зденка, Zdeňka=Зденька, Zdislava=Здислава
  Žofia=Жофия, Žofie=Жофия, Zora=Зора, Zuzana=Зузана
`);

/**
 * Фамилии двух стран и отчества Богемии. Немецкие и венгерские фамилии здесь
 * же: по родам они меняются по-чешски, «Мюллер» — «Мюллерова».
 */
export const surnames = dictionary(`
  Adámek=Адамек, Adler=Адлер, Bartoš=Бартош, Bauer=Бауэр, Bayer=Байер, Bednář=Беднарж
  Benda=Бенда, Beran=Беран, Beránek=Беранек, Berger=Бергер, Bílek=Билек, Bláha=Блага
  Blažek=Блажек, Bloch=Блох, Böhm=Бём, Brož=Брож, Bureš=Буреш, Burian=Буриан, Čapek=Чапек
  Čech=Чех, Čermák=Чермак, Černý=Черный, Deutsch=Дойч, Doležal=Долежал, Dostál=Достал
  Dušek=Душек, Dvořák=Дворжак, Fiala=Фиала, Fischer=Фишер, Freund=Фройнд, Fuchs=Фукс
  Hájek=Гаек, Havelka=Гавелка, Havlíček=Гавличек, Heller=Геллер, Hirsch=Гирш
  Hlaváček=Главачек, Holub=Голуб, Horák=Горак, Hrnčíř=Грнчирж, Hrubý=Грубый
  Hruška=Грушка, Janda=Янда, Jaroš=Ярош, Jedlička=Едличка, Jelínek=Елинек, Ježek=Ежек
  Kadlec=Кадлец, Kafka=Кафка, Kohn=Кон, Kolář=Коларж, Konečný=Конечный, Kopecký=Копецкий
  Kovář=Коварж, Kozák=Козак, Král=Крал, Kratochvíl=Кратохвил, Kraus=Краус, Krejčí=Крейчи
  Kříž=Кржиж, Kubíček=Кубичек, Kučera=Кучера, Lederer=Ледерер, Liška=Лишка, Löwy=Лёви
  Lustig=Люстиг, Mach=Мах, Macháček=Махачек, Malý=Малый, Mareš=Мареш, Mašek=Машек
  Matoušek=Матоушек, Mayer=Майер, Mertlík=Мертлик, Mlynář=Млынарж, Moravec=Моравец
  Müller=Мюллер, Musil=Мусил, Navrátil=Навратил, Němec=Немец, Němeček=Немечек
  Neumann=Нойман, Novák=Новак, Novotný=Новотный, Picek=Пицек, Pick=Пик, Pokorný=Покорный
  Polák=Полак, Pollak=Поллак, Popper=Поппер, Pospíšil=Поспишил, Pražák=Пражак
  Procházka=Прохазка, Richter=Рихтер, Říha=Ржига, Růžička=Ружичка, Rybář=Рыбарж
  Schmidt=Шмидт, Schneider=Шнайдер, Schwarz=Шварц, Sedláček=Седлачек, Sedlák=Седлак
  Šimek=Шимек, Singer=Зингер, Slavík=Славик, Sokol=Сокол, Soukup=Соукуп, Šrámek=Шрамек
  Šťastný=Штястный, Stein=Штайн, Steiner=Штайнер, Stejskal=Стейскал, Štěpánek=Штепанек
  Stern=Штерн, Stránský=Странский, Strnad=Стрнад, Švec=Швец, Svoboda=Свобода
  Sýkora=Сикора, Taussig=Тауссиг, Tesař=Тесарж, Tichý=Тихий, Urban=Урбан, Vacek=Вацек
  Valenta=Валента, Vaněk=Ванек, Vávra=Вавра, Veselý=Веселый, Vlček=Влчек, Vlk=Влк
  Wagner=Вагнер, Weil=Вайль, Weiss=Вайс, Wolf=Вольф, Zajíc=Заиц, Žák=Жак, Zedník=Зедник
  Zelenka=Зеленка, Zeman=Земан

  Adamec=Адамец, Andrássy=Андраши, Baláž=Балаж, Balko=Балко, Balog=Балог, Balogh=Балог
  Baran=Баран, Bella=Белла, Beniczky=Беницки, Blanár=Бланар, Chovan=Хован
  Chovanec=Хованец, Csáky=Чаки, Divald=Дивальд, Fábry=Фабри, Fajnor=Файнор, Farkas=Фаркаш
  Fáy=Фай, Fekete=Фекете, Filo=Фило, Gábor=Габор, Gajdoš=Гайдош, Gál=Гал, Gallo=Галло
  Geduly=Гедули, Gonda=Гонда, Görgey=Гёргеи, Harman=Гарман, Henckel=Хенкель
  Hlavatý=Главатый, Hlinka=Глинка, Holec=Голец, Holuby=Голуби, Horváth=Хорват
  Hrušovský=Грушовский, Huba=Хуба, Hudák=Гудак, Hudec=Гудец, Jánošík=Яношик
  Jurenák=Юренак, Jurkovič=Юркович, Kiss=Киш, Klimková=Климкова, Klimkovič=Климкович
  Klimo=Климо, Kocko=Коцко, Kolár=Колар, Koler=Колер, Kollár=Коллар, Koller=Коллер
  Kováč=Ковач, Kováčik=Ковачик, Kovács=Ковач, Králik=Кралик, Kubinyi=Кубини, Lacko=Лацко
  Lauko=Лауко, Leško=Лешко, Lukáč=Лукач, Makovický=Маковицкий, Markó=Марко
  Marschalkó=Маршалко, Matuska=Матуска, Mikuš=Микуш, Molnár=Молнар, Moravčík=Моравчик
  Mošovský=Мошовский, Mráz=Мраз, Nagy=Надь, Neméth=Немет, Németh=Немет, Oláh=Олах
  Oravec=Оравец, Pálffy=Палфи, Pauliny=Паулини, Pongrácz=Понграц, Rakovský=Раковский
  Roth=Рот, Rudnay=Руднай, Rusnák=Руснак, Schlesinger=Шлезингер, Sečovský=Сечовский
  Sloboda=Слобода, Sopko=Сопко, Štefánik=Штефаник, Stöckel=Штёккель, Štúr=Штур
  Szabó=Сабо, Sztáray=Стараи, Terray=Террай, Török=Тёрёк, Tóth=Тот, Turzo=Турзо
  Vajda=Вайда, Varga=Варга, Viest=Вьест, Zajac=Заяц, Zápoľský=Запольский, Zichy=Зичи
  Zoch=Зох

  Boleslavovic=Болеславович, Břetislavovic=Бржетиславович, Vratislavovic=Вратиславович
  Spytihněvovic=Спытигневович, Vladislavovic=Владиславович, Svatoplukovic=Святополкович
  Mojmírovic=Моймирович, Oldřichovic=Олдржихович, Soběslavovic=Собеславович
  Konrádovic=Конрадович, Jaromírovic=Яромирович, Slavníkovic=Славникович
  Václavovic=Вацлавович, Rostislavovic=Ростиславович, Slavomírovic=Славомирович
  Janovic=Янович, Přemyslovic=Пржемыслович, Petrovic=Петрович, Jindřichovic=Йиндржихович
  Vítkovic=Виткович, Hynkovic=Гинкович, Jaroslavovic=Ярославович, Závišovic=Завишович
  Benešovic=Бенешович, Bavorovic=Баворович, Vokovic=Вокович, Zdeslavovic=Здеславович
  Slávkovic=Славкович
`);

export const places = dictionary(`
  Prahy=Праги, Brna=Брно, Olomouce=Оломоуца, Plzně=Пльзеня, Litomyšle=Литомышля
  Libice=Либице, Děčína=Дечина, Mělníka=Мельника, Kouřimi=Коуржима, Litoměřic=Литомержице
  Chrudimi=Хрудима, Vyšehradu=Вышеграда, Boleslavi=Болеслава, Rožmberka=Рожмберка
  Krumlova=Крумлова, Pardubic=Пардубице, Lipé=Липы, Hradce=Градца, Dobrušky=Добрушки
  Rokycan=Рокицан, Dražic=Дражице, Vartenberka=Вартенберка, Valdštejna=Вальдштейна
  Divišova=Дивишова, Lokte=Локета, Kolovrat=Коловрат, Pernštejna=Пернштейна
  Benešova=Бенешова, Dubé=Дубы, Křižanova=Крижанова, Kroměříže=Кромержижа
  Lemberka=Лемберка

  Košíc=Кошице, Púchova=Пухова, Madočian=Мадочан, Turca=Турца, Trenčína=Тренчина
  Levoče=Левочи, Bardejova=Бардеёва, Prešova=Прешова, Trnavy=Трнавы, Nitry=Нитры
  Kežmarku=Кежмарка, Modry=Модры, Pezinka=Пезинка, Krupiny=Крупины, Bojníc=Бойнице
`);

export const titles = dictionary("");
