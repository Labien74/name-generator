import { dictionary } from "./compose";

/**
 * Имена Кении и Уганды: кикуйю, календжин, луо, луйя, ганда. Запись английская
 * гласные читаются как пишутся. Личные имена здесь почти все английские и
 * арабские, они в своих словарях.
 * **Добавил имя этим странам — добавь русскую форму**, иначе упадёт тест.
 */
export const given = dictionary(`
  Aden=Аден, Arap=Арап, Barnabas=Барнабас, Benson=Бенсон, Boaz=Боаз, Boniface=Бонифас
  Catullo=Катулло, Collins=Коллинз, Dickson=Диксон, Eliud=Элиуд, Erick=Эрик, Evans=Эванс
  Fredrick=Фредрик, Ismael=Исмаэль, Justus=Джастус, Kipyegon=Кипьегон, Laban=Лабан
  Marius=Мариус, Pascal=Паскаль, Phanuel=Фануэль, Raphael=Рафаэль, Rodgers=Роджерс
  Samson=Самсон, Samwel=Самвел, Titus=Титус, Willy=Вилли, Wycliffe=Уиклифф

  Achieng=Ачиенг, Auma=Аума, Celestine=Селестина, Damaris=Дамарис, Edinah=Эдина
  Elsebeth=Эльзебет, Evelyne=Эвелин, Everlyn=Эверлин, Fidelis=Фиделис, Francisca=Франсиска
  Gaudencia=Гауденсия, Hellen=Хелен, Jacinta=Джасинта, Janeth=Джанет, Jasmin=Жасмин
  Joannah=Джоанна, Justina=Джастина, Kalonzo=Калонзо, Kellen=Келлен, Lenah=Лена
  Linet=Линет, Loice=Лойс, Mable=Мейбл, Magdalene=Магдалина, Makena=Макена, Milka=Милка
  Mirella=Мирелла, Muringo=Муринго, Muthoni=Мутони, Naila=Наила, Oria=Ориа, Pamella=Памелла
  Pascaline=Паскалин, Philo=Фило, Priscah=Приска, Queen=Куин, Raychelle=Рейчел
  Rebeka=Ребека, Rehema=Рехема, Rhodia=Родия, Rosalyn=Розалин, Sabina=Сабина, Selina=Селина
  Seraphine=Серафина, Shamin=Шамин, Speranza=Сперанца, Tekla=Текла, Teresia=Терезия
  Wangari=Вангари, Wanjiku=Ванджику, Winnie=Винни

  Aggrey=Аггрей, Baptist=Баптист, Benon=Бенон, Caesar=Цезарь, Davis=Дэвис, Derick=Дерик
  Eddy=Эдди, Elly=Элли, Elvis=Элвис, Erasmus=Эразмус, Festo=Фесто, Geofrey=Джеффри
  Haruna=Харуна, Ignatius=Игнатиус, Innocent=Инносент, Mathew=Мэтью, Mathias=Матиас
  Micheal=Майкл, Pius=Пиус, Polycarp=Поликарп, Reagan=Рейган, Rogers=Роджерс, Shafik=Шафик
  Taddeo=Таддео, Tonny=Тонни, Yoweri=Йовери, Fahad=Фахад

  Angella=Анджелла, Annet=Аннет, Flavia=Флавия, Margret=Маргрет, Peace=Пийс, Phiona=Фиона
  Racheal=Рейчел, Ritah=Рита, Robina=Робина, Saidat=Саидат, Shakira=Шакира, Shamim=Шамим
  Suzan=Сьюзан, Theopista=Теописта
`);

/** Только то, чего нет среди личных имён или что фамилией пишется иначе. */
export const surnames = dictionary(`
  Adan=Адан, Adema=Адема, Awori=Авори, Barasa=Бараса, Barsosio=Барсосио, Bett=Бетт
  Biwott=Бивотт, Brunlehner=Брунленер, Chebet=Чебет, Chege=Чеге, Chelimo=Челимо
  Chemtai=Чемтаи, Chemweno=Чемвено, Chepchumba=Чепчумба, Chepkirui=Чепкируи
  Chepkoech=Чепкоэч, Chepkwony=Чепквони, Chepng'etich=Чепнгетич, Chepngeno=Чепнгено
  Cherono=Чероно, Cherop=Чероп, Cheruiyot=Черуйот, Chesang=Чесанг, Chesire=Чесире
  Chumba=Чумба, Douglas-Hamilton=Дуглас-Гамильтон, Dunford=Данфорд, Fernandes=Фернандес
  Gachagua=Гачагуа, Gicharu=Гичару, Gitahi=Гитахи, Gitau=Гитау, Gitonga=Гитонга, Ireri=Ирери
  Jelagat=Джелагат, Jepchirchir=Джепчирчир, Jepkemoi=Джепкемой, Jepkosgei=Джепкосгей
  Jeptoo=Джепту, Kamau=Камау, Karanja=Каранджа, Kariuki=Кариуки, Kebenei=Кебеней
  Keino=Кейно, Kemboi=Кембой, Kenyatta=Кениата, Keter=Кетер, Kibet=Кибет, Kigen=Киген
  Kilonzo=Килонзо, Kimaiyo=Кимайо, Kimani=Кимани, Kimutai=Кимутаи, Kinuthia=Кинутия
  Kinyua=Киньюа, Kioko=Киоко, Kipchumba=Кипчумба, Kipkemboi=Кипкембой, Kipkemoi=Кипкемой
  Kipketer=Кипкетер, Kiplagat=Киплагат, Kiprop=Кипроп, Kiprotich=Кипротич
  Kiprugut=Кипругут, Kipruto=Кипруто, Kipsang=Кипсанг, Kiptoo=Кипту, Kiptum=Киптум
  Kipyego=Кипьего, Kirui=Кируи, Koech=Коэч, Kogo=Когго, Komen=Комен, Kones=Конес, Korir=Корир
  Kosgei=Косгей, Kwambai=Квамбаи, Kwemoi=Квемой, Lagat=Лагат, Langat=Лангат, Leakey=Лики
  Lesuuda=Лесууда, Limo=Лимо, Maina=Майна, Maingi=Майнги, Maiyo=Майо, Makau=Макау
  Makokha=Макоха, Makuto=Макуто, Martins=Мартинс, Masai=Масаи, Mathenge=Матенге
  Mbugua=Мбугуа, Mburu=Мбуру, Melly=Мелли, Misoi=Мисой, Mogaka=Могака, Moi=Мои, Moraa=Мораа
  Mugo=Муго, Mungai=Мунгаи, Muriuki=Муриуки, Mutai=Мутаи, Mutinda=Мутинда, Mutua=Мутуа
  Mutungi=Мутунги, Mwangi=Мванги, Nawowuna=Навовуна, Nderitu=Ндериту, Ndungu=Ндунгу
  Ngetich=Нгетич, Ngugi=Нгуги, Njenga=Ндженга, Njeri=Нджери, Njoroge=Нджороге, Nyamai=Ньямаи
  Obama=Обама, Obiero=Обиеро, Ochieng=Очиенг, Odera=Одера, Odero=Одеро, Odhiambo=Одиамбо
  Odinga=Одинга, Oduor=Одуор, Ogola=Огола, Ogot=Огот, Oketch=Океч, Okoth=Окот, Okumu=Окуму
  Oluoch=Олуоч, Omondi=Омонди, Omwenga=Омвенга, Onyango=Оньянго, Opondo=Опондо
  Origi=Ориги, Otieno=Отиено, Ouko=Оуко, Ouma=Оума, Owino=Овино, Owuor=Овуор, Rono=Роно
  Rotich=Ротич, Rudisha=Рудиша, Ruto=Руто, Shang=Шанг, Sharma=Шарма, Singh=Сингх, Tanui=Тануи, Too=Тоо
  Trzebinski=Тшебиньский, Wafula=Вафула, Wahome=Вахоме, Wainaina=Вайнайна, Wako=Вако
  Wamalwa=Вамалва, Wambui=Вамбуи, Wanjiru=Ванджиру, Wanyama=Ваньяма, Wanyonyi=Ваньоньи
  Waweru=Ваверу, Were=Вере, Yego=Йего

  Aber=Абер, Aceng=Аченг, Akol=Акол, Asiimwe=Асиимве, Atim=Атим, Babirye=Бабирье
  Birungi=Бирунги, Brenan=Бренан, Bukenya=Букенья, Byarugaba=Бьяругаба, Chemutai=Чемутаи
  Cheptegei=Чептегей, Coutinho=Коутинью, Driwaru=Дривару, Jemutai=Джемутаи
  Kabagambe=Кабагамбе, Kabuye=Кабуйе, Kakooza=Какуза, Kalule=Калуле, Kansiime=Кансииме
  Karungi=Карунги, Kasirye=Касирье, Kasule=Касуле, Kasumba=Касумба, Kato=Като
  Kavuma=Кавума, Kayanja=Каянджа, Kayondo=Кайондо, Kazibwe=Казибве, Kiplimo=Киплимо
  Kirya=Кирья, Kisekka=Кисекка, Kiwanuka=Киванука, Kizito=Кизито, Kizza=Кизза
  Komuntale=Комунтале, Kony=Кони, Lakhani=Лахани, Lalam=Лалам, Lubega=Лубега
  Lukwago=Лукваго, Lule=Луле, Lwanga=Лванга, Magara=Магара, Makumbi=Макумби, Male=Мале
  Mamdani=Мамдани, Matovu=Матову, Mbabazi=Мбабази, Mugabi=Мугаби, Mugisha=Мугиша
  Mugume=Мугуме, Mukasa=Мукаса, Musani=Мусани, Museveni=Мусевени, Musoke=Мусоке
  Mutebi=Мутеби, Muyanja=Муянджа, Mwesigwa=Мвесигва, Nabwiso=Набвисо, Namatovu=Наматову
  Nsubuga=Нсубуга, Ntale=Нтале, Nyombi=Ньомби, Obbo=Оббо, Odongo=Одонго, Okello=Окелло
  Owori=Овори, Segawa=Сегава, Serwanga=Серванга, Ssali=Сали, Ssentamu=Сентаму, Ssozi=Сози
  Wapakhabulo=Вапахабуло, Wasswa=Васва, Watambala=Ватамбала, Wavamunno=Вавамунно
  Zziwa=Зива
`);
