import { dictionary } from "./compose";

/**
 * Имена Сенегала, Кот-д'Ивуара, Камеруна и Конго. Запись французская: `ou` — «у»
 * `gn` — «нь», немая «e» на конце чаще молчит. Местная форма мусульманского имени
 * остаётся местной: `Ousmane` — «Усман», а не «Осман». Французские имена — в
 * `frenchWords`, здесь только те, которых там нет или что тут звучат иначе.
 * **Добавил имя этим странам — добавь русскую форму**, иначе упадёт тест.
 */
export const given = dictionary(`
  Ababacar=Абабакар, Abass=Абасс, Abdoul=Абдул, Abdoulaye=Абдулай, Abdourahmane=Абдурахман
  Ablaye=Аблай, Abou=Абу, Aboubacar=Абубакар
  Aboubakar=Абубакар, Adama=Адама, Ahmadou=Ахмаду
  Alassane=Алассан, Alboury=Альбури, Aliou=Алиу, Alioune=Алиун, Alpha=Альфа, Amadou=Амаду
  Amara=Амара, Amath=Амат, Andre=Андре, Arona=Арона
  Assane=Ассан, Babacar=Бабакар, Badara=Бадара
  Badou=Баду, Bakary=Бакари, Balla=Балла, Bamba=Бамба, Barthelemy=Бартелеми, Basile=Базиль
  Bassirou=Бассиру, Baye=Байе, Benoit=Бенуа, Birago=Бираго, Birame=Бирам, Bocar=Бокар
  Boubacar=Бубакар, Bouna=Буна, Cheikh=Шейх, Cheick=Шейх
  Cheikhou=Шейху, Clement=Клеман, Coumba=Кумба
  Dame=Даме, Daouda=Дауда, Demba=Демба, Diery=Дьери, Djibril=Джибриль
  Elhadj=Эльхадж, Elhadji=Эльхаджи, Elimane=Элиман, Etienne=Этьен
  Farba=Фарба, Felix=Феликс, Fode=Фоде
  Francois=Франсуа, Frederic=Фредерик, Genevieve=Женевьева, Gora=Горра, Hamidou=Хамиду
  Iba=Иба, Ibou=Ибу, Idrissa=Идрисса
  Insa=Инса, Ismaila=Исмаила, Jerome=Жером, Joelle=Жоэль, Kader=Кадер
  Kara=Кара, Khadim=Хадим, Landing=Ландинг
  Lassana=Лассана, Latyr=Латир, Leopold=Леопольд, Maba=Маба, Mademba=Мадемба
  Madior=Мадиор, Magatte=Магатт, Maguette=Магетт, Makhtar=Махтар, Malamine=Маламин
  Malang=Маланг, Malick=Малик, Mame=Маме, Maodo=Маодо, Massaer=Массаэр
  Massamba=Массамба, Mbacke=Мбаке, Mbaye=Мбайе, Medoune=Медун
  Meissa=Мейсса, Mickael=Микаэль, Modou=Моду
  Momar=Момар, Mouhamadou=Мухамаду, Mouhamed=Мухамед, Moustapha=Мустафа, Ndiaga=Ндиага
  Ngalandou=Нгаланду, Ngor=Нгор, Oumar=Умар, Ousmane=Усман, Ousseynou=Уссейну, Papa=Папа
  Pape=Папе, Pathe=Пате, Salif=Салиф, Saliou=Салиу, Samba=Самба, Sangone=Сангоне
  Sebastien=Себастьен, Sekou=Секу, Serigne=Серинь, Seydina=Сейдина, Seydou=Сейду, Sidy=Сиди
  Stephane=Стефан, Sylvestre=Сильвестр, Talla=Талла
  Tamba=Тамба, Theodore=Теодор, Thierno=Тьерно
  Tidiane=Тиджан, Veronique=Вероник, Yamar=Ямар, Yatma=Ятма
  Yerim=Йерим, Yoro=Йоро, Youssou=Юссу
  Youssoupha=Юссуфа, Bara=Бара, Issa=Исса, Hassan=Хассан, Abdou=Абду, Elie=Эли

  Adja=Аджа, Aissa=Айсса, Aissata=Айссата, Aissatou=Айссату, Aminata=Амината
  Amsatou=Амсату, Amy=Ами, Anta=Анта, Arame=Арам, Astou=Асту, Awa=Ава, Bineta=Бинета
  Binta=Бинта, Bintou=Бинту, Coura=Курра, Dieynaba=Дьейнаба, Diouma=Диума, Eugenie=Эжени
  Fama=Фама, Fanta=Фанта, Fatimata=Фатимата, Fatou=Фату, Fatoumata=Фатумата
  Francoise=Франсуаза, Innocence=Инносанс, Kankou=Канку, Katy=Кати, Khadidiatou=Хадидиату
  Khady=Хади, Khar=Хар, Khoudia=Худиа, Kine=Кине, Lena=Лена, Lilyan=Лилиан
  Madjiguene=Маджигене, Maimouna=Маймуна, Mama=Мамма, Mamy=Мами
  Mareme=Марем, Mariama=Мариама, Mariame=Мариам, Marie-Jose=Мари-Жозе
  Marieme=Марием, Marietou=Мариету, Masseida=Массейда, Maty=Мати, Mbarika=Мбарика
  Mbissine=Мбиссин, N'Gone=Нгоне, Nafissatou=Нафиссату, Ndate=Ндате, Ndeye=Ндейе
  Ndioro=Ндиоро, Njembot=Нджембот, Oulimata=Улимата, Oumou=Уму, Oumy=Уми, Penda=Пенда
  Rama=Рама, Ramata=Рамата, Ramatoulaye=Раматулай, Rokhaya=Рохая, Safiatou=Сафиату
  Safietou=Сафиету, Salimata=Салимата, Salla=Салла, Saly=Сали, Seynabou=Сейнабу, Sira=Сира
  Sokhna=Сохна, Sona=Сона, Therese=Тереза, Yande=Янде

  Abraham=Абрахам, Alcide=Альсид, Almamy=Альмами, Anderson=Андерсон, Armel=Армель
  Arsene=Арсен, Brahima=Браима, Christ=Крист, Darius=Дариус, Davy=Дави, Desire=Дезире
  Eugene=Эжен, Gaoussou=Гауссу, Hamed=Хамед, Hermann=Герман, Herve=Эрве, Honore=Оноре
  Isaac=Исаак, Ismael=Исмаэль, Issiaka=Иссиака, Issouf=Иссуф, Jonas=Жонас, Junior=Жуниор
  Koffi=Коффи, Kwame=Кваме, Ladji=Ладжи, Landry=Ландри, Lazare=Лазар, Leonard=Леонар
  Loic=Лоик, Pacome=Паком, Paulin=Полен, Rene=Рене, Siaka=Сиака, Simeon=Симеон
  Siriki=Сирики, Souleyman=Сулейман, Tiemoko=Тьемоко, Ulrich=Ульрих, Venance=Венанс
  Victorien=Викторьен, Yacouba=Якуба, Yao=Яо, Yaya=Яя, Youssouf=Юссуф, Zoumana=Зумана

  Adjoua=Аджуа, Aimee=Эме, Akissi=Акисси, Ako=Ако, Alimata=Алимата, Amelie=Амели
  Amoin=Амуэн, Amon=Амон, Angele=Анжель, Assita=Ассита, Candide=Кандида
  Celestine=Селестина, Clementine=Клементина, Desiree=Дезире, Edwige=Эдвиж, Eliane=Элиана
  Fatim=Фатим, Flore=Флор, Gladys=Гладис, Grace=Грейс, Hanni=Ханни, Hanny=Ханни
  Hubertine=Юбертина, Illa=Илла, Inna=Инна, Josee=Жозе, Kandia=Кандиа
  Leopoldine=Леопольдина, Marguerita=Маргерита, Marie-Therese=Мари-Тереза, Marlene=Марлен
  Minata=Мината, Mylene=Милен, Nadege=Надеж, Philomene=Филомена, Regina=Режина, Renee=Рене
  Saran=Саран, Seraphine=Серафина, Sylva=Сильва, Tanella=Танелла, Yaba=Яба
  Josephine=Жозефина

  Aloys=Алоис, Athanase=Атаназ, Celestin=Селестен, Clovis=Кловис, Dani=Дани
  Delphin=Дельфен, Dieudonne=Дьедонне, Elvis=Элвис, Faustin=Фостен, Fulbert=Фюльбер
  Gael=Гаэль, Gaetan=Гаэтан, Gregoire=Грегуар, Haman=Хаман, Innocent=Инносан
  Jeremie=Жереми, Johan=Йохан, Magloire=Маглуар, Mohamadou=Мохамаду, Moise=Моиз, Noe=Ноэ
  Parfait=Парфе, Peter=Питер, Philemon=Филемон, Pius=Пиус, Rodrigue=Родриг, Romeo=Ромео
  Saidou=Саиду, Seraphin=Серафен, Theophile=Теофиль, Valentine=Валентайн/Валентина
  Valery=Валери, Youssoufa=Юссуфа, Zacharie=Закари
  Salomon=Саломон, Severin=Северен, Ruben=Рубен, Fridolin=Фридолин, Maxim=Максим
  Philipp=Филипп, Amina=Амина, Hermine=Эрмина
  Alvine=Альвина, Brandy=Бренди, Cecile=Сесиль, Fabiola=Фабиола, Felicite=Фелисите
  Gaelle=Гаэль, Irene=Ирен, Julienne=Жюльенна, Laeticia=Летиция, Manuella=Мануэлла
  Ornella=Орнелла, Paola=Паола, Raissa=Раиса, Reine=Рен, Rosette=Розетта

  Aime=Эме, Anselme=Ансельм, Aristote=Аристот, Beni=Бени, Boni=Бони, Boniface=Бонифас
  Cedrick=Седрик, Cesar=Сезар, Chadrack=Шадрак, Constantin=Константен, Crispin=Криспен
  Dieumerci=Дьемерси, Dimitry=Димитри, Donatien=Донасьен, Evariste=Эварист
  Felicien=Фелисьен, Floribert=Флорибер, Godefroid=Годфруа, Janvier=Жанвье
  Jean-Chrysostome=Жан-Кризостом, Jephte=Жефте, Jordy=Жорди, Jose=Жозе, Josue=Жозуэ
  Lambert=Ламбер, Medard=Медар, Merveille=Мервей, Modeste=Модест, Nono=Ноно
  Prince=Принс, Tharcisse=Тарсис, Timothee=Тимоте, Tresor=Трезор, Vital=Виталь

  Adolphine=Адольфина, Alfride=Альфрида, Alphonsine=Альфонсина, Amba=Амба
  Angelique=Анжелика, Astrid=Астрид, Aziza=Азиза, Bijoux=Бижу, Bobi=Боби
  Dorothee=Доротея, Elysee=Элизе, Faida=Фаида, Felicienne=Фелисьенна, Fifi=Фифи
  Florentine=Флорентина, Francisca=Франсиска, Frida=Фрида, Gaetane=Гаэтана, Gege=Геге
  Gisele=Жизель, Joana=Жоана, Jolie=Жоли, Juliana=Жулиана, Kashetu=Кашету
  Klementina=Клементина, Leonie=Леони, Lilia=Лилия, Maguy=Маги, Mamie=Мами
  Marie-Josee=Мари-Жозе, Naomie=Наоми, Neema=Неема, Noemie=Ноэми
  Paoline=Паолина, Safi=Сафи, Scholastique=Схоластика
`);

/** Только то, чего нет среди личных имён или что фамилией пишется иначе. */
export const surnames = dictionary(`
  Aimable=Эмабль, Angoulvant=Ангульван, Ba=Ба, Badiane=Бадиан, Badji=Баджи, Balde=Бальде
  Barro=Барро, Barry=Барри, Basse=Басс, Bathily=Батили, Beye=Бейе, Bocande=Боканде
  Boilat=Буала, Boissy=Буасси, Boye=Бойе, Bradley=Брэдли, Brueyre=Брюэр, Camara=Камара
  Carvalho=Карвалью, Ciss=Сисс, Cisse=Сиссе, Cissokho=Сиссоко, Cissoko=Сиссоко, Coly=Коли
  Coulibaly=Кулибали, Dabo=Дабо, Daffe=Даффе, Dandy=Данди, Dellorier=Делорье, Dia=Диа
  Diaby=Диаби, Diack=Диак, Diagne=Диань, Diakhate=Диахате, Diallo=Диалло, Diao=Диао
  Diarra=Диарра, Dias=Диаш, Diatta=Диатта, Diaw=Диав, Diawara=Диавара, Diedhiou=Дьедиу
  Diene=Дьен, Dieng=Дьенг, Dieye=Дьейе, Dione=Дион, Diongue=Дионг, Diouf=Диуф, Djiba=Джиба
  Dodds=Доддс, Doucoure=Дукуре, Drame=Драме, Fall=Фаль, Fam=Фам, Faty=Фати, Faye=Фай
  Fofana=Фофана, Gadji=Гаджи, Gassama=Гассама, Gaye=Гайе, Gomis=Гомис, Gueye=Гейе
  Guirassy=Гирасси, Guisse=Гиссе, Hane=Хане, Kama=Кама, Kamara=Камара, Kandji=Канджи
  Kane=Кан, Kante=Канте, Kebe=Кебе, Keita=Кейта, Koita=Койта, Konate=Конате, Laye=Лайе
  Lopez=Лопес, Lopy=Лопи, Lualua=Луалуа, Magassa=Магасса
  Mane=Мане, Manel=Манель, Maurel=Морель
  Mbengue=Мбенг, Mbodj=Мбодж, Mbodji=Мбоджи, Mboup=Мбуп, Mbow=Мбоу, Mendy=Менди, Molo=Моло
  N'Diaye=Ндиайе, N'Doye=Ндойе, Ndaw=Ндау, Ndiaye=Ндиайе, Ndione=Ндион, Ndir=Ндир, Ndom=Ндом
  Ndong=Ндонг, Ndour=Ндур, Ndoye=Ндойе, Ngom=Нгом, Niane=Ниан, Niang=Ньянг, Niasse=Ньясс
  Paye=Пайе, Pene=Пене, Pina=Пина, Pouye=Пуйе, Racine=Расин, Sabaly=Сабали, Sadio=Садио
  Sagna=Санья, Sakho=Сахо, Sall=Салль, Samb=Самб, Sambou=Самбу, Samoura=Самура, Sane=Сане
  Sankare=Санкаре, Sankhare=Санхаре, Sarr=Сарр, Savane=Саване, Seck=Сек, Sembene=Сембен
  Sene=Сен, Senghor=Сенгор, Seye=Сейе, Sidibe=Сидибе, Sock=Сокк, Sonko=Сонко, Souare=Суаре
  Soumare=Сумаре, Sow=Соу, Sylla=Силла, Tall=Таль, Thiam=Тиам, Thiaw=Тиав, Thioune=Тиун
  Toure=Туре, Traore=Траоре, Wade=Вад, Wague=Ваге, Wane=Ван, Yade=Яде, Youm=Юм

  Adou=Аду, Aka=Ака, Ake=Аке, Angan=Анган, Assi=Асси, Bah=Ба, Bakayoko=Бакайоко
  Ballo=Балло, Beugre=Бёгре, Ble=Блэ, Boka=Бока, Boli=Болли, Brou=Бру, Cho=Чоу, Coffie=Коффи
  Dacoury-Tabley=Дакури-Табле, Dadiet=Дадье, Danho=Дано, Dembele=Дембеле, Diabate=Диабате
  Diakite=Диаките, Diarrassouba=Диаррассуба, Diomande=Диоманде, Domoraud=Доморо
  Donwahi=Донваи, Dosso=Доссо, Doue=Дуэ, Doumbia=Думбия, Drogba=Дрогба, Ehui=Эуи
  Fadiga=Фадига, Gbane=Гбане, Gboho=Гбоо, Gnahore=Ньяоре, Grebet=Гребе, Guei=Геи
  Guindo=Гиндо, Haidara=Хайдара, Houphouet-Boigny=Уфуэ-Буаньи, Kakou=Каку
  Kamagate=Камагате, Kamate=Камате, Kanon=Канон, Karamoko=Карамоко, Kassi=Касси
  Kipre=Кипре, Kolga=Кольга, Konan=Конан, Kone=Коне, Kouadio=Куадио, Kouakou=Куаку
  Kouame=Куаме, Kouassi=Куасси, Koulibaly=Кулибали, Kourouma=Курума, Koutouan=Кутуан
  Kouyate=Куяте, Lasme=Ласме, Lassissi=Лассисси, Lath=Лат, Meite=Мейте, Minet=Мине
  Mobio=Мобио, Monney=Моне, N'Da=Нда, N'Guessan=Нгессан, N'Zi=Нзи, Oka=Ока, Okou=Оку
  Ouattara=Уаттара, Ouedraogo=Уэдраого, Ouegnin=Уэньен, Sangare=Сангаре, Sanogo=Саного
  Sanoko=Саноко, Savadogo=Савадого, Seidou=Сейду, Solet=Соле, Soumahoro=Сумаоро, Tape=Тапе
  Tiehi=Тьеи, Toualy=Туали, Wawa=Вава, Yace=Ясе, Zamble=Замбле, Zohouri=Зоури
  Zolobe=Золобе, Zoma=Зома, Zunon=Зунон

  Abang=Абанг, Abega=Абега, Abena=Абена, Abossolo=Абоссоло, Agbor=Агбор, Angoula=Ангула
  Asta=Аста, Atangana=Атангана, Ateba=Атеба, Ayissi=Айисси, Bassong=Бассонг, Beleck=Белек
  Belinga=Белинга, Bissa=Бисса, Biya=Бийя, Bong=Бонг, Bopda=Бопда, Bouba=Буба, Boya=Бойя
  Djoumessi=Джумесси, Dongmo=Донгмо, Dooh=Доо, Effa=Эффа, Elad=Элад, Eloundou=Элунду
  Endeley=Эндели, Enoh=Эно, Enow=Эноу, Esso=Эссо, Essomba=Эссомба, Eteki=Этеки, Eto'o=Этоо
  Etoga=Этога, Evina=Эвина, Eyango=Эянго, Eyenga=Эйенга, Fampou=Фампу, Fotso=Фотсо
  Fouda=Фуда, Fru=Фру, Germoh=Гермо, Hayatou=Хаяту, Job=Жоб, Kadji=Каджи, Kamdem=Камдем
  Kameni=Камени, Kamga=Камга, Kana-Biyik=Кана-Бийик, Kanga=Канга, Kenfack=Кенфак
  Kengne=Кенье, Kenne=Кенне, Kingue=Кинге, Lecco=Лекко, Lobe=Лобе, Madjo=Маджо, Manga=Манга
  Manguelle=Мангель, Masso=Массо, Matam=Матам, Matip=Матип, Mbah=Мба, Mballa=Мбалла
  Mbappe=Мбаппе, Mbarga=Мбарга, Mbassi=Мбасси, Mbengono=Мбенгоно, Mbia=Мбиа, Meka=Мека
  Mengue=Менге, Messina=Мессина, Milla=Милла, Minlend=Минленд, Miyem=Мийем, Monkam=Монкам
  Mouangue=Муанге, Muna=Муна, Mveng=Мвенг, Mvogo=Мвого, Mvondo=Мвондо, Nana=Нана, Ndam=Ндам
  Ndimako=Ндимако, Ndongo=Ндонго, Ngah=Нга, Ngando=Нгандо, Ngassa=Нгасса, Ngo=Нго
  Ngongang=Нгонганг, Ngono=Нгоно, Ngoumou=Нгуму, Njeuma=Нджёма, Njock=Нджок, Njoya=Нджойя
  Nsangou=Нсангу, Nyamsi=Ньямси, Nyom=Ньом, Obama=Обама, Olinga=Олинга, Onana=Онана
  Onguene=Онгене, Owona=Овона, Owono=Овоно, Oyono=Ойоно, Pondi=Понди, Sabal=Сабаль
  Samnick=Самник, Siani=Сиани, Simo=Симо, Sohaing=Соаинг, Song=Сонг, Songo'o=Сонгоо
  Tankeu=Танкё, Tene=Тене, Tsimi=Цими, Tsoungui=Цунги, Zambo=Замбо, Zeh=Зе, Zogo=Зого

  Bakenga=Бакенга, Balikwisha=Баликвиша, Baloji=Баложи, Banza=Банза, Bonga=Бонга
  Bongo=Бонго, Bussa=Бусса, Ilunga=Илунга, Kabasele=Кабаселе, Kabongo=Кабонго
  Kadima=Кадима, Kalemba=Калемба, Kalenga=Каленга, Kalonji=Калонжи, Kalulu=Калулу
  Kamanda=Каманда, Kamba=Камба, Kanjinga=Канжинга, Kanyinda=Каньинда, Kapela=Капела
  Kasa=Каса, Kashama=Кашама, Kasongo=Касонго, Kayembe=Кайембе, Kazadi=Казади
  Kumbela=Кумбела, Lema=Лема, Lombe=Ломбе, Loubaki=Лубаки, Lufile=Луфиле
  Luhaka=Лухака, Lumumba=Лумумба, Lusamba=Лусамба, Mafuta=Мафута, Maghoma=Магома
  Makengo=Макенго, Malu=Малу, Mandanda=Манданда, Matondo=Матондо, Mbemba=Мбемба
  Mboyo=Мбойо, Mbuyi=Мбуйи, Mpela=Мпела, Mukendi=Мукенди, Mukoko=Мукоко, Mulamba=Муламба
  Munanga=Мунанга, Mutombo=Мутомбо, Muya=Муя, Muzinga=Музинга, Mwamba=Мвамба
  Mwenze=Мвензе, Ndala=Ндала, Ndelo=Ндело, Ngabu=Нгабу, Ngalula=Нгалула, Ngindu=Нгинду
  Ngoma=Нгома, Ngoy=Нгой, Ngoyi=Нгойи, Nkololo=Нкололо, Nsiala=Нсиала, Nsimba=Нсимба
  Ntambwe=Нтамбве, Nzuzi=Нзузи, Tabu=Табу, Tambwe=Тамбве, Tshibangu=Чибангу
  Tshilumba=Чилумба, Tshisekedi=Чисекеди, Tumba=Тумба, Zakuani=Закуани, Zola=Зола
`);
