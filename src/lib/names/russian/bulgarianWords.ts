import { dictionary } from "./compose";

/** Болгария. Родное написание по-русски: «Христо», «Стоян», «Раковский». */
export const given = dictionary(`
  Abraham=Абрахам, Ahmed=Ахмед, Ahmet=Ахмет, Albert=Альберт, Aleks=Алекс
  Aleksandar=Александр, Aleksandr=Александр, Aleksi=Алекси, Aleksiy=Алексий
  Alexandar=Александр, Alexander=Александр, Ali=Али, Anastas=Анастас, Andon=Андон
  Andrey=Андрей, Angel=Ангел, Angelariy=Ангеларий, Anton=Антон, Antoni=Антони
  Antonio=Антонио, Apostol=Апостол, Aron=Арон, Asen=Асен, Asparuh=Аспарух, Atanas=Атанас
  Avram=Аврам, Batbayan=Батбаян, Bogdan=Богдан, Bogomil=Богомил, Boncho=Бончо
  Boris=Борис, Borislav=Борислав, Boyan=Боян, Bozhidar=Божидар, Chaka=Чака, Damyan=Дамян
  Dan=Дан, Danail=Данаил, Daniel=Даниэль, David=Давид, Denis=Денис, Dimitar=Димитр
  Diyan=Диян, Dobri=Добри, Dragiya=Драгия, Dragota=Драгота, Dragshan=Драгшан
  Emanuil=Эмануил, Emil=Эмиль, Enravota=Энравота, Evtimiy=Евтимий, Ferdinand=Фердинанд
  Filip=Филип, Fruzhin=Фружин, Gavril=Гаврил, Gencho=Генчо, George=Георг, Georgi=Георги
  Georgios=Георгиос, Georgy=Георгий, Grigoriy=Григорий, Hilmi=Хилми, Hrelyo=Хрелё
  Hristo=Христо, Ibrahim=Ибрагим, Ilija=Илия, Iliyan=Илиян, Ilya=Илья, İsmail=Исмаил
  Ivan=Иван, Ivaylo=Ивайло, Ivo=Иво, Josef=Йозеф, Julian=Юлиан, Kalist=Калист
  Kaloyan=Калоян, Karl=Карл, Kiprian=Киприан, Kiril=Кирил, Kirill=Кирилл, Kliment=Климент
  Koloman=Коломан, Konstantin=Константин, Kormesiy=Кормесий, Kosta=Коста
  Kostadin=Костадин, Kozma=Козма, Krakra=Кракра, Krasimir=Красимир, Kristian=Кристиан
  Krum=Крум, Lachezar=Лачезар, Lasar=Лазар, Lazar=Лазар, Leontiy=Леонтий, Lubomir=Любомир
  Luka=Лука, Lyuben=Любен, Lyubomir=Любомир, Manol=Манол, Marin=Марин, Mario=Марио
  Marko=Марко, Martin=Мартин, Mehmed=Мехмед, Mehmet=Мехмет, Michael=Михаэль
  Michail=Михаил, Mihail=Михаил, Mikhail=Михаил, Milan=Милан, Mircho=Мирчо
  Miroslav=Мирослав, Mitso=Мицо, Momchil=Момчил, Mostich=Мостич, Moysey=Моисей, Naum=Наум
  Nedko=Недко, Nedyalko=Недялко, Nesho=Нешо, Nestor=Нестор, Nicholas=Николас
  Nicolas=Николас, Nikola=Никола, Nikolay=Николай, Nissim=Нисим, Ognyan=Огнян
  Omurtag=Омуртаг, Pagan=Паган, Panayot=Панайот, Pancho=Панчо, Pavel=Павел, Pencho=Пенчо
  Petar=Петр, Peter=Петер, Petko=Петко, Pimen=Пимен, Plenimir=Пленимир, Presian=Пресиан
  Radan=Радан, Radomir=Радомир, Radoslav=Радослав, Raycho=Райчо, Roman=Роман, Romil=Ромил
  Rumen=Румен, Samuil=Самуил, Sava=Сава, Shishman=Шишман, Shmuel=Шмуэль, Simeon=Симеон
  Slavcho=Славчо, Smilets=Смилец, Sofroniy=Софроний, Sotir=Сотир, Spas=Спас
  Sratsimir=Срацимир, Stamo=Стамо, Stanimir=Станимир, Stanislav=Станислав, Stefan=Стефан
  Stoimen=Стоимен, Stojan=Стоян, Stoyan=Стоян, Stoyno=Стойно, Strashimir=Страшимир
  Svetlin=Светлин, Svetoslav=Светослав, Telets=Телец, Teodor=Теодор, Teofil=Теофил
  Theodor=Теодор, Tihon=Тихон, Tikhomir=Тихомир, Todor=Тодор, Trendafil=Трендафил
  Tsancho=Цанчо, Tsonyo=Цонё, Tsvetan=Цветан, Václav=Вацлав, Valentin=Валентин
  Valko=Вылко, Vasil=Васил, Vasily=Василий, Velcho=Велчо, Velichko=Величко, Velyo=Велё
  Veselin=Веселин, Viktor=Виктор, Vlad=Влад, Vladimir=Владимир, Vladislav=Владислав
  Yakov=Яков, Yanaki=Янаки, Yanko=Янко, Yavor=Явор, Yeremiya=Еремия, Yoakim=Йоаким
  Yordan=Йордан, Zahari=Захари, Zdravko=Здравко, Zheko=Жеко, Zlatan=Златан

  Adelina=Аделина, Adriana=Адриана, Albena=Албена, Aleksandra=Александра
  Alexandra=Александра, Ana=Ана, Anastasiya=Анастасия, Aneliya=Анелия, Aneta=Анета
  Angelika=Ангелика, Anka=Анка, Anna=Анна, Antoaneta=Антоанета, Antonia=Антония
  Antonina=Антонина, Beloslava=Белослава, Bistra=Быстра, Boryana=Боряна
  Catherine=Екатерина, Christina=Кристина, Daniela=Даниэла, Darya=Дарья, Delyana=Деляна
  Desislava=Десислава, Diana=Диана, Dimitria=Димитрия, Donka=Донка, Dora=Дора
  Doroteya=Доротея, Dragana=Драгана, Efrosina=Ефросина, Ekaterina=Екатерина, Elena=Елена
  Elisabeth=Элизабет, Elitsa=Елица, Elizabeth=Элизабет, Emilia=Эмилия, Emiliya=Эмилия
  Eugenia=Евгения, Eva=Ева, Evdokiya=Евдокия, Evgenia=Евгения, Evpraksiya=Евпраксия
  Filoteya=Филотея, Flore=Флора, Fotini=Фотини, Gabriela=Габриэла, Galina=Галина
  Gergana=Гергана, Gina=Гина, Gyurga=Гюрга, Iliana=Илиана, Ina=Ина, Irina=Ирина
  Iskra=Искра, Iva=Ива, Ivana=Ивана, Ivanka=Иванка, Ivelina=Ивелина, Joanna=Йоанна
  Kalina=Калина, Katia=Катя, Katja=Катя, Katrin=Катрин, Kera=Кера, Keratsa=Кераца
  Kina=Кина, Kira=Кира, Klementine=Клементина, Kleoniki=Клеоники, Klio=Клио
  Kristina=Кристина, Kseniya=Ксения, Lidiya=Лидия, Lilia=Лилия, Lilyana=Лиляна
  Liuba=Люба, Lora=Лора, Luise=Луиза, Lydia=Лидия, Lyudmila=Людмила, Magda=Магда
  Magdalena=Магдалена, Majella=Майелла, Manja=Маня, Manya=Маня, Mara=Мара
  Margarita=Маргарита, Maria=Мария, Maria Pia=Мария Пия, Mariana=Мариана, Marie=Мари
  Marika=Марика, Marina=Марина, Mariya=Мария, Marta=Марта, Martina=Мартина, Mary=Мэри
  Maya=Майя, Melanie=Мелани, Mihaela=Михаэла, Mila=Мила, Milena=Милена, Milka=Милка
  Mina=Мина, Mira=Мира, Miroslava=Мирослава, Monika=Моника, Nadejda=Надежда
  Nadezhda=Надежда, Nadja=Надя, Natalia=Наталия, nerea=Нереа, Nevena=Невена, Nikol=Николь
  Nikoleta=Николета, Nina=Нина, Olga=Ольга, Pavlina=Павлина, Penka=Пенка, Petka=Петка
  Petritsa=Петрица, Petya=Петя, Prokopiya=Прокопия, Rachel=Рахиль, Rada=Рада, Radka=Радка
  Radostina=Радостина, Raina=Райна, Ralitsa=Ралица, Ralya=Раля, Raya=Рая, Rosa=Роза
  Rositsa=Росица, Rumyana=Румяна, Ruska=Руска, Silvia=Сильвия, Simona=Симона, Sofia=София
  Sonia=Соня, Sonya=Соня, Stana=Стана, Stefani=Стефани, Stefaniia=Стефания, Stefka=Стефка
  Stella=Стелла, Sultana=Султана, Svetla=Светла, Svetlana=Светлана, Tamara=Тамара
  Tanya=Таня, Tatyana=Татьяна, Teodora=Теодора, Teodorina=Теодорина, Todorka=Тодорка
  Tonka=Тонка, Tsvetanka=Цветанка, Tsvetelina=Цветелина, Valentina=Валентина
  Vangeliya=Вангелия, Vania=Ваня, Vasilisa=Василиса, Vela=Вела, Vera=Вера, Vesela=Весела
  Victoria=Виктория, Viktoria=Виктория, Viktoriya=Виктория, Viola=Виола, Violeta=Виолета
  Yana=Яна, Yevdokiya=Евдокия, Yoana=Йоана, Yonne=Йонне, Yordanka=Йорданка, Yuliya=Юлия
  Zhanna=Жанна, Zoya=Зоя
`);

export const surnames = dictionary(`
  Aleksiev=Алексиев, Alexandrov=Александров, Andreyev=Андреев, Angelov=Ангелов
  Antonov=Антонов, Apostolov=Апостолов, Arabadzhiev=Арабаджиев, Atanasov=Атанасов
  Avramov=Аврамов, Bagryanov=Багрянов, Bakalov=Бакалов, Balabanov=Балабанов, Balan=Балан
  Balgariev=Болгариев, Balkanski=Балканский, Bobekov=Бобеков, Boboshevski=Бобошевский
  Bogdanov=Богданов, Bogoev=Богоев, Bonchev=Бончев, Borisov=Борисов, Botev=Ботев
  Boyadzhiev=Бояджиев, Boychev=Бойчев, Bozhinov=Божинов, Braykov=Брайков, Budinov=Будинов
  Chalakov=Чалаков, Chervenivanov=Червениванов, Cheshmedzhiev=Чешмеджиев
  Chuchulain=Чучулайн, Dachev=Дачев, Danailov=Данаилов, Dančov=Данчов, Danev=Данев
  Danowski=Дановский, Debelyanov=Дебелянов, Dechev=Дечев, Denev=Денев, Dimitrov=Димитров
  Dimov=Димов, Dobrev=Добрев, Dogramadzhiev=Дограмаджиев, Drumokharski=Друмохарский
  Dzhelebov=Джелебов, Enev=Энев, Georgiev=Георгиев, Gerchev=Герчев, Gerov=Геров
  Grekov=Греков, Grudov=Грудов, Hristov=Христов, Ikonomov=Икономов, Ilchev=Илчев
  Iliev=Илиев, Ivanov=Иванов, Kableshkov=Каблешков, Kanazirev=Каназирев
  Kantardzhiev=Кантарджиев, Karagiozov=Карагёзов, Karanov=Каранов, Karolev=Каролев
  Khadzhiev=Хаджиев, Kiprov=Кипров, Kirchev=Кирчев, Kirov=Киров, Kolchagov=Колчагов
  Kolev=Колев, Konstantinov=Константинов, Kostov=Костов, Krasimirov=Красимиров
  Kurtev=Куртев, Lazarov=Лазаров, Lulchev=Лулчев, Lyubenov=Любенов, Madzharov=Маджаров
  Mandulov=Мандулов, Manolov=Манолов, Marinov=Маринов, Markov=Марков, Mechev=Мечев
  Merdzhanov=Мерджанов, Mikhaylov=Михайлов, Mikhov=Михов, Milev=Милев, Minchev=Минчев
  Minkov=Минков, Mitov=Митов, Momchilov=Момчилов, Mustakov=Мустаков, Nachev=Начев
  Nakov=Наков, Naumov=Наумов, Naydenov=Найденов, Nedyalkov=Недялков, Neshev=Нешев
  Neykov=Нейков, Nicolaides=Николаидес, Nikiforov=Никифоров, Nikolayev=Николаев
  Nikolov=Николов, Nikolow=Николов/Николова, Nochev=Ночев, Ognyanov=Огнянов
  Panchev=Панчев, Panov=Панов, Pavlov=Павлов, Pavlović=Павлович, Peev=Пеев
  Pehlivan=Пехливан, Penchev=Пенчев, Petkov=Петков, Petrov=Петров, Peykov=Пейков
  Popov=Попов, Popović=Попович, Pramatarov=Праматаров, Radev=Радев, Radkov=Радков
  Radoslavov=Радославов, Radulov=Радулов, Raev=Раев, Rajtschew=Райчев/Райчева
  Rakovsky=Раковский/Раковская, Romano=Романо, Rumenov=Руменов, Rusev=Русев
  Ruskov=Русков, Sarafov=Сарафов, Savov=Савов, Shishkov=Шишков, Shulev=Шулев
  Simeonov=Симеонов, Škorpil=Шкорпил, Slaveykov=Славейков, Sokolov=Соколов, Spasov=Спасов
  Stanchev=Станчев, Stefanov=Стефанов, Stoilov=Стоилов, Stoyanov=Стоянов
  Stoychev=Стойчев, Tanev=Танев, Tapchileshtov=Тапчилештов, Todorov=Тодоров
  Tranka=Транка, Tsvetkov=Цветков, Tumangelov=Тумангелов, Vasilev=Василев, Vazov=Вазов
  Velchev=Велчев, Venedikov=Венедиков, Yankov=Янков, Yordanov=Йорданов
  Zagorski=Загорский, Zhekov=Жеков, Zhostov=Жостов

  Asparuhov=Аспарухов, Krumov=Крумов, Omurtagov=Омуртагов, Samuilov=Самуилов
  Romanov=Романов, Aronov=Аронов, Davidov=Давидов, Gavrilov=Гаврилов, Bogomilov=Богомилов
  Klimentov=Климентов, Vladimirov=Владимиров, Mihailov=Михайлов, Vladislavov=Владиславов
  Radomirov=Радомиров, Asenov=Асенов, Kaloyanov=Калоянов, Aleksandrov=Александров
  Yakovov=Яковов, Shishmanov=Шишманов, Smiltsov=Смилцов, Ivaylov=Ивайлов
  Kolomanov=Коломанов, Svetoslavov=Светославов, Radanov=Раданов, Vladov=Владов
`);

export const places = dictionary(`
  Pliska=Плиски, Preslav=Преслава, Ohrid=Охрида, Pernik=Перника, Rila=Рилы
  Sredets=Средца, Drastar=Доростола, Prespa=Преспы, Bitola=Битолы, Vidin=Видина
  Skopie=Скопье, Devol=Девола, Tarnovo=Тырнова, Cherven=Червена, Lovech=Ловеча
  Sliven=Сливена, Varna=Варны, Nesebar=Несебыра, Melnik=Мелника, Plovdiv=Пловдива
  Sofia=Софии, Kostenets=Костенца, Nikopol=Никополя
`);

export const titles = dictionary("King=Царь, Queen=Царица, Lord=Боярин, Lady=Боярыня");
