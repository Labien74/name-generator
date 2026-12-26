import { dictionary } from "./compose";

/**
 * Мальтийские имена и фамилии по-русски. Английские и итальянские слова Мальты
 * лежат в словарях этих языков, здесь только то, чего там нет.
 */
export const given = dictionary(`
  Alexandro=Александро, Alexia=Алексия, Alfons=Альфонс, Aloisio=Алоизио, Amadeo=Амадео
  Anġela=Анджела, Anġeliku=Анджелику, Annetto=Аннетто, Antida=Антида, Antonius=Антониус
  Auguste=Огюст, Ayrton=Айртон, Baldassare=Бальдассаре, Beatrix=Беатрикс, Benigno=Бениньо
  Berkeley=Беркли, Buchan=Бакан, Ċensu=Ченсу, Ċetta=Четта, Ċettina=Четтина
  Christabelle=Кристабель, Claudette=Клодетт, Claudine=Клодин, Dorianne=Дориан
  Edwyn=Эдвин, Enrique=Энрике, Etienne=Этьен, Francis Xavier=Фрэнсис Ксавьер
  Franklyn=Франклин, Frans=Франс, Fredu=Фреду, Ġan=Джан, Ġanni=Джанни, Gasper=Гаспер
  Gavino=Гавино, Gejtu=Гейту, Ġemma=Джемма, Ġorġ=Джордж, Ġużè=Джузе, Ġużeppi=Джузеппи
  Ġwanni=Джуанни, Hannibal=Ганнибал, Icilio=Ичилио, Ignác=Игнац, Jean-Paul=Жан-Поль
  Josette=Жозетт, Jurgen=Юрген, Karm=Карм, Karmenu=Кармену, Karmni=Кармни, Karol=Кароль
  Kaya=Кая, Klara=Клара, Lazzaro=Ладзаро, Leli=Лели, Ludovik=Людовик, Magdalene=Магдалена
  Manwel=Манвель, Marcelle=Марсель, Marija=Мария, Marthese=Мартез, Melchiorre=Мелькиорре
  Melita=Мелита, Michelina=Микелина, Mikelina=Микелина, Mikiel=Микиэль, Miriana=Мириана
  Napoleone=Наполеоне, Nazzareno=Надзарено, Nestu=Несту, Nikol=Николь, Ninu=Нину
  Norbert=Норберт, Ondina=Ондина, Paolino=Паолино, Pawlu=Паулу, Pietru=Пьетру, Pippo=Пиппо
  Publio=Публио, Publius=Публий, Rokku=Рокку, Ruggieru=Руджеру, Rużar=Рузар
  Salvino=Сальвино, Salvu=Сальву, Silvestru=Сильвестру, Sunny=Санни, Thea=Теа
  Tonina=Тонина, Toninu=Тонину, Tonio=Тонио, Turu=Туру, Vitorin=Виторин, Wenzu=Венцу
  Wistin=Вистин, Yana=Яна, Yanika=Яника, Zarenu=Царену
`);

export const surnames = dictionary(`
  Abela=Абела, Adami=Адами, Agius=Аджиус, Anastasi=Анастази, Apap=Апап, Aquilina=Аквилина
  Asciak=Ашак, Ashe=Эш, Attard=Аттард, Azzopardi=Аццопарди, Bajada=Баяда
  Baldacchino=Балдаккино, Bartolo=Бартоло, Bary=Бари, Bencini=Бенчини, Bezzina=Беццина
  Bland=Бленд, Boffa=Боффа, Bonavia=Бонавия, Bonello=Бонелло, Bonnici=Бонничи, Borg=Борг
  Brenan=Бренан, Briffa=Бриффа, Briguglio=Бригульо, Brincat=Бринкат, Buhagiar=Бухаджар
  Busuttil=Бусуттил, Butcher=Бутчер, Buttigieg=Буттиджич, Cachia=Какия, Calì=Кали
  Calleia=Каллея, Calleja=Каллея, Callus=Каллус, Calvert=Калверт, Camilleri=Камиллери
  Cardona=Кардона, Caruana=Каруана, Casha=Кашша, Casolani=Казолани, Cassar=Кассар
  Cassola=Кассола, Castagna=Кастанья, Cauchi=Кауки, Cefai=Чефай, Chetcuti=Четкути
  Chichester=Чичестер, Chircop=Чиркоп, Cilia=Чилья, Coleiro=Колейро, Collinson=Коллинсон
  Cordina=Кордина, Cotter=Коттер, Cremona=Кремона, Cumbo=Кумбо, Curmi=Курми
  Cuschieri=Кускьери, Cutajar=Кутаяр, Dalli=Далли, Darmanin=Дарманин, De Marco=Де Марко
  Debattista=Дебаттиста, Debono=Дебоно, Defly=Дефли, Demanuele=Демануэле, Despott=Деспотт
  Diacono=Диаконо, Dieudé=Дьёде, Dimech=Димек, Dingli=Дингли, Dougall=Дугалл, Dwane=Дуэйн
  Ellul=Эллул, Falzon=Фальцон, Farrugia=Фарруджа, Fawkes=Фокс, Fenech=Фенек, Ferris=Феррис
  ffrench-Mullen=Френч-Маллен, Finnerty=Финнерти, Formosa=Формоза, Fox-Pitt=Фокс-Питт
  Frendo=Френдо, Friggieri=Фриджери, Gaffiero=Гаффьеро, Galea=Галеа, Galizia=Галиция
  Ganado=Ганадо, Gauci=Гаучи, Gerada=Джерада, Gonzi=Гонци, Gotha=Гота, Grech=Грекк
  Grima=Грима, Gulia=Гулия, Inglott=Инглотт, Inguanez=Ингванец, Lane-Fox=Лейн-Фокс
  Levanzin=Леванцин, Lushington=Лашингтон, MacMahon=Макмахон, Magri=Магри, Mallia=Маллия
  Manduca=Мендука, Marks=Маркс, Matrenza=Матренца, McGillivray=Макгилливрей, Meli=Мелли
  Mercer=Мерсер, Mercieca=Мерчека, Micallef=Микаллеф, Mifsud=Мифсуд, Miruzzi=Мируцци
  Mizzi=Мицци, Montebello=Монтебелло, Muscat=Мускат, Nani=Нани, Nicholl=Николл
  Nixon=Никсон, Olivier=Оливье, Panzavecchia=Панцавеккья, Piro=Пиро, Pirotta=Пиротта
  Portelli=Портелли, Preca=Прека, Preziosi=Прециози, Psaila=Псаила, Pullicino=Пулличино
  Randon=Рандон, Rapinett=Рапинетт, Rappard=Раппард, Refalo=Рефало, Renault=Рено
  Ruggier=Руджер, Sacco=Сакко, Sachsen=Саксен, Said=Саид, Saliba=Салиба, Sammut=Саммут
  Samut=Самут, Sant=Сант, Savona=Савона, Sceberras=Шеберрас, Scerri=Шерри
  Schembri=Скембри, Schira=Скира, Sciberras=Шиберрас, Scicluna=Шиклуна, Sciortino=Шортино
  Serracino=Серрачино, Spiteri=Спитери, Strickland=Стрикленд, Sultana=Султана
  Tabone=Табоне, Tagliaferro=Тальяферро, Telfer=Телфер, Testaferrata=Тестаферрата
  Theuma=Теума, Tonna-Barthet=Тонна-Бартет, Tortell=Тортелл, Tufnell=Тафнелл
  Van Straubenzee=Ван Страубензе, Vassalli=Вассалли, Vassallo=Вассалло, Vella=Велла
  Vincenti=Винченти, Whitmore=Уитмор, Wolff=Вольф, Xuereb=Шуэреб, Zacchini=Дзаккини
  Zahra=Захра, Zammit=Заммит, Zerafa=Зерафа
`);

export const titles = dictionary(`
  Sir=Сэр, Constable=Констебль
`);
