import { dictionary } from "./compose";

/**
 * Сербия, Хорватия и Словения. Имя, у которого есть русское родное написание,
 * пишется им: «Елена», «Мирослав»; остальное по звучанию: «Джордже», «Янез».
 * Фамилии на -ić и -ič по родам не меняются.
 */
export const given = dictionary(`
  Carl=Карл, Aleksa=Алекса, Aleksandar=Александр, Aleksander=Александр, Aleš=Алеш
  Aljaž=Аляж, Alojz=Алойз, Alojzij=Алойзий, Ambrož=Амброж, Andraž=Андраж, Andrej=Андрей
  Andrija=Андрия, Anđeo=Анджео, Angelo=Анджело, Antal=Антал, Ante=Анте, Antun=Антун
  Anže=Анже, Arsenije=Арсений, Avgust=Август, Avguštin=Августин, Baldo=Бальдо
  Balša=Балша, Baltazar=Балтазар, Bartol=Бартол, Bartolomej=Бартоломей
  Bernardin=Бернардин, Bernardo=Бернардо, Blaž=Блаж, Bodin=Бодин, Bogdan=Богдан
  Bojan=Боян, Bonifacije=Бонифаций, Borić=Борич, Boris=Борис, Borislav=Борислав
  Borivoje=Боривое, Borna=Борна, Borut=Борут, Boštjan=Боштьян, Božidar=Божидар, Božo=Божо
  Branimir=Бранимир, Branislav=Бранислав, Branko=Бранко, Brne=Брне, Budislav=Будислав
  Časlav=Часлав, Ciril=Кирилл, Dalibor=Далибор, Damir=Дамир, Damjan=Дамьян
  Danijel=Даниэль, Danilo=Данило, Darko=Дарко, David=Давид, Davor=Давор, Davorin=Даворин
  Dejan=Деян, Desa=Деса, Dimitrije=Димитрий, Dinko=Динко, Djordje=Джордже, Dmitar=Дмитар
  Dobrić=Добрич, Domagoj=Домагой, Domen=Домен, Domentijan=Доментиан, Donat=Донат
  Đorđe=Джордже, Dositej=Досифей, Dragan=Драган, Dragimir=Драгимир, Dragiša=Драгиша
  Drago=Драго, Dragoljub=Драголюб, Dragomir=Драгомир, Dragoslav=Драгослав
  Dragotin=Драготин, Dragutin=Драгутин, Dražen=Дражен, Držislav=Држислав, Dujam=Дуям
  Đurađ=Джурадж, Đuro=Джуро, Dušan=Душан, Duško=Душко, Džore=Джоре, Edo=Эдо
  Edvard=Эдвард, Emil=Эмиль, Erazem=Эразем, Eugen=Эуген, Evgen=Эвген, Feliks=Феликс
  Ferdo=Фердо, Ferenc=Ференц, Filip=Филип, Fran=Фран, Franc=Франц, France=Франце
  Francesco=Франческо, Franci=Франци, Frančišek=Франчишек, Franjo=Франьо, Frano=Франо
  Friderik=Фридерик, Gabrijel=Габриэль, Gašper=Гашпер, Gavrilo=Гаврило, Giorgio=Джорджо
  Giovanni=Джованни, Giuseppe=Джузеппе, Gojčin=Гойчин, Gojnik=Гойник, Goran=Горан
  Grdeša=Грдеша, Grgur=Гргур, Grigorije=Григорий, Grubeša=Грубеша, Grujica=Груица
  Gyula=Дьюла, Hanibal=Ганнибал, Herman=Херман, Hrvoje=Хрвое, Ignacij=Игнаций
  Ignjat=Игнят, Igor=Игорь, Ilija=Илия, Isaija=Исайя, Isidor=Исидор, István=Иштван
  Ivan=Иван, Ivaniš=Иваниш, Ivica=Ивица, Iztok=Изток, Jaka=Яка, Jakov=Яков, Janez=Янез
  Janko=Янко, Janž=Янж, Jernej=Ерней, Jerolim=Еролим, Jevrem=Еврем, Jevstatije=Евстафий
  Joanikije=Иоанникий, Josif=Иосиф, Josip=Йосип, Jovan=Йован, Joža=Йожа, Jože=Йоже
  Jožef=Йожеф, Julijan=Юлиан, Julije=Юлий, Juraj=Юрай, Jure=Юре, Jurica=Юрица, Jurij=Юрий
  Jurko=Юрко, Karlo=Карло, Klemen=Клемен, Klement=Климент, Klonimir=Клонимир
  Koloman=Коломан, Konstantin=Константин, Koriolan=Кориолан, Kosta=Коста
  Krešimir=Крешимир, Kristijan=Кристиян, Krištof=Криштоф, Krsto=Крсто, Ladislav=Ладислав
  Lajos=Лайош, Lan=Лан, Lavoslav=Лавослав, Lazar=Лазарь, Lenart=Ленарт, Leon=Леон
  Liam=Лиам, Ljubiša=Любиша, Ljubo=Любо, Ljubomir=Любомир, Ljudevit=Людевит, Lojze=Лойзе
  Lovrenc=Ловренц, Lovro=Ловро, Lucijan=Лучиан, Ludovik=Людовик, Ludvik=Людвик
  Luigi=Луиджи, Lujo=Луйо, Luka=Лука, Lukež=Лукеж, Maks=Макс, Maksim=Максим
  Mardarije=Мардарий, Marijan=Мариян, Marin=Марин, Marino=Марино, Marjan=Марьян
  Marko=Марко, Martin=Мартин, Mate=Мате, Matej=Матей, Mateo=Матео, Matevž=Матевж
  Matic=Матиц, Matija=Матия, Matjaž=Матьяж, Matko=Матко, Mato=Мато, Mátyás=Матьяш
  Mavro=Мавро, Metod=Методий, Miha=Миха, Mihael=Михаэль, Mihailo=Михаило, Mihajlo=Михайло
  Mihály=Михай, Miho=Михо, Mihovil=Миховил, Mijo=Мийо, Miklós=Миклош, Mikša=Микша
  Milan=Милан, Milenko=Миленко, Milivoj=Миливой, Miljan=Милян, Milorad=Милорад
  Miloš=Милош, Milovan=Милован, Milutin=Милутин, Miodrag=Миодраг, Miran=Миран
  Mirko=Мирко, Miroslav=Мирослав, Mislav=Мислав, Mitja=Митя, Mladen=Младен
  Muncimir=Мунцимир, Mutimir=Мутимир, Mykhailo=Михайло, Nebojša=Небойша, Nejc=Нейц
  Nemanja=Неманя, Nenad=Ненад, Nik=Ник, Nikodim=Никодим, Nikola=Никола, Nikolaj=Николай
  Nikša=Никша, Noa=Ноа, Novak=Новак, Ognjen=Огнен, Ostoja=Остоя, Oton=Отон
  Pahomije=Пахомий, Pavao=Павао, Pavel=Павел, Pavle=Павле, Petar=Петар, Péter=Петер
  Pietro=Пьетро, Predrag=Предраг, Pribac=Прибац, Pribislav=Прибислав, Prijezda=Приезда
  Primož=Примож, Prodan=Продан, Prvoslav=Првослав, Rade=Раде, Radič=Радич
  Radivoj=Радивой, Radivoje=Радивое, Rado=Радо, Radomir=Радомир, Radoslav=Радослав
  Radovan=Радован, Rajko=Райко, Rajmund=Раймунд, Rajnerije=Райнерий, Rastko=Растко
  Ratko=Ратко, Relja=Реля, Rihard=Рихард, Roberto=Роберто, Rogerije=Рогерий, Rok=Рок
  Roko=Роко, Sabo=Сабо, Saša=Саша, Sava=Савва, Sebastijan=Себастьян, Sebastjan=Себастьян
  Sigismund=Сигизмунд, Silvestar=Сильвестр, Sima=Сима, Šime=Шиме, Šimun=Шимун
  Siniša=Синиша, Šišmundo=Шишмундо, Slavko=Славко, Slobodan=Слободан, Srđan=Срджан
  Srečko=Сречко, Sreten=Сретен, Stane=Стане, Stanislav=Станислав, Stanko=Станко
  Stanoje=Станое, Stefan=Стефан, Štefan=Штефан, Stevan=Стеван, Stipe=Стипе
  Stjepan=Степан, Stojan=Стоян, Strahinja=Страхиня, Strez=Стрез, Strojimir=Строимир
  Svetislav=Светислав, Svetomir=Светомир, Svetozar=Светозар, Tadej=Тадей, Teo=Тео
  Teodor=Теодор, Teodosije=Феодосий, Tihomir=Тихомир, Tilen=Тилен, Toma=Тома, Tomaž=Томаж
  Tomislav=Томислав, Tomo=Томо, Tone=Тоне, Trpimir=Трпимир, Tvrtko=Твртко, Ulrik=Ульрик
  Urban=Урбан, Uroš=Урош, Vanja=Ваня, Vasilije=Василий, Vatroslav=Ватрослав
  Vavila=Вавила, Vedran=Ведран, Velibor=Велибор, Velimir=Велимир, Velizar=Велизар
  Veljko=Велько, Viktor=Виктор, Viljem=Вильем, Vincenc=Винценц, Vincenzo=Винченцо
  Vinko=Винко, Višan=Вишан, Višeslav=Вишеслав, Vittorio=Витторио, Vjekoslav=Векослав
  Vladan=Владан, Vladimir=Владимир, Vladislav=Владислав, Vlado=Владо, Vlaho=Влахо
  Vlastimir=Властимир, Vojin=Воин, Vojislav=Воислав, Volbenk=Волбенк, Vuk=Вук
  Vukan=Вукан, Vukašin=Вукашин, Zaharija=Захария, Žan=Жан, Žarko=Жарко, Zavida=Завида
  Zdenko=Зденко, Zdeslav=Здеслав, Zdravko=Здравко, Željko=Желько, Žiga=Жига, Živko=Живко
  Živojin=Живоин, Zlatko=Златко, Zoran=Зоран, Zvonimir=Звонимир, Zvonko=Звонко

  Ajda=Айда, Albina=Альбина, Aleksandra=Александра, Alenka=Аленка, Alexandra=Александра
  Alja=Аля, Amália=Амалия, Amalija=Амалия, Ana=Ана, Anamaria=Анамария
  Anasztázia=Анастасия, Anđela=Анджела, Anđelija=Анджелия, Andjelija=Анджелия
  Andrea=Андреа, Andreja=Андрея, Angelina=Ангелина, Anica=Аница, Anja=Аня, Anka=Анка
  Antónia=Антония, Antonija=Антония, Beatrica=Беатрица, Beloslava=Белослава
  Biljana=Биляна, Biserka=Бисерка, Bojana=Бояна, Bosiljka=Босилька, Božena=Божена
  Branka=Бранка, Breda=Бреда, Brnča=Брнча, Bruna=Бруна, Cecilija=Цецилия, Čika=Чика
  Cirila=Кирилла, Cvetka=Цветка, Danica=Даница, Danijela=Даниэла, Daria=Дария
  Darinka=Даринка, Darja=Дарья, Daša=Даша, Desanka=Десанка, Desislava=Десислава
  Despina=Деспина, Dobrila=Добрила, Draga=Драга, Dragana=Драгана, Dragica=Драгица
  Dubravka=Дубравка, Dunja=Дуня, Đurđica=Джурджица, Ekaterina=Екатерина, Eliza=Элиза
  Elizabeta=Элизабета, Ema=Эма, Emilija=Эмилия, Eva=Эва, Francesca=Франческа
  Frančiška=Франчишка, Franja=Франя, Gemma=Джемма, Gordana=Гордана, Hana=Хана
  Hedvika=Хедвика, Helena=Хелена, Irena=Ирена, Isidora=Исидора, Iva=Ива, Ivana=Ивана
  Ivanka=Иванка, Ivona=Ивона, Jadranka=Ядранка, Jagoda=Ягода, Jana=Яна, Janja=Яня
  Jarmila=Ярмила, Jasmina=Ясмина, Jasna=Ясна, Jefimija=Ефимия, Jela=Ела, Jelena=Елена
  Jelisaveta=Елисавета, Jelka=Елка, Jerina=Ерина, Jerneja=Ернея, Jevdokija=Евдокия
  Josie=Джози, Josipa=Йосипа, Josipina=Йосипина, Jovana=Йована, Jožefa=Йожефа
  Jožica=Йожица, Julija=Юлия, Julijana=Юлияна, Julka=Юлька, Kaja=Кая, Karolina=Каролина
  Katarina=Катарина, Klaudija=Клаудия, Klementina=Клементина, Komnena=Комнина
  Konstance=Констанция, Kornelija=Корнелия, Kosara=Косара, Krista=Криста
  Kristina=Кристина, Ksenija=Ксения, Kujava=Куява, Lana=Лана, Lanka=Ланка, Lara=Лара
  Lea=Леа, Lenka=Ленка, Leontina=Леонтина, Lidija=Лидия, Lili=Лили, Lilijana=Лилиана
  Lina=Лина, Ljiljana=Лиляна, Ljubica=Любица, Lorena=Лорена, Lucija=Луция, Luiza=Луиза
  Magda=Магда, Maja=Майя, Manca=Манца, Mara=Мара, Margita=Маргита
  Maria Francesca=Мария Франческа, Mariam=Мариам, Marietta=Мариетта, Marija=Мария
  Marijana=Марияна, Marika=Марика, Marina=Марина, Marjana=Марьяна, Marjeta=Марьета
  Maruša=Маруша, Matea=Матеа, Mateja=Матея, Melita=Мелита, Metka=Метка, Mia=Миа
  Mihaela=Михаэла, Mila=Мила, Milena=Милена, Mileva=Милева, Milica=Милица, Milka=Милка
  Mina=Мина, Minka=Минка, Mira=Мира, Mirela=Мирела, Mirjana=Мирьяна, Mirka=Мирка
  Mirna=Мирна, Mojca=Мойца, Nada=Нада, Nasta=Наста, Natalija=Наталия, Nataša=Наташа
  Neda=Неда, Nepomucena=Непомуцена, Nerea=Нереа, Nevena=Невена, Nevenka=Невенка
  Neža=Нежа, Nika=Ника, Nina=Нина, Olga=Ольга, Olívia=Оливия, Olivera=Оливера, Otti=Отти
  Paola=Паола, Pavla=Павла, Pavlína=Павлина, Philomena=Филомена, Pia=Пия, Pierina=Пьерина
  Poleksija=Полексия, Polona=Полона, Radmila=Радмила, Radoslava=Радослава
  Raineria=Райнерия, Renata=Рената, Resa=Реса, Roza=Роза, Rozalija=Розалия
  Ruđina=Руджина, Ruza=Ружа, Sanda=Санда, Sandra=Сандра, Sanja=Саня, Sara=Сара
  Sidonija=Сидония, Silva=Сильва, Silvija=Сильвия, Simona=Симона, Slavica=Славица
  Slavka=Славка, Smiljana=Смиляна, Snežana=Снежана, Sofia=София, Sofija=София, Sonja=Соня
  Špela=Шпела, Stana=Стана, Stanija=Стания, Stanka=Станка, Štefka=Штефка, Stojana=Стояна
  Suzana=Сузана, Svetlana=Светлана, Tadeja=Тадея, Tamara=Тамара, Tanja=Таня
  Tatjana=Татьяна, Tea=Теа, Teja=Тея, Teodora=Теодора, Terezija=Терезия, Tijana=Тияна
  Tjaša=Тьяша, Tona=Тона, Urša=Урша, Urška=Уршка, Uršula=Уршула, Valerija=Валерия
  Vanda=Ванда, Vekenega=Векенега, Vera=Вера, Vesna=Весна, Vida=Вида, Vidosava=Видосава
  Vilma=Вильма, Vita=Вита, Vjera=Вера, Vladislava=Владислава, Vlajka=Влайка
  Vlasta=Власта, Vojača=Вояча, Vojislava=Воислава, Vojslava=Войслава, Vučica=Вучица
  Vukosava=Вукосава, Yelena=Елена, Zala=Зала, Zdenka=Зденка, Željka=Желька, Živa=Жива
  Zlata=Злата, Zoe=Зое, Zora=Зора, Zorica=Зорица, Zorka=Зорка
`);

/** Фамилии трёх стран и отчества Сербии и Хорватии: они одного вида. */
export const surnames = dictionary(`
  Adamović=Адамович, Aleksić=Алексич, Anastasijević=Анастасиевич, Andrejević=Андреевич
  Antić=Антич, Avramović=Аврамович, Babić=Бабич, Belić=Белич, Bešević=Бешевич
  Bogdanović=Богданович, Borovszky=Боровский/Боровская, Bošković=Бошкович, Csajághy=Чаяги
  Cvetković=Цветкович, Deák=Деак, Déri=Дери, Deutsch=Дойч, Dimitrijević=Димитриевич
  Đorđević=Джорджевич, Đukić=Джукич, Đurić=Джурич, Filipović=Филипович, Fischer=Фишер
  Garay=Гараи, Gavrilović=Гаврилович, Ilić=Илич, Ivanić=Иванич, Ivanović=Иванович
  Jakšić=Якшич, Janković=Янкович, Jelić=Елич, Jeremić=Еремич
  Jeszenszky=Есенский/Есенская, Jevtić=Евтич, Jovanović=Йованович, Jugović=Югович
  Karađorđević=Карагеоргиевич, Klein=Кляйн, Knežević=Кнежевич, Konjović=Конёвич
  Kosić=Косич, Kostić=Костич, Kovačević=Ковачевич, Krstić=Крстич, Kujundžić=Куюнджич
  Lampel=Лампель, Lazić=Лазич, Leko=Леко, Lovászy=Ловаси, Lukić=Лукич
  Maksimović=Максимович, Marić=Марич, Marinković=Маринкович, Marjanović=Марьянович
  Marković=Маркович, Matić=Матич, Mihajlović=Михайлович, Mijušković=Миюшкович
  Milenković=Миленкович, Milićević=Миличевич, Milleker=Миллекер, Milojević=Милоевич
  Milosavljević=Милосавлевич, Milošević=Милошевич, Milovanović=Милованович
  Milutinović=Милутинович, Mitić=Митич, Mitrović=Митрович, Mladenović=Младенович
  Nedeljković=Неделькович, Nedić=Недич, Nenadović=Ненадович, Nešić=Нешич, Nikolić=Николич
  Nováček=Новачек, Novaković=Новакович, Obradović=Обрадович, Obrenović=Обренович
  Pavlović=Павлович, Pešić=Пешич, Petković=Петкович, Petrović=Петрович, Pijade=Пияде
  Popović=Попович, Prodanović=Проданович, Protić=Протич, Radić=Радич
  Radovanović=Радованович, Rakić=Ракич, Révész=Ревес, Ristić=Ристич, Ružić=Ружич
  Savić=Савич, Simić=Симич, Simonović=Симонович, Smiljanić=Смилянич, Stanković=Станкович
  Stanojević=Станоевич, Stefanović=Стефанович, Stevanović=Стеванович
  Stojadinović=Стоядинович, Stojanović=Стоянович, Stojković=Стойкович, Tadić=Тадич
  Todorović=Тодорович, Tomić=Томич, Topalović=Топалович, Valič=Валич, Veljković=Велькович
  Vermes=Вермеш, Vujić=Вуич, Vukićević=Вукичевич, Živanović=Живанович, Živković=Живкович
  Žujović=Жуйович

  Vlastimirović=Властимирович, Mutimirović=Мутимирович, Strojimirović=Строимирович
  Gojniković=Гойникович, Klonimirović=Клонимирович, Tihomirović=Тихомирович
  Dragimirović=Драгимирович, Vladimirović=Владимирович, Konstantinović=Константинович
  Bodinović=Бодинович, Prvoslavljević=Првославлевич, Pribislavljević=Прибиславлевич
  Višeslavljević=Вишеславлевич, Vukanović=Вуканович, Dragutinović=Драгутинович
  Rastković=Расткович, Strezović=Стрезович, Dmitrović=Дмитрович, Danilović=Данилович
  Urošević=Урошевич, Radosavljević=Радосавлевич, Vladislavljević=Владиславлевич
  Miroslavljević=Мирославлевич, Nemanjić=Неманич, Zavidić=Завидич, Desić=Десич
  Grubešić=Грубешич, Grdešić=Грдешич, Vuković=Вукович, Vukašinović=Вукашинович
  Teodorović=Теодорович, Mihailović=Михаилович, Branković=Бранкович, Tvrtković=Тврткович
  Lazarević=Лазаревич, Đurđević=Джурджевич, Radičević=Радичевич, Ivanišević=Иванишевич
  Grgurević=Гргуревич, Hrvojević=Хрвоевич, Balšić=Балшич, Ostojić=Остоич
  Dragišić=Драгишич, Trpimirović=Трпимирович, Krešimirović=Крешимирович
  Branimirović=Бранимирович, Muncimirović=Мунцимирович, Zvonimirović=Звонимирович
  Stjepanović=Степанович, Donatović=Донатович, Domagojević=Домагоевич, Mislavić=Миславич
  Držislavić=Држиславич, Vladislavić=Владиславич, Zdeslavić=Здеславич
  Miroslavić=Мирославич, Dujmović=Дуймович, Damjanović=Дамьянович, Višanović=Вишанович
  Hermanović=Херманович, Kolomanović=Коломанович, Jurjević=Юрьевич, Marčević=Марчевич
  Prijezdić=Приездич, Pribislavić=Прибиславич, Budislavić=Будиславич

  Abramović=Абрамович, Adžija=Аджия, Alačević=Алачевич, Andrić=Андрич, Andrijić=Андриич
  Bačić=Бачич, Badalic=Бадалич, Baraković=Баракович, Barbalić=Барбалич, Barišić=Баришич
  Bašić=Башич, Bedeković=Бедекович, Bedričić=Бедричич, Begović=Бегович, Benigar=Бенигар
  Berislavić=Бериславич, Bersa=Берса, Blažević=Блажевич, Boban=Бобан, Bojničić=Бойничич
  Bošnjak=Бошняк, Božić=Божич, Brajša=Брайша, Brodarić=Бродарич, Broz=Броз
  Brozović=Брозович, Bubalo=Бубало, Budak=Будак, Budinić=Будинич, Bulat=Булат
  Bunić=Бунич, Burić=Бурич, Buzan=Бузан, Cesarec=Цесарец, Cipiko=Ципико, Coburg=Кобург
  Ćopić=Чопич, Crijević=Цриевич, Cuvaj=Цувай, Delić=Делич, Desnica=Десница, Despot=Деспот
  Dežman=Дежман, Dimitrović=Димитрович, Divnić=Дивнич, Draskovich=Драшкович, Držić=Држич
  Dujšin=Дуйшин, Erceg=Эрцег, Erdődy=Эрдёди, Frankopan=Франкопан
  Freudenreich=Фройденрайх, Gabrić=Габрич, Gapić=Гапич, Glavina=Главина, Gotha=Гота
  Gregorić=Грегорич, Grgić=Гргич, Grubišić=Грубишич, Gubec=Губец
  Habsburg-Lothringen=Габсбург-Лотринген, Hektorović=Хекторович, Horvat=Хорват
  Horváth=Хорват, Hoyos=Ойос, Hranković=Хранкович, Ivančić=Иванчич, Iveković=Ивекович
  Jesih=Есих, Josipović=Йосипович, Jukić=Юкич, Jurić=Юрич, Juričić=Юричич, Jurišić=Юришич
  Jurkić=Юркич, Jurković=Юркович, Kalogjera=Калоджера, Karaman=Караман, Karlović=Карлович
  Karnarutić=Карнарутич, Katić=Катич, Keglević=Кеглевич, Klaić=Клаич, Kolar=Колар
  Komulović=Комулович, Kotruljević=Котрулевич, Kovač=Ковач, Kovačić=Ковачич
  Kozarac=Козарац, Krežma=Крежма, Krstulović=Крстулович, Kvaternik=Кватерник
  Ljubičić=Любичич, Lončar=Лончар, Lorković=Лоркович, Lovrić=Ловрич, Lucić=Луцич
  Lukarević=Лукаревич, Lunaček=Луначек, Mandić=Мандич, Maras=Марас, Martinović=Мартинович
  Marulić=Марулич, Mažuranić=Мажуранич, Mazzoleni=Маццолени, Menčetić=Менчетич
  Miani=Миани, Mihalovich=Михалович, Mijatović=Миятович, Milanković=Миланкович
  Miletić=Милетич, Mohorovičić=Мохоровичич, Morpurgo=Морпурго, Mrduljaš=Мрдуляш
  Nagy=Надь, Nakić=Накич, Nalješković=Налешкович, Njegovan=Негован, Novosel=Новосел
  Ossoinack=Оссойнак, Pandaković=Пандакович, Pavelić=Павелич, Pavić=Павич
  Pavissich=Павишич, Pejačević=Пеячевич, Pejácsevich=Пеячевич, Pelegrinović=Пелегринович
  Perić=Перич, Perica=Перица, Perković=Перкович, Petančić=Петанчич, Petranović=Петранович
  Pini-Corsi=Пини-Корси, Polić=Полич, Politeo=Политео, Poljak=Поляк, Pracat=Працат
  Pribojević=Прибоевич, Rački=Рачкий/Рачкая, Radetić=Радетич, Ramljak=Рамляк
  Ranjina=Раньина, Rizzi=Рицци, Rosandić=Росандич, Rukavina=Рукавина, Sachsen=Заксен
  Salis=Салис, Šarić=Шарич, Sasin=Сасин, Šenoa=Шеноа, Šimić=Шимич, Širola=Широла
  Skalić=Скалич, Sladović=Сладович, Smareglia=Смарелья, Smičiklas=Смичиклас
  Solitro=Солитро, Starčević=Старчевич, Statilić=Статилич, Šubić=Шубич, Subotić=Суботич
  Talovac=Таловац, Tartaglia=Тарталья, Tavelić=Тавелич, Tesla=Тесла, Tomašević=Томашевич
  Tomašić=Томашич, Tončić-Sorinj=Тончич-Сорин, Turković=Туркович, Vetranović=Ветранович
  Vidaković=Видакович, Vidović=Видович, Vidulić=Видулич, Vojnović=Войнович, Vramec=Врамец
  Vrančić=Вранчич, Vranjanin=Вранянин, Vrdoljak=Врдоляк, Vučetić=Вучетич
  Zavorović=Заворович, Zoranić=Зоранич, Zoričić=Зоричич, Zovko=Зовко, Schmidt=Шмидт

  Abram=Абрам, Adamič=Адамич, Albreht=Альбрехт, Ambrožič=Амброжич, Arko=Арко, Baš=Баш
  Baumkircher=Баумкирхер, Benkovič=Бенкович, Berce=Берце, Berke=Берке, Bernik=Берник
  Bevk=Бевк, Bežek=Бежек, Bizjak=Бизьяк, Bogataj=Богатай, Bohorič=Бохорич, Bonač=Бонач
  Božič=Божич, Bratina=Братина, Brence=Бренце, Bučar=Бучар, Budina=Будина, Čadež=Чадеж
  Carli=Карли, Čeh=Чех, Cerar=Церар, Černe=Черне, Cesar=Цезарь, Cigoj=Цигой, Čuček=Чучек
  Dalmatin=Далматин, Demšar=Демшар, Dolenc=Доленц, Dolinar=Долинар, Erjavec=Эрьявец
  Eržen=Эржен, Fašank=Фашанк, Ferjančič=Ферьянчич, Ferligoj=Ферлигой, Fon=Фон
  Funtek=Фунтек, Furlan=Фурлан, Globočnik=Глобочник, Glušič=Глушич, Golob=Голоб
  Gregorčič=Грегорчич, Hočevar=Хочевар, Hribar=Хрибар, Ipavec=Ипавец, Jakopič=Якопич
  Janežič=Янежич, Jarc=Ярц, Jeglič=Еглич, Jelenc=Еленц, Jenko=Енко, Jereb=Ереб
  Jerič=Ерич, Jerman=Ерман, Jesenko=Есенко, Jurkovič=Юркович, Juvan=Юван, Kalan=Калан
  Karlin=Карлин, Kastelic=Кастелиц, Kavčič=Кавчич, Kenda=Кенда, Klemenčič=Клеменчич
  Knez=Кнез, Kobal=Кобал, Kočevar=Кочевар, Kokalj=Кокаль, Koprčan=Копрчан, Koren=Корен
  Korošec=Корошец, Kos=Кос, Košir=Кошир, Kosovel=Косовел, Kotnik=Котник, Kovačič=Ковачич
  Koželj=Кожель, Krajnc=Крайнц, Kralj=Краль, Kranjc=Кранц, Krek=Крек, Krelj=Крель
  Križanič=Крижанич, Kuhar=Кухар, Kühár=Кюхар, Kuripečič=Курипечич, Lah=Лах
  Lavrenčič=Лавренчич, Lavrič=Лаврич, Leban=Лебан, Lenković=Ленкович, Levec=Левец
  Levičnik=Левичник, Levstik=Левстик, Likar=Ликар, Logar=Логар, Lokar=Локар
  Majcen=Майцен, Marolt=Маролт, Medved=Медвед, Mercina=Мерцина, Mihelič=Михелич
  Mlakar=Млакар, Močnik=Мочник, Mohorič=Мохорич, Mrak=Мрак, Murnik=Мурник
  Nepokoj=Непокой, Nyáry=Ньяри, Oblak=Облак, Ogrin=Огрин, Orožen=Орожен, Pavlin=Павлин
  Pergerl=Пергерль, Perko=Перко, Peruzzi=Перуцци, Petek=Петек, Peterlin=Петерлин
  Peternelj=Петернель, Petrič=Петрич, Pintar=Пинтар, Pirc=Пирц, Pirnat=Пирнат
  Pogačnik=Погачник, Poljanec=Полянец, Potočnik=Поточник, Prašnikar=Прашникар
  Prelokar=Прелокар, Radlič=Радлич, Rakuša=Ракуша, Rant=Рант, Roblek=Роблек
  Rokavec=Рокавец, Roš=Рош, Rozman=Розман, Rutar=Рутар, Sadar=Садар, Sajovic=Сайовиц
  Šavnik=Шавник, Sedej=Седей, Sever=Север, Slatkonja=Слатконья, Šonc=Шонц
  Štrukelj=Штрукель, Šubic=Шубиц, Suppantschitsch=Зупанчич, Sušnik=Сушник, Svetek=Светек
  Tavčar=Тавчар, Toman=Томан, Tomažič=Томажич, Tomec=Томец, Tomšič=Томшич
  Tratnik=Тратник, Trstenjak=Трстеняк, Trubar=Трубар, Turk=Турк, Tuškanič=Тушканич
  Urbas=Урбас, Uršič=Уршич, Vesel=Весел, Vidmar=Видмар, Vilhar=Вилхар
  Vodopivec=Водопивец, Vošnjak=Вошняк, Žagar=Жагар, Zajc=Зайц, Zajec=Заец, Zalar=Залар
  Zarnik=Зарник, Železnikar=Железникар, Žigon=Жигон, Žitnik=Житник, Živčič=Живчич
  Zlobec=Злобец, Žmavc=Жмавц, Zorman=Зорман, Žumer=Жумер, Zupan=Зупан, Zupanc=Зупанц
  Zupančič=Зупанчич
`);

export const places = dictionary(`
  Ras=Раса, Raška=Рашки, Duklja=Дукли, Zahumlje=Захумья, Travunija=Травунии, Hum=Хума
  Paganija=Пагании, Bosna=Боснии, Zeta=Зеты, Kotor=Котора, Prizren=Призрена, Peć=Печа
  Braničevo=Браничева, Studenica=Студеницы, Mačva=Мачвы, Podrinje=Подринья
  Smederevo=Смедерева, Kruševac=Крушеваца, Kosovo=Косова, Rudnik=Рудника

  Nin=Нина, Knin=Книна, Split=Сплита, Zadar=Задара, Trogir=Трогира, Šibenik=Шибеника
  Biograd=Биограда, Solin=Солина, Klis=Клиса, Skradin=Скрадина, Krk=Крка, Osor=Осора
  Rab=Раба, Sisak=Сисака, Bribir=Брибира, Senj=Сеня, Zagreb=Загреба, Dubrovnik=Дубровника
  Omiš=Омиша
`);

/** Средневековая Сербия. Придворные чины — понятными словами. */
export const titles = dictionary(`
  Arhiepiskop=Архиепископ, Arhont=Архонт, Car=Царь, Carica=Царица, Despot=Деспот
  Despotica=Правительница, Gospa=Госпожа, Iguman=Игумен, Igumanija=Игуменья
  Kaznac=Казначей, Kefalija=Наместник, Kesar=Кесарь, Kesarica=Кесарица, Kneginja=Княгиня
  Knez=Князь, Kralj=Король, Kraljica=Королева, Logotet=Канцлер, Monahinja=Монахиня
  Patrijarh=Патриарх, Protovestijar=Главный Казначей, Sevastokrator=Севастократор
  Sevastokratorica=Севастократорица, Stavilac=Стольник, Tepčija=Дворецкий
  Vladika=Владыка, Vlastelin=Вельможа, Vlastelinka=Вельможа, Vojvotkinja=Воеводша
  Čelnik=Предводитель, Župan=Жупан, Županica=Жупаница
`);
