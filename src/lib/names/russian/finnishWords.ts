import { dictionary } from "./compose";

/**
 * Финские имена, фамилии и места по-русски.
 *
 * - `fathers` — имена отцов в финском родительном падеже: `Heikin` + `poika`;
 * - места стоят в русском родительном: «из Карьялы».
 */
export const given = dictionary(`
  Aada=Аада, Aamu=Ааму, Aapo=Аапо, Aarne=Аарне, Aarno=Аарно, Aaro=Ааро, Aatu=Аату
  Adolf=Адольф, Agnes=Агнес, Ahti=Ахти, Äijö=Эйё, Aikamieli=Айкамиели, Aikio=Айкио
  Aili=Айли, Aimo=Аймо, Aina=Айна, Aini=Айни, Aino=Айно, Aki=Аки, Akseli=Аксели
  Albert=Альберт, Albin=Альбин, Aleksander=Александер, Aleksandra=Александра
  Aleksanteri=Алексантери, Aleksi=Алекси, Alexander=Александер, Alexandra=Александра
  Alfred=Альфред, Alina=Алина, Alli=Алли, Alma=Альма, Alpo=Алпо, Amalia=Амалия
  Amanda=Аманда, Anders=Андерс, Anita=Анита, Anja=Анья, Anna=Анна, Anne=Анне
  Anneli=Аннели, Anni=Анни, Annie=Анни, Annika=Анника, Annikki=Анникки, Antero=Антеро
  Antoinette=Антуанетта, Anton=Антон, Antti=Антти, Anu=Ану, Ari=Ари, Arijoutsi=Арийоутси
  Arja=Арья, Armas=Армас, Arthur=Артур, Arto=Арто, Arttu=Артту, Artturi=Арттури, Arvi=Арви
  Arvid=Арвид, Arvo=Арво, Asikka=Асикка, August=Август, Augusta=Августа, Aukusti=Аукусти
  Aune=Ауне, Auni=Ауни, Aurora=Аврора, Auvo=Ауво, Axel=Аксель, Berndt=Бернт
  Bernhard=Бернхард, Birgitta=Биргитта, Bruno=Бруно, Carl=Карл, Cecilia=Сесилия
  Charlotta=Шарлотта, Constance=Констанс, Dagmar=Дагмар, David=Давид, Edit=Эдит
  Edith=Эдит, Edvard=Эдвард, Eeli=Ээли, Eelis=Ээлис, Eemeli=Ээмели, Eemil=Ээмиль
  Eerik=Ээрик, Eero=Ээро, Eetu=Ээту, Eeva=Ээва, Eevi=Ээви, Eija=Эйя, Eila=Эйла
  Einar=Эйнар, Einari=Эйнари, Eino=Эйно, Elias=Элиас, Eliel=Элиэль, Elin=Элин, Elina=Элина
  Elisabet=Элисабет, Elisabeth=Элисабет, Eljas=Эльяс, Ella=Элла, Ellen=Эллен, Elli=Элли
  Elna=Эльна, Elsa=Эльса, Emelie=Эмели, Emil=Эмиль, Emilia=Эмилия, Emilie=Эмили, Emma=Эмма
  Emmi=Эмми, Erik=Эрик, Erika=Эрика, Erkki=Эркки, Ernst=Эрнст, Esa=Эса, Esko=Эско
  Ester=Эстер, Esteri=Эстери, Eva=Ева, Eveliina=Эвелийна, Evert=Эверт, Fanny=Фанни
  Ferdinand=Фердинанд, Frans=Франс, Fredrik=Фредрик, Fredrika=Фредрика, Gabriel=Габриэль
  Georg=Георг, Gerda=Герда, Gösta=Йоста, Greta=Грета, Gunnar=Гуннар, Gustaf=Густаф
  Gustav=Густав, Gustava=Густава, Hanna=Ханна, Hannele=Ханнеле, Hannes=Ханнес, Hannu=Ханну
  Harald=Харальд, Harri=Харри, Hartikka=Хартикка, Hedvig=Хедвиг, Heidi=Хейди
  Heikki=Хейкки, Helena=Хелена, Hellikki=Хелликки, Helmi=Хельми, Henna=Хенна, Henri=Хенри
  Henrik=Хенрик, Herman=Герман, Hertta=Хертта, Heta=Хета, Hilda=Хильда, Hildur=Хильдур
  Hilja=Хилья, Hilkka=Хилкка, Hilma=Хильма, Hintsa=Хинтса, Hjalmar=Яльмар, Hugo=Хуго
  Hyvälempi=Хювялемпи, Hyvätty=Хювяттю, Ida=Ида, Ihalempi=Ихалемпи, Ihamuoto=Ихамуото
  Iida=Ийда, Iisakki=Ийсакки, Iivari=Ийвари, Ikäheimo=Икяхеймо, Ikävalko=Икявалко
  Ikitiera=Икитиера, Ikopäivä=Икопяйвя, Ilkka=Илкка, Ilma=Ильма, Ilmari=Ильмари
  Ilona=Илона, Ilta=Илта, Impi=Импи, Ingeborg=Ингеборг, Ingrid=Ингрид, Inkeri=Инкери
  Irene=Ирене, Irja=Ирья, Irma=Ирма, Isla=Исла, Ivar=Ивар, Jaakko=Яакко, Jaana=Яана
  Jakob=Якоб, Jalmari=Ялмари, Jalo=Яло, Jani=Яни, Janne=Янне, Jari=Яри, Jarkko=Яркко
  Jarmo=Ярмо, Jarno=Ярно, Jenna=Йенна, Jenni=Йенни, Jenny=Йенни, Jere=Йере, Jesse=Йессе
  Johan=Юхан, Johanna=Йоханна, Johannes=Йоханнес, John=Джон, Joni=Йони, Jonna=Йонна
  Joona=Йоона, Joonas=Йоонас, Jooseppi=Йоосеппи, Jorma=Йорма, Josefina=Йозефина
  Jouko=Йоуко, Juha=Юха, Juhana=Юхана, Juhani=Юхани, Juho=Юхо, Jukka=Юкка, Julia=Юлия
  Juliana=Юлиана, Julius=Юлиус, Jussi=Юсси, Juuso=Юусо, Jyrki=Юрки, Kaarin=Каарин
  Kaarina=Каарина, Kaarle=Каарле, Kaarlo=Каарло, Kaija=Кайя, Kaisa=Кайса
  Kaivattu=Кайватту, Kalevi=Калеви, Kallas=Каллас, Kalle=Калле, Kari=Кари, Karin=Карин
  Karl=Карл, Karoliina=Каролийна, Katariina=Катарийна, Katja=Катя, Katri=Катри
  Kauko=Кауко, Kaukomieli=Каукомиели, Kaukovalta=Кауковалта, Kekko=Кекко, Kerttu=Кертту
  Kertu=Керту, Kimmo=Киммо, Kirsi=Кирси, Kirsti=Кирсти, Klaus=Клаус, Klemetti=Клеметти
  Knut=Кнут, Kokko=Кокко, Konrad=Конрад, Konstantin=Константин, Kontio=Контио, Kosti=Кости
  Kostia=Костиа, Kristiina=Кристийна, Kultimo=Култимо, Kustaa=Кустаа, Kustavi=Кустави
  Kusti=Кусти, Kylli=Кюлли, Kyllikki=Кюлликки, Kyösti=Кюёсти, Laina=Лайна, Lalli=Лалли
  Lars=Ларс, Laura=Лаура, Lauri=Лаури, Leena=Леена, Leevi=Лееви, Lemmäs=Леммяс
  Lemmikki=Леммикки, Lempi=Лемпи, Leo=Лео, Leonard=Леонард, Liina=Лийна, Liisa=Лийса
  Lilja=Лилья, Lilli=Лилли, Linda=Линда, Lotta=Лотта, Louise=Луиза, Loviisa=Ловийса
  Lovisa=Ловиса, Ludvig=Людвиг, Lydia=Лидия, Lyydia=Людия, Lyyli=Люли, Lyylikki=Люликки
  Maanavilja=Маанавилья, Maaria=Маария, Maarit=Маарит, Magnus=Магнус, Maija=Майя
  Maiju=Майю, Maikki=Майкки, Malin=Малин, Malla=Малла, Margareta=Маргарета, Margit=Маргит
  Mari=Мари, Maria=Мария, Marja=Марья, Marjatta=Марьятта, Marketta=Маркетта, Markku=Маркку
  Marko=Марко, Markus=Маркус, Martta=Мартта, Martti=Мартти, Mary=Мэри, Mateli=Матели
  Mathilda=Матильда, Matias=Матиас, Matilda=Матильда, Matti=Матти, Mauno=Мауно
  Maunu=Мауну, Meri=Мери, Meripäivä=Мерипяйвя, Merja=Мерья, Mielikki=Миеликки
  Mielitty=Миелиттю, Mielivalta=Миеливалта, Mielo=Миело, Miemo=Миемо, Miika=Мийка
  Miina=Мийна, Mika=Мика, Mikael=Микаэль, Mikko=Микко, Mimmi=Мимми, Minna=Минна
  Mirja=Мирья, Montaja=Монтая, Naemi=Наэми, Nestori=Нестори, Niilo=Нийло, Niina=Нийна
  Niko=Нико, Nils=Нильс, Nina=Нина, Noora=Ноора, Nousia=Ноусиа, Oiva=Ойва, Olavi=Олави
  Olga=Ольга, Oliver=Оливер, Olivia=Оливия, Olli=Олли, Onni=Онни, Oscar=Оскар, Oskar=Оскар
  Oskari=Оскари, Osma=Осма, Osmo=Осмо, Otava=Отава, Otto=Отто, Outi=Оути, Paavali=Паавали
  Paavo=Пааво, Päivä=Пяйвя, Päivälapsi=Пяйвялапси, Päivi=Пяйви, Päiviä=Пяйвия, Pasi=Паси
  Paul=Пауль, Paula=Паула, Pauli=Паули, Pauliina=Паулийна, Pekka=Пекка, Pentti=Пентти
  Pertti=Пертти, Petra=Петра, Petri=Петри, Petter=Петтер, Petteri=Петтери, Pietari=Пиетари
  Pirjo=Пирьо, Pirkko=Пиркко, Priita=Прийта, Rafael=Рафаэль, Ragnar=Рагнар, Raija=Райя
  Raili=Райли, Raimo=Раймо, Rautia=Раутиа, Reetta=Реетта, Reijo=Рейо, Reinhold=Рейнхольд
  Reino=Рейно, Riikka=Рийкка, Riitta=Рийтта, Risto=Ристо, Ritva=Ритва, Robert=Роберт
  Rosa=Роза, Rosina=Розина, Rudolf=Рудольф, Ruth=Рут, Saara=Саара, Saima=Сайма
  Saimi=Сайми, Sakari=Сакари, Salme=Салме, Sami=Сами, Samuli=Самули, Sanna=Санна
  Sanni=Санни, Santeri=Сантери, Sara=Сара, Sari=Сари, Sarijoutsi=Сарийоутси, Satu=Сату
  Seija=Сейя, Selma=Сельма, Seppo=Сеппо, Signe=Сигне, Sigrid=Сигрид, Siina=Сийна
  Siiri=Сийри, Simo=Симо, Sini=Сини, Sinikka=Синикка, Sirkka=Сиркка, Sirpa=Сирпа
  Sofia=София, Sotijalo=Сотияло, Sulo=Суло, Suoma=Суома, Susanna=Сусанна, Suvi=Суви
  Taavetti=Тааветти, Taavi=Таави, Tahvo=Тахво, Talvikki=Талвикки, Tanja=Танья
  Tapani=Тапани, Tapatora=Тапатора, Tapio=Тапио, Tarja=Тарья, Tauno=Тауно, Teemu=Теему
  Tekla=Текла, Tero=Теро, Theodor=Теодор, Tiera=Тиера, Tiia=Тийя, Tiina=Тийна, Timo=Тимо
  Toini=Тойни, Toivelempi=Тойвелемпи, Toivikki=Тойвикки, Toivo=Тойво, Toivottu=Тойвотту
  Tomi=Томи, Tommi=Томми, Toni=Тони, Tönne=Тённе, Torio=Торио, Torsten=Торстен, Tuija=Туйя
  Tuomas=Туомас, Tuomikki=Туомикки, Tuula=Туула, Tuuli=Туули, Tuulikki=Тууликки
  Tuure=Тууре, Tyyne=Тюне, Tyyni=Тюни, Ulla=Улла, Unaja=Уная, Uno=Уно, Untamo=Унтамо
  Unto=Унто, Urho=Урхо, Utujoutsi=Утуйоутси, Uuno=Ууно, Väinö=Вяйнё, Valma=Валма
  Valpuri=Валпури, Valta=Валта, Valtari=Валтари, Valtteri=Валттери, Veera=Вера
  Veikko=Вейкко, Venla=Венла, Verner=Вернер, Vesa=Веса, Victor=Виктор, Vihavaino=Вихавайно
  Vihtori=Вихтори, Viktor=Виктор, Vilhelm=Вильгельм, Vilhelmina=Вильгельмина, Vilho=Вильхо
  Vilja=Вилья, Viljakka=Вильякка, Viljari=Вильяри, Viljo=Вильё, Ville=Вилле
  Waldemar=Вальдемар, Walter=Вальтер, Werner=Вернер, Wilhelm=Вильгельм
  Wilhelmiina=Вильгельмийна, Wilhelmina=Вильгельмина, William=Вильям, Yrjö=Юрьё
`);

export const surnames = dictionary(`
  Aalto=Аалто, Aaltonen=Аалтонен, Aarnio=Аарнио, Agricola=Агрикола, Aho=Ахо, Ahola=Ахола
  Ahonen=Ахонен, Airaksinen=Айраксинен, Alanen=Аланен, Alfthan=Альфтан, Aminoff=Аминофф
  Andersson=Андерссон, Antola=Антола, Anttila=Анттила, Aro=Аро, Autio=Аутио
  Bergroth=Бергрут, Blomqvist=Блумквист, Borg=Борг, Castrén=Кастрен, Chydenius=Чюдениус
  Collan=Коллан, Creutz=Крейц, Donner=Доннер, Eerola=Ээрола, Ehrnrooth=Эрнрут
  Eklund=Эклунд, Ekman=Экман, Elo=Эло, Eriksson=Эрикссон, Erkko=Эркко, Eskola=Эскола
  Fleming=Флеминг, Flink=Флинк, Forsman=Форсман, Furuhjelm=Фуруельм, Granfelt=Гранфельт
  Gripenberg=Грипенберг, Gummerus=Гуммерус, Gustafsson=Густафссон, Haapala=Хаапала
  Haapanen=Хаапанен, Haavisto=Хаависто, Hakala=Хакала, Hakkarainen=Хаккарайнен
  Halme=Халме, Halonen=Халонен, Hämäläinen=Хямяляйнен, Hannikainen=Ханникайнен
  Hänninen=Хяннинен, Hannula=Ханнула, Harju=Харью, Hartikainen=Хартикайнен
  Hautala=Хаутала, Hautamäki=Хаутамяки, Heikel=Хейкель, Heikinheimo=Хейкинхеймо
  Heikkilä=Хейккиля, Heikkinen=Хейккинен, Heino=Хейно, Heinonen=Хейнонен
  Heiskanen=Хейсканен, Helenius=Хелениус, Helin=Хелин, Helminen=Хельминен, Hietala=Хиетала
  Hietanen=Хиетанен, Hildén=Хильден, Hiltunen=Хилтунен, Hirvonen=Хирвонен, Hjelt=Хьельт
  Holmberg=Хольмберг, Holopainen=Холопайнен, Honkanen=Хонканен, Horn=Хорн
  Huttunen=Хуттунен, Hytönen=Хютёнен, Hyttinen=Хюттинен, Hyvärinen=Хювяринен
  Ikonen=Иконен, Immonen=Иммонен, Itkonen=Итконен, Jaakkola=Яаккола, Jaatinen=Яатинен
  Jansson=Янссон, Järnefelt=Ярнефельт, Järvi=Ярви, Järvinen=Ярвинен, Johansson=Юханссон
  Jokinen=Йокинен, Julkunen=Юлкунен, Juntunen=Юнтунен, Juslenius=Юслениус, Jussila=Юссила
  Kaila=Кайла, Kallio=Каллио, Kanerva=Канерва, Kangas=Кангас, Karjalainen=Карьялайнен
  Kärkkäinen=Кярккяйнен, Karlsson=Карлссон, Karttunen=Карттунен, Karvonen=Карвонен
  Kauppinen=Кауппинен, Kekkonen=Кекконен, Kemppainen=Кемппайнен, Ketola=Кетола
  Kettunen=Кеттунен, Kilpi=Килпи, Kinnunen=Киннунен, Kivekäs=Кивекяс, Kivelä=Кивеля
  Kivi=Киви, Koivisto=Койвисто, Kolehmainen=Колехмайнен, Koponen=Копонен
  Korhonen=Корхонен, Korpela=Корпела, Koskela=Коскела, Koski=Коски, Koskimies=Коскимиес
  Koskinen=Коскинен, Kosonen=Косонен, Kukkonen=Кукконен, Kurck=Курк, Kyander=Кюандер
  Laakso=Лааксо, Laaksonen=Лааксонен, Lagus=Лагус, Lahti=Лахти, Lahtinen=Лахтинен
  Laine=Лайне, Laitinen=Лайтинен, Lampi=Лампи, Lappalainen=Лаппалайнен, Laurila=Лаурила
  Lehtinen=Лехтинен, Lehto=Лехто, Lehtonen=Лехтонен, Leino=Лейно, Leppänen=Леппянен
  Leskinen=Лескинен, Liimatainen=Лийматайнен, Lilius=Лилиус, Lindberg=Линдберг
  Lindfors=Линдфорс, Lindholm=Линдхольм, Lindström=Линдстрём, Luoma=Луома
  Lyytikäinen=Лютикяйнен, Lyytinen=Лютинен, Mäkelä=Мякеля, Mäkinen=Мякинен
  Makkonen=Макконен, Malm=Мальм, Manninen=Маннинен, Markkanen=Маркканен
  Martikainen=Мартикайнен, Mattila=Маттила, Meriläinen=Мериляйнен, Miettinen=Миеттинен
  Mikkola=Миккола, Mikkonen=Микконен, Moilanen=Мойланен, Mustonen=Мустонен
  Nevalainen=Невалайнен, Niemelä=Ниемеля, Niemi=Ниеми, Nieminen=Ниеминен, Niska=Ниска
  Niskanen=Нисканен, Nordström=Нордстрём, Nousiainen=Ноусиайнен, Numminen=Нумминен
  Nurmi=Нурми, Nurminen=Нурминен, Nyberg=Нюберг, Nykänen=Нюкянен, Nylander=Нюландер
  Nyman=Нюман, Nyström=Нюстрём, Ojala=Ояла, Oksanen=Оксанен, Paavilainen=Паавилайнен
  Pakkala=Паккала, Palmén=Пальмен, Paloheimo=Палохеймо, Partanen=Партанен
  Parviainen=Парвиайнен, Pasanen=Пасанен, Peltola=Пелтола, Peltonen=Пелтонен
  Penttilä=Пенттиля, Pesonen=Песонен, Pitkänen=Питкянен, Pohjanpalo=Похьянпало
  Pölläinen=Пёлляйнен, Porthan=Портан, Pulkkinen=Пулккинен, Raitio=Райтио, Ranta=Ранта
  Rantala=Рантала, Rantanen=Рантанен, Räsänen=Рясянен, Rautiainen=Раутиайнен
  Relander=Реландер, Reuter=Рейтер, Riikonen=Рийконен, Rinne=Ринне, Rissanen=Риссанен
  Roos=Роос, Runeberg=Рунеберг, Ruohonen=Руохонен, Ruotsalainen=Руотсалайнен
  Rytkönen=Рюткёнен, Saarela=Саарела, Saari=Саари, Saarinen=Сааринен, Salmi=Салми
  Salminen=Салминен, Salo=Сало, Salonen=Салонен, Salovaara=Саловаара
  Savolainen=Саволайнен, Schauman=Шауман, Seppälä=Сеппяля, Sipilä=Сипиля, Sippola=Сиппола
  Sirén=Сирен, Sjöström=Шёстрём, Snellman=Снелльман, Soini=Сойни, Suomalainen=Суомалайнен
  Suominen=Суоминен, Taipale=Тайпале, Tamminen=Тамминен, Thesleff=Теслефф
  Tigerstedt=Тигерстедт, Tikkanen=Тикканен, Toivonen=Тойвонен, Tolonen=Толонен
  Tolvanen=Толванен, Tuomikoski=Туомикоски, Tuominen=Туоминен, Turpeinen=Турпейнен
  Turunen=Турунен, Uotila=Уотила, Väänänen=Вяянянен, Vainio=Вайнио, Väisänen=Вяйсянен
  Valkonen=Валконен, Valtonen=Валтонен, Vartiainen=Вартиайнен, Viljanen=Вильянен
  Virtanen=Виртанен, Vuorinen=Вуоринен, Wasastjerna=Васашерна, Wegelius=Вегелиус
  Wrede=Вреде
`);

export const fathers = dictionary(`
  Äijön=Эйён, Aikamielen=Айкамиелен, Aikion=Айкион, Antin=Антин, Arijoutsen=Арийоутсен
  Auvon=Аувон, Eerikin=Ээрикин, Eliaksen=Элиаксен, Erkin=Эркин, Hartikan=Хартикан
  Heikin=Хейкин, Hintsan=Хинтсан, Hyvätyn=Хювятюн, Ihalemmen=Ихалеммен
  Ihamuodon=Ихамуодон, Ikäheimon=Икяхеймон, Ikävalkon=Икявалкон, Ikitieran=Икитиеран
  Ikopäivän=Икопяйвян, Jaakon=Яакон, Juhanan=Юханан, Juhanin=Юханин, Juhon=Юхон
  Kaarlen=Каарлен, Kaivatun=Кайватун, Kaukomielen=Каукомиелен, Kaukon=Каукон
  Kaukovallan=Кауковаллан, Kekon=Кекон, Klaun=Клаун, Klemetin=Клеметин, Kokon=Кокон
  Kontion=Контион, Kostian=Костиан, Kultimon=Култимон, Kustaan=Кустаан, Lallin=Лаллин
  Laurin=Лаурин, Maanaviljan=Маанавильян, Martin=Мартин, Matin=Матин, Maunun=Маунун
  Meripäivän=Мерипяйвян, Mielityn=Миелитюн, Mielon=Миелон, Mikon=Микон, Montajan=Монтаян
  Niilon=Нийлон, Nousian=Ноусиан, Olavin=Олавин, Ollin=Оллин, Osman=Осман, Osmon=Осмон
  Otavan=Отаван, Paavalin=Паавалин, Paavon=Паавон, Päivälapsen=Пяйвялапсен
  Päiviän=Пяйвиян, Pekan=Пекан, Pentin=Пентин, Pietarin=Пиетарин, Rautian=Раутиан
  Sarijoutsen=Сарийоутсен, Simon=Симон, Sotijalon=Сотиялон, Taavetin=Тааветин
  Tapatoran=Тапаторан, Tieran=Тиеран, Toivelemmen=Тойвелеммен, Toivotun=Тойвотун
  Tönnen=Тённен, Torion=Торион, Tuomaan=Туомаан, Unajan=Унаян, Untamon=Унтамон
  Unton=Унтон, Utujoutsen=Утуйоутсен, Vallan=Валлан, Valtarin=Валтарин
  Vihavainon=Вихавайнон, Viljakan=Вильякан, Viljarin=Вильярин, Yrjön=Юрьён
`);

export const places = dictionary(`
  Eura=Эуры, Halikko=Халикко, Häme=Хяме, Hauho=Хаухо, Kalanti=Каланти, Karjala=Карьялы
  Köyliö=Кёйлиё, Laitila=Лайтилы, Nousiainen=Ноусиайнена, Perniö=Перниё
  Sääksmäki=Сяяксмяки, Savo=Саво, Vanaja=Ванаи
`);

export const titles = dictionary(`
  Kreivi=Граф, Vapaaherra=Барон, Tuomari=Судья, Nimismies=Ленсман, Vouti=Фогт
  Lautamies=Присяжный, Kirkkoherra=Настоятель, Lukkari=Звонарь, Pormestari=Бургомистр
  Ratsumestari=Ротмистр, Kapteeni=Капитан, Isäntä=Хозяин, Kreivitär=Графиня
  Vapaaherratar=Баронесса, Ruustinna=Пасторша, Rouva=Госпожа, Neiti=Барышня
  Emäntä=Хозяйка, Kätilö=Повитуха, Leski=Вдова, Runonlaulaja=Сказитель/Сказительница
  Kuningas=Король, Päällikkö=Вождь, Vanhin=Старейшина, Tietäjä=Ведун/Ведунья, Seppä=Кузнец
  Eränkävijä=Охотник/Охотница, Soturi=Воин, Noita=Колдун/Колдунья
  Parantaja=Целитель/Целительница, Itkijä=Плакальщица, Piispa=Епископ, Pappi=Священник
  Linnanvouti=Кастелян, Laamanni=Судья, Rälssimies=Дворянин/Дворянка
  Porvari=Горожанин/Горожанка, Neito=Девица
`);
