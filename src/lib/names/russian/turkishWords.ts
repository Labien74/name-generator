import { dictionary } from "./compose";

/**
 * Турция, Османская империя и сельджуки. Чего здесь нет, ищется среди арабских слов.
 *
 * `c` — «дж», `ç` — «ч», `ş` — «ш», `ı` — «ы», `ğ` по традиции — «г»: «Эрдоган». Многие имена
 * записаны без турецких значков, и читать их надо как с ними: `Aysegul` — «Айшегюль».
 *
 * Слова записаны без артикля и женского рода, их добавляют правила в `oriental.ts`.
 */
export const given = dictionary(`
  Abdulbaki=Абдулбаки, Abdulbasit=Абдулбасит, Abdulhamid=Абдулхамид, Abdulkadir=Абдулкадир
  Abdulkerim=Абдулкерим, Abdulmecid=Абдулмеджид, Abdurrahim=Абдуррахим, Abdurrezzak=Абдуррезак
  Abdussamed=Абдуссамед, Abide=Абиде, Abidin=Абидин, Adile=Адиле, Afife=Афифе
  Ahmed-Pasha=Ахмед-Паша, Ahmet=Ахмет, Aise=Аише, Akile=Акиле, Aktimur=Актимур, Alaeddin=Алаэддин
  Alev=Алев, Aliye=Алие, Amine=Амине, Aram=Арам, Arda=Арда, Arshak=Аршак, Asiye=Асие, Asım=Асым
  Asli=Аслы, Atike=Атике, Atilla=Атилла, Atıf=Атыф, Avni=Авни, Ayas=Аяс, Aydin=Айдын, Ayhan=Айхан
  Ayla=Айла, Aylin=Айлин, Aynisah=Айнишах, Ayse=Айше, Ayşe=Айше, Aysegul=Айшегюль, Aysel=Айсель
  Ayten=Айтен, Bahaeddin=Бахаэддин, Bahar=Бахар, Bahire=Бахире, Bali=Бали, Baris=Барыш
  Basak=Башак, Batuhan=Батухан, Bayezid=Баязид, Bedia=Бедиа, Bediz=Бедиз, Bedreddin=Бедреддин
  Bedriye=Бедрие, Behceti=Бехджети, Behice=Бехидже, Bekir=Бекир, Belkıs=Белкыс, Berkay=Беркай
  Beyhan=Бейхан, Bidar=Бидар, Bilge=Бильге, Bostan=Бостан, Bulbul=Бюльбюль, Bulent=Бюлент
  Bunyamin=Бюньямин, Burak=Бурак, Burcu=Бурджу, Burhaneddin=Бурханеддин, Burla=Бурла, Busra=Бушра
  Cafer=Джафер, Calliope=Каллиопи, Can=Джан, Canan=Джанан, Canfeda=Джанфеда, Cansu=Джансу
  Celal=Джеляль, Celaleddin=Джеляледдин, Cem=Джем, Cemaleddin=Джемаледдин, Cemile=Джемиле
  Cenabi=Дженаби, Cengiz=Дженгиз, Ceren=Джерен, Cevdet=Джевдет, Charikleia=Хариклия, Chichek=Чичек
  Cicek=Чичек, Çiçek=Чичек, Cihan=Джихан, Cybele=Кибела, Damla=Дамла, Davud=Давуд, Deniz=Дениз
  Derya=Дерья, Devlet=Девлет, Dilara=Дилара, Dilek=Дилек, Dilhayat=Дильхаят, Dogan=Доган
  Dorina=Дорина, Dundar=Дюндар, Dursun=Дурсун, Duygu=Дуйгу, Ebru=Эбру, Ebubekir=Эбубекир, Ece=Эдже
  Eda=Эда, Edebali=Эдебали, Edip=Эдип, Efe=Эфе, Eftyhia=Эфтихия, Ekrem=Экрем, Elif=Элиф
  Emel=Эмель, Emetullah=Эметуллах, Emin=Эмин, Emine=Эмине, Emre=Эмре, Emrullah=Эмруллах, Enes=Энес
  Enis=Энис, Erdogan=Эрдоган, Eren=Эрен, Erol=Эрол, Ertugrul=Эртугрул, Esat=Эсат, Esmehan=Эсмехан
  Esra=Эсра, Eşref=Эшреф, Ethem=Этхем, Ezgi=Эзги, Fahreddin=Фахреддин, Fahrettin=Фахреттин
  Fahri=Фахри, Fahrihan=Фахрихан, Faik=Фаик, Fatih=Фатих, Fazli=Фазлы, Fehime=Фехиме
  Ferahsad=Ферахшад, Ferhad=Ферхад, Feride=Фериде, Ferruh=Феррух, Feryal=Ферьял, Fevzi=Февзи
  Feyzullah=Фейзуллах, Fikriye=Фикрие, Filiz=Филиз, Fitnat=Фитнат, Furkan=Фуркан, Fusun=Фюсун
  Galip=Галип, Gamze=Гамзе, Gazanfer=Газанфер, Gazi=Гази, Gevher=Гевхер, Gevherhan=Гевхерхан
  Gevhermuluk=Гевхермюлюк, Giyaseddin=Гияседдин, Gizem=Гизем, Gokhan=Гёкхан, Gonul=Гёнюль
  Grigore=Григоре, Gufti=Гюфти, Gul=Гюль, Gulbahar=Гюльбахар, Gulbeyaz=Гюльбеяз
  Gülcemal=Гюльджемаль, Gulcicek=Гюльчичек, Gulfem=Гюльфем, Gulizar=Гюлизар, Gulnus=Гюльнуш
  Gulruh=Гюльрух, Gulsah=Гюльшах, Gulsen=Гюльшен, Gundogdu=Гюндогду, Gunes=Гюнеш, Güzide=Гюзиде
  Güzin=Гюзин, Hacı=Хаджи, Hadice=Хадидже, Hafise=Хафисе, Hafize=Хафизе, Hagop=Акоп, Hakan=Хакан
  Hakkı=Хаккы, Hakob=Акоп, Halide=Халиде, Halil=Халиль, Halit=Халит, Haluk=Халук
  Hamdullah=Хамдуллах, Hamit=Хамит, Harika=Харика, Hatice=Хатидже, Hatı=Хаты, Hava=Хава
  Hayme=Хайме, Hayreddin=Хайреддин, Hayri=Хайри, Hayriye=Хайрие, Hemda=Хемда
  Hibetullah=Хибетуллах, Hikmet=Хикмет, Hizir=Хызыр, Hovhannes=Ованнес, Hrant=Грант, Hulusi=Хулуси
  Hulya=Хюлья, Huma=Хюма, Humasah=Хюмашах, Hunat=Хунат, Hundi=Хунди, Huriye=Хурие, Hurrem=Хюррем
  Husameddin=Хюсамеддин, Huseyin=Хюсейн, Hüseyin=Хюсейн, Hüsnü=Хюсню, Husnusah=Хюснюшах
  Husrev=Хюсрев, Iakovos=Яковос, İbrahim=Ибрахим, Ilhan=Ильхан, Inci=Инджи, Ipek=Ипек
  Iqbal=Икбаль, Irem=Ирем, Isfendiyar=Исфендияр, Ishak=Исхак, Isik=Ышик, İsmail=Исмаил
  Ismet=Исмет, Ismihan=Исмихан, Ivaz=Иваз, Izzet=Иззет, Kaan=Каан, Kalaylikoz=Калайлыкоз
  Kalender=Календер, Kamersah=Камершах, Karaca=Караджа, Karaman=Караман, Karapet=Карапет
  Karesi=Кареси, Karimeh=Кериме, Kasim=Касым, Kâzım=Кязым, Kemal=Кемаль, Kemaleddin=Кемаледдин
  Kemankes=Кеманкеш, Kenan=Кенан, Keran=Керан, Kerem=Керем, Khachatur=Хачатур
  Konstantinos=Константинос, Korkut=Коркут, Kose=Кёсе, Kosem=Кёсем, Kubra=Кюбра
  Kutbeddin=Кутбеддин, Lale=Лале, Latife=Латифе, Levon=Левон, Leyla=Лейла, Lutfi=Лютфи
  Mahfiruz=Махфируз, Mahidevran=Махидевран, Mahperi=Махпери, Mahtab=Махтаб, Makbule=Макбуле
  Malhun=Малхун, Mastura=Мастура, Mediha=Медиха, Mehmed=Мехмед, Mehmet=Мехмет, Melek=Мелек
  Meliha=Мелиха, Melis=Мелис, Meral=Мераль, Mert=Мерт, Merve=Мерве, Mesih=Месих, Mesud=Месуд
  Metin=Метин, Meylisah=Мейлишах, Mihri=Михри, Mihrimah=Михримах, Mihrisah=Михришах, Miklos=Миклош
  Mine=Мине, Mithat=Митхат, Muazzez=Муаззез, Mubarek=Мубарек, Müfide=Мюфиде, Muhammet=Мухаммет
  Muhtereme=Мухтереме, Muhyiddin=Мухиддин, Münire=Мюнире, Murat=Мурат, Murtaza=Муртаза
  Musahip=Мусахип, Muslihuddin=Муслихуддин, Naci=Наджи, Naciye=Наджие, Naile=Наиле, Nakiye=Накие
  Naksidil=Накшидиль, Nasreddin=Насреддин, Nasuh=Насух, Nazim=Назым, Nazime=Назиме, Nazmi=Назми
  Nazperver=Назпервер, Necdet=Недждет, Nedim=Недим, Nedret=Недрет, Nefise=Нефисе, Nene=Нене
  Nergis=Нергис, Nergissah=Нергисшах, Neriman=Нериман, Nesrin=Несрин, Nezahat=Незахат
  Nezihe=Незихе, Nigar=Нигяр, Nihal=Нихаль, Nihat=Нихат, Nilgun=Нильгюн, Nilufer=Нилюфер
  Nimet=Нимет, Nureddin=Нуреддин, Nuriye=Нурие, Ömer=Омер, Onur=Онур, Orhan=Орхан, Oruc=Оруч
  Oya=Оя, Ozan=Озан, Ozden=Озден, Ozge=Озге, Ozgur=Озгюр, Ozlem=Озлем, Panagiotis=Панайотис
  Pehlivan=Пехливан, Pelin=Пелин, Pertev=Пертев, Petros=Петрос, Pinar=Пынар, Piri=Пири
  Piyale=Пияле, Poghos=Погос, Ragip=Рагып, Rahmiye=Рахмие, Ramazan=Рамазан, Ramiz=Рамиз
  Raziye=Разие, Raziyye=Разие, Refik=Рефик, Reşat=Решат, Resid=Решид, Rifat=Рифат, Rıza=Рыза
  Rukiye=Рукие, Rukiyye=Рукие, Rumeysa=Румейса, Rustem=Рустем, Rüştü=Рюштю, Saban=Шабан
  Sabiha=Сабиха, Sacide=Саджиде, Sadreddin=Садреддин, Safiyye=Сафие, Sahin=Шахин, Sakir=Шакир
  Şakir=Шакир, Samiye=Самие, Sanavber=Санавбер, Saniye=Сание, Sarhos=Сархош, Saruca=Саруджа
  Savci=Савджи, Seda=Седа, Sefik=Шефик, Şefik=Шефик, Şefika=Шефика, Sehabeddin=Шехабеддин
  Seher=Сехер, Sehsuvar=Шехсувар, Şehsuvar=Шехсувар, Şekibe=Шекибе, Selahattin=Селахаттин
  Selin=Селин, Semiz=Семиз, Semra=Семра, Semseddin=Шемседдин, Semsiruhsar=Шемсирухсар
  Seniha=Сениха, Serafeddin=Шерафеддин, Serap=Серап, Serdar=Сердар, Seref=Шереф, Şerife=Шерифе
  Serkan=Серкан, Serpil=Серпиль, Servet=Сервет, Sevim=Севим, Şevket=Шевкет, Şevki=Шевки
  Seyfeddin=Сейфеддин, Seytan=Шейтан, Shayesteh=Шайесте, Shirin=Ширин, Sibel=Сибель, Sinem=Синем
  Sirin=Ширин, Sittisah=Ситтишах, Sivekar=Шивекяр, Siyavus=Сиявуш, Sofu=Софу, Stefanos=Стефанос
  Şükrü=Шюкрю, Sukrullah=Шюкруллах, Şüküfe=Шюкюфе, Suleyman=Сулейман, Süleyman=Сулейман, Suna=Суна
  Sunbul=Сюнбюль, Sungur=Сунгур, Sungurtekin=Сунгуртекин, Sunullah=Сунуллах, Suphi=Супхи
  Süreyya=Сюрея, Suzan=Сузан, Tacunnisa=Таджюнниса, Tahsin=Тахсин, Tevfik=Тевфик
  Theodoros=Теодорос, Timurtas=Тимурташ, Tolga=Толга, Tugba=Тугба, Tugce=Тугче, Tulay=Тюлай
  Turgut=Тургут, Turkan=Тюркан, Ugur=Угур, Ulku=Улькю, Ulviye=Ульвие, Ummugulsum=Уммугюльсум
  Umur=Умур, Umut=Умут, Vasif=Васыф, Vehbi=Вехби, Veled=Велед, Veysi=Вейси, Vildan=Вильдан
  Volkan=Волкан, Yagibasan=Ягыбасан, Yakut=Якут, Yasar=Яшар, Yasemin=Ясемин, Yavuz=Явуз
  Yigit=Йигит, Yildiz=Йылдыз, Yilmaz=Йылмаз, Yosef=Йосеф, Yuksel=Юксель, Zahide=Захиде
  Zehra=Зехра, Zekeriya=Зекерия, Zeki=Зеки, Zeyneb=Зейнеб, Ziya=Зия, Zubeyde=Зюбейде
  Zübeyde=Зюбейде, Zulfikar=Зульфикар
`);

/** Фамилии, которых нет среди имён или которые пишутся иначе. */
export const surnames = dictionary(`
  Abapus-I=Абапуши, Abdulvasi=Абдулваси, Acar=Аджар, Acemi=Аджеми, Ağaoğlu=Агаоглу, Agehi=Агехи
  Ahdari=Ахдари, Ahi=Ахи, Ahlati=Ахлати, Ahmedi=Ахмеди, Ahmedli=Ахмедли, Ahteri=Ахтери
  Akdik=Акдик, Aker=Акер, Akin=Акын, Akkaya=Аккая, Aksarayi=Аксарайи, Aksoy=Аксой, Aksu=Аксу
  Aktas=Акташ, Akyürek=Акьюрек, Albayrak=Албайрак, Altay=Алтай, Ankaravi=Анкарави
  Antalyali=Анталялы, Apaydın=Апайдын, Aqsarai=Аксараи, Arel=Арель, Artuklu=Артуклу
  Ashkenazi=Ашкенази, Aski=Ашки, Aslan=Аслан, Ataç=Атач, Atalay=Аталай, Ates=Атеш, Atufi=Атуфи
  Avci=Авджы, Ayasi=Аяси, Ayaşlı=Аяшлы, Aydini=Айдыни, Aydinli=Айдынлы, Aydın=Айдын, Aytaç=Айтач
  Baghishetsi=Багишеци, Bahsi=Бахши, Baki=Баки, Barlas=Барлас, Basiri=Басири, Basman=Басман
  Bateyi=Батейи, Bayar=Баяр, Bayburtlu=Байбуртлу, Baydar=Байдар, Bayındır=Байындыр
  Bayraktar=Байрактар, Bayram-I=Байрами, Baysal=Байсал, Bekayi=Бекайи, Benli=Бенли, Berker=Беркер
  Bey=Бей, Beyazidi=Беязиди, Bilgili=Бильгили, Bilgin=Бильгин, Birgivi=Биргиви, Bistami=Бистами
  Bitlisi=Битлиси, Biyikli=Быйыклы, Bosnevi=Босневи, Bozkurt=Бозкурт, Buhari=Бухари, Bulut=Булут
  Bursali=Бурсалы, Burusawi=Бурусави, Bushati=Бушати, Cakir=Чакыр, Çakır=Чакыр, Candarli=Чандарлы
  Catalcali=Чаталджалы, Cavli=Чавлы, Çelebi=Челеби, Celik=Челик, Çelik=Челик, Celili=Джелили
  Cemali=Джемали, Cetin=Четин, Cetinkaya=Четинкая, Ceylan=Джейлан, Ceziri=Джезири, Çınar=Чынар
  Colak=Чолак, Congi=Чонги, Corlulu=Чорлулу, Coskun=Джошкун, Dai=Даи, Danismendli=Данишмендли
  Dasini=Дасини, Dede=Деде, Dehhani=Деххани, Demir=Демир, Demirel=Демирель, Demirtasi=Демирташи
  Dertli=Дертли, Dikmen=Дикмен, Dinç=Динч, Dino=Дино, Divrigi=Дивриги, Doğan=Доган
  Dulkadirli=Дулкадирли, Duru=Дуру, Edirneli=Эдирнели, Efendi=Эфенди, Egridirli=Эгридирли
  Eldem=Эльдем, Eleftheriou=Элефтериу, Emri=Эмри, Enveri=Энвери, Erdem=Эрдем, Erel=Эрель
  Erem=Эрем, Ergin=Эргин, Ergün=Эргюн, Ersoy=Эрсой, Ertuğrul=Эртугрул, Erzincani=Эрзинджани
  Erzurumi=Эрзуруми, Esen=Эсен, Eyüboğlu=Эюбоглу, Fakiri=Факири, Fehmi=Фехми, Fevri=Феври
  Feyzi=Фейзи, Figani=Фигани, Fırat=Фырат, Frashëri=Фрашери, Fuzuli=Физули, Gazzali=Газзали
  Gelibolulu=Гелиболулу, Geredeli=Гередели, Germiyanoglu=Гермияноглу, Ghazali=Газали
  Gökmen=Гёкмен, Golemi=Големи, Gritti=Гритти, Guler=Гюлер, Güler=Гюлер, Guner=Гюнер
  Guneri=Гюнери, Güney=Гюней, Gungor=Гюнгёр, Gür=Гюр, Gurani=Гюрани, Gürsoy=Гюрсой, Guven=Гювен
  Habibi=Хабиби, Hadimi=Хадими, Hakiki=Хакики, Hakki=Хаккы, Halimi=Халими, Halveti=Халвети
  Hamshenci=Хамшенджи, Handali=Хандали, Harputi=Харпути, Haseki=Хасеки, Hayali=Хаяли
  Helaki=Хелаки, Horasani=Хорасани, Hudayi=Худайи, Ibnud-Dimaski=Ибнуд-Димашки, Ilaldi=Илалди
  İleri=Илери, İnan=Инан, Isferayini=Исферайини, Işık=Ышик, Izmiri=Измири, Izmiti=Измити
  Izniki=Изники, Izvorani=Изворани, Kabuli=Кабули, Kanijeli=Канижели, Kaplan=Каплан, Kara=Кара
  Karahisari=Карахисари, Karamani=Карамани, Karatas=Караташ, Karatheodori=Каратеодори
  Kastamonulu=Кастамонулу, Kastrioti=Кастриоти, Kaya=Кая, Kayseri=Кайсери, Kayserili=Кайсерили
  Kefevi=Кефеви, Keghi=Кеги, Kesteli=Кестели, Khatai=Хатаи, Khayali=Хаяли, Khlatetsi=Хлатеци
  Kilic=Кылыч, Kirmasti=Кирмасти, Kirsehri=Киршехри, Kılıç=Кылыч, Koc=Коч, Konevi=Коневи
  Koprulu=Кёпрюлю, Köprülü=Кёпрюлю, Korkmaz=Коркмаз, Kurt=Курт, Latifi=Латифи, Mahremi=Махреми
  Malatyali=Малатьялы, Malchi=Малхи, Manas=Манас, Marasi=Мараши, Meali=Меали, Melihi=Мелихи
  Memi=Меми, Mengucekli=Менгюджекли, Mentesevili=Ментешевили, Mesihi=Месихи, Mevlevi=Мевлеви
  Munsi=Мунши, Mustamsik=Мустамсик, Muvakkit=Муваккит, Naili=Наили, Nakhjavani=Нахджавани
  Nawi=Нави, Necati=Неджати, Nevsehirli=Невшехирли, Nigari=Нигяри, Nigdeli=Нигдели
  Nimetullah-I=Ниметуллахи, Nizami=Низами, Okan=Окан, Okday=Окдай, Oktay=Октай, Öktem=Октем
  Okyay=Окьяй, Omeri=Омери, Onar=Онар, Onat=Онат, Onay=Онай, Öngören=Онгёрен, Oral=Орал, Oran=Оран
  Orbay=Орбай, Orhon=Орхон, Osmani=Османи, Osmanoğlu=Османоглу, Özalp=Озалп, Ozansoy=Озансой
  Ozbek=Озбек, Ozcan=Озджан, Özdamar=Оздамар, Ozdemir=Оздемир, Özden=Озден, Ozer=Озер, Ozkan=Озкан
  Öztekin=Озтекин, Ozturk=Озтюрк, Öztürk=Озтюрк, Pars=Парс, Pasha=Паша, Pektaş=Пекташ
  Prizrenli=Призренли, Qaramani=Карамани, Qushji=Кушчи, Rahmi=Рахми, Ramazanoğlu=Рамазаноглу
  Revani=Ревани, Rodoslu=Родослу, Rumuzi=Румузи, Saban-I=Шабани, Sadi=Сади, Sahkulu=Шахкулу
  Saltuklu=Салтуклу, Saqizli=Сакызлы, Saraçoğlu=Сарачоглу, Saruhanli=Саруханлы
  Sebastatsi=Себастаци, Sehabi=Шехаби, Sehi=Сехи, Selaniki=Селяники, Sen=Шен, Seyhi=Шейхи
  Shadgeldi=Шадгельди, Shirvani=Ширвани, Sikkini=Сиккини, Simsek=Шимшек, Sinobi=Синоби
  Sirvani=Ширвани, Sivasi=Сиваси, Sofyali=Софиялы, Soydan=Сойдан, Sümer=Сюмер, Sururi=Сурури
  Suzi=Сузи, Talawi=Талави, Tan=Тан, Taner=Танер, Tarhan=Тархан, Taslicali=Ташлыджалы
  Tavdgiridze=Тавдгиридзе, Tek=Тек, Tekin=Текин, Tennuri=Теннури, Tetai=Тетаи, Tirsi=Тирси
  Tlkurantsi=Тлкуранци, Tokadi=Токади, Tör=Тёр, Tunuslu=Тунуслу, Turan=Туран, Turkmani=Туркмани
  Türkmen=Тюркмен, Tüzün=Тюзюн, Uchanski=Уханьский, Ülgen=Ульген, Ulubatli=Улубатлы, Ulusoy=Улусой
  Unal=Унал, Unsal=Унсал, Ural=Урал, Uskudari=Ускюдари, Uskudarli=Ускюдарлы, Ussaki=Ушшаки
  Ustajli=Устаджлы, Üstündağ=Устюндаг, Uysal=Уйсал, Uzun=Узун, Valihi=Валихи, Vankulu=Ванкулу
  Visali=Висали, Vlora=Влёра, Vusuli=Вусули, Xalvati=Халвати, Yalcin=Ялчын, Yazgan=Язган
  Yazici=Языджы, Yazıcı=Языджы, Yetkin=Йеткин, Yildirim=Йылдырым, Yörük=Йорюк, Yucel=Юджель
  Yücel=Юджель, Yurdakul=Юрдакул, Zaifi=Заифи, Zaman=Заман, Zarifi=Зарифи, Zati=Зати
  Zenevisi=Зеневиси
`);
