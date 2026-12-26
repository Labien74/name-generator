import { dictionary } from "./compose";

/**
 * Алгонкины и ирокезы 1550–1800 годов. Имена известных людей пишутся, как принято
 * по-русски: «Текумсе», «Понтиак», «Гайавата», остальные — по звучанию. Имя,
 * которое в данных уже переведено на английский (`Cornstalk`), переведено и здесь.
 * **Добавил имя этим народам — добавь русскую форму**, иначе упадёт тест.
 */
export const given = dictionary(`
  Massasoit=Массасойт, Wamsutta=Вамсутта, Metacomet=Метакомет, Corbitant=Корбитант
  Tisquantum=Тисквантум, Hobbamock=Хоббамок, Epenow=Эпеноу, Iyanough=Ияноу, Aspinet=Аспинет
  Quadequina=Квадеквина, Canonicus=Каноникус, Miantonomo=Миантономо, Canonchet=Канончет
  Pessicus=Пессикус, Ninigret=Нинигрет, Uncas=Ункас, Sassacus=Сассакус, Wequash=Векваш
  Oweneco=Овенеко, Chickatawbut=Чикатобат, Cutshamekin=Катшамекин, Powhatan=Поухатан
  Opechancanough=Опечанканоу, Nemattanew=Нематтанью, Itoyatin=Итоятин
  Necotowance=Некотованс, Kocoum=Кокум, Wahanganoche=Ваханганоче, Tamanend=Таманенд
  Teedyuscung=Тидьюскунг, Netawatwees=Нетаватвис, Shingas=Шингас, Lappawinsoe=Лаппавинсо
  Tantaqué=Тантаке, Tecumseh=Текумсе, Tenskwatawa=Тенскватава, Cornstalk=Кукурузный Стебель
  Catahecassa=Катахекасса, Pucksinwah=Пакшинва, Weyapiersenwah=Вейяпирсенва
  Pontiac=Понтиак, Tessouat=Тессуа, Waubojeeg=Вабоджиг, Katawabidai=Катавабидаи
  Okemos=Окемос, Nescambiouit=Нескамбиуи, Atecouando=Атекуандо, Membertou=Мамберту
  Ahtahkakoop=Атакакуп, Poweshiek=Повешик, Wapello=Вапелло, Michikinikwa=Мичикиниква
  Pemoussa=Пемусса, Weetamoo=Витаму, Awashonks=Авашонкс, Cockacoeske=Кокакоэске
  Quaiapen=Квайапен, Matoaka=Матоака, Pocahontas=Покахонтас, Nonhelema=Нонхелема
  Ozhaguscodaywayquay=Ожагаскодейвейквей, Nahnebahwequa=Нанебавеква

  Thayendanegea=Тайенданегеа, Theyanoguin=Теяногин, Deseronto=Дезеронто, Aharihon=Ахарихон
  Kryn=Крин, Canassatego=Канассатего, Teganissorens=Теганиссоренс, Garakontié=Гараконтье
  Otreouti=Отреути, Tadodaho=Тадодахо, Shikellamy=Шикеллами, Skenandoa=Скенандоа
  Tanacharison=Таначарисон, Sayenqueraghta=Сайенкверахта, Cornplanter=Сажающий Кукурузу
  Kyashuta=Кайяшута, Sganyodaiyo=Сганьодайо, Sagoyewatha=Сагойевата, Blacksnake=Чёрный Змей
  Deganawida=Деганавида, Hiawatha=Гайавата, Kondiaronk=Кондиаронк, Orontony=Оронтони
  Sastaretsi=Састареци, Donnacona=Доннакона, Taignoagny=Теньоаньи, Domagaya=Домагая
  Attakullakulla=Аттакуллакулла, Oconostota=Оконостота, Ostenaco=Остенако, Moytoy=Мойтой
  Kunagadoga=Кунагадога, Tsiyugunsini=Циюгунсини, Sequoyah=Секвойя, Tekakwitha=Текаквита
  Konwatsi'tsiaienni=Конвацицяйенни, Degonwadonti=Дегонвадонти, Nanyehi=Наньехи
  Jigonhsasee=Джигонсаси, Aliquippa=Аликиппа
`);

/** Народы в родительном падеже: «Текумсе из Шауни». Несклоняемых здесь половина. */
export const places = dictionary(`
  Wampanoag=Вампаноагов, Narragansett=Наррагансеттов, Mohegan=Мохеганов, Pequot=Пекотов
  Massachusett=Массачусетов, Nipmuc=Нипмуков, Lenape=Ленапе, Shawnee=Шауни
  Powhatan=Поухатанов, Patawomeck=Патавомеков, Abenaki=Абенаков, Mi'kmaq=Микмаков
  Algonquin=Алгонкинов, Ojibwe=Оджибве, Odawa=Оттава, Potawatomi=Потаватоми, Cree=Кри
  Meskwaki=Месквоки, Sauk=Сауков, Kickapoo=Кикапу, Miami=Майами, Illinois=Иллинойсов
  Penobscot=Пенобскотов, Maliseet=Малиситов

  Mohawk=Могавков, Oneida=Онайда, Onondaga=Онондага, Cayuga=Кайюга, Seneca=Сенека
  Tuscarora=Тускарора, Cherokee=Чероки, Wyandot=Вайандотов, Susquehannock=Саскуэханноков
  Erie=Эри, Petun=Петунов
`);

/** Звания вождей — по звучанию, должности — по смыслу. */
export const titles = dictionary(`
  Sachem=Сахем, Sagamore=Сагамор, Sakima=Сакима, Ogimaa=Огима, Okimaw=Окимау, Pniese=Пнисе
  Weroance=Верованс, Weroansqua=Веровансква, Hoyaneh=Хоянэ, Uku=Уку
  Faithkeeper=Хранитель Веры/Хранительница Веры, Pine Tree Chief=Вождь Сосны
  War Chief=Военный Вождь, Clan Mother=Мать Рода, Beloved Woman=Почтенная Женщина
`);
