import { dictionary } from "./compose";

/**
 * Русские формы фэнтезийных имён и фамилий.
 *
 * Правила передачи:
 *
 * - слова передаются по звучанию, говорящие тоже: `Ironhelm` — «Айронхельм»;
 * - `th` — «т», `ph` — «ф», `w` — «в», `y` между согласными — «и»;
 * - у эльфов `ae` — «аэ», `ie` — «иэ», `c` — «к», `-iel` — «-иэль»;
 * - у орков и драконов придыхание в начале слышно: `gh` — «гх», `bh` — «бх»;
 * - полурослики читаются по-английски: `Butter` — «Баттер».
 */

/**
 * Готовые слова. Сюда же попадают собранные, если по частям по-русски выходит
 * чужое слово: `Mog` + `ila` дали бы «Могила».
 */
export const words = dictionary(`
  Mogila=Моггила, Kruga=Кругга, Krugi=Кругги, Lagera=Лаггера, Nesuka=Нешука
  Diller=Диллар, Sallamy=Саллеми, Camudy=Кэмьюди

  Alwin=Алвин, Aloysius=Алоизиус, Argamon=Аргамон, Bratul=Братул, Bolomir=Боломир
  Biir=Биир, Crosplong=Кросплонг, Citimur=Ситимур, Caered=Каэред
  Drosilvanius=Дросильваниус, Dolomiti=Доломити, Drung=Друнг, Epitar=Эпитар
  Elvan=Элван, Ertor=Эртор, Fatoor=Фатур, Frk=Фрк, Fitomorogor=Фитоморогор
  Gmorg=Гморг, Gesugur=Гесугур, Gliyron=Глийрон, Hu-Ku-Mar=Ху-Ку-Мар
  Hanomei=Ханомей, Hatori=Хатори, Ikaar=Икаар, Io=Ио, Ipaqutur=Ипакутур
  Juvun=Джувун, Jonhol=Джонхол, Jagan=Джаган, Jo-Shu-Ah=Джо-Шу-А, Kkqr=Ккр
  Kolonius=Колониус, Krataar=Кратаар, Luguto=Лугуто, Lewonis=Левонис
  Larquy=Ларкви, Ma-Hin-Qa=Ма-Хин-Ка, Ming-Cheng=Мин-Чен, Mogor=Могор
  Nathan=Натан, Nim-Yan=Ним-Ян, Norg=Норг, Plimir=Плимир, Potohor=Потохор
  Pargori=Паргори, Quatzalkrak=Кватцалькрак, Quirogor=Квирогор
  Quintinivius=Квинтинивиус, Rogok=Рогок, Rumur=Румур, Ratarar=Ратарар
  Serpentus=Серпентус, Slag=Слаг, Sling-Tso=Слинг-Цо, Sebaster=Себастер
  Tutumu-Patava=Тутуму-Патава, Tohon=Тохон, Talesch=Талеш, Tama-Niru=Тама-Ниру
  Ugur=Угур, Urmotor=Урмотор, Usalphori=Усалфори, Vlad=Влад, Vreeken=Врикен
  Waldur=Валдур, Wismaron=Висмарон, Wuuto=Вууто, Xang-Zi-Hon=Ксанг-Зи-Хон
  Xak=Ксак, Xogrok=Ксогрок, Yiot=Йиот, Yong=Йонг, Yunus=Юнус, Zaratus=Заратус
  Zlat=Злат, Zohor=Зохор

  Ann=Энн, Athala=Атала, Arima=Арима, Beah=Беа, Brimi=Брими, Blesa=Блеса
  Closea=Клосеа, Critiha=Критиха, Cheng-Chi=Чен-Чи, Drussila=Друссила
  Divina=Дивина, Dada=Дада, Evvi=Эвви, Elstha=Эльста, Enga=Энга, Fira=Фира
  Flora=Флора, Finasia=Финасия, Guria=Гурия, Gelogra=Гелогра, Ganade=Ганаде
  Hatdscha=Хатджа, Hithi=Хити, Holasa=Холаса, Insalia=Инсалия, Idda=Идда
  Ikkanire=Икканире, Jeng-Cha=Дженг-Ча, Julvegosa=Джулвегоса, Jowa=Джова
  Krkga=Кркга, Kopsozane=Копсозане, Kalissa=Калисса, Leena=Лина
  Levelke=Левелке, Linais=Линаис, Mai=Май, Madire=Мадире, Molde=Мольде
  Neziqua=Незиква, Nelke=Нельке, Nudsine=Нудсине, Ova=Ова, Otgaegh=Отгаэг
  Ong-Ma=Онг-Ма, Paxinra=Паксинра, Plynluvia=Плинлувия, Polail=Полаиль
  Qua-Quae=Ква-Кваэ, Quissima=Квиссима, Quofa=Квофа, Ramta=Рамта
  Romanne=Романна, Rawalde=Равальде, Schwimawa=Швимава, Soosta=Суста
  Singa=Синга, Tulipa=Тулипа, Tai=Тай, Tuzire=Тузире, Uma=Ума, Ullisa=Уллиса
  Uosin=Уосин, Valhala=Валхала, Vaegh=Ваэг, Vima=Вима, Worane=Воране
  Wgingai=Вгингай, Wapsa=Вапса, Xang-Chi=Ксанг-Чи, Xussima=Ксуссима
  Xolail=Ксолаиль, Yumi=Юми, Yana=Яна, Yosra=Йосра, Zara=Зара
  Zalaise=Залаиса, Zumida=Зумида

  Robin=Робин, Quinn=Куинн, Rowan=Роуэн, Ashwyn=Эшвин, Sage=Сейдж, Wren=Рен
  Briar=Брайар

  Alff=Альфф, Avonson=Авонсон, Amurin=Амурин, Bogothan=Боготан, Blisund=Блисунд
  Brom=Бром, Chalu=Чалу, Ding=Динг, Evri=Эври, Gumki=Гумки, Gong-Gong=Гонг-Гонг
  Hodoron=Ходорон, Huck=Хак, Ingkra=Ингкра, Jim=Джим, Kasartha=Касарта
  Levvi=Левви, Meltcher=Мелчер, Nosri=Носри, Pagund=Пагунд
  Questalbrak=Квесталбрак, Ravigi=Равиги, Saliman=Салиман, Tu=Ту, Ugmund=Угмунд
  Valesi=Валеси, Van Tahl=Ван Таль, Wong=Вонг, Wrimon=Римон
  Xathraloni=Ксатралони, Yussu=Юссу, Zalgrebr=Залгребр

  Aelorien=Аэлориэн, Lathariel=Латариэль, Silvareth=Сильварет, Enniwyn=Эннивин
  Thaliorin=Талиорин, Mirialen=Мириален, Caelorith=Каэлорит, Ysaliel=Исалиэль
  Nimrevan=Нимреван, Aerilune=Аэрилун, Elvaneth=Эльванет, Sorialen=Сориален
  Laurwen=Лаурвен, Niavelle=Ниавель, Ithiriel=Итириэль, Aenwelyn=Аэнвелин
  Marialeth=Мариалет, Velorien=Велориэн, Suliveth=Суливет, Alwenneth=Алвеннет
  Faelorin=Фаэлорин, Olirieth=Олириэт, Rhiavell=Риавелл, Seliorwen=Селиорвен
  Taliriel=Талириэль, Umbrialen=Умбриален, Vanurieth=Вануриэт, Ylivaren=Иливарен
  Zephiriel=Зефириэль, Ilmareth=Ильмарет

  Brakkund=Браккунд, Durnagar=Дурнагар, Grumbeck=Грумбек, Holdrak=Холдрак
  Kazdurn=Каздурн, Thraggor=Траггор, Vondrek=Вондрек, Barkhelm=Баркхельм
  Dergund=Дергунд, Fornbrak=Форнбрак, Grimstok=Гримсток, Hadrunn=Хадрунн
  Korbald=Корбальд, Morgrund=Моргрунд, Norbek=Норбек, Orndrak=Орндрак
  Prakkor=Праккор, Rundgar=Рундгар, Skaldrun=Скальдрун, Torvek=Торвек
  Urnbald=Урнбальд, Vathgrim=Ватгрим, Wurnak=Вурнак, Zarbrund=Зарбрунд
  Bolgrim=Болгрим, Craghelm=Крагхельм, Dunmark=Дунмарк, Ferrunn=Феррунн
  Gothrak=Готрак, Hrolbund=Хролбунд

  Gragh=Граг, Urzuk=Урзук, Mokgar=Мокгар, Zgurn=Згурн, Brakh=Брах, Dzug=Дзуг
  Ghazuk=Гхазук, Hruk=Хрук, Kragz=Крагз, Lurgh=Лург, Mazguk=Мазгук
  Nukrath=Нукрат, Orzug=Орзуг, Pugzh=Пугж, Razguk=Разгук, Shurk=Шурк
  Thrugz=Тругз, Ugrath=Уграт, Vurkh=Вурх, Wazug=Вазуг, Yargh=Ярг
  Zhukar=Жукар, Gorzuk=Горзук, Krulg=Крулг, Mugrash=Муграш, Nagzh=Нагж
  Orkuth=Оркут, Rhuzg=Рузг, Skarzh=Скарж, Tuzgar=Тузгар

  Appleby=Эпплби, Barleyfoot=Барлифут, Briarhollow=Брайархоллоу
  Chalkwell=Чоквелл, Dimbleford=Димблфорд, Elmsworth=Элмсворт
  Fennywick=Феннивик, Gorsebank=Горсбанк, Hayridge=Хейридж
  Inglebrook=Инглбрук, Juniperdale=Джунипердейл, Kettleby=Кеттлби
  Larkmeadow=Ларкмедоу, Marshcroft=Маршкрофт, Nettlebourne=Неттлборн
  Oatfield=Оутфилд, Pennywhistle=Пеннивисл, Quillhedge=Квиллхедж
  Rushbottom=Рашботтом, Sagewater=Сейджвотер, Thistlewood=Тислвуд
  Underbarrow=Андербарроу, Vetchmoor=Ветчмур, Wheatbarrow=Витбарроу
  Yarrowgate=Ярроугейт, Bramblewick=Брэмблвик, Cloverstile=Кловерстайл
  Damsonhill=Дэмсонхилл, Harrowmill=Харроумилл, Plumtree=Пламтри

  Sarvexith=Сарвексит, Vaszirax=Васзиракс, Ssarathel=Саратель
  Myrrhazax=Мирразакс, Nessithar=Несситар, Oxarrith=Оксаррит, Pyrassen=Пирассен
  Qessarith=Кессарит, Rhassovax=Рассовакс, Sythrazen=Ситразен
  Tessavith=Тессавит, Uzzarith=Уззарит, Vossathar=Воссатар, Xerrasith=Ксеррасит
  Yssathrax=Иссатракс, Zarrivith=Зарривит, Azzarith=Аззарит
  Besshavar=Бесшавар, Cyssaleth=Циссалет, Drassivax=Драссивакс
  Esszarith=Эссзарит, Fassovith=Фассовит, Gyssarax=Гиссаракс
  Hesszarin=Хессзарин, Issathrax=Иссатракс, Jassovith=Джассовит
  Kyssareth=Киссарет, Lossavax=Лоссавакс, Massirith=Массирит, Nysszarax=Нисзаракс

  Abrameus=Абрамеус, Baalimoth=Баалимот, Caelestus=Целестус, Dameroth=Дамерот
  Ereboneus=Эрэбонеус, Furcaleus=Фуркалеус, Gaspareth=Гаспарет
  Halphineus=Халфинеус, Ipossoth=Ипоссот, Jaruneus=Ярунеус, Kaimoroth=Кайморот
  Leraieus=Лераеус, Malphaeus=Мальфеус, Naberoth=Наберот, Orobaseus=Оробасеус
  Phenexeus=Фенексеус, Quaestoroth=Квесторот, Ronoveus=Роновеус
  Sallosoth=Саллосот, Tartareus=Тартареус, Ubelmeus=Убельмеус
  Valefaroth=Валефарот, Vinearius=Винеариус, Zepareus=Зепареус
  Amdusceus=Амдускеус, Beleoth=Белеот, Crocelleus=Кроцеллеус
  Decaraneus=Декаранеус, Eligoreus=Элигореус, Focaloroth=Фокалорот

  Aerovel=Аэровель, Alvareth=Альварет, Caelirion=Каэлирион, Daeliath=Даэлиат
  Eruvanis=Эруванис, Faeroneth=Фаэронет, Haelviron=Хаэльвирон
  Ilmaneth=Ильманет, Lathveris=Латверис, Maerolith=Маэролит, Nelthiran=Нельтиран
  Olvarien=Ольвариэн, Rhavelith=Равелит, Saeluvar=Саэлувар, Sulmaeth=Сульмаэт
  Thavorien=Тавориэн, Uliareth=Улиарет, Valmiron=Вальмирон, Wirathel=Виратель
  Ysomarel=Изомарель, Zaelorin=Заэлорин, Aelthanor=Аэльтанор, Cuviralen=Кувирален
  Esmaveth=Эсмавет, Fionareth=Фионарет, Hylaneth=Хиланет, Naumiril=Наумирил
  Orviathel=Орвиатель

  Aelinwen=Аэлинвен, Arveleth=Арвелет, Caliseth=Калисет, Elurina=Элурина
  Faelwyna=Фаэльвина, Hiliveth=Хиливет, Ilasveth=Иласвет, Lisaneth=Лисанет
  Maerwyna=Маэрвина, Nirialeth=Нириалет, Oralwen=Оральвен, Rhialune=Риалун
  Saelvira=Саэльвира, Seliwen=Селивен, Thaliwen=Таливен, Uvarien=Увариэн
  Valirwen=Валирвен, Wenaleth=Веналет, Ysolwen=Изольвен, Zaraleth=Заралет
  Aemilwen=Аэмильвен, Nuvaleth=Нувалет, Erilwyn=Эрильвин

  Balgrund=Балгрунд, Borrik=Боррик, Dagnar=Дагнар, Dornbek=Дорнбек
  Eitrun=Эйтрун, Farnik=Фарник, Gorlund=Горлунд, Grimvald=Гримвальд
  Hrothvek=Хротвек, Jarnbek=Ярнбек, Kazdrin=Каздрин, Kolgrim=Колгрим
  Lundrak=Лундрак, Morgaz=Моргаз, Nuldrin=Нулдрин, Ordvik=Ордвик
  Porgrim=Поргрим, Rundvar=Рундвар, Skorvald=Скорвальд, Thraldin=Тралдин
  Urnvek=Урнвек, Vargrund=Варгрунд, Yrnbald=Ирнбальд, Zadrok=Задрок

  Birgunn=Биргунн, Bofgrid=Бофгрид, Dagmira=Дагмира, Dyrgunn=Дюргунн
  Eldrunn=Эльдрунн, Fjalgunn=Фьялгунн, Gimvira=Гимвира, Grelda=Грельда
  Halvira=Хальвира, Hraldis=Хральдис, Ingbreth=Ингбрет, Jarunna=Ярунна
  Kazbera=Казбера, Kolbrenna=Колбренна, Lundvira=Лундвира, Mjaldis=Мьяльдис
  Morbeth=Морбет, Nalgrid=Налгрид, Norvilda=Норвильда, Orndis=Орндис
  Prilda=Прильда, Rundvina=Рундвина, Skorbeth=Скорбет, Thraldis=Тральдис
  Tyrgrid=Тюргрид, Urnhild=Урнхильд, Vargunna=Варгунна, Vondrilla=Вондрилла
  Yrsvinn=Ирсвинн, Zadrina=Задрина

  Bodwin=Бодвин, Cobbin=Коббин, Dunnal=Даннал, Elsrick=Элсрик, Hadrick=Хэдрик
  Jolber=Джолбер, Kendal=Кендал, Limmon=Лиммон, Morkin=Моркин, Nobbin=Ноббин
  Orrim=Оррим, Podger=Поджер, Rufflet=Раффлет, Stimbal=Стимбал, Tobbard=Тоббард
  Umber=Умбер, Veddick=Веддик, Wolrin=Волрин, Yarbin=Ярбин, Zeddick=Зеддик
  Mibo=Мибо, Tollo=Толло, Wibbo=Виббо, Drindo=Дриндо

  Amberlin=Эмберлин, Bettany=Беттани, Corrisa=Корриса, Dellamy=Деллами
  Emmory=Эммори, Fennimy=Фенними, Gilliwen=Гилливен, Hollisa=Холлиса
  Iverny=Иверни, Jemila=Джемила, Kerrity=Керрити, Lissamy=Лиссами
  Mavella=Мавелла, Nessamy=Нессами, Orriwen=Орривен, Pippany=Пиппани
  Rosabel=Розабель, Sorrelly=Соррелли, Tamsina=Тамсина, Vellora=Веллора
  Wendolin=Вендолин, Yarrissa=Яррисса, Briony=Брайони, Cressida=Крессида
  Marigold=Мэриголд, Nutberry=Натберри, Peppina=Пеппина, Quillory=Квиллори
  Wisteria=Вистерия, Saffrony=Саффрони

  Bragh=Браг, Dursk=Дурск, Ghint=Гхинт, Gnarsh=Гнарш, Grazhak=Гражак
  Hulgar=Хулгар, Jurt=Джурт, Khurn=Хурн, Kragg=Крагг, Lurzob=Лурзоб
  Molgrak=Молграк, Nagrosh=Нагрош, Ozgar=Озгар, Purzag=Пурзаг, Ruzhak=Ружак
  Skurn=Скурн, Tarkh=Тарх, Tuzg=Тузг, Ugdrak=Угдрак, Vorgash=Воргаш
  Wulsk=Вулск, Yazgur=Язгур, Zharb=Жарб

  Brakka=Бракка, Dorgha=Доргха, Ghulna=Гхулна, Grezha=Грежа, Hagra=Хагра
  Karsha=Карша, Lurga=Лурга, Mazga=Мазга, Nuzhi=Нужи, Rokhi=Рохи, Skarda=Скарда
  Zhurla=Журла, Bashnag=Башнаг, Dulrakh=Дулрах, Emgash=Эмгаш, Furzish=Фурзиш
  Gharn=Гхарн, Glorzh=Глорж, Ikhrat=Ихрат, Jazgal=Джазгал, Khozh=Хож
  Lobrakh=Лобрах, Mursk=Мурск, Nargot=Наргот, Othruk=Отрук, Thrugat=Тругат
  Urshak=Уршак, Yotgal=Йотгал

  Aktheros=Актерос, Brachion=Брахион, Demoskas=Демоскас, Ekhidon=Эхидон
  Iskheros=Исхирос, Leukanis=Левканис, Melankos=Меланкос, Oreskas=Орескас
  Pyrrhas=Пиррас, Skeiramon=Скейрамон, Thanakis=Танакис, Xanthemos=Ксантемос
  Zephyrai=Зефирай, Abrathel=Абратель, Gamaroth=Гамарот, Hazimal=Хазимал
  Nachoph=Нахоф, Razimoch=Разимох, Shebarim=Шебарим, Tubalech=Тубалех
  Yohadim=Йохадим, Cruentius=Круэнтиус, Flagrius=Флагриус, Umbratius=Умбратиус

  Amarissa=Амарисса, Charydea=Харидея, Drakaina=Дракайна, Erebia=Эрэбия
  Halkista=Халькиста, Iokasteis=Иокастеис, Kalypsia=Калипсия, Nyktaia=Никтая
  Persemeis=Персемеис, Phlegaia=Флегая, Stygea=Стигея, Xanthissa=Ксантисса
  Cinerilla=Кинерилла, Cruenna=Круэнна, Favilla=Фавилла, Furvia=Фурвия
  Ignilla=Игнилла, Malivia=Маливия, Noctulla=Ноктулла, Pravenna=Правенна
  Serpilla=Серпилла, Tenebria=Тенебрия, Achsarith=Ахсарит, Bathiel=Батиэль
  Dinarith=Динарит, Keturith=Кетурит, Mahalith=Махалит, Nechaziel=Нехазиэль
  Rahabith=Рахабит, Tirzith=Тирзит

  Adrhaan=Адрхаан, Baarund=Баарунд, Bhoren=Бхорен, Dazhaar=Дажаар, Djorin=Джорин
  Ghazeen=Гхазин, Hezraash=Хезрааш, Iskaar=Искаар, Jhanek=Джанек
  Kerdhas=Кердхас, Medjor=Меджор, Noraash=Норааш, Oorvek=Урвек, Rhaskar=Рхаскар
  Sirghaz=Сиргхаз, Tuudrak=Туудрак, Arvok=Арвок, Brenzar=Брензар
  Corvask=Корваск, Druskan=Друскан, Ezrun=Эзрун, Falzur=Фалзур, Grenvar=Гренвар
  Hasken=Хаскен, Izmar=Измар, Kelmek=Кельмек, Lorzan=Лорзан, Orsek=Орсек
  Skavrin=Скаврин, Zelkun=Зелкун

  Bhessa=Бхесса, Djura=Джура, Ghavina=Гхавина, Iskaara=Искаара, Rhezka=Рхезка
  Soorin=Сурин, Veshaali=Вешаали, Arveka=Арвека, Brezka=Брезка, Cazra=Казра
  Delvis=Делвис, Erzani=Эрзани, Fenzari=Фензари, Grivka=Гривка
  Halveska=Халвеска, Izkara=Изкара, Jezvin=Джезвин, Kelzi=Келзи
  Lorvessa=Лорвесса, Mivark=Миварк, Nezrin=Незрин, Orvanka=Орванка
  Pelza=Пельза, Quelva=Квельва, Ravzin=Равзин, Skelvi=Скелви, Tezmin=Тезмин
  Uvrakka=Увракка, Vorsa=Ворса, Zelvara=Зелвара
`);

/** Части собранных слов: с большой буквы — начала, с маленькой — концы. */
export const pieces = dictionary(`
  Ar=Ар, Bal=Бал, Cor=Кор, Dor=Дор, Fen=Фен, Gor=Гор, Hal=Хал, Ivor=Ивор
  Ald=Альд, Beor=Беор, Dur=Дур, Ger=Гер, Grim=Грим, Hrol=Хрол, Kel=Кел, Mor=Мор
  Rad=Рад, Rhun=Рун, Thor=Тор, Val=Вал
  dun=дун, rik=рик, wyn=вин, thas=тас, mir=мир, dor=дор, ian=иан, gard=гард
  helm=хельм, mund=мунд, vald=вальд, wulf=вульф, stan=стан, ulf=ульф, bert=берт
  ard=ард, din=дин, nar=нар, grith=грит, mar=мар

  Ael=Аэль, Bry=Бри, Cyn=Кин, Del=Дель, Fael=Фаэль, Gwen=Гвен, Isol=Изоль
  Lyra=Лира, Alar=Алар, Cael=Каэль, Eiri=Эйри, Mira=Мира, Nia=Ниа, Nym=Ним
  Rhia=Риа, Sera=Сера, Soli=Соли, Thal=Таль, Vaen=Ваэн, Yl=Иль
  wen=вен, lia=лия, wyth=вит, dra=дра, issa=исса, iel=иэль, ara=ара, eth=ет
  ith=ит, wena=вена, riel=риэль, nia=ния, sela=сэла, thiel=тиэль, maer=маэр
  veth=вет, lys=лис, ani=ани, ora=ора

  Ash=Эш, Bren=Брен, Cal=Кэл, Dree=Дри, Ely=Эли, Fenn=Фенн, Gale=Гейл
  Hesk=Хеск, Jor=Джор, Kir=Кир, Lorn=Лорн, Mel=Мел, Oren=Орен, Pell=Пелл
  Quen=Квен, Riv=Рив, Syl=Сил, Tam=Там, Vesk=Веск, Wren=Рен
  ra=ра, dan=дан, lis=лис, mor=мор, ren=рен, wick=вик, dale=дейл, brook=брук
  field=филд, ley=ли, stone=стоун, thorn=торн, mere=мир, ridge=ридж, vale=вейл
  croft=крофт, bell=белл, march=марч, hart=харт

  Aelo=Аэло, Aesi=Аэси, Celia=Келиа, Elva=Эльва, Elli=Элли, Falie=Фалиэ
  Hiria=Хириа, Illa=Илла, Lae=Лаэ, Lio=Лио, Olve=Ольве, Osia=Осиа, Sae=Саэ
  Selo=Сэло, Silva=Сильва, Thae=Таэ, Thelia=Телиа, Valo=Вало, Vesia=Весиа
  Ylia=Илиа
  mel=мель, nen=нен, nor=нор, ras=рас, ril=рил, ron=рон, wan=ван, mirael=мираэль
  mathien=матиэн, narion=нарион, nevaeth=неваэт, rathien=ратиэн, remian=ремиан
  ronath=ронат, wenath=венат, maneth=манет, ramien=рамиэн
  Aelmir=Аэльмир, Cailen=Кайлен, Elvaris=Эльварис, Faelun=Фаэлун, Irathen=Иратен
  Lumaren=Лумарен, Myrrim=Миррим, Naevir=Наэвир, Olwinn=Олвинн, Ruvaen=Руваэн
  Sylathir=Силатир, Thaelum=Таэлум
  ien=иэн, aer=аэр, aeth=аэт, ion=ион, iar=иар, une=ун, oen=оэн, ira=ира

  Bral=Брал, Dwar=Двар, Fjol=Фьёл, Gram=Грам, Hrun=Хрун, Kaz=Каз, Kron=Крон
  Nal=Нал, Brum=Брум, Dyr=Дюр, Thran=Тран, Vorn=Ворн, Yrn=Ирн, Skal=Скал
  Torn=Торн, Grol=Грол, Hral=Храл, Mjol=Мьёл, Gim=Гим, Zarn=Зарн
  gar=гар, bek=бек, thal=тал, drim=дрим, grim=грим, bur=бур, stok=сток, dur=дур
  gan=ган, vak=вак, brek=брек, thrum=трум, karn=карн, kund=кунд, tharn=тарн
  gorn=горн, band=банд, skar=скар
  Brun=Брун, Dval=Двал, Fjur=Фьюр, Gral=Грал, Hil=Хиль, Kil=Кил, Krin=Крин
  Nir=Нир, Brim=Брим, Dyl=Дюль, Thrin=Трин, Vron=Врон, Ylm=Ильм, Skol=Скол
  Tirn=Тирн, Gril=Грил, Hrin=Хрин, Mjal=Мьял, Gilm=Гильм, Zel=Зел
  dira=дира, gunn=гунн, betha=бета, thrada=трада, drinn=дринн, grilda=грильда
  bera=бера, stenn=стенн, dotha=дота, ganna=ганна, veska=веска, brinn=бринн
  thruna=труна, kadra=кадра, kunn=кунн, thalla=талла, gorra=горра, bruna=бруна
  vild=вильд, skadra=скадра
  Iron=Айрон, Stone=Стоун, Copper=Коппер, Granite=Гранит, Coal=Коул, Flint=Флинт
  Brass=Брасс, Cinder=Синдер, Hearth=Харт, Slate=Слейт, Ore=Ор, Deep=Дип
  beck=бек, delve=делв, fell=фелл, hammer=хаммер, hold=холд, gate=гейт
  vault=волт, mantle=мантл, brand=бранд, spire=спайр, mark=марк

  Bruz=Бруз, Dolg=Долг, Drok=Дрок, Durb=Дурб, Ghor=Гхор, Grum=Грум, Hurz=Хурз
  Karz=Карз, Krod=Крод, Lorz=Лорз, Morb=Морб, Narb=Нарб, Rukh=Рух, Skab=Скаб
  Snor=Снор, Thok=Ток, Trog=Трог, Ulg=Улг, Vrak=Врак, Zol=Зол
  ak=ак, ug=уг, og=ог, ash=аш, urk=урк, akh=ах, ob=об, ul=ул, az=аз, ur=ур
  agg=агг, ukk=укк, ord=орд, unt=унт, arg=арг, oth=от, ush=уш, uzg=узг
  imsh=имш, ench=енч
  Arb=Арб, Bolg=Болг, Burz=Бурз, Drub=Друб, Ghal=Гхал, Gorb=Горб, Hulg=Хулг
  Kharz=Харз, Krug=Круг, Lag=Лаг, Mog=Мог, Murg=Мург, Nurg=Нург, Orz=Орз, Rag=Раг
  Shurg=Шург, Skel=Скел, Ulm=Улм, Vorl=Ворл, Zag=Заг
  a=а, i=и, eda=еда, ola=ола, uma=ума, ila=ила, osha=оша, era=ера, ukh=ух
  orth=орт, urt=урт, ish=иш, ud=уд, ol=ол, egh=ег, orn=орн, im=им, ath=ат
  Bulz=Булз, Dzar=Дзар, Ghul=Гхул, Graz=Граз, Hron=Хрон, Krul=Крул, Moln=Молн
  Narz=Нарз, Thrum=Трум, Uzh=Уж, Zgor=Згор
  dush=душ, rath=рат, brag=браг, vog=вог, nakh=накх, mugh=муг, gund=гунд
  tuk=тук, rok=рок, dolg=долг, gash=гаш

  Bram=Брам, Corr=Корр, Dill=Дилл, Garr=Гарр, Hob=Хоб, Jarr=Джарр, Kemb=Кемб
  Lind=Линд, Merr=Мерр, Nib=Ниб, Osb=Осб, Perr=Перр, Quill=Квилл, Rud=Руд
  Samb=Самб, Tolm=Толм, Wend=Венд, Yarr=Ярр
  on=он, er=ер, in=ин, ick=ик, ett=етт, un=ун, am=ам, as=ас, ald=альд, ert=ерт
  and=анд, it=ит, ok=ок, ans=анс, il=ил, ost=ост, um=ум
  And=Анд, Bell=Белл, Cam=Кэм, Dais=Дейз, Ell=Элл, Fern=Ферн, Goss=Госс
  Hett=Хетт, Iv=Ив, Jess=Джесс, Kitt=Китт, Lav=Лав, Marl=Марл, Ned=Нед, Oss=Осс
  Pear=Пэр, Rill=Рилл, Sall=Салл, Til=Тил, Vern=Верн
  ia=ия, illa=илла, etta=етта, ina=ина, elda=ельда, osa=оза, una=уна, ella=елла
  ima=има, ulla=улла, anda=анда, olly=олли, enny=енни, erry=ерри, udy=уди
  amy=ами, iddy=идди
  Marrow=Марроу, Honey=Хани, Pepper=Пеппер, Butter=Баттер, Clover=Кловер
  Ginger=Джинджер, Mallow=Маллоу, Pickle=Пикл, Cider=Сайдер, Tansy=Тэнси
  Hazel=Хейзел, Pudding=Пудинг
  barrel=баррел, bottle=боттл, whistle=висл, kettle=кеттл, ladle=лейдл
  button=баттон, pocket=покет, basket=баскет, foot=фут, toes=тоус, mitten=миттен
  spoon=спун

  Bhar=Бхар, Dhok=Дхок, Djar=Джар, Ghel=Гхел, Jhor=Джхор, Rhog=Рхог, Belk=Бельк
  Dolv=Долв, Drak=Драк, Fyr=Фир, Kav=Кав, Kriv=Крив, Mev=Мев, Nol=Нол, Pand=Панд
  Shed=Шед, Tarv=Тарв, Vor=Ворр, Yar=Яр
  esh=еш, aar=аар, iir=иир, oosh=уш, adhar=адхар, irghan=иргхан, asar=асар
  en=ен, inn=инн, orin=орин, ek=ек, ukar=укар, ozen=озен, iven=ивен, al=ал
  akan=акан, und=унд, eris=ерис
  Bhir=Бхир, Rhiv=Рхив, Akr=Акр, Cyv=Цив, Drev=Древ, Esk=Эск, Fal=Фал, Harv=Харв
  Kend=Кенд, Kyv=Кив, Lirv=Лирв, Morv=Морв, Nes=Нес, Per=Перр, Raiv=Райв
  Sorv=Сорв, Tav=Тав, Uzr=Узр, Vez=Вез, Yrv=Ирв
  eesha=иша, udha=удха, aari=аари, ann=анн, ava=ава, uri=ури, ala=ала
  enka=енка, iva=ива, ona=она, adra=адра, ilar=илар, uka=ука, ekka=екка, azi=ази
  omin=омин, yss=исс
  Akkrad=Аккрад, Bhezzar=Бхеззар, Drazhen=Дражен, Ghorrim=Гхоррим, Isskar=Исскар
  Jharun=Джарун, Kerrhil=Керрхил, Myzzar=Миззар, Norrak=Норрак
  Rhasgar=Рхасгар, Shestan=Шестан, Vershan=Вершан
  avaash=авааш, eluur=елуур, ashkaan=ашкаан, azharesh=ажареш, ovriin=овриин
  ogharan=огхаран, undaar=ундаар, esharuuk=ешаруук, ivendesh=ивендеш
  akuuran=акууран, orjhen=орджен, uzarash=узараш

  Balth=Балт, Cald=Кальд, Drav=Драв, Ereb=Эрэб, Gord=Горд, Hadr=Хадр, Ist=Ист
  Kalth=Кальт, Lyk=Лик, Malv=Мальв, Nem=Нем, Ors=Орс, Phar=Фар, Rhad=Рад
  Sarth=Сарт, Tark=Тарк, Vesp=Весп, Xer=Ксер, Zeth=Зет
  amos=амос, athos=атос, emon=емон, erion=ерион, iras=ирас, ixis=иксис
  oras=орас, enai=енай, orius=ориус, ereus=ереус, avius=авиус, onus=онус
  icus=икус, atus=атус, azel=азель, emoth=емот, iroch=ирох, abal=абал
  izoph=изоф, elech=елех
  Alk=Алк, Brys=Брис, Chal=Хал, Damk=Дамк, Ebr=Эбр, Fulv=Фульв, Ishk=Ишк
  Jarm=Джарм, Krel=Крел, Lys=Лис, Myrv=Мирв, Nazr=Назр, Ophr=Офр, Pyrg=Пирг
  Quel=Квел, Rhov=Ров, Sybr=Сибр, Theb=Тэб, Umbr=Умбр
  amia=амия, ista=иста, adea=адея, oraia=орая, iseis=исеис, erea=ерея, othea=отея
  ixia=иксия, avia=авия, enna=енна, oria=ория, onna=онна, ula=ула
  arith=арит, amith=амит, ezel=езель, aniel=аниэль
  Agr=Агр, Belz=Бельз, Cimbr=Кимбр, Dantal=Дантал, Flaur=Флаур, Glask=Гласк
  Marb=Марб, Phorn=Форн, Raum=Раум, Stolk=Столк, Vepr=Вепр, Zagr=Загр
  imoth=имот, arius=ариус, ophon=офон, adech=адех, onius=ониус, uroch=урох
  abos=абос, emiel=емиэль, antheus=антеус, eroph=ероф, idas=идас
`);
