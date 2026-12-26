import { dictionary } from "./compose";

/**
 * Имена ЮАР и Зимбабве: зулу, коса, ндебеле, сото, тсвана, шона и африкаанс.
 *
 * Щёлкающие звуки пишутся, как в уже принятых именах: `c` и `q` — «к» («Нкубе»
 * «Кечвайо»), `x` — «кс» («Ксолани»). Придыхания не слышно: `th` — «т», `ph` —
 * «п», `tsh` — «ч»; `kh` — «кх», кроме принятого «Кумало». У шона `ts` и `tsv` —
 * «ц» и «цв»: «Цвангираи».
 * **Добавил имя этим странам — добавь русскую форму**, иначе упадёт тест.
 */
export const given = dictionary(`
  Abongile=Абонгиле, Akhona=Акхона, Amogelang=Амогеланг, Andile=Андиле, Anele=Анеле
  Aphiwe=Апиве, Aviwe=Авиве, Ayabulela=Аябулела, Ayanda=Аянда, Bafana=Бафана
  Bahlakoana=Бахлакоана, Bakithi=Бакити, Bamanye=Баманье, Bandile=Бандиле, Banele=Банеле
  Bathoen=Батоэн, Bheki=Беки, Bhekinduna=Бекиндуна, Bhekizizwe=Бекизизве, Bhekumuzi=Бекумузи
  Bokang=Боканг, Bonakele=Бонакеле, Bonga=Бонга, Bongani=Бонгани, Bongi=Бонги
  Bonginkosi=Бонгинкоси, Brendon=Брендон, Buhle=Бушле, Bulelani=Булелани, Buti=Бути
  Cetshwayo=Кечвайо, Chumani=Чумани, Dabula=Дабула, Dabulamanzi=Дабуламанзи, Dali=Дали
  Dambile=Дамбиле, Danie=Дани, Dawie=Дави, Deon=Деон, Dikgang=Дикганг, Dillon=Диллон
  Dingaan=Дингаан, Dingane=Дингане, Dingiswayo=Дингисвайо, Dinuzulu=Динузулу, Dizu=Дизу
  Dudu=Дуду, Duma=Дума, Dumile=Думиле, Dumisa=Думиса, Dumisani=Думисани, Elifasi=Элифаси
  Errol=Эррол, Faku=Факу, Fezile=Фезиле, Fihli=Фихли, Fikile=Фикиле, Francois=Франсуа
  Fumanekile=Фуманекиле, Gift=Гифт, Goodman=Гудман, Gugile=Гугиле, Gwede=Гведе, Gwigwi=Гвигви
  Hintsa=Хинца, Innocent=Инносент, Itumeleng=Итумеленг, Jabu=Джабу, Jabulani=Джабулани
  Jaco=Яко, Jafta=Яфта, Jotello=Джотелло, Kabelo=Кабело, Kagiso=Кагисо
  Kamohelo=Камохело, Katlego=Катлего, Katleho=Катлехо, Keorapetse=Кеорапеце, Kgalema=Кгалема
  Kgalemang=Кгалеманг, Kgaogelo=Кгаогело, Kgomotso=Кгомоцо, Kgotso=Кгоцо, Khabi=Кхаби
  Khabisi=Кхабиси, Khaya=Кхая, Khayalethu=Кхаялету, Khwezi=Кхвези, Kuhle=Кухле
  Kwanda=Кванда, Langa=Ланга, Langalibalele=Лангалибалеле, Lazola=Лазола, Lebogang=Лебоганг
  Lebohang=Лебоханг, Lefa=Лефа, Lehlogonolo=Лехлогоноло, Lehlohonolo=Лехлохоноло
  Lerumo=Лерумо, Leruo=Леруо, Lesedi=Леседи, Lesego=Лесего, Lesetja=Лесеча, Lesiba=Лесиба
  Letlapa=Летлапа, Lindani=Линдани, Lindile=Линдиле, Lindokuhle=Линдокухле, Litha=Лита
  Lizo=Лизо, Lobengula=Лобенгула, Lonwabo=Лонвабо, Loyiso=Лойисо, Lubabalo=Лубабало
  Lucky=Лаки, Lukhanyo=Лукханьо, Lulama=Лулама, Lundi=Лунди, Lungile=Лунгиле
  Lungisile=Лунгисиле, Luthando=Лутандо, Luvuyo=Лувуйо, Luxolo=Луксоло, Luyanda=Луянда
  Lwazi=Лвази, Madala=Мадала, Madi=Мади, Madzikane=Мадзикане, Mafika=Мафика
  Mahlathini=Махлатини, Makana=Макана, Makaya=Макая, Makgatho=Макгато, Makhenkesi=Макхенкеси
  Malusi=Малуси, Mampuru=Мампуру, Mandisi=Мандиси, Mandla=Мандла, Mandlenkosi=Мандленкоси
  Mangosuthu=Мангосуту, Manqoba=Манкоба, Mapetla=Мапетла, Maqoma=Макома, Masilo=Масило
  Masoja=Масоджа, Mathole=Матоле, Mawewe=Мавеве, Mazisi=Мазиси, Mbandzeni=Мбандзени
  Mbongeleni=Мбонгелени, Mbongeni=Мбонгени, Mbulelo=Мбулело, Mbuyisa=Мбуйиса
  Mbuyiseli=Мбуйисели, Mcebisi=Мкебиси, Mduduzi=Мдудузи, Melusi=Мелуси, Menzi=Мензи
  Mfundo=Мфундо, Mfuniselwa=Мфуниселва, Mgqibelo=Мгкибело, Mhlangabezi=Мхлангабези
  Mhlobo=Мхлобо, Mihlali=Михлали, Mkhuseli=Мкхусели, Mlangeni=Млангени, Mluleki=Млулеки
  Mlungisi=Млунгиси, Mnqobi=Мнкоби, Mnyamezeli=Мньямезели, Modikwe=Модикве, Moeletsi=Моэлеци
  Mogale=Могале, Mogoeng=Могоенг, Mohau=Мохау, Molefi=Молефи, Monde=Монде, Mondli=Мондли
  Mongezi=Монгези, Morne=Морне, Mosa=Моса, Mosebenzi=Мосебензи, Moshoeshoe=Мошвешве
  Mosiuoa=Мосиуоа, Mosoeu=Мосоэу, Motlatsi=Мотлаци, Motswaledi=Моцваледи, Mpho=Мпо
  Mpilo=Мпило, Mpisani=Мписани, Mpumelelo=Мпумелело, Msizi=Мсизи, Mswati=Мсвати
  Mthokozisi=Мтокозиси, Mthuli=Мтули, Mthuthuzeli=Мтутузели, Muntu=Мунту, Mxolisi=Мксолиси
  Mzameni=Мзамени, Mzi=Мзи, Mzila=Мзила, Mzilikazi=Мзиликази, Mzimkhulu=Мзимкхулу
  Mzwakhe=Мзвакхе, Mzwandile=Мзвандиле, Mzwandle=Мзвандле, Mzwanele=Мзванеле, Nathi=Нати
  Ndaba=Ндаба, Nduduzo=Ндудузо, Ndumiso=Ндумисо, Neo=Нео, Ngconde=Нгконде, Ngoako=Нгоако
  Ngwane=Нгване, Nhlanhla=Нхланхла, Njabulo=Нджабуло, Njongonkulu=Нджонгонкулу, Nkosi=Нкоси
  Nkosikhona=Нкосикхона, Nkosinathi=Нкосинати, Nkosingiphile=Нкосингипиле
  Nkululeko=Нкулулеко, Nkululo=Нкулуло, Nqaba=Нкаба, Ntando=Нтандо, Nthato=Нтато
  Ntobeko=Нтобеко, Ntokozo=Нтокозо, Ntongela=Нтонгела, Ntshingwayo=Нчингвайо
  Ntuthuko=Нтутуко, Odwa=Одва, Onke=Онке, Otsile=Оциле, Oupa=Оупа, Paballo=Пабалло
  Pallo=Палло, Paseka=Пасэка, Phakamani=Пакамани, Phaswane=Пасване, Phesheya=Пешейя
  Phumlani=Пумлани, Phumulo=Пумуло, Pitika=Питика, Pitso=Пицо, Pius=Пиус, Potlako=Потлако
  Pule=Пуле, Rapulana=Рапулана, Refiloe=Рефилве, Rorisang=Рорисанг, Ruan=Руан, Ryno=Райно
  Sabelo=Сабело, Sakhile=Сакхиле, Samkelo=Самкело, Sandile=Сандиле, Sanele=Санеле
  Sbusiso=Сбусисо, Sechaba=Сечаба, Sefako=Сефако, Sekgoma=Секгома, Sello=Селло
  Senyaka=Сеньяка, Senzo=Сензо, Seputla=Сепутла, Sfiso=Сфисо, Shaka=Чака, Siboniso=Сибонисо
  Sibusiso=Сибусисо, Sicelo=Сикело, Sidumo=Сидумо, Sifiso=Сифисо, Sihle=Сихле
  Simphiwe=Симпиве, Sinethemba=Синетемба, Siphamandla=Сипамандла, Siphelele=Сипелеле
  Siphesihle=Сипесихле, Siphiwe=Сипиве, Sipho=Сипо, Sisa=Сисса, Sithembele=Ситембеле
  Siviwe=Сививе, Sivuyile=Сивуйиле, Siya=Сия, Siyabonga=Сиябонга, Siyabulela=Сиябулела
  Siyanda=Сиянда, Sizakele=Сизакеле, Sizwe=Сизве, Smangaliso=Смангалисо, Sobhuza=Собуза
  Sonwabo=Сонвабо, Soshangane=Сошангане, Sphephelo=Спепело, Stephanus=Стефанус
  Sthembiso=Стембисо, Syd=Сид, Tebogo=Тебого, Teboho=Тебохо, Thabang=Табанг, Thabani=Табани
  Thabiso=Табисо, Thabo=Табо, Thami=Тами, Thamsanqa=Тамсанка, Thando=Тандо
  Thandolwethu=Тандолвету, Thapelo=Тапело, Thato=Тато, Thebe=Тхебе, Themba=Темба
  Thembekile=Тембекиле, Thembile=Тембиле, Thembinkosi=Тембинкоси, Thibedi=Тибеди
  Thokozani=Токозани, Thozamile=Тозамиле, Thulani=Тулани, Thuso=Тусо, Tiaan=Тиан, Tiyo=Тийо
  Tlokwe=Тлокве, Tlou=Тлоу, Tsepo=Цепо, Tshamano=Чамано, Tshepang=Чепанг, Tshepo=Чепо
  Tshilidzi=Чилидзи, Tsietsi=Циеци, Tumelo=Тумело, Tumi=Туми, Velaphi=Велапи, Vukile=Вукиле
  Vusamazulu=Вусамазулу, Vusi=Вуси, Vusumuzi=Вусумузи, Vuyani=Вуяни, Vuyile=Вуйиле
  Vuyisile=Вуйисиле, Vuyo=Вуйо, Wandile=Вандиле, Wandisile=Вандисиле, Welcome=Уэлком
  Wiseman=Уайзман, Xolani=Ксолани, Xolelo=Ксолело, Xolile=Ксолиле, Yamkela=Ямкела
  Yanga=Янга, Zakhele=Закхеле, Zama=Зама, Zamani=Замани, Zamuxolo=Замуксоло
  Zithulele=Зитулеле, Zola=Зола, Zolani=Золани, Zolile=Золиле, Zwangendaba=Звангендаба
  Zwelakhe=Звелакхе, Zwelethu=Звелету, Zweli=Звели, Zwelinzima=Звелинзима
  Armand=Арман, Etienne=Этьен

  Anathi=Анати, Angelique=Анжелика, Ayakha=Аякха, Babalwa=Бабалва, Baleka=Балека
  Bathabile=Батабиле, Beauty=Бьюти, Boitumelo=Бойтумело, Bongeka=Бонгека, Bongiwe=Бонгиве
  Busi=Буси, Busisiwe=Бусисиве, Buyelwa=Буйелва, Buyisiwe=Буйисиве, Carina=Карина
  Chanelle=Шанель, Charlize=Шарлиз, Charne=Шарне, Chumisa=Чумиса, Danelle=Данель
  Dikeledi=Дикеледи, Dineo=Динео, Dipuo=Дипуо, Duduzile=Дудузиле, Dumisile=Думисиле
  Esme=Эсме, Fatima=Фатима, Fezeka=Фезека, Freda=Фреда, Futhi=Фути, Gabisile=Габисиле
  Gagoangwe=Гагоангве, Gcina=Гкина, Gcinile=Гкиниле, Gertrud=Гертруда, Glenda=Гленда
  Gontse=Гонце, Gugu=Гугу, Gwendoline=Гвендолин, Hlengiwe=Хленгиве, Ipeleng=Ипеленг
  Jabulile=Джабулиле, Kamo=Камо, Kamogelo=Камогело, Karabo=Карабо, Keletso=Келецо
  Kgaugelo=Кгаугело, Khanyi=Кханьи, Khanyisile=Кханьисиле, Khensani=Кхенсани, Lebo=Лебо
  Leleti=Лелети, Lerato=Лерато, Lethabo=Летабо, Liezel=Лизель, Lindeka=Линдека
  Lindiwe=Линдиве, Londeka=Лондека, Lungi=Лунги, Lusanda=Лусанда, Madipoane=Мадипоане
  Madosini=Мадосини, Mahlatsi=Махлаци, Mahube=Махубе, Makaziwe=Маказиве, Makho=Макхо
  Makhosazana=Макхосазана, Makhosi=Макхоси, Makoma=Макома, Mamokgethi=Мамокгети
  Mamphela=Мампела, Mandisa=Мандиса, Manto=Манто, Mantsheng=Манченг, Mapaseka=Мапасека
  Mariette=Мариетта, Maselekwane=Маселекване, Matshepo=Мачепо, Mawa=Мава, Mbali=Мбали
  Mmabatho=Ммабато, Mogau=Могау, Mokgadi=Мокгади, Moloko=Мулоко, Mpumi=Мпуми, Naledi=Наледи
  Nambitha=Намбита, Nandi=Нанди, Nandipha=Нандипа, Ncumisa=Нкумиса, Ndileka=Ндилека
  Nkhensani=Нкхенсани, Nobuhle=Нобухле, Nokukhanya=Нокукханья, Nokutela=Нокутела
  Nokuthula=Нокутула, Nokuzola=Нокузола, Nokwanda=Нокванда, Nolitha=Нолита
  Noloyiso=Нолойисо, Nolwazi=Нолвази, Nomalizo=Номализо, Nomalungelo=Номалунгело
  Nomantu=Номанту, Nomathemba=Номатемба, Nomatyala=Номатьяла, Nombulelo=Номбулело
  Nomcebo=Номкебо, Nomhle=Номхле, Nomkhitha=Номкхита, Nompilo=Номпило
  Nompumelelo=Номпумелело, Nomsa=Номса, Nomusa=Номуса, Nomvula=Номвула, Nomvuzo=Номвузо
  Nonceba=Нонкеба, Nongqawuse=Нонгкавусе, Nonkosi=Нонкоси, Nonkululeko=Нонкулулеко
  Nontobeko=Нонтобеко, Nosimo=Носимо, Nosipho=Носипо, Nosiviwe=Носививе, Nosizwe=Носизве
  Nothando=Нотандо, Noxolo=Ноксоло, Nozibele=Нозибеле, Nozipho=Нозипо, Nozizwe=Нозизве
  Nozuko=Нозуко, Nqobile=Нкобиле, Ntebogang=Нтебоганг, Nthabiseng=Нтабисенг, Nthati=Нтати
  Ntombazana=Нтомбазана, Ntombephi=Нтомбепи, Ntombezanele=Нтомбезанеле, Ntombi=Нтомби
  Ntombikayise=Нтомбикайисе, Ntsiki=Нцики, Nukwase=Нуквасе, Nwabisa=Нвабиса
  Ongeziwe=Онгезиве, Oratile=Оратиле, Palesa=Палеса, Phindile=Пиндиле, Phindiwe=Пиндиве
  Phumeza=Пумеза, Phumla=Пумла, Phumzile=Пумзиле, Phuti=Пхути, Precious=Прешес, Pumeza=Пумеза
  Pumla=Пумла, Pumza=Пумза, Puseletso=Пуселецо, Qedani=Кедани, Refilwe=Рефилве
  Rethabile=Ретабиле, Seipati=Сейпати, Sencabaphi=Сенкабапи, Sibongile=Сибонгиле
  Sibulele=Сибулеле, Silindile=Силиндиле, Sindi=Синди, Sindisiwe=Синдисиве, Sindiwe=Синдиве
  Sisi=Сисси, Sivenathi=Сивенати, Sizophila=Сизопила, Slindile=Слиндиле, Tandi=Танди
  Taryn=Тарин, Thandeka=Тандека, Thandi=Танди, Thembeni=Тембени, Thembi=Темби
  Thenjiwe=Тендживе, Thizwilondi=Тизвилонди, Thoko=Токо, Thokozile=Токозиле, Thuli=Тули
  Thulisile=Тулисиле, Tokozile=Токозиле, Tongotongo=Тонготонго, Tsakane=Цакане
  Tsakani=Цакани, Tshepiso=Чеписо, Tshiwela=Чивела, Tsholofelo=Чолофело, Unathi=Унати
  Velile=Велиле, Vuyokazi=Вуйокази, Winnie=Винни, Xoliswa=Ксолисва, Zandile=Зандиле
  Zanele=Занеле, Zenande=Зенанде, Zenani=Зенани, Zethu=Зету, Zikhona=Зикхона
  Zimkhitha=Зимкхита, Zindzi=Зиндзи, Zinhle=Зинхле, Zodwa=Зодва, Zoliswa=Золисва
  Zondeni=Зондени, Zonke=Зонке, Zukisa=Зукиса

  Admire=Адмайр, Alois=Алоис, Anesu=Анесу, Arigoma=Аригома, Barankinya=Баранкинья
  Batsirai=Бацираи, Bekezela=Бекезела, Bekithemba=Бекитемба, Benjani=Бенджани
  Blessed=Блессед, Blessing=Блессинг, Brighton=Брайтон, Callisto=Каллисто, Cephas=Сефас
  Chamu=Чаму, Chamunorwa=Чамунорва, Chengetayi=Ченгетайи, Chenhanho=Ченханьо
  Chenjerai=Ченджераи, Chirikure=Чирикуре, Dambudzo=Дамбудзо, Danisa=Даниса, Desire=Дезайр
  Dickson=Диксон, Dingumuzi=Дингумузи, Dudzai=Дудзаи, Dumiso=Думисо, Dzikamai=Дзикамаи
  Edzai=Эдзаи, Erick=Эрик, Fanizani=Фанизани, Farai=Фараи, Fortune=Форчун, Fungai=Фунгаи
  Garikai=Гарикаи, Garikayi=Гарикайи, Godwill=Годвилл, Gwinyai=Гвиньяи, Happyton=Хэппитон
  Hopewell=Хоупвелл, Itai=Итаи, Jabulisa=Джабулиса, Kasirayi=Касирайи, Kazembe=Казембе
  Kembo=Кембо, Khama=Кхама, Knowledge=Ноуледж, Kudakwashe=Кудакваше, Kudzai=Кудзаи
  Kudzanai=Кудзанаи, Kumberai=Кумбераи, Kumbirai=Кумбираи, Kumbulani=Кумбулани
  Kundai=Кундаи, Kurai=Кураи, Learnmore=Лернмор, Lindela=Линдела, Lovemore=Лавмор
  Makanakaishe=Маканакаише, Masimba=Масимба, Masimbaashe=Масимбааше, Masotsha=Масоча
  Mehluli=Мехлули, Mkhululi=Мкхулули, Mkhuphali=Мкхупали, Mthulisi=Мтулиси, Mudiwa=Мудива
  Munacho=Муначо, Munashe=Мунаше, Munyaradzi=Муньярадзи, Murape=Мурапе, Murisi=Муриси
  Musaemura=Мусаэмура, Musawengosi=Мусавенгоси, Musekiwa=Мусекива, Mutumwa=Мутумва
  Natsai=Нацаи, Ndabaningi=Ндабанинги, Ndabazinhle=Ндабазинхле, Ndabenkulu=Ндабенкулу
  Ngoni=Нгони, Ngonidzashe=Нгонидзаше, Nkosana=Нкосана, Nkosilathi=Нкосилати
  Nkulumo=Нкулумо, Nqobizitha=Нкобизита, Nyasha=Ньяша, Panashe=Панаше, Paradzai=Парадзаи
  Paramu=Параму, Pardon=Пардон, Pathisa=Патиса, Pfungwa=Пфунгва, Phelekezela=Пелекезела
  Phinda=Пинда, Pieter=Питер, Praise=Прейз, Prince=Принс, Prosper=Проспер, Ropafadzo=Ропафадзо
  Rugare=Ругаре, Shandukai=Шандукаи, Sheunopa=Шеунопа, Shingirai=Шингираи, Shoniwa=Шонива
  Sifelani=Сифелани, Sijabuliso=Сиджабулисо, Simba=Симба, Simbarashe=Симбараше
  Simukai=Симукаи, Sindiso=Синдисо, Sithembile=Ситембиле, Sobusa=Собуса, Strive=Страйв
  Tadisa=Тадиса, Tadiwa=Тадива, Tafadzwa=Тафадзва, Tafadzwanashe=Тафадзванаше
  Tafara=Тафара, Tafirenyika=Тафиреньика, Tafunga=Тафунга, Taguma=Тагума, Takesure=Тейкшур
  Takudzaishe=Такудзаише, Takudzwa=Такудзва, Takunda=Такунда, Takura=Такура, Tanaka=Танака
  Tanonoka=Танонока, Taonga=Таонга, Tapfuma=Тапфума, Tapfumaneyi=Тапфуманейи
  Tapiwa=Тапива, Tapiwanashe=Тапиванаше, Tapuwa=Тапува, Tare=Таре, Tarisai=Тарисаи
  Tashinga=Ташинга, Tatenda=Татенда, Taurai=Таураи, Tavaziva=Тавазива, Tavonga=Тавонга
  Tawanda=Таванда, Tendai=Тендаи, Tendekai=Тендекаи, Thandolwenkosi=Тандолвенкоси
  Tichafa=Тичафа, Tichaona=Тичаона, Tinashe=Тинаше, Tinaye=Тинайе, Tino=Тино, Tinoda=Тинода
  Tinotenda=Тинотенда, Tizirai=Тизираи, Tobaiwa=Тобайва, Tonderai=Тондераи, Tongai=Тонгаи
  Tongayi=Тонгайи, Tongoona=Тонгуна, Vimbayi=Вимбайи, Wellington=Веллингтон
  Welshman=Уэлшман, Wirimai=Виримаи, Wisdom=Уиздом, Zororo=Зороро, Zvenyika=Звеньика

  Akudzwe=Акудзве, Aminatta=Аминатта, Anisha=Аниша, Ann-Mary=Энн-Мэри, Arikana=Арикана
  Auxillia=Ауксиллия, Avenesu=Авенесу, Aviva=Авива, Bongai=Бонгаи, Brandina=Брандина
  Bulelwa=Булелва, Busisekile=Бусисекиле, Charmaine=Шармейн, Chelsy=Челси, Chiamaka=Чиамака
  Chido=Чидо, Chiedza=Чиедза, Chipo=Чипо, Chiwoniso=Чивонисо, Danai=Данаи, Divine=Дивайн
  Donata=Доната, Elana=Элана, Erina=Эрина, Everjoice=Эверджойс, Fadzai=Фадзаи
  Fadzayi=Фадзайи, Fortunate=Форчунейт, Getrude=Гертруда, Gugulethu=Гугулету, Gwynne=Гвинн
  Happiness=Хэппинесс, Hazvinei=Хазвиней, Idah=Ида, Jayde=Джейд, Jekesai=Джекесаи
  Jestina=Джестина, Kudzwaishe=Кудзваише, Loice=Лойс, Makanaka=Маканака, Margret=Маргрет
  Marjory=Марджори, Marry=Мэри, Mavis=Мэвис, Minenhle=Миненхле, Namatai=Наматаи
  Netsai=Нецаи, Nobukhosi=Нобукхоси, Nomagugu=Номагугу, Nomatter=Номаттер, Nomvelo=Номвело
  Nonhlanhla=Нонхланхла, Nontsikelelo=Нонцикелело, Novuyo=Новуйо, Nyaradzo=Ньярадзо
  Nyengeterai=Ньенгетераи, Oppah=Оппа, Rejoice=Реджойс, Ropa=Ропа, Rudo=Рудо
  Rujeko=Руджеко, Rukudzo=Рукудзо, Rumbi=Румби, Runyararo=Руньяраро, Rutendo=Рутендо
  Ruvarashe=Рувараше, Ruvimbo=Рувимбо, Samkelisiwe=Самкелисиве, Samukeliso=Самукелисо
  Sekai=Секаи, Shamiso=Шамисо, Shingisai=Шингисаи, Shungudzo=Шунгудзо, Sibonisiwe=Сибонисиве
  Sinikiwe=Синикиве, Sithabile=Ситабиле, Sithembiso=Ситембисо, Sukoluhle=Суколухле
  Tadiwanashe=Тадиванаше, Talent=Талент, Tanatsei=Танацей, Tanyaradzwa=Таньярадзва
  Tariro=Тариро, Thabisile=Табисиле, Tinaishe=Тинаише, Tinodiwanashe=Тинодиванаше
  Tinopona=Тинопона, Tsitsi=Цици, Vhenekai=Венекаи, Vimbai=Вимбаи, Yeukai=Йеукаи
`);

/** Только то, чего нет среди личных имён или что фамилией пишется иначе. */
export const surnames = dictionary(`
  Abrahams=Абрахамс, Baloyi=Балойи, Bam=Бам, Bapela=Бапела, Barnard=Барнард, Basson=Бассон
  Bhengu=Бенгу, Bilankulu=Биланкулу, Bird=Бёрд, Biyela=Бийела, Boikanyo=Бойканьо
  Bolus=Болус, Booi=Боой, Botha=Бота, Buthelezi=Бутелези, Cele=Келе, Cesane=Кесане
  Chabangu=Чабангу, Chauke=Чауке, Chikane=Чикане, Cloete=Клуте, Coetzee=Кутзее
  Dandala=Дандала, Davids=Дэвидс, De Wet=Де Вет, Dhlomo=Дломо, Diale=Диале, Dikgale=Дикгале
  Dladla=Дладла, Dlamini=Дламини, Dlomo=Дломо, Dreyer=Дрейер, Dunell=Даннелл, Dyani=Дьяни
  Dyantyi=Дьянти, Erasmus=Эразмус, Fairbridge=Фэрбридж, Fourie=Фури, Gcaba=Гкаба
  Grobler=Гроблер, Gumede=Гумеде, Gwala=Гвала, Hahn=Хан, Hendricks=Хендрикс
  Hlatshwayo=Хлачвайо, Hlongwane=Хлонгване, Hofmeyr=Хофмейр, Huntly=Хантли, Hutton=Хаттон
  Jabavu=Джабаву, Joubert=Жубер, Kekana=Кекана, Khanyile=Кханьиле, Khoza=Кхоза
  Khumalo=Кумало, Khuzwayo=Кхузвайо, Kock=Кок, Krige=Криге, Kruger=Крюгер, Kumalo=Кумало
  Kunene=Кунене, Le Roux=Ле Ру, Ledwaba=Ледваба, Louw=Лоу, Luthuli=Лутули, Mabalane=Мабалане
  Mabena=Мабена, Mabusela=Мабусела, Mabuza=Мабуза, Mahlangu=Махлангу, Majola=Маджола
  Majozi=Маджози, Makhanya=Макханья, Makhoba=Макхоба, Makhubela=Макхубела, Maku=Маку
  Malan=Малан, Malherbe=Малерб, Mali=Мали, Malinga=Малинга, Mandela=Мандела
  Maphumulo=Мапумуло, Maponyane=Мапоньяне, Marais=Маре, Mare=Маре, Marivate=Маривате
  Maseko=Масеко, Masemola=Масемола, Mashaba=Машаба, Mashego=Машего, Mashigo=Машиго
  Mashinini=Машинини, Masilela=Масилела, Masondo=Масондо, Masuku=Масуку, Matanzima=Матанзима
  Matshikiza=Мачикиза, Mazibuko=Мазибуко, Mbatha=Мбата, Mbeki=Мбеки, Mbele=Мбеле
  Mchunu=Мчуну, Mhlongo=Мхлонго, Mkhabela=Мкхабела, Mkhari=Мкхари, Mkhize=Мкхизе
  Mkhwanazi=Мкхванази, Mndaweni=Мндавени, Mnguni=Мнгуни, Mnisi=Мниси, Mnyaka=Мньяка
  Modiba=Модиба, Modise=Модисе, Modiselle=Модиселле, Modjadji=Моджаджи, Moeketsi=Моэкеци
  Mofokeng=Мофокенг, Mohale=Мохале, Mokoena=Мокоена, Mokoka=Мокока, Mokwena=Моквена
  Molebatsi=Молебаци, Molefe=Молефе, Molepo=Молепо, Moloi=Молой, Moloto=Молото
  Morake=Мораке, Motau=Мотау, Motaung=Мотаунг, Motsepe=Моцепе, Mpisane=Мписане
  Mthembu=Мтембу, Mthethwa=Мтетва, Mthiyane=Мтияне, Mtshali=Мчали, Mtsweni=Мцвени
  Mulaudzi=Мулаудзи, Mvimbi=Мвимби, Mzamane=Мзамане, Naude=Науде, Ndebele=Ндебеле
  Ndlovu=Ндлову, Ngcobo=Нгкобо, Ngema=Нгема, Ngidi=Нгиди, Ngobeni=Нгобени, Ngoepe=Нгоепе
  Ngoma=Нгома, Ngubane=Нгубане, Ngwenya=Нгвенья, Nhlapo=Нхлапо, Ntombela=Нтомбела
  Ntshangase=Нчангасе, Ntuli=Нтули, Nxumalo=Нксумало, Nzimande=Нзиманде, Nzuza=Нзуза
  Petersen=Петерсен, Phiri=Пири, Pienaar=Пинар, Potgieter=Потгитер, Pretorius=Преториус
  Prinsloo=Принслу, Radebe=Радебе, Ramabulana=Рамабулана, Reitz=Рейц, Resha=Реша
  Scholtz=Шольц, Schreiner=Шрейнер, Shabalala=Шабалала, Shabangu=Шабангу, Shezi=Шези
  Shongwe=Шонгве, Shope=Шопе, Sibande=Сибанде, Sibeko=Сибеко, Sibisi=Сибиси, Sibiya=Сибия
  Sigcau=Сигкау, Simelane=Симелане, Sishi=Сиши, Sisulu=Сисулу, Sithole=Ситоле
  Skosana=Скосана, Soga=Сога, Steyn=Стейн, Swanepoel=Сванепул, Tambo=Тамбо, Thabethe=Табете
  Theron=Терон, Thwala=Твала, Tshabalala=Чабалала, Tutu=Туту, Twala=Твала, Venter=Вентер
  Versfeld=Версфелд, Vilakazi=Вилакази, Viljoen=Фильюн, Witbooi=Витбой, Xulu=Ксулу
  Yende=Йенде, Zikode=Зикоде, Zondi=Зонди, Zondo=Зондо, Zulu=Зулу, Zuma=Зума, Zungu=Зунгу
  Zwane=Зване, du Plessis=дю Плесси, van Wyk=ван Вейк, van der Merwe=ван дер Мерве
  van der Westhuizen=ван дер Вестхёйзен

  Banda=Банда, Bhasera=Басера, Biti=Бити, Bonjisi=Бонджиси, Bvekerwa=Бвекерва
  Chakaipa=Чакаипа, Charamba=Чарамба, Chari=Чари, Chavunduka=Чавундука, Chetsanga=Чецанга
  Chibhabha=Чибаба, Chidyausiku=Чидьяусику, Chidzambwa=Чидзамбва, Chidzero=Чидзеро
  Chigudu=Чигуду, Chigwedere=Чигведере, Chihota=Чихота, Chihuri=Чихури, Chikomba=Чикомба
  Chikowero=Чиковеро, Chikwamba=Чиквамба, Chimombe=Чимомбе, Chimutengwende=Чимутенгвенде
  Chinamano=Чинамано, Chinamasa=Чинамаса, Chinodya=Чинодья, Chinyemba=Чиньемба
  Chirau=Чирау, Chitepo=Читепо, Chitsinde=Чицинде, Chiwenga=Чивенга, Chiweshe=Чивеше
  Chiwunga=Чивунга, Chiyangwa=Чиянгва, Chombo=Чомбо, Choto=Чотто, Colahan=Колахан
  Coventry=Ковентри, Crocker=Крокер, Dabengwa=Дабенгва, Dangarembga=Дангарембга
  Dongo=Донго, Dube=Дубе, Garwe=Гарве, Gezi=Гези, Gono=Гоно, Gumbo=Гумбо, Gwaze=Гвазе
  Hatendi=Хатенди, Hewlett=Хьюлетт, Hondo=Хондо, Hove=Хове, Huchu=Хучу, Hunzvi=Хунзви
  Jaure=Джауре, Jongwe=Джонгве, Kangai=Кангаи, Kasukuwere=Касукувере, Kativhu=Кативу
  Katiyo=Катийо, Katsande=Кацанде, Leach=Лич, Lock=Лок, Lunga=Лунга, Madhuku=Мадуку
  Madondo=Мадондо, Mahachi=Махачи, Mahere=Махере, Majabvi=Маджабви, Makamba=Макамба
  Makombe=Макомбе, Makoni=Макони, Makore=Макоре, Makusha=Макуша, Mambo=Мамбо
  Mandizha=Мандижа, Mangwana=Мангвана, Manyika=Маньика, Mapfumo=Мапфумо, Maphosa=Мапоса
  Maraire=Марайре, Marechera=Маречера, Marillier=Марилье, Masakadza=Масакадза, Masaya=Масая
  Mashingaidze=Машингаидзе, Masiyiwa=Масийива, Matambanadzo=Матамбанадзо
  Matemera=Матемера, Matsanura=Мацанура, Mavunga=Мавунга, McKillop=Маккиллоп, Mercer=Мерсер
  Mhlanga=Мхланга, Mlambo=Мламбо, Mlilo=Млило, Mlotshwa=Млочва, Mnangagwa=Мнангагва
  Mombeshora=Момбешора, Moyo=Мойо, Mpofu=Мпофу, Msika=Мсика, Mteki=Мтеки, Mtukudzi=Мтукудзи
  Muchinguri=Мучингури, Mudariki=Мударики, Mudenda=Муденда, Mugabe=Мугабе, Mugeyi=Мугейи
  Mujuru=Муджуру, Mukomberanwa=Мукомберанва, Mumbengegwi=Мумбенгегви, Mungoshi=Мунгоши
  Mupariwa=Мупарива, Musarurwa=Мусарурва, Muskwe=Мускве, Mutasa=Мутаса, Mutsvangwa=Муцвангва
  Mutumbami=Мутумбами, Mutyambizi=Мутьямбизи, Muzarabani=Музарабани, Muzenda=Музенда
  Ncube=Нкубе, Ndandarika=Ндандарика, Ndhlovu=Ндлову, Ndiraya=Ндирая, Ndiweni=Ндивени
  Ndoro=Ндоро, Nkala=Нкала, Nkomo=Нкомо, Nyandoro=Ньяндоро, Nyanhongo=Ньянхонго
  Nyathi=Ньяти, Nyoni=Ньони, Parirenyatwa=Париреньятва, Plunket=Планкет
  Rennie=Ренни, Rusere=Русере, Rusike=Русике, Rwodzi=Рводзи, Sanyatwe=Саньятве
  Shamuyarira=Шамуярира, Shenje=Шендже, Shereni=Шерени, Shumba=Шумба, Sibanda=Сибанда
  Soko=Соко, Strang=Странг, Takaendesa=Такаэндеса, Takawira=Такавира, Tembo=Тембо
  Terblanche=Терблан, Tshuma=Тшума, Tsvangirai=Цвангираи, Verma=Верма, Waller=Уоллер
  Wolhuter=Волхутер, Zhuwao=Жувао, Zvasiya=Звасия
`);
