import { dictionary } from "./compose";

/**
 * Имена Эфиопии. Запись латиницей там вольная: `Tadesse` и `Taddese`, `Seyoum` и
 * `Seyum`. Читается она ровно: `ts` — «ц», `w` перед гласной — «в», на конце —
 * «у» («Гетачеу»). Библейские имена звучат по-эфиопски: «Микаэль», «Даниэль».
 * **Добавил имя Эфиопии — добавь русскую форму**, иначе упадёт тест.
 */
export const given = dictionary(`
  Abel=Абель, David=Давид, Michael=Микаэль, Moshe=Моше, Samuel=Самуэль


  Abadula=Абадула, Abay=Абай, Abayneh=Абайнех, Abdisa=Абдиса, Abdulkader=Абдулкадер
  Abdulkarim=Абдулкарим, Abe=Абе, Abebaw=Абебау, Abebe=Абебе, Abera=Абера, Aberra=Аберра
  Abiye=Абийе, Abiyote=Абийоте, Abraha=Абраха, Abrham=Абрахам, Acha=Ача
  Adane=Адане, Addis=Аддис, Adinew=Адинеу, Adugna=Адугна, Afevork=Афеворк
  Agegnehu=Агенеху, Aklilu=Аклилу, Alefelege=Алефелеге, Alem=Алем, Alemayehu=Алемайеху
  Alemu=Алему, Alula=Алула, Aman=Аман, Amanuel=Амануэль, Ambaye=Амбайе, Amdework=Амдеворк
  Amha=Амха, Amsalu=Амсалу, Andargachew=Андаргачеу, Anteneh=Антенех, Araya=Арая
  Argaw=Аргау, Asaminew=Асаминеу, Aschalew=Асчалеу, Asefa=Асефа, Aseged=Асегед
  Asfaw=Асфау, Asmelash=Асмелаш, Asrat=Асрат, Atnafu=Атнафу, Aweke=Авеке, Ayele=Айеле
  Azanaw=Азанау, Azmeraw=Азмерау, Baalu=Баалу, Bahta=Бахта, Balcha=Бальча, Bashay=Башай
  Bate=Бате, Bayelign=Байелинь, Behailu=Бехайлу, Bekana=Бекана, Bekele=Бекеле, Belay=Белай
  Belete=Белете, Berehanu=Берехану, Bereket=Берекет, Berhane=Берхане
  Berhaneyesus=Берханейесус, Berhanu=Берхану, Beseat=Бесеат, Besira=Бесира, Beyene=Бейене
  Bineyam=Бинейям, Biniam=Биниам, Birhan=Бирхан, Birhanu=Бирхану, Biruk=Бирук
  Boki=Боки, Bulcha=Бульча, Chala=Чала, Chernet=Чернет, Dabaya=Дабая, Dadi=Дади
  Damtew=Дамтеу, Daniachew=Даниачеу, Dasta=Даста, Dawit=Давит, Debebe=Дебебе
  Debretsion=Дебрецион, Dejen=Деджен, Dejene=Деджене, Demeke=Демеке, Demissie=Демиссие
  Demma=Демма, Dereje=Дередже, Deresa=Дереса, Deriba=Дериба, Dessalegn=Дессалень
  Desta=Деста, Dhoodaan=Дудан, Dibaba=Дибаба, Duach=Дуач, Duri=Дурри, Egzi=Эгзи, Eleab=Элеаб
  Endashaw=Эндашау, Enyew=Эньеу, Ephrem=Эфрем, Ermias=Эрмиас, Eshetu=Эшету
  Estifanos=Эстифанос, Eyassu=Эясу, Faisa=Файса, Fasika=Фасика, Fesseha=Фессеха
  Feyisa=Фейиса, Fikadu=Фикаду, Fikre=Фикре, Fikru=Фикру, Teferra=Теферра, Firew=Фиреу
  Fiseha=Фисеха, Fisseha=Фиссеха, Fitsum=Фицум, Gabra=Габра, Gashaw=Гашау, Gatoch=Гаточ
  Gebisa=Гебиса, Gebre=Гебре, Gebregziabher=Гебрегзиабхер, Gebretsadik=Гебрецадик
  Gebreyesus=Гебрейесус, Gebru=Гебру, Gedu=Геду, Gemechu=Гемечу, Germame=Гермаме
  Getachew=Гетачеу, Getahun=Гетахун, Getaneh=Гетанех, Getatchew=Гетачеу, Getu=Гету
  Gila=Гила, Girma=Гирма, Girmalem=Гирмалем, Gobe=Гобе, Gossaye=Госсайе, Gudina=Гудина
  Gugsa=Гугса, Guled=Гулед, Guremu=Гурему, Habtamu=Хабтаму, Habte=Хабте, Hachalu=Хачалу
  Haddis=Хаддис, Haftamu=Хафтаму, Hagos=Хагос, Haile=Хайле, Hailemaryam=Хайлемарьям
  Haileye=Хайлейе, Haileyesus=Хайлейесус, Hailu=Хайлу, Haji=Хаджи, Hama=Хамма, Hayder=Хайдер
  Hayelom=Хайелом, Henok=Хенок, Heruy=Хируй, Hunde=Хунде, Imru=Имру, Iyassu=Иясу, Iyasu=Иясу
  Jemal=Джемаль, Jemberu=Джемберу, Jibril=Джибриль, Junedin=Джунедин
  Kahsay=Кахсай, Kassa=Касса, Kassahun=Кассахун, Kebede=Кебеде, Kefla=Кефла
  Kelifa=Келифа, Kenenisa=Кенениса, Ketema=Кетема, Kibrom=Кибром, Kidane=Кидане
  Kinfe=Кинфе, Kiros=Кирос, Kirubel=Кирубель, Kouflu=Куфлу, Kumela=Кумела, Laike=Лайке
  Lamecha=Ламеча, Legesse=Легессе, Lemi=Леми, Lemma=Лемма, Leul=Леуль, Madingo=Мадинго
  Mahay=Махай, Mahteme=Махтеме, Makonnen=Маконнен, Mamo=Мамо, Masresha=Масреша
  Matiyas=Матияс, Meareg=Меарег, Mehari=Мехари, Mekonnen=Меконнен, Melaku=Мелаку, Meles=Мелес
  Melese=Мелесе, Melkeneh=Мелькенех, Menelik=Менелик, Mengesha=Менгеша, Mengistu=Менгисту
  Merawi=Мерави, Merid=Мерид, Mesfin=Месфин, Metaferia=Метаферия, Mezgebu=Мезгебу
  Mignot=Миньот, Mikael=Микаэль, Milkesa=Милькеса, Million=Миллион
  Minasse=Минассе, Minyahil=Миньяхиль, Mitiku=Митику, Moges=Могес, Mohamoud=Мохамуд
  Muktar=Муктар, Mulatu=Мулату, Mule=Муле, Mulu=Мулу, Mulualem=Мулуалем
  Mulugeta=Мулугета, Muluken=Мулукен, Nahom=Нахом, Nasibu=Насибу
  Nathnael=Натнаэль, Natnael=Натнаэль, Nebiy=Небий, Negari=Негари, Negash=Негаш
  Negousse=Негуссе, Neway=Невай, Nigusse=Нигуссе, Omod=Омод, Onesimos=Онесимос
  Ramkel=Рамкель, Rissom=Риссом, Roba=Роба, Robel=Робель, Ruufoo=Руфо, Saladin=Саладин
  Salahadin=Салахадин, Salomon=Саломон, Sebhat=Себхат, Sebsebe=Себсебе
  Seifu=Сейфу, Senay=Сенай, Sergew=Сергеу, Seyoum=Сейюм, Seyum=Сейюм
  Shibrou=Шибру, Shiferaw=Шиферау, Shimelis=Шимелис, Shoangizaw=Шоангизау, Shume=Шуме
  Simretu=Симрету, Sisay=Сисай, Sisaye=Сисайе, Siyoum=Сийюм, Skunder=Скундер, Soresa=Сореса
  Stefanos=Стефанос, Sufian=Суфиан, Suleman=Сулеман, Surafel=Сурафель, Taamrat=Тамрат
  Taddele=Тадделе, Tadese=Тадесе, Tadesse=Тадессе, Tafese=Тафесе, Tagesse=Тагессе
  Takele=Такеле, Takla=Такла, Tamirat=Тамират, Tamrat=Тамрат, Taresa=Тареса, Tariku=Тарику
  Taye=Тайе, Tayye=Тайе, Teddese=Теддесе, Tedmak=Тедмак, Tefere=Тефере, Teferi=Тефери
  Tegegne=Тегенье, Tekeste=Текесте, Tekeye=Текейе, Tekle=Текле, Teklemariam=Теклемариам
  Temesgen=Темесген, Terefe=Терефе, Tesfasellassie=Тесфаселассие, Tesfaye=Тесфайе
  Tesfu=Тесфу, Teshome=Тешоме, Tessema=Тессема, Tewodros=Теодрос, Tibebe=Тибебе
  Tilahun=Тилахун, Tofik=Тофик, Tolosa=Толоса, Tolossa=Толосса, Tsegaw=Цегау, Tsegaye=Цегайе
  Tsgabu=Цгабу, Tumo=Тумо, Urga=Урга, Wakuma=Вакума, Wallelign=Валлелинь, Welde=Вельде
  Wogene=Вогене, Wohib=Вохиб, Woldemeskel=Вольдемескель, Wondosson=Вондоссон
  Workneh=Воркнех, Worku=Ворку, Wube=Вубе, Wubshet=Вубшет, Yakob=Якоб, Yaqob=Якоб
  Yared=Яред, Ydnekatchew=Йиднекачеу, Yehiel=Йехиэль, Yekeber=Йекебер, Yemane=Йемане
  Yeneneh=Йененех, Yibeltal=Йибельталь, Yihunilign=Йихунилинь, Yitayal=Йитаяль
  Yohannes=Йоханнес, Yomif=Йомиф, Yona=Йона, Yordanos=Йорданос, Zehaye=Зехайе
  Zeragaber=Зерагабер, Zeresenay=Зересенай, Zerihun=Зерихун, Zewde=Зевде, Mariam=Мариам

  Ababel=Абабель, Abeba=Абеба, Abebech=Абебеч
  Aberu=Аберу, Abetchew=Абечу, Abonash=Абонаш, Abrehet=Абрехет, Adanech=Аданеч
  Afwork=Афворк, Agitu=Агиту, Alemaddis=Алемаддис, Alemitu=Алемиту, Alemtsehay=Алемцехай
  Aleshign=Алешинь, Almaz=Алмаз, Altash=Алташ, Amete Selassie=Амете Селассие
  Amane=Амане, Amsale=Амсале, Anchinalu=Анчиналу
  Asayech=Асайеч, Askale=Аскале, Asmirach=Асмирач, Asnakech=Аснакеч, Asnaketch=Аснакеч
  Aster=Астер, Atsede=Ацеде, Atsedeweine=Ацедевейне, Ayelech=Айелеч
  Aynadis=Айнадис, Aynalem=Айналем, Azeb=Азеб, Azemra=Аземра, Bafana=Бафана, Banchayehu=Банчайеху
  Belaynesh=Белайнеш, Bersissa=Берсисса, Bertukan=Бертукан, Betelhem=Бетельхем
  Betlehem=Бетлехем, Betlheme=Бетлехем, Bezabish=Безабиш, Bezunesh=Безунеш, Billene=Биллене
  Birtukan=Биртукан, Birtusew=Биртусеу, Bizunesh=Бизунеш, Bizuwork=Бизуворк
  Bogaletch=Богалеч, Buzunesh=Бузунеш, Dagmawit=Дагмавит, Debola=Дебола, Debretu=Дебрету
  Debrework=Дебреворк, Demitu=Демиту, Derebe=Деребе
  Dihininet=Дихининет, Dinqinesh=Динкинеш, Dire=Дире
  Diribe=Дирибе, Ejegayehu=Эджегайеху, Elfenesh=Эльфенеш, Ellene=Эллене, Elleni=Эллени
  Emebet=Эмебет, Erehima=Эрехима, Etenesh=Этенеш, Etiye=Этийе, Eyeru=Эйеру
  Eyerusalem=Эйерусалем, Fantaye=Фантайе, Fantu=Фанту, Fate=Фате, Fetlework=Фетлеворк
  Feven=Февен, Feyse=Фейсе, Firehiwot=Фирехивот, Firezewid=Фирезевид, Frehiwat=Фрехиват
  Frehiwot=Фрехивот, Freweini=Фревейни, Gadisi=Гадиси, Gelanesh=Геланеш, Gelila=Гелила
  Genet=Генет, Gete=Гете, Getenesh=Гетенеш, Goitetom=Гойтетом, Gotytom=Готитом
  Habben=Хаббен, Haftamnesh=Хафтамнеш, Hamelmal=Хамельмаль, Haven=Хавен, Hawi=Хави
  Hiroute=Хируте, Hirut=Хирут, Hiwot=Хивот
  Ijigayehu=Иджигаеху, Ileni=Илени, Jember=Джембер, Jeti=Джети
  Kalkidan=Калькидан, Kasanesh=Касанеш, Kebedech=Кебедеч, Khalisa=Халиса, Kidist=Кидист
  Konjit=Конджит, Korahubish=Корахубиш, Kore=Коре, Lemlem=Лемлем, Lidiya=Лидия
  Likina=Ликина, Liya=Лия, Loulou=Лулу, Lulit=Лулит, Machbuba=Махбуба, Mahisente=Махисенте
  Mahlet=Махлет, Maigenet=Майгенет, Mamitu=Мамиту, Mare=Маре, Maryam=Мариам, Meaza=Меаза
  Medferiashwork=Медфериашворк, Medina=Медина, Mehret=Мехрет, Mekdes=Мекдес
  Mekides=Мекидес, Melknat=Мелькнат, Menen=Менен, Merima=Мерима, Meron=Мерон
  Meseret=Месерет, Meskerem=Мескерем, Mestawot=Меставот, Mihiret=Михирет, Mihret=Михрет
  Mitike=Митике, Mizan=Мизан, Nardos=Нардос, Netsanet=Нецанет
  Rabel=Рабель, Rahel=Рахель, Reeyot=Рийот, Robe=Робе, Roman=Роман
  Sahle-Work=Сахле-Ворк, Samrawit=Самравит, Seada=Сеада, Seble=Себле, Segenet=Сегенет, Sehin=Сехин
  Selam=Селам, Sembo=Сембо, Senait=Сенаит, Senbere=Сенбере, Sendek=Сендек, Senedu=Сенеду
  Senkenesh=Сенкенеш, Sentayehu=Сентайеху, Serkalem=Серкалем, Shamitu=Шамиту, Sheba=Шеба
  Shewalul=Шевалуль, Shewaregga=Шеварегга, Shewarge=Шеварге, Shiru=Ширу, Shure=Шуре, Silenat=Силенат
  Sinknesh=Синкнеш, Sossina=Соссина, Suhura=Сухура
  Tadelech=Таделеч, Tadu=Таду, Taytu=Таиту, Tebaba Selassie=Тэбаба Селассие
  Tejinesh=Теджинеш, Telela=Телела, Tenagnework=Тенагневорк, Tereza=Тереза
  Tewabech=Тевабеч, Tigist=Тигист, Tiki=Тики, Tiruwork=Тируворк, Tisseme=Тиссеме, Tizita=Тизита
  Tsega=Цега, Tsehay=Цехай, Tsehaytu=Цехайту, Tsige=Циге, Wegahta=Вегахта
  Werknesh=Веркнеш, Wolete=Волете, Workenesh=Воркенеш, Workitu=Воркиту
  Worknesh=Воркнеш, Worqitu=Воркиту, Wude=Вуде
  Yalemtsehay=Ялемцехай, Yeabsera=Йеабсера, Yemodish=Йемодиш
  Yenenesh=Йененеш, Yeshimebet=Йешиэмебет, Yeshshiemebet=Йешиэмебет, Yetnayet=Йетнайет, Yodit=Йодит
  Youdith=Юдит, Zebider=Зебидер, Zemi=Земи, Zemzem=Земзем, Zenebework=Зенабеворк, Zewditu=Заудиту
`);

/** Только то, чего нет среди личных имён или что фамилией пишется иначе. */
export const surnames = dictionary(`
  Abate=Абате, Abreha=Абреха, Abshero=Абшеро, Adilo=Адило, Admasu=Адмасу, Adol=Адол
  Afework=Афеворк, Aga=Ага, Akale=Акале, Alemayo=Алемайо, Aliyu=Алию, Amare=Амаре
  Ashebir=Ашебир, Ashenafi=Ашенафи, Assefa=Асефа, Ayalew=Аялеу, Ayana=Аяна, Badhaso=Бадасо
  Bagibo=Багибо, Basilios=Басилиос, Bayabel=Байябель, Bayeh=Байех, Bedasso=Бедассо, Beka=Бека
  Bekere=Бекере, Belayneh=Белайнех, Benti=Бенти, Berhe=Берхе, Betul=Бетуль, Bikila=Бикила
  Birra=Бирра, Birru=Бирру, Bishaw=Бишау, Bogale=Богале, Butako=Бутако
  Chaltu=Чалту, Daba=Даба, Dagnachew=Даньячеу, Debela=Дебела, Debele=Дебеле, Degefa=Дегефа
  Demeksa=Демекса, Demisse=Демиссе, Demsew=Демсеу, Desalegn=Десалень, Dida=Дида
  Dinka=Динка, Ejigu=Эджигу, Eisa=Эйса, Endelkachew=Эндалькачеу, Engida=Энгида, Eshete=Эшете
  Fatme=Фатме, Fayisa=Файиса, Fekadu=Фекаду, Feleke=Фелеке, Ganno=Ганно, Gebeyehu=Гебейеху
  Mariyam=Марьям, Gebregiorgis=Гебрегиоргис, Gebremariam=Гебремариам
  Gebremeskel=Гебремескель, Gebremichael=Гебремикаэль, Gebresilase=Гебресиласе
  Gelana=Гелана, Gemeda=Гемеда, Geneti=Генети, Gerbaba=Гербаба, Gessesse=Гессессе
  Getnet=Гетнет, Gezahegn=Гезахень, Gidey=Гидей, Giyorgis=Гийоргис
  Gizaw=Гизау, Gobena=Гобена, Godana=Годана, Goshu=Гошу, Grmay=Гирмай, Gubegna=Губенья
  Gudeta=Гудета, Guta=Гута, Gwangul=Гвангуль, Haftu=Хафту, Hailay=Хайлай
  Hawariat=Хавариат, Haymanot=Хайманот, Heywet=Хейвет, Hundessa=Хундесса, Jaberti=Джаберти
  Jarso=Джарсо, Jifar=Джифар, Kedir=Кедир, Kefle=Кефле, Kidanemariam=Киданемариам
  Kifle=Кифле, Kuma=Кума, Lemessa=Лемесса, Mebrahtu=Мебрахту, Mebratu=Мебрату
  Medhin=Медхин, Megersa=Мегерса, Mehary=Мехари, Mekuria=Мекурия, Melekot=Мелекот
  Melke=Мельке, Memuye=Мемуйе, Mengstu=Менгисту, Meresa=Мереса, Merga=Мерга, Mersha=Мерша
  Mesele=Меселе, Molla=Молла, Muleta=Мулета, Nedi=Неди, Nega=Нега, Negewo=Негево
  Neguse=Негусе, Negussie=Негуссие, Nesib=Несиб, Nibret=Нибрет, Panom=Паном, Petros=Петрос
  Redae=Редае, Regassa=Регасса, Reta=Рета, Rogora=Рогора, Safo=Сафо, Sahle=Сахле
  Sapalo=Сапало, Seboka=Себока, Seid=Сеид, Selasse=Селассе, Selassie=Селассие
  Shubissa=Шубисса, Sime=Симе, Tadele=Таделе, Tamene=Тамене, Teki=Теки
  Teklehaimanot=Теклехайманот, Terffa=Терфа, Tesfay=Тесфай, Tiksa=Тикса, Tola=Тола
  Tolesa=Толеса, Tsegay=Цегай, Tsehai=Цехай, Tsehaye=Цехайе, Tufa=Туфа, Tune=Туне, Tura=Тура
  Umer=Умэр, Urgessa=Ургесса, Wale=Вале, Wami=Вами, Wangel=Вангель
  Weldu=Вельду, Welle=Велле, Wendimu=Вендиму, Wolde=Вольде, Woldemariam=Вольдемариам
  Woldu=Вольду, Wudneh=Вуднех, Yalew=Ялеу, Yeshaneh=Йешанех, Yifru=Йифру, Yimer=Йимер
  Yirdaw=Йирдау, Zakkaryas=Заккариас, Zeleke=Зелеке, Zenabu=Зенабу, Zeray=Зерай, Zeru=Зеру
`);
