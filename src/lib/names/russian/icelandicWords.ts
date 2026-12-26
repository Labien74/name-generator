import { dictionary } from "./compose";

/**
 * Исландские имена, фамилии и места по-русски.
 *
 * - «Сигурд|Сигурдур»: слева как в русских переводах саг, справа современная форма;
 * - `fathers` — имена отцов в исландском родительном падеже: `Sigurðs` + `son`;
 * - места стоят в русском родительном: «из Борга».
 */
export const given = dictionary(`
  Adam=Адам, Adele=Адель, Æsa=Эса, Agnar=Агнар, Agnes=Агнес, Ágúst=Август, Aldís=Альдис
  Alexander=Александер, Alexandra=Александра, Álfheiður=Альвхейд, Alfonsina=Альфонсина
  Alfreð=Альфред, Alma=Альма, Amalía=Амалия, Andrea=Андреа, Andri=Андри, Aníta=Анита
  Anna=Анна, Annie=Анни, Anton=Антон, Ari=Ари, Arna=Арна, Arnar=Арнар, Arnbjörg=Арнбьёрг
  Arndís=Арндис, Arngrímur=Арнгрим|Арнгримур, Árni=Арни, Arnljótur=Арнльотур, Arnór=Арнор
  Aron=Арон, Ásbjörn=Асбьёрн, Ásdís=Асдис, Ásgeir=Асгейр, Ásgerður=Асгерд
  Ásgrímur=Асгримур, Ásmundur=Асмунд|Асмундур, Ásta=Аста, Ástríður=Астрид|Астридур
  Atlas=Атлас, Atli=Атли, Auðunn=Аудун, Auður=Ауд|Аудур, August=Август, Axel=Аксель
  Aþena=Атена, Baldur=Бальдур, Baldvin=Бальдвин, Bárður=Бард, Benedikt=Бенедикт
  Bergdís=Бергдис, Berglind=Берглинд, Bergljót=Бергльот, Bergur=Берг|Бергур
  Bergþóra=Бергтора, Birgir=Биргир, Birgitta=Биргитта, Birkir=Биркир, Birna=Бирна
  Bjarki=Бьярки, Bjarni=Бьярни, Björg=Бьёрг, Bjørg=Бьёрг, Björgúlfur=Бьёргульфур
  Björgvin=Бьёргвин, Björk=Бьёрк, Björn=Бьёрн, Böðvar=Бёдвар, Bogi=Боги, Bragi=Браги
  Brandur=Бранд, Bríet=Бриет, Bryndís=Бриндис, Brynjar=Бриньяр, Brynjólfur=Бриньольфур
  Brynjúlfur=Бриньюльфур, Camilla=Камилла, Cecilía=Цецилия, Christian=Кристиан
  Christopher=Кристофер, Daníel=Даниэль, Davíð=Давид, Dora=Дора, Dóra=Доура
  Dorothea=Доротеа, Edda=Эдда, Efemía=Эфемия, Eggert=Эггерт, Egill=Эгиль, Eilífur=Эйлив
  Einar=Эйнар, Eiríkur=Эйрик|Эйрикур, Eleanor=Элеонора, Elín=Элин, Elínborg=Элинборг
  Elísa=Элиса, Elísabet=Элисабет, Elisabeth=Элисабет, Ellen=Эллен, Elmar=Эльмар
  Elsa=Эльза, Embla=Эмбла, Emil=Эмиль, Emilía=Эмилия, Emma=Эмма, Erla=Эрла, Erna=Эрна
  Eva=Ева, Eygló=Эйгло, Eyjólfur=Эйольв|Эйольфур, Eysteinn=Эйстейн, Eyvindur=Эйвинд
  Eyþór=Эйтор, Finnur=Финнур, Flóki=Флоки, Freydís=Фрейдис, Freymóður=Фреймодур
  Friðfinnur=Фридфиннур, Friðgerður=Фридгерд, Friðrik=Фридрик, Friðþjófur=Фридтьофур
  Geir=Гейр, Geirbjörg=Гейрбьёрг, Geirmundur=Гейрмунд, Geirríður=Гейррид, Georgia=Георгия
  Gerður=Гердур, Gestur=Гест|Гестур, Gísli=Гисли, Gissur=Гицур, Gottskálk=Готтскальк
  Gréta=Грета, Grétar=Гретар, Grímur=Грим|Гримур, Gróa=Гроа, Guðbjörg=Гудбьёрг
  Guðbrandur=Гудбранд, Guðfinna=Гудфинна, Guðjón=Гудйон, Guðlaug=Гудлауг, Gudmund=Гудмунд
  Guðmundína=Гудмундина, Guðmundur=Гудмунд|Гудмундур, Guðni=Гудни, Guðný=Гудню
  Guðríður=Гудрид|Гудридур, Guðrún=Гудрун, Gunnar=Гуннар, Gunnhildur=Гуннхильд|Гуннхильдур
  Gunnlaugur=Гуннлауг|Гуннлаугур, Hafdís=Хафдис, Hafliði=Хавлиди|Хафлиди
  Hafsteinn=Хафстейн, Hálfdan=Хальфдан, Halla=Халла, Hallbera=Халльбера, Halldór=Халльдор
  Halldóra=Халльдора, Hallfríður=Халльфрид, Hallgerður=Халльгерд, Hallgrímur=Халльгримур
  Hallur=Халль, Hallveig=Халльвейг, Hámundur=Хамунд, Hanna=Ханна, Hannes=Ханнес
  Hansína=Хансина, Haraldur=Харальд|Харальдур, Hartvig=Хартвиг, Haukur=Хаук|Хаукур
  Héðinn=Хедин, Heiða=Хейда, Helen=Хелен, Helena=Хелена, Helga=Хельга, Helgi=Хельги
  Herborg=Герборг, Herdís=Гердис, Herjólfur=Херьольв, Hermann=Герман, Hildur=Хильд|Хильдур
  Hilmar=Хильмар, Hjalti=Хьяльти, Hjörtur=Хьёртур, Hlíf=Хлив, Hlynur=Хлинур
  Holger=Хольгер, Hörður=Хёрдур, Höskuldur=Хёскульд, Hrafn=Храфн, Hrafnhildur=Храфнхильдур
  Hrólfur=Хрольв, Hulda=Хульда, Illugi=Иллуги, Indriði=Индриди, Inga=Инга, Ingi=Инги
  Ingibjörg=Ингибьёрг, Ingimar=Ингимар, Ingimundur=Ингимунд|Ингимундур, Ingólfur=Ингольв
  Ingunn=Ингунн, Irma=Ирма, Ísleifur=Ислейфур, Ísólfur=Исольфур, Jakob=Якоб
  Jakobína=Якобина, Jochum=Йохум, Jófríður=Йофрид, Johan=Йохан, Jóhann=Йоханн
  Jóhanna=Йоханна, Johannes=Йоханнес, Jóhannes=Йоханнес, John=Джон, Jökull=Йёкуль, Jón=Йон
  Jóna=Йона, Jónas=Йонас, Jónína=Йонина, Jóreiður=Йорейд, Jörundur=Йорунд|Йорундур
  Jórunn=Йорунн, Jósefína=Йозефина, Juliana=Юлиана, Júlíana=Юлиана, Júlíus=Юлиус
  Karen=Карен, Kári=Кари, Karl=Карл, Karólína=Каролина, Katla=Катла, Katrin=Катрин
  Katrín=Катрин, Ketill=Кетиль, Kjartan=Кьяртан, Klængur=Клэнг, Klemens=Клеменс, Knud=Кнуд
  Kolbeinn=Кольбейн, Kolfinna=Кольфинна, Konráð=Конрад, Kristín=Кристин, Kristinn=Кристинн
  Kristján=Кристьян, Kristjana=Кристьяна, Kristófer=Кристофер, Kristrún=Криструн
  Lára=Лара, Lárus=Ларус, Laufey=Лауфей, Leifur=Лейв, Lilja=Лилья, Linda=Линда
  Ljótur=Льот, Loftur=Лофт|Лофтур, Logi=Логи, Louisa=Луиза, Magdalena=Магдалена
  Magnus=Магнус, Magnús=Магнус, Máni=Мани, Már=Мар, Margrét=Маргрет, María=Мария
  Markús=Маркус, Marta=Марта, Marteinn=Мартейн, Martin=Мартин, Matthías=Маттиас
  Matthildur=Маттхильдур, Mikael=Микаэль, Narfi=Нарви, Nicoline=Николине, Niels=Нильс
  Níels=Ниэльс, Nikulás=Никулас, Nina=Нина, Oddný=Оддню|Оддни, Oddur=Одд|Оддур
  Ögmundur=Эгмунд, Olaf=Олаф, Ólafur=Олав|Олафур, Óliver=Оливер, Ólöf=Олёв, Önundur=Энунд
  Örlygur=Эрлюг, Ormur=Орм, Örn=Эрн, Orri=Орри, Óskar=Оскар, Otkatla=Откатла, Páll=Палль
  Pálmi=Пальми, Pétur=Петур, Ragna=Рагна, Ragnar=Рагнар, Ragnheiður=Рагнхейд|Рагнхейдур
  Rakel=Ракель, Rannveig=Раннвейг, Rebekka=Ребекка, Reynir=Рейнир, Ríkarður=Рикардур
  Róbert=Роберт, Rósa=Роза, Sæmundur=Сэмунд, Saga=Сага, Samuel=Самуэль, Samúel=Самуэль
  Sandra=Сандра, Sara=Сара, Sigfús=Сигфус, Sighvatur=Сигват, Sigmundur=Сигмунд
  Signý=Сигню, Sigríður=Сигрид|Сигридур, Sigrún=Сигрун, Sigtryggur=Сигтриггур
  Sigurður=Сигурд|Сигурдур, Sigurjón=Сигурйон, Sigurrós=Сигуррос, Sigvaldi=Сигвальди
  Skapti=Скафти, Skuli=Скули, Skúli=Скули, Snæbjörn=Снэбьёрн, Snorri=Снорри, Soffía=София
  Sólborg=Сольборг, Sóley=Солей, Sólveig=Сольвейг, Sölvi=Сёльви, Stefán=Стефан
  Stefania=Стефания, Steingrímur=Стейнгримур, Steinn=Стейн, Steinunn=Стейнунн
  Steinvör=Стейнвёр, Stephan=Стефан, Sturla=Стурла, Styrmir=Стюрмир, Sunna=Сунна
  Svavar=Свавар, Sveinbjörn=Свейнбьёрн, Sveinn=Свейн, Teitur=Тейт, Telma=Тельма
  Thelma=Тельма, Theódór=Теодор, Thomas=Томас, Thor=Тор, Tinna=Тинна, Tómas=Томас
  Torfi=Торви|Торфи, Torkel=Торкель, Tryggvi=Триггви, Úlfur=Ульв, Una=Уна, Unnur=Уннур
  Valdimar=Вальдимар, Valgerður=Вальгерд|Вальгердур, Valtýr=Вальтир, Védís=Ведис
  Viðar=Видар, Vigdís=Вигдис, Vigfús=Вигфус, Viktor=Виктор, Viktoría=Виктория
  Vilborg=Вильборг, Vilhjálmur=Вильхьяльмур, Vilmundur=Вильмундур, Yngvildur=Ингвильд
  Þjóðhildur=Тьодхильд, Þór=Тор, Þóra=Тора, Þórarinn=Торарин, Þorbergur=Торбергур
  Þórbergur=Торбергур, Þorbjörg=Торбьёрг, Þorbjörn=Торбьёрн, Þórdís=Тордис
  Þórður=Торд|Тордур, Þorgeir=Торгейр, Þorgerður=Торгерд, Þorgils=Торгильс
  Þorgrímur=Торгрим, Þórhildur=Торхильд, Þórir=Торир, Þorkatla=Торкатла, Þorkell=Торкель
  Þorlákur=Торлак, Þorlaug=Торлауг, Þorleifur=Торлейв|Торлейфур, Þormóður=Тормод|Тормодур
  Þórný=Торню, Þórólfur=Торольв, Þorsteinn=Торстейн, Þórunn=Торунн
  Þorvaldur=Торвальд|Торвальдур, Þorvarður=Торвард, Þuríður=Турид|Туридур
`);

export const surnames = dictionary(`
  Andersen=Андерсен, Arnalds=Арнальдс, Bergmann=Бергман, Berndsen=Берндсен
  Blöndal=Блёндаль, Briem=Брим, Cahill=Кэхилл, Eldjárn=Эльдьярн, Eydal=Эйдаль
  Fjeldsted=Фьельдстед, Forberg=Форберг, Frede=Фреде, Gaetz=Гетц, Geirdal=Гейрдаль
  Guðjohnsen=Гудьонсен, Hafstein=Хафстейн, Hansen=Хансен, Hjaltalín=Хьяльталин
  Jensen=Йенсен, Johannessen=Йоханнессен, Johnsen=Йонсен, Johnson=Джонсон, Julius=Юлиус
  Köcher=Кёхер, Kvaran=Кваран, Melsted=Мельстед, Meulenberg=Мёленберг, Möller=Мёллер
  Morini=Морини, Morthens=Мортенс, Nielsen=Нильсен, Nordal=Нордаль, Norðdahl=Норддаль
  Olsen=Ольсен, Ólsen=Ольсен, Petersen=Петерсен, Scheving=Скевинг, Stephensen=Стефенсен
  Strada=Страда, Thorarensen=Тораренсен, Thorlacius=Торлациус, Thoroddsen=Тороддсен
  Thors=Торс, Waage=Воге, Zimsen=Симсен, Zoëga=Соэга
`);

export const fathers = dictionary(`
  Aðalsteins=Адальстейнс, Agnars=Агнарс, Alexanders=Александерс, Ara=Ара, Aras=Арас
  Árna=Арна, Arnar=Арнар, Arnars=Арнарс, Árnas=Арнас, Arngríms=Арнгримс, Arnórs=Арнорс
  Arons=Аронс, Ásbjarnar=Асбьярнар, Ásgeirs=Асгейрс, Ásmundar=Асмундар, Atla=Атла
  Atlas=Атлас, Auðuns=Аудунс, Baldurs=Бальдурс, Baldvins=Бальдвинс, Bárðar=Бардар
  Benedikts=Бенедиктс, Bergs=Бергс, Birgis=Биргис, Bjarna=Бьярна, Bjarnas=Бьярнас
  Bjorn=Бьёрн, Bjorns=Бьёрнс, Björns=Бьёрнс, Böðvars=Бёдварс, Braga=Брага, Bragas=Брагас
  Brands=Брандс, Brynjólfs=Бриньольфс, Davíðs=Давидс, Eðvalds=Эдвальдс, Eggerts=Эггертс
  Egils=Эгильс, Eilífs=Эйлифс, Einars=Эйнарс, Eiríks=Эйрикс, Erlings=Эрлингс
  Eyjólfs=Эйольфс, Eyolf=Эйольф, Eyolfs=Эйольфс, Eysteins=Эйстейнс, Eyvindar=Эйвиндар
  Finns=Финнс, Flóka=Флока, Friðjóns=Фридйонс, Friðriks=Фридрикс, Garðars=Гардарс
  Geirmundar=Гейрмундар, Geirs=Гейрс, Gests=Гестс, Gisla=Гисла, Gísla=Гисла, Gislas=Гислас
  Gíslas=Гислас, Gissurar=Гицурар, Gottskálks=Готтскалькс, Gríms=Гримс
  Guðbrands=Гудбрандс, Guðjóns=Гудйонс, Guðlaugs=Гудлаугс, Guðmunds=Гудмундс, Guðna=Гудна
  Guðnas=Гуднас, Gunnars=Гуннарс, Gunnlaugs=Гуннлаугс, Gylfa=Гильфа, Gylfas=Гильфас
  Hafliða=Хафлида, Hafsteins=Хафстейнс, Hálfdanar=Хальфданар, Halldórs=Халльдорс
  Hallgríms=Халльгримс, Halls=Халльс, Hámundar=Хамундар, Hannesar=Ханнесар
  Haralds=Харальдс, Harðar=Хардар, Harðars=Хардарс, Hauks=Хаукс, Helga=Хельга
  Helgas=Хельгас, Herjólfs=Херьольфс, Hermanns=Германнс, Hilmars=Хильмарс
  Hjálmars=Хьяльмарс, Hjartar=Хьяртар, Hjartars=Хьяртарс, Höskulds=Хёскульдс
  Hrafns=Храфнс, Hrólfs=Хрольфс, Illuga=Иллуга, Inga=Инга, Ingas=Ингас
  Ingimundar=Ингимундар, Ingólfs=Ингольфс, Ingvars=Ингварс, Ísleifs=Ислейфс
  Ísólfs=Исольфс, Jakobs=Якобс, Jens=Йенс, Jóhannes=Йоханнес, Jóhanns=Йоханнс, Johns=Йонс
  Jónas=Йонас, Jóns=Йонс, Jörundar=Йорундар, Josefs=Йозефс, Karls=Карлс, Ketils=Кетильс
  Kjartans=Кьяртанс, Klængs=Клэнгс, Kolbeins=Кольбейнс, Kristins=Кристинс
  Kristjans=Кристьянс, Kristjáns=Кристьянс, Leifs=Лейфс, Ljóts=Льотс, Lofts=Лофтс
  Magnús=Магнус, Mána=Мана, Margeirs=Маргейрс, Markús=Маркус, Marteins=Мартейнс, Más=Мас
  Narfa=Нарва, Nikulás=Никулас, Odds=Оддс, Ögmunds=Эгмундс, Óla=Ола, Olafs=Олафс
  Ólafs=Олафс, Ólas=Олас, Ómars=Омарс, Önundar=Энундар, Örlygs=Эрлюгс, Orms=Ормс
  Oskars=Оскарс, Óskars=Оскарс, Pálma=Пальма, Pálmas=Пальмас, Páls=Палльс, Péturs=Петурс
  Ragnars=Рагнарс, Sæmundar=Сэмундар, Samúels=Самуэльс, Sighvats=Сигватс
  Sigmundar=Сигмундар, Sigurbjörns=Сигурбьёрнс, Sigurðar=Сигурдар, Sigurðars=Сигурдарс
  Sigurðs=Сигурдс, Sigurjóns=Сигурйонс, Skúla=Скула, Snæbjarnar=Снэбьярнар, Snorra=Снорра
  Stefáns=Стефанс, Steingríms=Стейнгримс, Steins=Стейнс, Stephans=Стефанс, Sturlu=Стурлу
  Sturlus=Стурлус, Styrmis=Стюрмис, Svavars=Сваварс, Sveinbjarnar=Свейнбьярнар
  Sveins=Свейнс, Sverris=Сверрис, Teits=Тейтс, Thorleifs=Торлейфс, Thorstein=Торстейн
  Thorsteins=Торстейнс, Tómas=Томас, Torfa=Торфа, Trausta=Трауста, Traustas=Траустас
  Tryggva=Триггва, Tryggvas=Триггвас, Úlfs=Ульфс, Vals=Вальс, Viðars=Видарс, Vigfús=Вигфус
  Vilhjálms=Вильхьяльмс, Þórarins=Тораринс, Þorbjörns=Торбьёрнс, Þórðar=Тордар
  Þórðars=Тордарс, Þorgeirs=Торгейрс, Þorgils=Торгильс, Þorgríms=Торгримс, Þóris=Торис
  Þorkels=Торкельс, Þorláks=Торлакс, Þorleifs=Торлейфс, Þormóðs=Тормодс, Þórólfs=Торольфс
  Þorsteins=Торстейнс, Þorvalds=Торвальдс, Þorvarðar=Торвардар
`);

export const places = dictionary(`
  Bergþórshvoll=Бергторсхволя, Borg=Борга, Haukadalur=Хаукадаля, Helgafell=Хельгафелля
  Hlíðarendi=Хлидаренди, Hof=Хофа, Hólar=Холара, Hvammur=Хвамма, Oddi=Одди
  Reykholt=Рейкхольта, Reykjavík=Рейкьявика, Sauðafell=Саудафелля, Skálholt=Скаульхольта
`);

export const titles = dictionary(`
  Amtmaður=Наместник, Landfógeti=Казначей, Sýslumaður=Окружной Судья, Lögmaður=Судья
  Biskup=Епископ, Prófastur=Настоятель, Prestur=Священник, Hreppstjóri=Староста
  Landlæknir=Лекарь, Bóndi=Хозяин, Húsfreyja=Хозяйка, Frú=Фру, Jómfrú=Девица
  Maddama=Мадам, Yfirsetukona=Повитуха, Ekkja=Вдова, Goði=Годи
  Lögsögumaður=Законоговоритель, Allsherjargoði=Верховный Годи
  Landnámsmaður=Первопоселенец, Höfðingi=Вождь, Stýrimaður=Кормчий, Berserkur=Берсерк
  Gyðja=Жрица, Landnámskona=Первопоселенка, Seiðkona=Колдунья, Ljósmóðir=Повитуха
  Skáld=Скальд, Ábóti=Аббат, Djákni=Дьякон, Abbadís=Аббатиса, Einsetukona=Затворница
  Skáldkona=Скальд, Hirðstjóri=Наместник, Riddari=Рыцарь, Ráðsmaður=Управляющий
  Hústrú=Хозяйка, Príorinna=Приоресса
`);
