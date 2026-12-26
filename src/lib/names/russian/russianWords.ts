import { dictionary } from "./compose";

/**
 * Россия и Русь. Это не передача латиницы по буквам, а родное написание: «Юрий»,
 * «Щербаков», «Семён». Женские фамилии и отчества из мужских собирает `eastern.ts`,
 * сюда их писать не нужно.
 */
export const given = dictionary(`
  Johan=Иоганн, Catherine=Екатерина, Irene=Ирина, Magdalene=Магдалена, Adam=Адам
  Adolf=Адольф, Afanasy=Афанасий, Alan=Алан, Aleksander=Александр, Aleksandr=Александр
  Aleksandre=Александр, Aleksey=Алексей, Aleksy=Алексей, Alexey=Алексей, Alfred=Альфред
  Aliaksandr=Александр, Anatoly=Анатолий, Andrei=Андрей, Andrey=Андрей, Anton=Антон
  Antony=Антоний, Arkady=Аркадий, Arnold=Арнольд, Arsen=Арсен, Arseny=Арсений
  Artem=Артём, Artemy=Артемий, Artur=Артур, Artyom=Артём, Askold=Аскольд
  Avraamy=Авраамий, Bogdan=Богдан, Boris=Борис, Bryachislav=Брячислав, Dalmat=Далмат
  Daniil=Даниил, Danila=Данила, David=Давид, Davyd=Давыд, Dionisy=Дионисий, Dir=Дир
  Dmitri=Дмитрий, Dmitry=Дмитрий, Dobrynya=Добрыня, Dovmont=Довмонт, Eduard=Эдуард
  Emil=Эмиль, Evgeny=Евгений, Feliks=Феликс, Feodor=Феодор, Feodosy=Феодосий
  Filaret=Филарет, Filipp=Филипп, Fyodor=Фёдор, Gavriil=Гавриил, Gennady=Геннадий
  Georgy=Георгий, Gerasim=Герасим, German=Герман, Giorgi=Георгий, Gleb=Глеб
  Grigory=Григорий, Ignaty=Игнатий, Igor=Игорь, Ilarion=Иларион, Ilya=Илья, Ingvar=Ингвар
  Ioakim=Иоаким, Ioasaf=Иоасаф, Iona=Иона, Iosif=Иосиф, Isaak=Исаак, Isaiya=Исайя
  Ivan=Иван, Izyaslav=Изяслав, Jānis=Янис, Joseph=Иосиф, Józef=Юзеф, Kassian=Кассиан
  Kiprian=Киприан, Kirill=Кирилл, Kliment=Климент, Klimyata=Климята, Kondrat=Кондрат
  Konstantin=Константин, Kornily=Корнилий, Kosma=Косма, Leo=Лео, Leon=Леон, Leonid=Леонид
  Leonty=Леонтий, Lev=Лев, Longin=Лонгин, Luka=Лука, Magomed=Магомед, Makary=Макарий
  Maksim=Максим, Marat=Марат, Martiry=Мартирий, Matvey=Матвей, Michail=Михаил
  Mikhail=Михаил, Mikhalko=Михалко, Mitrofan=Митрофан, Mstislav=Мстислав, Mykola=Микола
  Nestor=Нестор, Nikifor=Никифор, Nikita=Никита, Nikodim=Никодим, Nikolai=Николай
  Nikolaj=Николай, Nikolay=Николай, Nikon=Никон, Nil=Нил, Oleg=Олег, Onfim=Онфим
  Ostafy=Остафий, Pakhomy=Пахомий, Pavel=Павел, Petr=Пётр, Platon=Платон
  Prokofy=Прокофий, Protasy=Протасий, Putyata=Путята, Pyotr=Пётр, Ratibor=Ратибор
  Richard=Ричард, Roman=Роман, Rostislav=Ростислав, Rudolf=Рудольф, Rurik=Рюрик
  Ruslan=Руслан, Rustam=Рустам, Samuel=Самуил, Savva=Савва, Savvaty=Савватий
  Semyon=Семён, Serapion=Серапион, Sergei=Сергей, Sergey=Сергей, Simeon=Симеон
  Sineus=Синеус, Solomon=Соломон, Stanislav=Станислав, Stanisław=Станислав, Stefan=Стефан
  Stepan=Степан, Sudislav=Судислав, Sveneld=Свенельд, Svyatopolk=Святополк
  Svyatoslav=Святослав, Tikhon=Тихон, Timofey=Тимофей, Timur=Тимур, Trifon=Трифон
  Truvor=Трувор, Vadim=Вадим, Valentin=Валентин, Valery=Валерий, Varlaam=Варлаам
  Varsonofy=Варсонофий, Vasilko=Василько, Vasily=Василий, Vassian=Вассиан, Viktor=Виктор
  Vitali=Виталий, Vitaly=Виталий, Vladimir=Владимир, Vladislav=Владислав
  Volodar=Володарь, Vseslav=Всеслав, Vsevolod=Всеволод, Vyacheslav=Вячеслав
  Vyshata=Вышата, Vysheslav=Вышеслав, Władysław=Владислав, Yakov=Яков, Yaropolk=Ярополк
  Yaroslav=Ярослав, Yefrem=Ефрем, Yegor=Егор, Yeremey=Еремей, Yevfimy=Евфимий
  Yevgeny=Евгений, Yevpaty=Евпатий, Yuly=Юлий, Yuri=Юрий, Yury=Юрий, Zakhary=Захарий

  Agafia=Агафья, Agafya=Агафья, Agniya=Агния, Agrafena=Аграфена, Agrippina=Агриппина
  Aino=Айно, Akulina=Акулина, Albina=Альбина, Aleksandra=Александра, Alevtina=Алевтина
  Alexandra=Александра, Alina=Алина, Alla=Алла, Alyona=Алёна, Anastasiya=Анастасия
  Anna=Анна, Antonina=Антонина, Arina=Арина, Avdotya=Авдотья, Barbara=Барбара
  Boleslava=Болеслава, Darya=Дарья, Diana=Диана, Dobrava=Добрава, Dobronega=Добронега
  Dora=Дора, Ekaterina=Екатерина, Elena=Елена, Elina=Элина, Elizabeth=Элизабет
  Elizaveta=Елизавета, Elżbieta=Эльжбета, Eugenia=Евгения, Eugénie=Эжени, Evdokia=Евдокия
  Evfimia=Евфимия, Evfrosinia=Евфросиния, Evgenia=Евгения, Evpraksia=Евпраксия
  Feodora=Феодора, Feodosia=Феодосия, Feodosiya=Феодосия, Fevronia=Феврония
  Galina=Галина, Glaphyra=Глафира, Glikeria=Гликерия, Gorislava=Горислава, Ida=Ида
  Inessa=Инесса, Inna=Инна, Irena=Ирена, Jadwiga=Ядвига, Julia=Юлия, Karina=Карина
  Katya=Катя, Klavdiya=Клавдия, Kristina=Кристина, Ksenia=Ксения, Kseniya=Ксения
  Larisa=Лариса, Lidia=Лидия, Lidiya=Лидия, Liliya=Лилия, Lydia=Лидия, Lyubov=Любовь
  Lyudmila=Людмила, Malfrida=Малфрида, Malusha=Малуша, Marfa=Марфа, Margarita=Маргарита
  Maria=Мария, Mariam=Мариам, Marianna=Марианна, Mariia=Мария, Marija=Мария
  Marina=Марина, Mariya=Мария, Marta=Марта, Matryona=Матрёна, Maura=Мавра, Milana=Милана
  Mstislava=Мстислава, Nadezhda=Надежда, Natalia=Наталья, Nataliia=Наталья
  Nataliya=Наталья, Nelli=Нелли, Nimfodora=Нимфодора, Nina=Нина, Oksana=Оксана
  Olena=Олена, Olesya=Олеся, Olga=Ольга, Pelageya=Пелагея, Peredslava=Передслава
  Polina=Полина, Praskovia=Прасковья, Praskovya=Прасковья, Prebrana=Пребрана
  Predslava=Предслава, Pryamislava=Прямислава, Raisa=Раиса, Regina=Регина, Rimma=Римма
  Rogneda=Рогнеда, Rosa=Роза, Rostislava=Ростислава, Sbyslava=Сбыслава, Sofia=София
  Sofiya=София, Sofya=Софья, Solomonia=Соломония, Sonia=Соня, Svetlana=Светлана
  Svyatoslava=Святослава, Tamara=Тамара, Tatiana=Татьяна, Tatyana=Татьяна
  Theodora=Феодора, Uliana=Ульяна, Ulyana=Ульяна, Ustinya=Устинья, Valentina=Валентина
  Valeria=Валерия, Varvara=Варвара, Vasilisa=Василиса, Vera=Вера, Verkhuslava=Верхуслава
  Veronika=Вероника, Viktoriya=Виктория, Vysheslava=Вышеслава, Wanda=Ванда, Xenia=Ксения
  Yaroslava=Ярослава, Yekaterina=Екатерина, Yelena=Елена, Yelizaveta=Елизавета, Yeva=Ева
  Yevdokiya=Евдокия, Yulia=Юлия, Yuliania=Юлиания, Yuliya=Юлия, Zhanna=Жанна
  Zinaida=Зинаида, Zofia=Зофья, Zoya=Зоя, Zvenislava=Звенислава
`);

/** Фамилии и отчества Руси: `Vladimirovich` движок отдаёт готовым словом. */
export const surnames = dictionary(`
  Abramov=Абрамов, Afanasyev=Афанасьев, Alexandrov=Александров, Alexeyev=Алексеев
  Andreyev=Андреев, Anisimov=Анисимов, Antonov=Антонов, Arkhangelsky=Архангельский
  Baranov=Баранов, Belov=Белов, Belyayev=Беляев, Bibikov=Бибиков, Bobrov=Бобров
  Bogdanov=Богданов, Bogoslovsky=Богословский, Borisov=Борисов, Bulgakov=Булгаков
  Chernov=Чернов, Chernyshev=Чернышёв, Danilov=Данилов, Davydov=Давыдов, Demidov=Демидов
  Denisov=Денисов, Dmitriyev=Дмитриев, Dolgorukov=Долгоруков, Efimov=Ефимов
  Efremov=Ефремов, Engelhardt=Энгельгардт, Filippov=Филиппов, Fomin=Фомин, Frolov=Фролов
  Fyodorov=Фёдоров, Gagarin=Гагарин, Gavrilov=Гаврилов, Gerasimov=Герасимов
  Glebov=Глебов, Golitsyn=Голицын, Golovin=Головин, Golubev=Голубев, Grigoryev=Григорьев
  Gromov=Громов, Gusev=Гусев, Hörschelmann=Гёршельман, Ignatyev=Игнатьев, Ilyin=Ильин
  Ivanov=Иванов, Ivanovsky=Ивановский, Janowski=Яновский/Яновская, Kamensky=Каменский
  Karpov=Карпов, Kiselyov=Киселёв, Kolesnikov=Колесников, Komarov=Комаров
  Kondratyev=Кондратьев, Kovalyov=Ковалёв, Kozhevnikov=Кожевников, Kozlov=Козлов
  Krylov=Крылов, Kryukov=Крюков, Kudryavtsev=Кудрявцев, Kuzmin=Кузьмин
  Kuznetsov=Кузнецов, Lavrov=Лавров, Lazarev=Лазарев, Lebedev=Лебедев, Leontyev=Леонтьев
  Levin=Левин, Levytskyi=Левицкий/Левицкая, Litvinov=Литвинов
  Magomedow=Магомедов/Магомедова, Makarov=Макаров, Mamontov=Мамонтов, Markov=Марков
  Martynov=Мартынов, Maslov=Маслов, Matveyev=Матвеев, Medvedev=Медведев
  Melnikov=Мельников, Meyer=Мейер, Mikhaylov=Михайлов, Mironov=Миронов, Morozov=Морозов
  Naumov=Наумов, Nechayev=Нечаев, Nekrasov=Некрасов, Nikiforov=Никифоров, Nikitin=Никитин
  Nikolayev=Николаев, Nikolsky=Никольский, Novikov=Новиков, Nowicki=Новицкий/Новицкая
  Obolenski=Оболенский/Оболенская, Orlov=Орлов, Osipov=Осипов, Pavlov=Павлов
  Pavlovsky=Павловский, Petrov=Петров, Petrovsky=Петровский, Pokrovsky=Покровский
  Polyakov=Поляков, Ponomaryov=Пономарёв, Popov=Попов, Preobrazhensky=Преображенский
  Rodionov=Родионов, Romanov=Романов, Rosen=Розен, Rostovtsev=Ростовцев, Rozanov=Розанов
  Rudnev=Руднев, Sakharov=Сахаров, Savelyev=Савельев, Schneersohn=Шнеерсон
  Schwartz=Шварц, Semyonov=Семёнов, Sergeyev=Сергеев, Shaposhnikov=Шапошников
  Shcherbakov=Щербаков, Sidorov=Сидоров, Skvortsov=Скворцов, Smirnov=Смирнов
  Sobolev=Соболев, Sokolov=Соколов, Solovyov=Соловьёв, Sorokin=Сорокин, Stepanov=Степанов
  Struve=Струве, Tarasov=Тарасов, Tikhomirov=Тихомиров, Timofeyev=Тимофеев, Titov=Титов
  Tolstoy=Толстой, Trubetskoy=Трубецкой, Tsvetkov=Цветков, Uspensky=Успенский
  Vasilyev=Васильев, Vinogradov=Виноградов, Volkov=Волков, Vorobyov=Воробьёв
  Voskresensky=Воскресенский, Vvedenski=Введенский/Введенская, Yakovlev=Яковлев
  Yegorov=Егоров, Yershov=Ершов, Yudin=Юдин, Zakharov=Захаров, Zaytsev=Зайцев
  Zhdanov=Жданов, Zhukov=Жуков, Zhukovsky=Жуковский, Zinovyev=Зиновьев, Zvorykin=Зворыкин

  Vladimirovich=Владимирович, Glebovich=Глебович, Borisovich=Борисович
  Romanovich=Романович, Ivanovich=Иванович, Konstantinovich=Константинович
  Olgovich=Ольгович, Rurikovich=Рюрикович, Ratiborovich=Ратиборович
  Vsevolodovich=Всеволодович, Yaropolkovich=Ярополкович, Svyatopolkovich=Святополкович
  Davydovich=Давыдович, Igorevich=Игоревич, Yaroslavich=Ярославич
  Svyatoslavich=Святославич, Mstislavich=Мстиславич, Izyaslavich=Изяславич
  Rostislavich=Ростиславич, Vyacheslavich=Вячеславич, Bryachislavich=Брячиславич
  Sudislavich=Судиславич, Vseslavich=Всеславич, Vysheslavich=Вышеславич
  Stanislavich=Станиславич, Vasilkovich=Василькович, Aleksandrovich=Александрович
  Fyodorovich=Фёдорович, Mikhailovich=Михайлович, Maksimovich=Максимович
  Danilovich=Данилович, Ingvarevich=Ингваревич, Dmitriyevich=Дмитриевич
  Andreyevich=Андреевич, Yuryevich=Юрьевич, Vasilyevich=Васильевич
  Bogdanovich=Богданович, Semyonovich=Семёнович, Timofeyevich=Тимофеевич
  Grigoryevich=Григорьевич, Stefanovich=Стефанович, Kirillovich=Кириллович
  Artemyevich=Артемьевич, Filippovich=Филиппович, Matveyevich=Матвеевич
  Prokofyevich=Прокофьевич, Pavlovich=Павлович, Yefremovich=Ефремович, Mikhailov=Михайлов
  Aleksandrov=Александров, Konstantinov=Константинов, Stefanov=Стефанов
  Maksimov=Максимов, Kirillov=Кириллов, Artemyev=Артемьев, Prokofyev=Прокофьев
  Yefremov=Ефремов
`);

/** Родительный падеж: «из Ростова». */
export const places = dictionary(`
  Kiev=Киева, Novgorod=Новгорода, Chernigov=Чернигова, Polotsk=Полоцка
  Smolensk=Смоленска, Pereyaslavl=Переяславля, Rostov=Ростова, Tmutarakan=Тмутаракани
  Galich=Галича, Vladimir=Владимира, Murom=Мурома, Pskov=Пскова, Suzdal=Суздаля
  Ryazan=Рязани, Volyn=Волыни, Tver=Твери, Yaroslavl=Ярославля, Uglich=Углича
  Kostroma=Костромы, Torzhok=Торжка
`);

export const titles = dictionary(`Barin=Барин, Barynya=Барыня, Ispravnik=Исправник`);
