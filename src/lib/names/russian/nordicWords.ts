import { dictionary } from "./compose";

/**
 * Датские, норвежские и шведские имена, фамилии и места по-русски.
 *
 * - «Йохан|Юхан»: слева датская форма, справа норвежская и шведская;
 * - `givenByCulture` — шведские имена, которые у соседей звучат иначе;
 * - средневековые имена — как в русских книгах о викингах: Харальд, Кнут, Сигрид;
 * - места стоят в родительном падеже: «из Уппсалы».
 */
export const given = dictionary(`
  Aage=Оге, Aagot=Огот, Aase=Осе, Abel=Абель, Abraham=Абрахам, Absalon=Абсалон, Adam=Адам
  Adolf=Адольф, Adolph=Адольф, Adolphine=Адольфине, Åfrid=Африд, Agda=Агда, Agmund=Агмунд
  Agnar=Агнар, Agnes=Агнес, Agneta=Агнета, Agnete=Агнете, Ågot=Агот, Åke=Оке, Aksel=Аксель
  Albert=Альберт, Alberte=Альберте, Albertina=Альбертина, Albin=Альбин
  Aleksander=Александер, Alexander=Александер, Alexandra=Александра, Alf=Альф
  Alfhild=Альфхильд, Alfred=Альфред, Algot=Альгот, Alice=Алиса, Allan=Аллан, Alma=Альма
  Ålov=Алов, Alv=Альв, Alva=Альва, Alvhild=Альвхильд, Amalia=Амалия, Amalie=Амалие
  Amanda=Аманда, Amund=Амунд, Anders=Андерс, André=Андре, Andrea=Андреа, Andreas=Андреас
  Ane=Ане, Anette=Анетте, Anita=Анита, Ann=Анн, Anna=Анна, Anne=Анне, Annelise=Аннелисе
  Annette=Аннетте, Annika=Анника, Ansten=Анстен, Antoinette=Антуанетта, Anton=Антон
  Anund=Анунд, Arild=Арильд, Arn=Арн, Arne=Арне, Arnfast=Арнфаст, Arnljot=Арнльот
  Arnold=Арнольд, Arnt=Арнт, Ärnvi=Эрнви, Arthur=Артур, Artur=Артур, Arvid=Арвид, Åsa=Аса
  Asbjørn=Асбьёрн, Åsbjörn=Асбьёрн, Åse=Осе, Asfrid=Асфрид, Asger=Асгер, Åsgerd=Асгерд
  Asgot=Асгот, Åsgöt=Асгёт, Askatla=Аскатла, Aslak=Аслак, Aslaug=Аслауг, Asmund=Асмунд
  Åsmund=Асмунд, Asser=Ассер, Assur=Ассур, Asta=Аста, Astrid=Астрид, Åsulv=Асульв, Aud=Ауд
  Audfinn=Аудфинн, Audun=Аудун, August=Август, Augusta=Августа, Aurora=Аврора, Axel=Аксель
  Balle=Балле, Barbara=Барбара, Barbro=Барбру, Bård=Бард, Baugeid=Баугейд, Beata=Беата
  Beate=Беате, Benedicta=Бенедикта, Benedikt=Бенедикт, Benedikta=Бенедикта
  Bengerd=Бенгерд, Bengt=Бенгт, Bengta=Бенгта, Benjamin=Беньямин, Bent=Бент, Bente=Бенте
  Bera=Бера, Bergljot=Бергльот, Berit=Берит, Bernhard=Бернхард, Bernt=Бернт, Berte=Берте
  Bertha=Берта, Bertil=Бертиль, Betty=Бетти, Betzy=Бетси, Birger=Биргер, Birgit=Биргит
  Birgitta=Биргитта, Birgitte=Биргитте, Birte=Бирте, Birthe=Бирте, Bjarne=Бьярне
  Bjørg=Бьёрг, Björn=Бьёрн, Bjørn=Бьёрн, Blanka=Бланка, Bo=Бо, Bodfrid=Бодфрид
  Bodil=Бодиль, Børge=Бёрге, Borghild=Боргхильд, Börje=Бёрье, Botild=Ботильд
  Botulf=Ботульф, Botvid=Ботвид, Bove=Бове, Brita=Брита, Britt=Бритт, Britta=Бритта
  Broder=Бродер, Bror=Брур, Bruse=Брусе, Brynjulf=Брюньюльв, Brynjulv=Брюньюльв
  Brynolf=Брюнольф, Buris=Бурис, Camilla=Камилла, Carin=Карин, Carina=Карина, Carl=Карл
  Carl Gustaf=Карл Густаф, Carla=Карла, Carolina=Каролина, Caroline=Каролине
  Carsten=Карстен, Caspar=Каспар, Casper=Каспер, Catharina=Катарина, Cathrine=Катрине
  Cecilia=Сесилия, Cecilie=Сесилие, Charles=Чарльз, Charlie=Чарли, Charlotta=Шарлотта
  Charlotte=Шарлотте, Christen=Кристен, Christence=Кристенсе, Christer=Кристер
  Christian=Кристиан, Christiane=Кристиане, Christiern=Кристьерн, Christina=Кристина
  Christine=Кристине, Christoffer=Кристоффер, Christopher=Кристофер, Claes=Клаас
  Clara=Клара, Claus=Клаус, Conrad=Конрад, Dag=Даг, Dagmar=Дагмар, Dagny=Дагни
  Daniel=Даниэль, David=Давид, Dennis=Деннис, Didrik=Дидрик, Ditlev=Дитлев, Ditte=Дитте
  Dorotea=Доротея, Dorothea=Доротеа, Dorte=Дорте, Dorthe=Дорте, Dorthea=Дортеа
  Dyveke=Дювеке, Ebba=Эбба, Ebbe=Эббе, Edele=Эделе, Edith=Эдит, Eduard=Эдуард
  Edvard=Эдвард, Edvin=Эдвин, Edward=Эдвард, Egil=Эгиль, Eiler=Эйлер, Eiliv=Эйлив
  Einar=Эйнар, Eindride=Эйндриде, Eirik=Эйрик, Eivind=Эйвинд, Ejnar=Эйнар, Elen=Элен
  Eleonora=Элеонора, Eli=Эли, Elias=Элиас, Elin=Элин, Eline=Элине, Elis=Элис, Elisa=Элиса
  Elisabet=Элисабет, Elisabeth=Элисабет, Elise=Элисе, Ella=Элла, Ellen=Эллен, Ellie=Элли
  Elna=Эльна, Elne=Эльне, Elof=Элоф, Elsa=Эльза, Else=Эльсе, Elsebe=Эльсебе, Elton=Элтон
  Elvira=Эльвира, Emanuel=Эмануэль, Emelie=Эмели, Emil=Эмиль, Emilia=Эмилия, Emilie=Эмилие
  Emma=Эмма, Emmy=Эмми, Emund=Эмунд, Engelbrekt=Энгельбрект, Erengisle=Эренгисле
  Eric=Эрик, Erik=Эрик, Erika=Эрика, Erland=Эрланд, Erlend=Эрленд, Erling=Эрлинг
  Ernst=Эрнст, Esben=Эсбен, Esbern=Эсберн, Esger=Эсгер, Eske=Эске, Eskil=Эскиль
  Espen=Эспен, Ester=Эстер, Esther=Эстер, Estrid=Эстрид, Eufemia=Евфимия, Eva=Ева
  Even=Эвен, Eystein=Эйстейн, Fanny=Фанни, Faste=Фасте, Fastlög=Фастлёг
  Ferdinand=Фердинанд, Filip=Филип, Filippa=Филиппа, Filippus=Филиппус, Finn=Финн
  Flemming=Флемминг, Folke=Фольке, Folkvi=Фолькви, Folmer=Фольмер, Frans=Франс
  Frants=Франц, Frantz=Франц, Frederik=Фредерик, Frederikke=Фредерикке, Fredrik=Фредрик
  Fredrika=Фредрика, Fredrikke=Фредрикке, Freja=Фрейя, Frida=Фрида, Friedrich=Фридрих
  Frithiof=Фритьоф, Frithjof=Фритьоф, Frits=Фриц, Fritz=Фриц, Frode=Фроде, Frögärd=Фрёгерд
  Frösten=Фрёстен, Fullhuge=Фулльхуге, Gabriel=Габриэль, Gabrielle=Габриэлле, Gaute=Гауте
  Geir=Гейр, Geirmund=Гейрмунд, Georg=Георг, Gerd=Герд, Gerda=Герда, Gerhard=Герхард
  Gertrud=Гертруд, Gillög=Гиллёг, Gisl=Гисль, Gislög=Гислёг, Gjeble=Йеббле
  Gjermund=Йермунд, Gjertrud=Йертруд, Gnupa=Гнупа, Godfred=Годфред, Göran=Йоран, Gorm=Горм
  Görvel=Гёрвель, Gørvel=Гёрвель, Gösta=Йоста, Gottfrid=Готфрид, Gregers=Грегерс
  Gregorius=Грегориус, Greta=Грета, Grete=Грете, Grethe=Грете, Grim=Грим
  Grimkjell=Гримкель, Gro=Гро, Gudbrand=Гудбранд, Gudfast=Гудфаст, Gudfrid=Гудфрид
  Gudlög=Гудлёг, Gudmund=Гудмунд, Gudrid=Гудрид, Gudrød=Гудрёд, Gudrun=Гудрун
  Gulbrand=Гульбранд, Gullik=Гуллик, Gullög=Гуллёг, Gun=Гун, Gunhild=Гунхильд
  Gunilla=Гунилла, Gunn=Гунн, Gunnar=Гуннар, Gunnbjørn=Гуннбьёрн, Gunnel=Гуннель
  Gunnhild=Гуннхильд, Gunnulf=Гуннульф, Gunnvor=Гуннвор, Guri=Гури, Guro=Гуро
  Gustaf=Густаф, Gustav=Густав, Gustava=Густава, Guttorm=Гутторм, Gyda=Гюда, Gyde=Гюде
  Gyrid=Гюрид, Haakon=Хокон, Hafrid=Хафрид, Håkan=Хокан, Håkon=Хокон, Halfdan=Хальфдан
  Hallbjørn=Халльбьёрн, Halldor=Халльдор, Hallkjell=Халлькель, Hallvard=Халльвард
  Halsten=Хальстен, Halvard=Хальвард, Halvdan=Хальвдан, Halvor=Хальвор, Hanna=Ханна
  Hanne=Ханне, Hans=Ханс, Hansine=Хансине, Harald=Харальд, Hardeknud=Хардекнуд
  Hårek=Харек, Harriet=Харриет, Harry=Гарри, Hasting=Хастинг, Håvard=Ховард
  Havtore=Хавторе, Hedda=Хедда, Hedevig=Хедевиг, Hedvig=Хедвиг, Hege=Хеге, Heidi=Хейди
  Heinrich=Генрих, Helena=Хелена, Helene=Хелене, Helga=Хельга, Helge=Хельге, Helle=Хелле
  Helvig=Хельвиг, Hemming=Хемминг, Henning=Хеннинг, Henny=Хенни, Henriette=Генриетте
  Henrik=Хенрик, Henry=Генри, Herdis=Гердис, Herjulf=Херьюльв, Herluf=Герлуф
  Herman=Герман, Hervor=Хервёр, Hild=Хильд, Hilda=Хильда, Hilde=Хильде
  Hildegard=Хильдегард, Hilding=Хильдинг, Hildur=Хильдур, Hilma=Хильма, Hjalmar=Яльмар
  Holger=Хольгер, Holmdis=Хольмдис, Holmfast=Хольмфаст, Holmfrid=Хольмфрид
  Holmger=Хольмгер, Holmlög=Хольмлёг, Holmsten=Хольмстен, Horik=Хорик, Hugo=Хуго
  Hulda=Хульда, Ib=Иб, Iben=Ибен, Ida=Ида, Igulbjörn=Игульбьёрн, Ines=Инес, Inga=Инга
  Inge=Инге, Ingebjørg=Ингебьёрг, Ingeborg=Ингеборг, Ingefast=Ингефаст, Ingegerd=Ингегерд
  Ingegjerd=Ингегерд, Ingelev=Ингелев, Ingemar=Ингемар, Inger=Ингер, Ingerd=Ингерд
  Ingerun=Ингерун, Ingetora=Ингетора, Ingfrid=Ингфрид, Ingjald=Ингьяльд, Ingolf=Ингольв
  Ingrid=Ингрид, Ingvald=Ингвальд, Ingvar=Ингвар, Ingvild=Ингвильд, Irene=Ирене
  Isabelle=Изабель, Isak=Исак, Israel=Исраэль, Isrid=Исрид, Ivan=Иван, Ivar=Ивар
  Iver=Ивер, Jacob=Якоб, Jacobine=Якобине, Jakob=Якоб, Jan=Ян, Jarlabanke=Ярлабанке
  Jenny=Йенни, Jens=Йенс, Jep=Йеп, Jeppe=Йеппе, Jesper=Йеспер, Jessica=Джессика
  Jette=Йетте, Joachim=Иоахим, Joakim=Йоаким, Joel=Йоэль, Johan=Йохан|Юхан, Johann=Иоганн
  Johanna=Юханна, Johanne=Йоханне|Юханне, Johannes=Йоханнес|Юханнес, John=Джон, Jon=Йон
  Jonas=Йонас, Jonathan=Йонатан, Jöns=Йёнс, Jørgen=Йорген, Jørn=Йорн, Jorund=Йорунд
  Jørund=Йорунд, Jorunn=Йорунн, Josef=Йозеф, Josefin=Йозефин, Josefina=Йозефина
  Josefine=Йозефине, Josephine=Йозефине, Julia=Юлия, Juliana=Юлиана, Juliane=Юлиане
  Julie=Юлие, Julius=Юлиус, Juni=Юни, Jutta=Ютта, Jytte=Ютте, Kai=Кай, Kaj=Кай
  Kajsa=Кайса, Kalv=Кальв, Kåre=Коре, Karen=Карен, Kari=Кари, Karin=Карин, Karina=Карина
  Karl=Карл, Karolina=Каролина, Karoline=Каролине, Kasper=Каспер, Kata=Ката
  Katarina=Катарина, Kathrine=Катрине, Katrine=Катрине, Kättilvi=Кеттильви, Keld=Кельд
  Kenneth=Кеннет, Kerstin=Керстин, Ketil=Кетиль, Kettil=Кеттиль, Kim=Ким, Kirsten=Кирстен
  Kirstine=Кирстине, Kjeld=Кьельд, Kjell=Кьелль, Kjersti=Кьерсти, Kjetil=Кьетиль
  Klara=Клара, Klas=Клас, Knud=Кнуд, Knut=Кнут, Kol=Колль, Kolbjørn=Кольбьёрн
  Kristen=Кристен, Krister=Кристер, Kristian=Кристиан, Kristin=Кристин, Kristina=Кристина
  Kristine=Кристине, Kristoffer=Кристоффер, Kurt=Курт, Lærke=Лерке, Lage=Лаге, Lars=Ларс
  Lasse=Лассе, Laura=Лаура, Laurids=Лауридс, Laurits=Лауриц, Lauritz=Лауриц, Lave=Лаве
  Lea=Леа, Leah=Леа, Leif=Лейф, Leiv=Лейв, Lena=Лена, Lene=Лене, Lennart=Леннарт, Leo=Лео
  Leonard=Леонард, Liam=Лиам, Lilly=Лилли, Lina=Лина, Linda=Линда, Lindorm=Линдорм
  Line=Лине, Linn=Линн, Linnéa=Линнея, Linus=Линус, Lis=Лиз, Lisa=Лиза, Lisbet=Лисбет
  Lisbeth=Лисбет, Lise=Лисе, Liv=Лив, Lodin=Лодин, Lone=Лоне, Lorentz=Лоренц, Lotta=Лотта
  Lotte=Лотте, Louis=Луи, Louise=Луисе, Lovisa=Ловиса, Lucas=Лукас, Lucia=Лусия
  Lucie=Люси, Ludvig=Людвиг, Lukas=Лукас, Luna=Луна, Lydia=Лидия, Mads=Мадс
  Magdalena=Магдалена, Magdalene=Магдалене, Magne=Магне, Magnhild=Магнхильд, Magnus=Магнус
  Maja=Майя, Malene=Малене, Malin=Малин, Malmfrid=Мальмфрид, Malthe=Мальте, Måns=Монс
  Marcus=Маркус, Maren=Марен, Margareta=Маргарета, Margit=Маргит, Margret=Маргрет
  Margrete=Маргрете, Margrethe=Маргрете, Mari=Мари, Maria=Мария, Marianne=Марианна
  Marie=Мари, Marinus=Маринус, Marit=Марит, Marius=Мариус, Markus=Маркус, Marta=Марта
  Märta=Мерта, Marte=Марте, Mårten=Мортен, Martha=Марта, Marthe=Марте, Martin=Мартин
  Martine=Мартине, Mary=Мэри, Mathias=Матиас, Mathilda=Матильда, Mathilde=Матильде
  Matilda=Матильда, Mats=Матс, Matthias=Маттиас, Mattias=Маттиас, Mattis=Маттис
  Mauritz=Мауриц, Max=Макс, Melvin=Мельвин, Merete=Мерете, Mette=Метте, Mia=Мия
  Michael=Микаэль, Michelle=Мишель, Mie=Мие, Mikael=Микаэль, Mikkel=Миккель, Mille=Милле
  Mimi=Мими, Moa=Моа, Mogens=Могенс, Molly=Молли, Mona=Мона, Monica=Моника, Morten=Мортен
  Nanna=Нанна, Narve=Нарве, Nathalie=Натали, Nicklas=Никлас, Nicolai=Николай
  Nicoline=Николине, Niels=Нильс, Nielsine=Нильсине, Niklas=Никлас, Nikolaj=Николай
  Nikolas=Николас, Nils=Нильс, Nina=Нина, Noah=Ноа, Nora=Нора, Oda=Ода, Odd=Одд
  Ödgerd=Эдгерд, Odinkar=Одинкар, Ofeg=Офег, Ogmund=Огмунд, Ola=Ула, Olaf=Олаф, Olai=Олай
  Olaus=Олаус, Olav=Олав, Ole=Оле|Уле, Olga=Ольга, Oliver=Оливер, Olivia=Оливия, Olle=Олле
  Öllegård=Эллегорд, Olof=Улоф, Olöf=Олёф, Oluf=Олуф, Olve=Ольве, Öpir=Эпир, Orm=Орм
  Oscar=Оскар, Oskar=Оскар, Osmund=Осмунд, Östen=Эстен, Østen=Эстен, Ottar=Оттар
  Otte=Отте, Ottilia=Оттилия, Otto=Отто, Ove=Ове, Øystein=Эйстейн, Øyvind=Эйвинд, Pål=Поль
  Palle=Палле, Pallig=Паллиг, Patrick=Патрик, Patrik=Патрик, Paul=Пауль, Pauline=Паулине
  Peder=Педер, Pehr=Пер, Per=Пер, Pernille=Пернилле, Peter=Петер, Petra=Петра
  Petrus=Петрус, Petter=Петтер, Philip=Филип, Pia=Пиа, Pontus=Понтус, Poul=Поуль
  Povl=Поуль, Preben=Пребен, Predbjørn=Предбьёрн, Ragna=Рагна, Ragnar=Рагнар
  Ragnfrid=Рагнфрид, Ragnhild=Рагнхильд, Ragnvald=Рагнвальд, Ramborg=Рамборг
  Ramfrid=Рамфрид, Randi=Ранди, Randvi=Рандви, Rane=Ране, Rannveig=Раннвейг
  Ranveig=Ранвейг, Rasmine=Расмине, Rasmus=Расмус, Ravna=Равна, Rebecca=Ребекка
  Rebecka=Ребекка, Regine=Регине, Regitze=Регице, Regnar=Регнар, Reidar=Рейдар
  Reinhold=Рейнхольд, Richard=Рикард, Rigmor=Ригмор, Rikissa=Рикисса, Rikke=Рикке
  Robert=Роберт, Robin=Робин, Rodälv=Родэльв, Rodulf=Родульф, Roland=Роланд, Rolf=Рольф
  Rolv=Рольв, Rørek=Рёрек, Rorik=Рорик, Rudolf=Рудольф, Rudolph=Рудольф, Rune=Руне
  Ruth=Рут, Saga=Сага, Salbjorg=Сальбьорг, Samuel=Самуэль, Sander=Сандер, Sandra=Сандра
  Sanna=Санна, Sara=Сара, Sarah=Сара, Sasser=Сассер, Saxe=Саксе, Saxo=Саксон
  Sebastian=Себастьян, Selma=Сельма, Severin=Северин, Sibba=Сибба, Sibbe=Сиббе
  Sidsel=Сидсель, Sigbrit=Сигбрит, Sigfast=Сигфаст, Sigfred=Сигфред, Sigfrid=Сигфрид
  Sigge=Сигге, Sighvat=Сигват, Signe=Сигне, Sigrid=Сигрид, Sigrun=Сигрун, Sigsten=Сигстен
  Sigtryg=Сигтрюг, Sigurd=Сигурд, Sigvalde=Сигвальде, Sigvat=Сигват, Sigvid=Сигвид
  Sigvor=Сигвор, Silje=Силье, Simen=Симен, Simon=Симон, Simone=Симоне, Sindre=Синдре
  Siri=Сири, Sissel=Сиссель, Sivert=Сиверт, Skjalg=Скьяльг, Skjalm=Скьяльм, Skofte=Скофте
  Skule=Скуле, Snefrid=Снефрид, Sofia=София, Sofie=Софи, Sofus=Софус, Solveig=Сольвейг
  Sondre=Сондре, Sonja=Соня, Sophia=София, Sophie=Софи, Sophus=Софус, Søren=Сёрен
  Sørle=Сёрле, Sote=Соте, Staffan=Стаффан, Steen=Стен, Stefan=Стефан, Stein=Стейн
  Steinar=Стейнар, Stella=Стелла, Sten=Стен, Stenborg=Стенборг, Stenfrid=Стенфрид
  Stenkil=Стенкиль, Stian=Стиан, Stig=Стиг, Stina=Стина, Stine=Стине, Styrbjörn=Стюрбьёрн
  Sune=Суне, Sunniva=Суннива, Susanna=Сусанна, Susanne=Сусанне, Svante=Сванте, Svein=Свейн
  Sven=Свен, Svend=Свенд, Sverker=Сверкер, Sverre=Сверре, Synnøve=Сюннёве, Tarald=Таральд
  Teodor=Теодор, Teresia=Терезия, Terje=Терье, Thea=Теа, Theo=Тео, Theodor=Теодор
  Theodora=Теодора, Therese=Терезе, Thomas=Томас, Thor=Тор, Thora=Тора, Thorbern=Торберн
  Thord=Торд, Thorgils=Торгильс, Thorgunna=Торгунна, Thorkil=Торкиль, Thorlak=Торлак
  Thorleif=Торлейф, Thorsten=Торстен, Thorvald=Торвальд, Thorvi=Торви, Thrugot=Тругот
  Thure=Туре, Thurid=Турид, Thyra=Тюра, Tine=Тине, Tjodolv=Тьодольв, Tobias=Тобиас
  Toka=Тока, Toke=Токе, Tola=Тола, Tollef=Толлеф, Tom=Том, Tomas=Томас, Tone=Тоне
  Tonje=Тонье, Tonne=Тонне, Tor=Тор, Tora=Тора, Torben=Торбен, Torberg=Торберг
  Torbjørg=Торбьёрг, Torbjörn=Торбьёрн, Torbjørn=Торбьёрн, Tord=Торд, Tordis=Тордис
  Tore=Торе, Torfinn=Торфинн, Torger=Торгер, Torgerd=Торгерд, Torgils=Торгильс
  Torgöt=Торгёт, Torgrim=Торгрим, Torgun=Торгун, Torkel=Торкель, Torleiv=Торлейв
  Tormod=Тормод, Torolv=Торольв, Torstein=Торстейн, Torsten=Торстен, Torun=Торун
  Torvald=Торвальд, Torvi=Торви, Toste=Тосте, Tova=Това, Tove=Тове, Trine=Трине
  Trond=Тронд, Trotte=Тротте, Tryggve=Трюггве, Trygve=Трюгве, Tumme=Тумме, Ture=Туре
  Turid=Турид, Tyge=Тюге, Tyra=Тюра, Ubbe=Уббе, Uffe=Уффе, Ulf=Ульф, Ulla=Улла
  Ulrik=Ульрик, Ulrika=Ульрика, Ulrikke=Ульрикке, Ulv=Ульв, Ulvhild=Ульвхильд, Una=Уна
  Unn=Унн, Uno=Уно, Vagn=Вагн, Valborg=Вальборг, Valdemar=Вальдемар, Valgerd=Вальгерд
  Vegard=Вегард, Vendela=Вендела, Vera=Вера, Vesete=Весете, Vibeke=Вибеке, Vibjörn=Вибьёрн
  Viborg=Виборг, Victor=Виктор, Victoria=Виктория, Vidkun=Видкун, Vifrid=Вифрид
  Vigdis=Вигдис, Viggo=Вигго, Vigot=Вигот, Viking=Викинг, Viktor=Виктор, Vilde=Вильде
  Vilhelm=Вильгельм, Vilhelmina=Вильгельмина, Vilhelmine=Вильгельмине, Vincent=Винсент
  Waldemar=Вальдемар, Walter=Вальтер, Wenche=Венке, Wilhelm=Вильгельм
  Wilhelmina=Вильгельмина, Wilhelmine=Вильгельмине, William=Вильям, Wilma=Вильма
  Yngve=Ингве, Yrsa=Ирса, Yvonne=Ивонна, Zacharias=Захариас
`);

export const givenByCulture: Record<string, Map<string, string>> = {
  SE: dictionary(`
    Anne=Анна, Caroline=Каролин, Charlotte=Шарлотт, Emilie=Эмили, Kjell=Челль
    Louise=Луиза, Susanne=Сюзанна, Therese=Тереза
  `),
};

export const surnames = dictionary(`
  Aagaard=Огор, Aall=Олль, Aas=Осс, Åberg=Оберг, Abrahamsen=Абрахамсен
  Abrahamsson=Абрахамссон, Afzelius=Афцелиус, Agger=Аггер, Ahlberg=Альберг
  Ahlefeldt=Алефельдт, Ahmed=Ахмед, Albrechtsen=Альбрехтсен, Ali=Али, Almquist=Альмквист
  Almqvist=Альмквист, Amundsen=Амундсен, Andenæs=Анденес, Andersen=Андерсен
  Anderson=Андерсон, Andersson=Андерссон, Andreasen=Андреасен, Andreassen=Андреассен
  Andresen=Андресен, Anker=Анкер, Arnesen=Арнесен, Arntzen=Арнтсен, Arvidsson=Арвидссон
  Asmussen=Асмуссен, Astrup=Аструп, Aubert=Ауберт, Aune=Ауне, Axelsson=Аксельссон
  Bach=Бах, Backer=Баккер, Bäckström=Бекстрём, Bak=Бакк, Bakke=Бакке, Bakken=Баккен
  Banér=Банер, Bang=Банг, Barth=Барт, Bartholin=Бартолин, Bech=Бек, Beck=Бек
  Becker=Беккер, Bendix=Бендикс, Bengtsson=Бенгтссон, Berg=Берг, Berge=Берге
  Berggren=Берггрен, Bergh=Берг, Berglund=Берглунд, Bergman=Бергман, Bergqvist=Бергквист
  Bergström=Бергстрём, Bering=Беринг, Berner=Бернер, Berntsen=Бернтсен
  Bertelsen=Бертельсен, Berthelsen=Бертельсен, Beskow=Бесков, Bielke=Бьельке, Bille=Билле
  Bing=Бинг, Birch=Бирк, Bisgaard=Бисгор, Bjerg=Бьерг, Bjerke=Бьерке, Bjerre=Бьерре
  Bjerregaard=Бьеррегор, Björck=Бьёрк, Björk=Бьёрк, Björklund=Бьёрклунд
  Bjørklund=Бьёрклунд, Björkman=Бьёркман, Bjørnstad=Бьёрнстад, Björnstjerna=Бьёрншерна
  Bloch=Блох, Blom=Блом|Блум, Blomberg=Блумберг, Blomqvist=Блумквист, Bø=Бё, Bock=Бокк
  Bødtker=Бёдткер, Bøe=Бёэ, Bøgh=Бёг, Boman=Боман, Bonde=Бонде, Bonnevie=Бонневи
  Borchgrevink=Борхгревинк, Borg=Борг, Børresen=Бёрресен, Brahe=Браге, Brandt=Брандт
  Bråthen=Бротен, Bratt=Братт, Breivik=Брейвик, Brekke=Брекке, Bro=Бро, Broch=Брок
  Bruhn=Брун, Brun=Брун, Bruun=Бруун, Bryn=Брюн, Bugge=Бугге, Bull=Булль, Burén=Бурен
  Bye=Бюэ, Cappelen=Каппелен, Carlsen=Карлсен, Carlson=Карлсон, Carlsson=Карлссон
  Carstensen=Карстенсен, Cederström=Седерстрём, Celsius=Цельсий, Christensen=Кристенсен
  Christiansen=Кристиансен, Christie=Кристи, Christoffersen=Кристофферсен
  Christophersen=Кристоферсен, Claesson=Классон, Clausen=Клаусен, Clemmensen=Клемменсен
  Collett=Коллетт, Collin=Коллин, Daae=Доэ, Dahl=Даль, Dahlberg=Дальберг, Dahle=Дале
  Dahlerup=Далеруп, Dahlgren=Дальгрен, Dale=Дале, Dalgaard=Дальгор, Dalsgaard=Дальсгор
  Dam=Дамм, Damgaard=Дамгор, Danielsen=Даниэльсен, Danielsson=Даниэльссон
  Danneskiold=Даннескьольд, Davidsen=Давидсен, de Geer=де Геер, De la Gardie=Делагарди
  Diesen=Дисен, Dietrichson=Дитриксон, Dinesen=Динесен, Düben=Дюбен, Due=Дуэ
  Eckhoff=Экхофф, Egeberg=Эгеберг, Eggen=Эгген, Eide=Эйде, Eira=Эйра, Ek=Эк, Eklund=Эклунд
  Ekman=Экман, Ekström=Экстрём, Eliassen=Элиассен, Eliasson=Элиассон, Ellefsen=Эллефсен
  Ellingsen=Эллингсен, Engebretsen=Энгебретсен, Engelstad=Энгельстад, Enger=Энгер
  Engström=Энгстрём, Erichsen=Эриксен, Ericson=Эриксон, Ericsson=Эрикссон, Eriksen=Эриксен
  Eriksson=Эрикссон, Essen=Эссен, Evensen=Эвенсен, Faber=Фабер, Fabricius=Фабрициус
  Falk=Фальк, Faye=Файе, Feilberg=Фейльберг, Fenger=Фенгер, Fibiger=Фибигер, Finsen=Финсен
  Fischer=Фишер, Fleischer=Флейшер, Forchhammer=Форкхаммер, Forsberg=Форсберг
  Forssell=Форсселль, Foss=Фосс, Fossum=Фоссум, Frandsen=Франдсен, Fransson=Франссон
  Frederiksen=Фредериксен, Fredriksson=Фредрикссон, Fries=Фрис, Friis=Фриис, Gad=Гадд
  Galle=Галле, Gaup=Гауп, Geertsen=Гертсен, Geijer=Гейер, Gjengedal=Йенгедаль, Glahn=Глан
  Gøye=Гёйе, Graff=Графф, Gram=Грам, Gren=Грен, Greve=Греве, Grieg=Григ, Grøndahl=Грёндаль
  Groven=Гровен, Grundtvig=Грундтвиг, Gulbrandsen=Гульбрандсен, Guldberg=Гульдберг
  Gundersen=Гундерсен, Gunnarsson=Гуннарссон, Gustafson=Густафсон, Gustafsson=Густафссон
  Gyldenløve=Гюльденлёве, Gyldenstierne=Гюльденстьерне, Gyllenstierna=Юлленшерна
  Haga=Хага, Hagberg=Хагберг, Hage=Хаге, Hagen=Хаген, Hagerup=Хагеруп, Håkansson=Хоканссон
  Hallberg=Халльберг, Halvorsen=Хальворсен, Hamilton=Гамильтон, Hammer=Хаммер
  Hammerich=Хаммерик, Hansen=Хансен, Hanssen=Ханссен, Hansson=Ханссон, Hareide=Харейде
  Hartmann=Хартман, Hassan=Хассан, Haug=Хауг, Haugan=Хауган, Hauge=Хауге, Haugen=Хауген
  Haugland=Хаугланд, Hedberg=Хедберг, Hedegaard=Хедегор, Hedlund=Хедлунд, Heiberg=Хейберг
  Heise=Хейсе, Helland=Хелланд, Hellström=Хельстрём, Helms=Хельмс, Henningsen=Хеннингсен
  Henriksen=Хенриксен, Henriksson=Хенрикссон, Henriques=Хенрикес, Hermann=Герман
  Hermansen=Германсен, Hermansson=Германссон, Hertz=Герц, Heyerdahl=Хейердал, Hjort=Йорт
  Hoel=Хоэль, Hoff=Хофф, Holm=Хольм, Holmberg=Хольмберг, Holmboe=Хольмбоэ
  Holmgren=Хольмгрен, Holmsen=Хольмсен, Holmström=Хольмстрём, Holst=Хольст, Holten=Хольтен
  Holter=Хольтер, Hoppe=Хоппе, Horn=Хорн, Hovde=Ховде, Hovden=Ховден, Hove=Хове
  Huitfeldt=Хвитфельдт, Hvide=Хвиде, Ibsen=Ибсен, Irgens=Иргенс, Isaksen=Исаксен
  Isaksson=Исакссон, Iversen=Иверсен, Jacobsen=Якобсен, Jacobsson=Якобссон
  Jakobsen=Якобсен, Jakobsson=Якобссон, Jansen=Янсен, Jansson=Янссон, Jensen=Йенсен
  Jenssen=Йенссен, Jeppesen=Йеппесен, Jepsen=Йепсен, Jespersen=Йесперсен, Jessen=Йессен
  Johannesen=Юханнесен, Johannessen=Юханнессен, Johannsen=Йохансен
  Johansen=Йохансен|Юхансен, Johansson=Йоханссон|Юханссон, Johnsen=Йонсен, Johnson=Джонсон
  Johnsson=Юнссон, Jonsson=Юнссон, Jönsson=Йёнссон, Jørgensen=Йоргенсен, Jørstad=Йорстад
  Juel=Юль, Juhl=Юль, Justesen=Юстесен, Juul=Юль, Kaas=Коос, Karlsen=Карлсен
  Karlsson=Карлссон, Kiær=Кьер, Kielland=Кьелланд, Kier=Кир, Kiilerich=Киллерик
  Kirkegaard=Киркегор, Kjær=Кьер, Kjærgaard=Кьергор, Kjeldsen=Кьельдсен
  Kjellberg=Чельберг, Klein=Клейн, Knudsen=Кнудсен, Knuth=Кнут, Knutsen=Кнутсен, Koch=Кох
  Koefoed=Кофод, Kolstad=Кольстад, Konow=Конов, Kornerup=Корнеруп, Krabbe=Краббе
  Krarup=Краруп, Kristensen=Кристенсен, Kristiansen=Кристиансен
  Kristoffersen=Кристофферсен, Krogh=Крог, Krogstad=Крогстад, Krohn=Крон, Kurck=Курк
  Kvalbein=Квальбейн, Kvam=Квам, La Cour=Ла Кур, Lagercrantz=Лагеркранц
  Lagergren=Лагергрен, Lagerlöf=Лагерлёф, Landmark=Ландмарк, Lange=Ланге
  Langkilde=Лангкильде, Larsen=Ларсен, Larson=Ларсон, Larsson=Ларссон, Lassen=Лассен
  Lauridsen=Лауридсен, Laurin=Лаурин, Lauritzen=Лауритцен, Laursen=Лаурсен, Lehmann=Леман
  Lerche=Лерке, Leth=Летт, Levy=Леви, Lewenhaupt=Левенгаупт, Lian=Лиан, Lie=Ли, Lind=Линд
  Lindahl=Линдаль, Lindberg=Линдберг, Lindblad=Линдблад, Lindblom=Линдблум
  Lindenov=Линденов, Lindgren=Линдгрен, Lindhardt=Линдхардт, Lindholm=Линдхольм
  Lindqvist=Линдквист, Lindström=Линдстрём, Linnaeus=Линней, Ljunggren=Юнггрен
  Löfgren=Лёфгрен, Lohmann=Ломан, Løken=Лёкен, Longva=Лонгва, Lorentzen=Лоренцен
  Lorenzen=Лоренцен, Lovén=Ловен, Løvenskiold=Лёвеншёльд, Ludvigsen=Людвигсен, Lund=Лунд
  Lundberg=Лундберг, Lunde=Лунде, Lundgaard=Лундгор, Lundgren=Лундгрен, Lundin=Лундин
  Lundquist=Лундквист, Lundqvist=Лундквист, Lundström=Лундстрём, Lunge=Лунге
  Lütken=Лютткен, Lyng=Люнг, Lynge=Люнге, Madsen=Мадсен, Mæland=Меланд
  Magnusson=Магнуссон, Malm=Мальм, Malmberg=Мальмберг, Malmström=Мальмстрём
  Marstrand=Марстранд, Mårtensson=Мортенссон, Martinsen=Мартинсен, Martinsson=Мартинссон
  Mathiesen=Матисен, Mathisen=Матисен, Mattsson=Маттссон, Melchior=Мельхиор, Melin=Мелин
  Meyer=Мейер, Mikkelsen=Миккельсен, Moberg=Моберг, Modig=Модиг, Moe=Моэ, Moen=Моэн
  Mogensen=Могенсен, Mohamed=Мохамед, Mohr=Мор, Möller=Мёллер, Møller=Мёллер
  Moltke=Мольтке, Monsen=Монсен, Mork=Морк, Mörner=Мёрнер, Mortensen=Мортенсен
  Müller=Мюллер, Munch=Мунк, Munk=Мунк, Munthe=Мунте, Myhre=Мюре, Myklebust=Мюклебуст
  Næss=Несс, Natt och Dag=Натт-о-Даг, Neergaard=Нергор, Nelson=Нельсон, Nes=Несс
  Ness=Несс, Nielsen=Нильсен, Nilsen=Нильсен, Nilson=Нильсон, Nilssen=Нильссен
  Nilsson=Нильссон, Nissen=Ниссен, Norberg=Норберг, Nordby=Нурбю, Nordin=Нордин
  Nordström=Нордстрём, Nørgaard=Нёргор, Nørregaard=Нёррегор, Nyberg=Нюберг, Nygaard=Нюгор
  Nygård=Нюгор, Nyström=Нюстрём, Öberg=Эберг, Ødegaard=Эдегор, Ohlsson=Ульссон
  Olesen=Олесен, Olofsson=Улофссон, Olrik=Ольрик, Olsen=Ольсен|Ульсен, Olson=Ульсон
  Olsson=Ульссон, Østbye=Эстбю, Østergaard=Эстергор, Overgaard=Овергор
  Oxenstierna=Оксеншерна, Oxholm=Оксхольм, Øyen=Эйен, Palm=Пальм, Pålsson=Польссон
  Parsberg=Парсберг, Paulsen=Паульсен, Paus=Паус, Pedersen=Педерсен, Persson=Перссон
  Petersen=Петерсен, Peterson=Петерсон, Petersson=Петерссон, Pettersen=Петтерсен
  Pettersson=Петтерссон, Philipsen=Филипсен, Platen=Платен, Platou=Платоу, Plum=Плум
  Podebusk=Подебуск, Polhem=Польхем, Pontoppidan=Понтоппидан, Posse=Поссе
  Poulsen=Поульсен, Price=Прайс, Rambusch=Рамбуш, Ramsing=Рамсинг, Rantzau=Ранцау
  Rask=Раск, Rasmussen=Расмуссен, Ravn=Равн, Reitan=Рейтан, Reuterskiöld=Рейтершёльд
  Reventlow=Ревентлов, Ribbing=Риббинг, Richter=Рихтер, Riis=Риис, Rømer=Рёмер, Roos=Роос
  Rørdam=Рёрдам, Rosen=Розен, Rosenberg=Розенберг, Rosenkrantz=Розенкранц, Rothe=Роте
  Rud=Рудд, Rudbeck=Рудбек, Ruud=Рууд, Sæther=Сетер, Samsøe=Самсё, Samuelsson=Самуэльссон
  Sandberg=Сандберг, Sandström=Сандстрём, Schack=Шак, Schjelderup=Шельдеруп, Schmidt=Шмидт
  Schou=Скоу, Schøyen=Шёйен, Schrøder=Шрёдер, Schultz=Шульц, Sehested=Сехестед
  Selmer=Сельмер, Simonsen=Симонсен, Sinding=Синдинг, Sjöberg=Шёберг, Sjögren=Шёгрен
  Skarstein=Скарстейн, Skeel=Скель, Skov=Сков, Skovgaard=Сковгор, Smith=Смит, Smør=Смёр
  Söderberg=Сёдерберг, Söderström=Сёдерстрём, Søgaard=Сёгор, Solberg=Сульберг, Solem=Сулем
  Solheim=Сульхейм, Sommer=Соммер, Sommerfelt=Соммерфельт, Søndergaard=Сённергор
  Sonne=Сонне, Sørensen=Сёренсен, Sparre=Спарре, Stål=Сталь, Stang=Станг
  Steffensen=Стеффенсен, Stenberg=Стенберг, Stenbock=Стенбок, Stenersen=Стенерсен
  Storm=Сторм, Strand=Странд, Strandberg=Страндберг, Ström=Стрём, Strøm=Стрём
  Strömberg=Стрёмберг, Sture=Стуре, Sundberg=Сундберг, Sundström=Сундстрём, Sundt=Сундт
  Svendsen=Свендсен, Svensson=Свенссон, Sverdrup=Свердруп, Swedenborg=Сведенборг
  Syversen=Сюверсен, Tamm=Тамм, Tandberg=Тандберг, Teigen=Тейген, Thalbitzer=Тальбитцер
  Thaulow=Таулов, Thomassen=Томассен, Thomsen=Томсен, Thoresen=Торесен, Thorsen=Торсен
  Thorup=Торуп, Thott=Тотт, Thulin=Тулин, Thygesen=Тюгесен, Toft=Тофт
  Tordenskiold=Торденшёльд, Torp=Торп, Tott=Тотт, Treschow=Тресков, Trier=Триер
  Trolle=Тролле, Tuna=Туна, Tuxen=Туксен, Tvede=Тведе, Tveit=Твейт, Ulfeldt=Ульфельдт
  Ulfstand=Ульфстанд, Ussing=Уссинг, Vasa=Васа, Vedel=Ведель, Vestergaard=Вестергор
  Vik=Вик, Viken=Викен, Viklund=Виклунд, Vogt=Фогт, Vold=Волль, Wachtmeister=Вахтмейстер
  Wahlberg=Вальберг, Wallenberg=Валленберг, Wallin=Валлин, Wedell=Ведель
  Wedellsborg=Ведельсборг, Wessel=Вессель, Westergaard=Вестергор, Westman=Вестман
  Wikström=Викстрём, Willumsen=Виллумсен, Winther=Винтер, Worm=Ворм, Wrangel=Врангель
  Wulff=Вульфф
`);

export const places = dictionary(`
  Aarhus=Орхуса, Avaldsnes=Авальдснеса, Bergen=Бергена, Birka=Бирки, Bjälbo=Бьельбо
  Götaland=Гёталанда, Gotland=Готланда, Hålogaland=Халогаланда, Hamar=Хамара
  Hedeby=Хедебю, Husaby=Хусабю, Jæren=Йерена, Jelling=Еллинга, Kaupang=Каупанга
  Konghelle=Конунгахеллы, Lade=Ладе, Lejre=Лейре, Linköping=Линчёпинга, Lund=Лунда
  Møre=Мёре, Nidaros=Нидароса, Odense=Оденсе, Oppland=Оппланда, Oslo=Осло, Ribe=Рибе
  Roskilde=Роскилле, Schleswig=Шлезвига, Sigtuna=Сигтуны, Skara=Скары, Skien=Шиена
  Sogn=Согна, Stavanger=Ставангера, Svealand=Свеаланда, Täby=Тебю, Tønsberg=Тёнсберга
  Uppsala=Уппсалы, Viborg=Виборга, Viken=Викена, Visby=Висбю
`);

export const titles = dictionary(`
  Greve=Граф, Amtmand=Наместник, Herredsfoged=Окружной Судья, Borgmester=Бургомистр
  Rådmand=Городской Советник, Provst=Настоятель, Degn=Дьячок, Etatsråd=Статский Советник
  Kaptajn=Капитан, Oberst=Полковник, Grevinde=Графиня, Baronesse=Баронесса
  Hofdame=Фрейлина, Frue=Фру, Jomfru=Девица, Jordemoder=Повитуха, Enke=Вдова, Konge=Конунг
  Jarl=Ярл, Høvding=Вождь, Gode=Годи, Huskarl=Хускарл, Bryde=Управляющий
  Landhyrde=Наместник, Styrmand=Кормчий, Dronning=Королева, Husfrue=Хозяйка, Vølve=Вёльва
  Skjoldmø=Дева Щита, Hertug=Герцог, Drost=Дрост, Marsk=Маршал, Ridder=Рыцарь
  Herremand=Дворянин, Biskop=Епископ, Abbed=Аббат, Kannik=Каноник, Høvedsmand=Военачальник
  Hertuginde=Герцогиня, Abbedisse=Аббатиса, Nonne=Монахиня, Rigsråd=Королевский Советник
  Væbner=Оруженосец, Lensmand=Ленсман, Foged=Фогт, Priorinde=Приоресса
  Stattholder=Наместник, Amtmann=Наместник, Fogd=Фогт, Sorenskriver=Судья, Lagmann=Судья
  Lensmann=Ленсман, Berghauptmann=Начальник Рудников, Sogneprest=Священник
  Klokker=Звонарь, Kaptein=Капитан, Grevinne=Графиня, Jordmor=Повитуха, Herse=Херсир
  Lendmann=Лендрман, Stallare=Конюший, Merkesmann=Знаменосец, Styrmann=Кормчий
  Volve=Вёльва, Seidkone=Колдунья, Skjoldmøy=Дева Щита, Sysselmann=Наместник
  Hirdmann=Дружинник, Birkebeiner=Биркебейнер, Prest=Священник
  Riksråd=Королевский Советник, Drottsete=Дрост, Væpner=Оруженосец, Friherre=Барон
  Landshövding=Губернатор, Häradshövding=Окружной Судья, Kronofogde=Королевский Фогт
  Borgmästare=Бургомистр, Kyrkoherde=Настоятель, Klockare=Звонарь, Brukspatron=Заводчик
  Löjtnant=Лейтенант, Kapten=Капитан, Överste=Полковник, Grevinna=Графиня
  Friherrinna=Баронесса, Hovfröken=Фрейлина, Fru=Фру, Jungfru=Девица, Mamsell=Мамзель
  Jordegumma=Повитуха, Änka=Вдова, Konung=Конунг, Hövding=Вождь, Storman=Вельможа
  Lagman=Судья, Styrman=Кормчий, Tegn=Тэн, Bryte=Управляющий, Drottning=Королева
  Husfru=Хозяйка, Sköldmö=Дева Щита, Jordemor=Повитуха, Hertig=Герцог, Drots=Дрост
  Riddare=Рыцарь, Väpnare=Оруженосец, Hertiginna=Герцогиня, Hövitsman=Военачальник
  Fogde=Фогт, Domprost=Настоятель Собора, Bergsman=Рудокоп
`);
