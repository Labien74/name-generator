import { dictionary } from "./compose";

/** Албания по звучанию: «Гьергь Кастриоти», «Скендер», «Ходжа». */
export const given = dictionary(`
  Abdullah=Абдулла, Abdyl=Абдюль, Abedin=Абедин, Adem=Адем, Adrian=Адриан, Agim=Агим
  Ahmet=Ахмет, Ajdin=Айдин, Alban=Албан, Albert=Альберт, Albi=Альби, Aldo=Альдо
  Aleksi=Алекси, Alessio=Алессио, Alfred=Альфред, Ali=Али, Alteo=Альтео, Altin=Алтин
  Amar=Амар, Amir=Амир, Anastas=Анастас, Andi=Анди, Andrea=Андреа, Anton=Антон, Aqif=Акиф
  Arben=Арбен, Arbër=Арбер, Ardian=Ардиан, Ardit=Ардит, Arianit=Арианит, Arjan=Арьян
  Arlind=Арлинд, Armando=Армандо, Aron=Арон, Arsen=Арсен, Artan=Артан, Artur=Артур
  Atanas=Атанас, Avni=Авни, Azem=Азем, Aziz=Азиз, Bajram=Байрам, Ballaban=Балабан
  Balsha=Балша, Bashkim=Башким, Bekim=Беким, Bernardin=Бернардин, Besmir=Бесмир
  Besnik=Бесник, Branai=Бранай, Bruno=Бруно, Bujar=Буяр, Daniel=Даниэль, Dashnor=Дашнор
  Denis=Денис, Depe=Депе, Dervish=Дервиш, Dhimiter=Димитер, Dhimitër=Димитер, Dion=Дион
  Donald=Дональд, Dorian=Дориан, Drilon=Дрилон, Edmond=Эдмонд, Ekrem=Экрем, Elis=Элис
  Elton=Элтон, Elvis=Элвис, Emiljano=Эмильяно, Endri=Эндри, Enea=Энеа, Enver=Энвер
  Erald=Эральд, Ergys=Эргюс, Erion=Эрион, Erjon=Эрьон, Ermal=Эрмаль, Ermir=Эрмир
  Ervin=Эрвин, Evangelos=Эвангелос, Fabio=Фабио, Fatjon=Фатьон, Fatmir=Фатмир
  Fatos=Фатос, Ferdinand=Фердинанд, Filip=Филип, Florian=Флориан, Frang=Франг
  Friedrich=Фридрих, Fuat=Фуат, Gazmend=Газменд, Genc=Генц, Gëzim=Гезим, Gjergj=Гьергь
  Gjin=Гьин, Gjon=Гьон, Hajredin=Хайредин, Hamza=Хамза, Hasan=Хасан, Haxhi=Хаджи
  Hysni=Хюсни, Ibrahim=Ибрахим, Ilir=Илир, Ioannis=Иоаннис, Ismail=Исмаил, Jani=Яни
  Joel=Йоэль, Julian=Юлиан, Jurgen=Юрген, Kadri=Кадри, Karl=Карл, Kastriot=Кастриот
  Klevis=Клевис, Klodian=Клодиан, Koço=Кочо, Koja=Койя, Kolë=Коле
  Konstantinos=Константинос, Kostandin=Костандин, Kristi=Кристи, Kristian=Кристиан
  Kristo=Кристо, Kujtim=Куйтим, Kurt=Курт, Kushtrim=Куштрим, Lekë=Лека, Luan=Луан
  Luigj=Луидж, Luis=Луис, Luka=Лука, Mahmud=Махмуд, Malik=Малик, Marin=Марин, Mario=Марио
  Mark=Марк, Marsel=Марсель, Mateo=Матео, Mehmet=Мехмет, Mërgim=Мергим, Mihal=Михаль
  Milto=Мильто, Moisi=Моиси, Muhamet=Мухамет, Muharrem=Мухаррем, Muriq=Мурик, Musa=Муса
  Mustafa=Мустафа, Naim=Наим, Ndoc=Ндоц, Nexhat=Неджат, Niketa=Никета, Nikolle=Николе
  Nikollë=Николе, Noel=Ноэль, Omer=Омер, Pal=Паль, Pandeli=Пандели, Petrit=Петрит
  Petro=Петро, Pirro=Пирро, Pjeter=Пьетер, Pjetër=Пьетер, Qazim=Кязим, Qemal=Кемаль
  Ramiz=Рамиз, Redi=Реди, Renato=Ренато, Rexhep=Реджеп, Rigels=Ригельс, Riza=Риза
  Roan=Роан, Robert=Роберт, Roel=Роэль, Saimir=Саймир, Salih=Салих, Sami=Сами
  Samir=Самир, Shefqet=Шефкет, Shpëtim=Шпетим, Shyqyri=Шюкюри, Simon=Симон
  Skënder=Скендер, Skurra=Скурра, Sokol=Сокол, Sotir=Сотир, Spiro=Спиро, Stavro=Ставро
  Sulejman=Сулейман, Tanush=Тануш, Taulant=Таулант, Teodor=Теодор, Thoma=Тома
  Tonin=Тонин, Vasil=Васил, Vassilios=Василиос, Veli=Вели, Vladan=Владан
  Vladimir=Владимир, Xhelal=Джеляль, Xhemal=Джемаль, Xhemil=Джемиль, Ylli=Юлли, Ymer=Юмер

  Adela=Адела, Adelina=Аделина, Adile=Адиле, Adriana=Адриана, Afërdita=Афердита
  Aida=Аида, Ajla=Айла, Ajshe=Айше, Albana=Албана, Albina=Альбина, Alketa=Алкета
  Alma=Альма, Amaris=Амарис, Ambra=Амбра, Amelia=Амелия, Amelja=Амелия, Angela=Анджела
  Angjelina=Ангелина, Anila=Анила, Anisa=Аниса, Anita=Анита, Antoneta=Антонета
  Anxhela=Анджела, Arbana=Арбана, Aria=Ария, Arta=Арта, Aurora=Аурора, Besa=Беса
  Brunilda=Брунильда, Dea=Деа, Despina=Деспина, Diana=Диана, Dila=Дила, Donika=Доника, Drande=Дранде
  Drita=Дрита, Edi=Эди, Edona=Эдона, Egla=Эгла, Eglantina=Эглантина, Elena=Елена
  Elisa=Элиза, Elsa=Эльза, Elvira=Эльвира, Emine=Эмине, Enkelejda=Энкелейда
  Eudokia=Евдокия, Evdhoksi=Эвдокси, Faika=Фаика
  Fitnete=Фитнете, Greta=Грета, Habibe=Хабибе, Hashibe=Хашибе
  Hatixhe=Хатидже, Hava=Хава, Ikbal=Икбаль, Iris=Ирис
  Irma=Ирма, Izabel=Изабель, Jella=Елла, Jerina=Ерина, Joana=Йоана, Jolanda=Йоланда, Katerina=Катерина
  Klea=Клеа, Komita=Комита, Kristina=Кристина, Kushe=Куше, Laura=Лаура, Lea=Леа, Leandra=Леандра
  Liljana=Лильяна, Lindita=Линдита, Liri=Лири, Lisa=Лиза, Liza=Лиза, Lori=Лори
  Luljeta=Люльета, Majlinda=Майлинда, Mamica=Мамица, Mara=Мара, Margarita=Маргарита
  Marie=Мари, Marigo=Мариго, Matilda=Матильда, Melek=Мелек, Melisa=Мелиса, Merita=Мерита
  Mimoza=Мимоза, Mira=Мира, Mirela=Мирела, Nafije=Нафие
  Natalia=Наталия, Naxhije=Наджие, Nora=Нора, Ollga=Ольга
  Olta=Олта, Ornela=Орнела, Paola=Паола, Parashqevi=Парашкеви, Paulina=Паулина, Pavlina=Павлина
  Reina=Рейна, Rovena=Ровена, Rudina=Рудина, Ruhije=Рухие, Sadije=Садие, Sara=Сара
  Sevasti=Севасти, Shaqe=Шаке, Shote=Шоте, Shpresa=Шпреса
  Sofia=София, Suela=Суэла, Suzana=Сузана, Tefta=Тефта
  Tereze=Терезе, Teuta=Теута, Tina=Тина, Tringe=Тринге, Urani=Урани
  Valbona=Вальбона, Valentina=Валентина, Vangjelia=Вангелия, Venera=Венера, Vera=Вера
  Viola=Виола, Violeta=Виолета, Vjollca=Вьолца, Vlajka=Влайка, Vojsava=Войсава, Xhemile=Джемиле
  Zamira=Замира, Zanfina=Занфина, Zije=Зие, Zina=Зина
`);

export const surnames = dictionary(`
  Agolli=Аголли, Alizoti=Ализоти, Aranitasi=Аранитаси, Arapi=Арапи, Arianiti=Арианити
  Bajrami=Байрами, Balla=Балла, Bardhi=Барди, Barleti=Барлети, Basha=Баша
  Beçikemi=Бечикеми, Begeja=Бегея, Benusi=Бенуси, Beqiri=Бекири, Berisha=Бериша
  Bisha=Биша, Bitri=Битри, Blinishti=Блиништи, Bua=Буа, Bushati=Бушати, Buzuku=Бузуку
  Byku=Бюку, Çaçi=Чачи, Çajupi=Чаюпи, Çami=Чами, Çani=Чани, Çaushi=Чауши, Çoba=Чоба
  Çobani=Чобани, Curri=Цурри, Delvina=Дельвина, Dervishi=Дервиши, Dibra=Дибра, Doda=Дода
  Drenova=Дренова, Dukagjini=Дукагьини, Dule=Дуле, Dushi=Души, Dushmani=Душмани
  Engjelli=Энгьелли, Evangjeli=Эвангели, Fishta=Фишта, Floqi=Флоки, Frangu=Франгу
  Frashëri=Фрашери, Fundo=Фундо, Galica=Галица, Gashi=Гаши, Gazulli=Газули, Gjoni=Гьони
  Gjurica=Гюрица, Golemi=Големи, Gropa=Гропа, Gurakuqi=Гуракуки, Hajdari=Хайдари
  Halili=Халили, Haliti=Халити, Haxhiu=Хаджиу, Hoxha=Ходжа, Ibrahimi=Ибрахими
  Jonima=Йонима, Jubani=Юбани, Kadiu=Кадиу, Kastrioti=Кастриоти, Koçi=Кочи, Koka=Кока
  Kolea=Колеа, Kolonja=Колонья, Konomi=Кономи, Korça=Корча, Krasniqi=Красники, Kuçi=Кучи
  Kupi=Купи, Kurti=Курти, Kushi=Куши, Lala=Лала, Leskoviku=Лесковику, Losha=Лоша
  Luarasi=Луараси, Malaj=Малай, Martini=Мартини, Marubi=Маруби, Matranga=Матранга
  Mehmeti=Мехмети, Mio=Мио, Mitko=Митко, Mitrovica=Митровица, Mjeda=Мьеда, Morina=Морина
  Mosi=Моси, Muça=Муча, Muçaj=Мучай, Muzaka=Музака, Nikolla=Никола, Nimani=Нимани
  Noli=Ноли, Pashaj=Пашай, Pekmezi=Пекмези, Pelini=Пелини, Përmeti=Пермети
  Plasari=Пласари, Popa=Попа, Poradeci=Порадеци, Prennushi=Пренуши, Prishtina=Приштина
  Progoni=Прогони, Qëndro=Кендро, Qiriazi=Кириази, Rama=Рама, Roshi=Роши, Seferi=Сефери
  Selmani=Сельмани, Shala=Шала, Shehu=Шеху, Shiroka=Широка, Shpata=Шпата, Sina=Сина
  Skuraj=Скурай, Sokoli=Соколи, Spahiu=Спахиу, Spani=Спани, Starova=Старова, Tafaj=Тафай
  Thopia=Топия, Toptani=Топтани, Topulli=Топулли, Turtulli=Туртулли, Tutulani=Тутулани
  Ulqinaku=Улькинаку, Vangjeli=Вангели, Vlora=Влёра, Vreto=Врето, Xhuvani=Джувани
  Ymeri=Юмери, Ypi=Юпи, Zaharia=Захария, Zenebishi=Зенебиши, Zogu=Зогу
`);

export const places = dictionary("");

export const titles = dictionary(`
  Abacesha=Аббатиса, Abati=Аббат, Despotesha=Правительница, Despoti=Деспот
  Fisnikja=Дворянка, Fisniku=Дворянин, Kapedani=Капитан, Kontesha=Графиня, Konti=Граф
  Murgesha=Монахиня, Peshkopi=Епископ, Prijësi=Предводитель, Princesha=Княгиня
  Princi=Князь, Zonja=Госпожа, Zoti=Господин
`);
