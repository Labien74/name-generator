import { dictionary } from "./compose";

/**
 * Немецкие имена, фамилии и места по-русски: Германия, Австрия, немецкие Швейцария
 * и Люксембург. Французские слова двух последних лежат в `frenchWords.ts`.
 *
 * - имена, у которых есть русская традиция, пишутся по ней: Генрих, Иоганн, Вильгельм;
 * - в остальных ei — «ай», eu — «ой»: Хайнер, Нойман; у знаменитых — как привыкли: Фрейд;
 * - `givenByCulture` — средневековая Германия: Гуго, а не «Хуго».
 */
export const given = dictionary(`
  Aaron=Аарон, Abraham=Абрахам, Achim=Ахим, Adalbero=Адальберо, Adalbert=Адальберт
  Adalgott=Адальготт, Adalrich=Адальрих, Adam=Адам, Adela=Адела, Adele=Адель
  Adelgundes=Адельгунда, Adelheid=Адельгейда, Adelhelm=Адельхельм, Adelindis=Аделинда
  Adi=Ади, Adnan=Аднан, Adolf=Адольф, Adolph=Адольф, Adrian=Адриан, Adriana=Адриана
  Ady=Ади, Afra=Афра, Agatha=Агата, Agathe=Агата, Agnes=Агнес, Agneta=Агнета, Ahmed=Ахмед
  Ahmet=Ахмет, Albert=Альберт, Albin=Альбин, Albrecht=Альбрехт, Aldin=Альдин, Aldo=Альдо
  Aleidis=Алейда, Aleksandar=Александар, Aleksandr=Александр, Alen=Ален
  Alessandro=Алессандро, Alex=Алекс, Alexander=Александр, Alexandra=Александра
  Alfons=Альфонс, Alfred=Альфред, Ali=Али, Alice=Алиса, Alina=Алина, Alisa=Алиса
  Alisha=Алиша, Alma=Альма, Almut=Альмут, Almuth=Альмут, Alois=Алоис, Aloisia=Алоизия
  Aloyse=Алоиз, Alruna=Альруна, Altmann=Альтман, Aly=Али, Amalia=Амалия, Amalie=Амалия
  Amanda=Аманда, Amar=Амар, Ambrosius=Амвросий, Amelie=Амели, Amina=Амина, Amira=Амира
  Amy=Эми, Ana=Ана, Anastasia=Анастасия, Andi=Анди, Andre=Андре, André=Андре
  Andrea=Андреа, Andreas=Андреас, Andreia=Андрейя, Andrej=Андрей, Andres=Андрес
  Andri=Андри, Andrin=Андрин, Andrina=Андрина, Andy=Энди, Anette=Анетта, Angela=Ангела
  Angelika=Ангелика, Angelina=Ангелина, Anika=Аника, Anita=Анита, Anja=Аня, Anke=Анке
  Ann=Анн, Anna=Анна, Annalena=Анналена, Anne=Анна, Annecke=Аннеке, Annegret=Аннегрет
  Anneliese=Аннелиза, Annemarie=Аннемари, Annette=Аннетта, Anni=Анни, Annika=Анника
  Annina=Аннина, Anno=Анно, Anny=Анни, Anouk=Анук, Ansgar=Ансгар, Anthony=Энтони
  Antje=Антье, Anton=Антон, Antonia=Антония, Antonie=Антония, Antonio=Антонио
  Apollonia=Аполлония, Argula=Аргула, Armin=Армин, Arne=Арне, Arno=Арно, Arnold=Арнольд
  Arnulf=Арнульф, Arthur=Артур, Artur=Артур, Astrid=Астрид, Attila=Аттила, August=Август
  Auguste=Августа, Augustin=Августин, Ava=Ава, Axel=Аксель, Babette=Бабетта
  Balthasar=Бальтазар, Barbara=Барбара, Bärbel=Бербель, Bartholomäus=Бартоломеус
  Basil=Базиль, Bastian=Бастиан, Batty=Батти, Beat=Беат, Beate=Беата, Beatrice=Беатриче
  Beatrix=Беатрикс, Béla=Бела, Belinda=Белинда, Ben=Бен, Benedikt=Бенедикт
  Benedikta=Бенедикта, Benigna=Бенигна, Benjamin=Беньямин, Benno=Бенно, Benny=Бенни
  Bernadette=Бернадетта, Bernard=Бернард, Bernardina=Бернардина, Bernd=Бернд
  Bernhard=Бернхард, Bernold=Бернольд, Bert=Берт, Berta=Берта, Bertha=Берта
  Berthold=Бертольд, Bertrand=Бертран, Bettina=Беттина, Betty=Бетти, Bianca=Бьянка
  Bilhildis=Бильхильда, Birgit=Биргит, Björn=Бьорн, Bob=Боб, Bodo=Бодо, Bojan=Боян
  Bonnie=Бонни, Boris=Борис, Brigitta=Бригитта, Brigitte=Бригитта, Britta=Бритта
  Bruno=Бруно, Burchard=Бурхард, Burkhard=Буркхард, Cäcilia=Цецилия, Cäcilie=Цецилия
  Cajetan=Каетан, Camilla=Камилла, Camillo=Камилло, Can=Джан, Carina=Карина, Carl=Карл
  Carla=Карла, Carlo=Карло, Carlos=Карлос, Carmen=Кармен, Carola=Карола, Carolin=Каролин
  Carolina=Каролина, Caroline=Каролина, Carsten=Карстен, Caspar=Каспар, Catharina=Катарина
  Catherine=Катрин, Cedric=Седрик, Celia=Селия, Celina=Селина, Celine=Селин, Cem=Джем
  Chantal=Шанталь, Charitas=Харитас, Charles=Шарль, Charlotte=Шарлотта, Charly=Чарли
  Chiara=Кьяра, Chris=Крис, Christa=Криста, Christel=Кристель, Christian=Кристиан
  Christiane=Кристиана, Christin=Кристин, Christina=Кристина, Christine=Кристина
  Christl=Кристль, Christof=Кристоф, Christoph=Кристоф, Christopher=Кристофер, Clara=Клара
  Claudia=Клаудия, Claudio=Клаудио, Claus=Клаус, Clemens=Клеменс, Clementine=Клементина
  Cleophea=Клеофея, Conny=Конни, Conrad=Конрад, Constantin=Константин, Constanze=Констанца
  Cordula=Кордула, Corina=Корина, Corinna=Коринна, Cornelia=Корнелия, Cuno=Куно
  Curdin=Курдин, Curt=Курт, Cyrill=Кирилл, Dagmar=Дагмар, Damian=Дамиан, Damir=Дамир
  Dan=Дан, Dana=Дана, Daniel=Даниэль, Daniela=Даниэла, Daniele=Даниэле, Danijel=Даниэль
  Danilo=Данило, Danny=Дэнни, Dario=Дарио, David=Давид, Dean=Дин, Deborah=Дебора
  Dejan=Деян, Delia=Делия, Denis=Денис, Denise=Дениза, Deniz=Дениз, Dennis=Деннис
  Desiree=Дезире, Désirée=Дезире, Detlef=Детлеф, Detlev=Детлеф, Diana=Диана
  Diebold=Дибольд, Diemut=Димут, Diepold=Дипольд, Dietbert=Дитберт, Dieter=Дитер
  Diethard=Дитхард, Dietmar=Дитмар, Dietrich=Дитрих, Dino=Дино, Dirk=Дирк, Dominic=Доминик
  Dominik=Доминик, Dominique=Доминик, Dora=Дора, Doris=Дорис, Dorothea=Доротея
  Dorothee=Доротея, Eberhard=Эберхард, Eckart=Эккарт, Eckhard=Экхард, Edda=Эдда
  Edeltraud=Эдельтрауд, Edgar=Эдгар, Edi=Эди, Edigna=Эдигна, Edin=Эдин, Edith=Эдит
  Edmund=Эдмунд, Eduard=Эдуард, Edvin=Эдвин, Edwin=Эдвин, Edy=Эди, Egbert=Эгберт
  Egilbert=Эгильберт, Egino=Эгино, Egon=Эгон, Ehrenfried=Эренфрид, Eike=Айке
  Eilika=Эйлика, Ekbert=Экберт, Ekkehard=Эккехард, Eldin=Эльдин, Elena=Елена
  Eleonora=Элеонора, Eleonore=Элеонора, Elfi=Эльфи, Elfriede=Эльфрида, Eliane=Элиана
  Elias=Элиас, Elisa=Элиза, Elisabeth=Элизабет, Elise=Элиза, Elke=Эльке, Ella=Элла
  Ellen=Эллен, Elmar=Эльмар, Elsa=Эльза, Elsbeth=Эльсбет, Else=Эльза, Elvira=Эльвира
  Emanuel=Эмануэль, Embrich=Эмбрих, Emil=Эмиль, Emilia=Эмилия, Emilie=Эмилия, Emily=Эмили
  Emir=Эмир, Emma=Эмма, Emmanuel=Эммануэль, Emmerich=Эммерих, Emmy=Эмми, Enes=Энес
  Engelbert=Энгельберт, Engelhard=Энгельхард, Enrico=Энрико, Erasmus=Эразм
  Erdmuthe=Эрдмута, Erentrudis=Эрентруда, Erhard=Эрхард, Eric=Эрик, Erich=Эрих, Erik=Эрик
  Erika=Эрика, Erna=Эрна, Ernest=Эрнест, Ernestine=Эрнестина, Ernst=Эрнст, Erny=Эрни
  Erwin=Эрвин, Esther=Эстер, Eugen=Ойген, Eugenie=Евгения, Eulália=Эулалия
  Euphemia=Евфемия, Eva=Ева, Eveline=Эвелина, Evelyn=Эвелин, Ewald=Эвальд, Fabian=Фабиан
  Fabienne=Фабьенн, Fabio=Фабио, Falk=Фальк, Fanny=Фанни, Fastrada=Фастрада
  Felicitas=Фелицитас, Felix=Феликс, Ferd=Ферд, Ferdinand=Фердинанд, Ferenc=Ференц
  Ferry=Ферри, Fides=Фидес, Filip=Филип, Finn=Финн, Fintan=Финтан, Fiona=Фиона
  Flora=Флора, Florian=Флориан, Flurin=Флурин, Flurina=Флурина, Foelke=Фёльке, Frank=Франк
  Fränk=Френк, Franky=Фрэнки, František=Франтишек, Frantz=Франц, Franz=Франц, Fränz=Френц
  Franz Xaver=Франц Ксавер, Franziska=Франциска, Frauke=Фрауке, Fred=Фред
  Frederic=Фредерик, Frederick=Фредерик, Frederik=Фредерик, Fredy=Фреди, Frida=Фрида
  Fridolin=Фридолин, Frieda=Фрида, Friedel=Фридель, Friedemann=Фридеман
  Friederike=Фридерика, Friedhelm=Фридхельм, Friedl=Фридль, Friedrich=Фридрих, Fritz=Фриц
  Fritzi=Фрицци, Frowin=Фровин, Gab=Габ, Gabi=Габи, Gabriel=Габриэль, Gabriela=Габриэла
  Gabriele=Габриэла, Gaby=Габи, Gast=Гаст, Gebhard=Гебхард, Georg=Георг, George=Георг
  Gepa=Гепа, Gerald=Геральд, Gerberga=Герберга, Gerd=Герд, Gerda=Герда, Gerhard=Герхард
  Gerhart=Герхарт, Gerlach=Герлах, Gerlinde=Герлинда, Gernot=Гернот, Gero=Геро
  Gerold=Герольд, Gerrit=Геррит, Gert=Герт, Gerti=Герти, Gertraud=Гертрауд
  Gertrud=Гертруда, Gertrude=Гертруда, Gesine=Гезина, Gilbert=Гилберт, Gina=Джина
  Gisela=Гизела, Gonzaga=Гонзага, Goran=Горан, Gordon=Гордон, Gottfried=Готфрид
  Gotthard=Готхард, Gottlieb=Готлиб, Gottlob=Готлоб, Gottschalk=Готшальк, Götz=Гёц
  Gozbert=Гоцберт, Gregor=Грегор, Gret=Грет, Greta=Грета, Grete=Грета, Grimald=Гримальд
  Gudrun=Гудрун, Guido=Гвидо, Gunnar=Гуннар, Gunter=Гунтер, Günter=Гюнтер, Gunther=Гунтер
  Günther=Гюнтер, Guntram=Гунтрам, Gust=Густ, Gustav=Густав, Gusty=Густи, Guta=Гута
  György=Дьёрдь, Haberilia=Хаберилия, Hadeloga=Хаделога, Hadwig=Хадвига, Hagen=Хаген
  Haito=Хайто, Hana=Хана, Hanna=Ханна, Hannah=Ханна, Hanne=Ханне, Hannelore=Ханнелоре
  Hannes=Ханнес, Hanno=Ханно, Hanns=Ханс, Hans=Ханс, Hansjörg=Хансйорг
  Hanspeter=Ханспетер, Hansruedi=Хансруди, Hansueli=Хансули, Harald=Харальд, Harry=Гарри
  Hartbert=Хартберт, Hartker=Харткер, Hartmann=Хартман, Hartmut=Хартмут, Hartwig=Хартвиг
  Hary=Гари, Hatheburg=Хатебурга, Hathumod=Хатумода, Hatto=Гаттон, Hauke=Хауке, Hedi=Хеди
  Hedwig=Хедвига, Hedy=Хеди, Heide=Хайде, Heidemarie=Хайдемари, Heidi=Хайди
  Heidrun=Хайдрун, Heike=Хайке, Heiko=Хайко, Heilika=Хейлика, Heimo=Хаймо, Heiner=Хайнер
  Heinrich=Генрих, Heinz=Хайнц, Helen=Хелен, Helena=Елена, Helene=Хелена, Helga=Хельга
  Helge=Хельге, Hella=Хелла, Hellmut=Хельмут, Hellmuth=Хельмут, Helmut=Хельмут
  Helmuth=Хельмут, Hemma=Гемма, Hendrik=Хендрик, Henning=Хеннинг, Henny=Хенни
  Henriette=Генриетта, Henrik=Хенрик, Henrique=Энрике, Henry=Генри, Herbert=Герберт
  Heribert=Гериберт, Heriburg=Герибурга, Herluka=Герлука, Herma=Герма, Hermann=Герман
  Hermine=Гермина, Herta=Герта, Hertha=Герта, Herwig=Гервиг, Hesso=Хессо
  Hieronymus=Иероним, Hilda=Хильда, Hildburg=Хильдбурга, Hilde=Хильда
  Hildegard=Хильдегарда, Hildegund=Хильдегунда, Hiltbold=Хильтбольд, Hinrich=Хинрих
  Holger=Хольгер, Horst=Хорст, Hortensia=Гортензия, Hrotsvit=Хротсвита, Hubert=Хуберт
  Hubertus=Хубертус, Hugo=Хуго, Ian=Иэн, Ida=Ида, Ignaz=Игнац, Ilona=Илона, Ilse=Ильза
  Imagina=Имагина, Ina=Ина, Inácia=Инасия, Ines=Инес, Inês=Инеш, Inga=Инга, Inge=Инге
  Ingeborg=Ингеборга, Ingo=Инго, Ingrid=Ингрид, Irene=Ирена, Irina=Ирина, Iris=Ирис
  Irma=Ирма, Irmgard=Ирмгард, Irmina=Ирмина, Isaac=Исаак, Isabel=Изабель, Isabell=Изабель
  Isabella=Изабелла, Isabelle=Изабель, Isengard=Изенгарда, Isidor=Исидор
  Isingrim=Изенгрим, Iso=Изо, Isolde=Изольда, Ita=Ита, Ivan=Иван, Ivo=Иво, Jacob=Якоб
  Jacqueline=Жаклин, Jakob=Якоб, Jan=Ян, Jana=Яна, Janina=Янина, Janine=Жанин, Janne=Янне
  Jannik=Янник, Jannis=Яннис, János=Янош, Jaqueline=Жаклин, Jasmin=Жасмин, Jason=Джейсон
  Jasper=Яспер, Jayson=Джейсон, Jean=Жан, Jeanette=Жанетта, Jeannine=Жаннин, Jeff=Джефф
  Jelena=Елена, Jemp=Жемп, Jennifer=Дженнифер, Jenny=Дженни, Jens=Йенс, Jeremias=Иеремиас
  Jerry=Джерри, Jessica=Джессика, Jil=Джил, Jill=Джилл, Jim=Джим, Joachim=Иоахим
  Joana=Жоана, Joanne=Джоанна, João=Жуан, Jochen=Йохен, Joe=Джо, Joé=Жоэ, Joel=Йоэль
  Johann=Иоганн, Johanna=Иоганна, Johanne=Иоганна, Johannes=Иоганнес, John=Джон
  Johnny=Джонни, Johny=Джонни, Jonas=Йонас, Jonathan=Йонатан, Jörg=Йорг, Jörn=Йорн
  Jos=Йос, Josef=Йозеф, Josefa=Йозефа, Josefine=Йозефина, Joseph=Йозеф, Josepha=Йозефа
  Josephine=Йозефина, Joshua=Джошуа, Jost=Йост, Josy=Жози, Joy=Джой, Joyce=Джойс
  József=Йожеф, Judenta=Юдента, Judith=Юдит, Jule=Юле, Julia=Юлия, Julian=Юлиан
  Juliana=Юлиана, Juliane=Юлиана, Julie=Юлия, Julius=Юлиус, Jürg=Юрг, Jürgen=Юрген
  Justin=Юстин, Justina=Юстина, Justine=Юстина, Justus=Юстус, Jutta=Ютта, Kai=Кай
  Karel=Карел, Karen=Карен, Karim=Карим, Karin=Карин, Karina=Карина, Karl=Карл
  Karla=Карла, Karlheinz=Карлхайнц, Karoline=Каролина, Károly=Карой, Karsten=Карстен
  Kaspar=Каспар, Katharina=Катарина, Käthe=Кете, Käthi=Кети, Kathrin=Катрин, Katja=Катя
  Katrin=Катрин, Kay=Кай, Ken=Кен, Kenan=Кенан, Kerstin=Керстин, Kevin=Кевин
  Kilian=Килиан, Kim=Ким, Kira=Кира, Kirsten=Кирстен, Klara=Клара, Klaus=Клаус
  Klemens=Клеменс, Klementia=Клеменция, Knut=Кнут, Konrad=Конрад, Konstantin=Константин
  Kristian=Кристиан, Kristin=Кристин, Kristina=Кристина, Kunigunde=Кунигунда, Kuno=Куно
  Kurt=Курт, Ladina=Ладина, Ladislaus=Ладислаус, Lambert=Ламберт, Lanzelin=Ланцелин
  Lara=Лара, Larissa=Лариса, Lars=Ларс, Lasse=Лассе, László=Ласло, Laura=Лаура
  Laurenz=Лауренц, Laurin=Лаурин, Laury=Лори, Lea=Леа, Leandra=Леандра, Lena=Лена
  Leni=Лени, Lennart=Леннарт, Leo=Лео, Leon=Леон, Leonard=Леонард, Leonardo=Леонардо
  Leonhard=Леонхард, Leonie=Леони, Leopold=Леопольд, Leopoldina=Леопольдина
  Leopoldine=Леопольдина, Lex=Лекс, Lia=Лия, Lian=Лиан, Liane=Лиана, Lieselotte=Лизелотта
  Lilli=Лилли, Lilly=Лилли, Lilo=Лило, Lina=Лина, Linda=Линда, Linus=Линус, Lis=Лиз
  Lisa=Лиза, Lisbeth=Лисбет, Liselotte=Лизелотта, Lisi=Лизи, Liutgard=Лиутгарда
  Liutold=Лиутольд, Liv=Лив, Livia=Ливия, Liz=Лиз, Lore=Лоре, Lorenz=Лоренц, Lothar=Лотар
  Lotte=Лотта, Lotti=Лотти, Louis=Луи, Louisa=Луиза, Louise=Луиза, Luca=Лука, Lucas=Лукас
  Lucia=Люсия, Lucie=Люси, Ludger=Людгер, Ludolf=Лудольф, Ludwig=Людвиг, Luis=Луис
  Luisa=Луиза, Luise=Луиза, Luitgard=Луитгарда, Luka=Лука, Lukardis=Лукарда, Lukas=Лукас
  Lupold=Лупольд, Lutgert=Лутгерт, Lüthold=Лютольд, Lutz=Лутц, Lydia=Лидия, Lynn=Линн
  Madeleine=Мадлен, Mady=Мади, Magdalena=Магдалена, Maggy=Мэгги, Magnus=Магнус, Maik=Майк
  Maike=Майке, Maja=Майя, Malou=Малу, Malte=Мальте, Malvine=Мальвина, Malvīne=Мальвина
  Mandy=Мэнди, Manegold=Манегольд, Manfred=Манфред, Manuel=Мануэль, Manuela=Мануэла
  Mara=Мара, Marc=Марк, Marcel=Марсель, Marco=Марко, Marcus=Маркус, Mareike=Марайке
  Maren=Марен, Marga=Марга, Margareta=Маргарета, Margarete=Маргарета, Margaretha=Маргарета
  Margarethe=Маргарета, Margit=Маргит, Margot=Марго, Margret=Маргрет, Margrit=Маргрит
  Maria=Мария, Mária=Мария, Maria Ana do Carmo=Мария Ана ду Карму, Marian=Мариан
  Marianna=Марианна, Marianne=Марианна, Marie=Мари, Mariella=Мариэлла, Marina=Марина
  Mario=Марио, Marion=Марион, Marita=Марита, Marius=Мариус, Mark=Марк, Marko=Марко
  Markus=Маркус, Markward=Марквард, Marlene=Марлена, Marlies=Марлиз, Marlis=Марлис
  Marlon=Марлон, Marquard=Марквард, Mars=Марс, Marta=Марта, Martha=Марта, Martin=Мартин
  Martina=Мартина, Marvin=Марвин, Massimo=Массимо, Mateo=Матео, Mathias=Матиас
  Mathilde=Матильда, Matteo=Маттео, Matthäus=Маттеус, Matthias=Маттиас, Matti=Матти
  Maurice=Морис, Max=Макс, Maxim=Максим, Maximilian=Максимилиан, Maya=Майя
  Mechthild=Мехтильда, Mechtild=Мехтильда, Meginhard=Мегинхард, Meike=Майке
  Meinhard=Мейнхард, Meinrad=Майнрад, Melanie=Мелани, Melchior=Мельхиор, Melina=Мелина
  Melissa=Мелисса, Melitta=Мелитта, Mercedes=Мерседес, Meret=Мерет, Merle=Мерле, Meta=Мета
  Mette=Метте, Mia=Мия, Micaela=Микаэла, Micha=Миха, Michael=Михаэль, Michaela=Михаэла
  Michel=Мишель, Michelle=Мишель, Mika=Мика, Mike=Майк, Mila=Мила, Milan=Милан
  Milena=Милена, Milly=Милли, Miloš=Милош, Minna=Минна, Mira=Мира, Miriam=Мириам
  Mirjam=Мирьям, Mirko=Мирко, Mischa=Миша, Mohamed=Мохамед, Mohammad=Мохаммад, Mona=Мона
  Monica=Моника, Monika=Моника, Moritz=Мориц, Moriz=Мориц, Nadine=Надин, Nadja=Надя
  Nancy=Нэнси, Nanette=Нанетта, Naomi=Наоми, Natalie=Натали, Natascha=Наташа
  Nathalie=Натали, Nele=Неле, Nepomuk=Непомук, Nesa=Неза, Nic=Ник, Nick=Ник, Niclas=Никлас
  Nico=Нико, Nicola=Никола, Nicolai=Николай, Nicolas=Николас, Nicole=Николь, Niels=Нильс
  Niklas=Никлас, Niklaus=Никлаус, Niko=Нико, Nikola=Никола, Nikolas=Николас
  Nikolaus=Николаус, Nils=Нильс, Nina=Нина, Noah=Ноа, Noel=Ноэль, Noemi=Ноэми, Nora=Нора
  Norbert=Норберт, Norman=Норман, Notburga=Нотбурга, Notker=Ноткер, Oda=Ода, Olaf=Олаф
  Ole=Оле, Olga=Ольга, Oliver=Оливер, Olivia=Оливия, Oscar=Оскар, Oskar=Оскар
  Oswald=Освальд, Othmar=Отмар, Otmar=Отмар, Ottilie=Оттилия, Otto=Отто, Pascal=Паскаль
  Patric=Патрик, Patricia=Патриция, Patrick=Патрик, Patrik=Патрик, Paul=Пауль, Paula=Паула
  Paulina=Паулина, Pauline=Паулина, Paulus=Паулус, Perrissone=Перриссоне, Petar=Петар
  Peter=Петер, Petermann=Петерман, Petra=Петра, Petronilla=Петронилла, Petrus=Петрус
  Philip=Филип, Philipp=Филипп, Pia=Пиа, Pierre=Пьер, Pit=Пит, Pitt=Питт, Pitty=Питти
  Pol=Поль, Poppo=Поппон, Radegund=Радегунда, Rafael=Рафаэль, Rafaela=Рафаэла
  Rahel=Рахель, Raimund=Раймунд, Rainer=Райнер, Ralf=Ральф, Ralph=Ральф, Ramon=Рамон
  Ramona=Рамона, Raoul=Рауль, Raphael=Рафаэль, Raphaela=Рафаэла, Ratpert=Ратперт
  Raul=Рауль, Ray=Рэй, Rebecca=Ребекка, Rebekka=Ребекка, Regelinda=Регелинда
  Regina=Регина, Reginbert=Регинберт, Regine=Регина, Reginhilde=Регинхильда
  Regintrud=Регинтруда, Regiswindis=Регисвинда, Regula=Регула, Reiner=Райнер
  Reinhard=Райнхард, Reinher=Райнхер, Reinhold=Райнхольд, Remo=Ремо, Renate=Рената
  Rene=Рене, René=Рене, Renée=Рене, Reto=Рето, Ricarda=Рикарда, Ricardo=Рикарду
  Richard=Рихард, Richardis=Рихарда, Richenza=Рихенца, Richlind=Рихлинда, Rico=Рико
  Rik=Рик, Rita=Рита, Rixa=Рикса, Rob=Роб, Robert=Роберт, Robin=Робин, Roby=Роби
  Roger=Роджер, Rol=Рол, Roland=Роланд, Rolf=Рольф, Roman=Роман, Romana=Романа
  Ronald=Рональд, Ronja=Ронья, Ronny=Ронни, Rosa=Роза, Rosalia=Розалия, Rosalie=Розалия
  Rose=Роза, Rosemarie=Роземари, Rosina=Розина, Rosmarie=Розмари, Roswitha=Росвита
  Ruben=Рубен, Rudi=Руди, Rüdiger=Рюдигер, Rudolf=Рудольф, Rudolph=Рудольф, Ruedi=Руди
  Rupert=Руперт, Ruth=Рут, Ryan=Райан, Sabina=Сабина, Sabine=Сабина, Sabrina=Сабрина
  Sally=Салли, Salome=Саломея, Salomon=Саломон, Sam=Сэм, Samuel=Самуэль, Sandra=Сандра
  Sandro=Сандро, Sara=Сара, Sarah=Сара, Sarina=Сарина, Sascha=Саша, Saskia=Саския
  Sebastian=Себастьян, Sela=Зела, Selina=Селина, Selma=Сельма, Sepp=Зепп, Seraina=Серайна
  Severin=Северин, Shana=Шана, Sharon=Шэрон, Sibilla=Сибилла, Sibylla=Сибилла
  Sibylle=Сибилла, Sidonia=Сидония, Sidonie=Сидония, Siegfried=Зигфрид, Sieglinde=Зиглинда
  Siegmund=Зигмунд, Sigi=Зиги, Sigmund=Зигмунд, Sigrid=Зигрид, Silke=Зильке
  Silvan=Сильван, Silvia=Сильвия, Simon=Симон, Simone=Симона, Sina=Сина, Sofia=София
  Sofie=Софи, Sonja=Соня, Sophia=София, Sophie=Софи, Sören=Сёрен, Stefan=Штефан
  Stefanie=Штефани, Steffen=Штеффен, Steffi=Штеффи, Stella=Стелла, Stephan=Штефан
  Stephanie=Штефани, Steve=Стив, Steven=Стивен, Stilla=Стилла, Suanhild=Сванхильда
  Susan=Сьюзен, Susann=Сюзанн, Susanna=Сусанна, Susanne=Сюзанна, Susi=Сузи, Sven=Свен
  Svenja=Свенья, Sybilla=Сибилла, Sybille=Сибилла, Sylvia=Сильвия, Tabea=Табея
  Tamara=Тамара, Tania=Таня, Tanja=Таня, Tatjana=Татьяна, Teresa=Тереза, Tessy=Тесси
  Thaddäus=Таддеус, Thea=Теа, Theda=Теда, Thekla=Текла, Theo=Тео, Theoderich=Теодерих
  Theodor=Теодор, Theodora=Теодора, Theodore=Теодор, Theres=Терес, Theresa=Тереза
  Therese=Тереза, Theresia=Терезия, Thietland=Титланд, Thietmar=Титмар, Thilo=Тило
  Thomas=Томас, Thorsten=Торстен, Thüring=Тюринг, Tiffany=Тиффани, Till=Тилль, Tilly=Тилли
  Tilman=Тильман, Tim=Тим, Timo=Тимо, Timon=Тимон, Timothy=Тимоти, Tina=Тина, Tino=Тино
  Tobias=Тобиас, Tom=Том, Tommy=Томми, Toni=Тони, Tony=Тони, Torben=Торбен
  Torsten=Торстен, Touto=Тоуто, Traude=Трауда, Traudl=Траудль, Traugott=Траугот
  Trina=Трина, Triny=Трини, Tristan=Тристан, Trude=Труда, Trudi=Труди
  Trudlindis=Трудлинда, Trudy=Труди, Udo=Удо, Ueli=Ули, Ulf=Ульф, Uli=Ули, Ulla=Улла
  Ulrich=Ульрих, Ulrike=Ульрика, Urs=Урс, Ursula=Урсула, Uschi=Ушши, Uta=Ута, Ute=Ута
  Uto=Уто, Uwe=Уве, Valentin=Валентин, Valentina=Валентина, Valentino=Валентино
  Valerie=Валери, Vanessa=Ванесса, Veit=Файт, Vera=Вера, Verena=Верена, Veronika=Вероника
  Vic=Вик, Vicky=Вики, Victor=Виктор, Victoria=Виктория, Viktor=Виктор, Viktoria=Виктория
  Vincent=Винсент, Vinzenz=Винценц, Viola=Виола, Vivien=Вивьен, Vladimir=Владимир
  Volkard=Фолькард, Volker=Фолькер, Volkmar=Фолькмар, Vreni=Френи, Walburga=Вальбурга
  Waldemar=Вальдемар, Waldo=Вальдо, Walpurga=Вальпурга, Walpurgis=Вальпургия
  Walter=Вальтер, Walther=Вальтер, Waltram=Вальтрам, Waltraud=Вальтрауд
  Waltraut=Вальтраут, Wanda=Ванда, Warner=Варнер, Welf=Вельф, Wenzel=Венцель
  Werner=Вернер, Wernher=Вернер, Wiborada=Виборада, Wibrandis=Вибранда, Wichburg=Вихбурга
  Wichmann=Вихман, Widukind=Видукинд, Wiebke=Вибке, Wilburgis=Вильбурга, Wilfried=Вильфрид
  Wilhelm=Вильгельм, Wilhelmine=Вильгельмина, Will=Вилл, Willi=Вилли, William=Уильям
  Willibald=Виллибальд, Willigis=Виллигис, Willy=Вилли, Wilma=Вильма, Wiltrud=Вильтруда
  Winfried=Винфрид, Wolf=Вольф, Wolfgang=Вольфганг, Wolfger=Вольфгер, Wolfhard=Вольфхард
  Wolfram=Вольфрам, Wulf=Вульф, Wulfhilde=Вульфхильда, Xaveria=Ксаверия, Xenia=Ксения
  Yannick=Янник, Yvan=Иван, Yvonne=Ивонна, Zacharias=Захариас, Zoe=Зоэ
`);

export const givenByCulture: Record<string, Map<string, string>> = {
  german: dictionary(`
    Hugo=Гуго, Reinhard=Рейнхард
  `),
};

export const surnames = dictionary(`
  Ackermann=Аккерман, Adler=Адлер, Aebi=Эби, Aeschlimann=Эшлиман, Affolter=Аффольтер
  Agricola=Агрикола, Ahrens=Аренс, Aichinger=Айхингер, Aigner=Айгнер, Alder=Альдер
  Allemann=Аллеман, Als=Альс, Amann=Аман, Ammann=Амман, Angel=Ангель, Angerer=Ангерер
  Antony=Антони, Arend=Аренд, Arendt=Арендт, Arens=Аренс, Arndt=Арндт
  Asselborn=Ассельборн, Auer=Ауэр, Bach=Бах, Bacher=Бахер, Bachmann=Бахман
  Bächtold=Бехтольд, Back=Бакк, Baier=Байер, Baldauff=Бальдауф, Balmer=Бальмер
  Bartels=Бартельс, Barth=Барт, Barthel=Бартель, Bassing=Бассинг, Bauer=Бауэр, Baum=Баум
  Baumann=Бауман, Baumgartner=Баумгартнер, Baur=Баур, Bausch=Бауш, Bayer=Байер, Bech=Бех
  Beck=Бек, Becker=Беккер, Beckmann=Бекман, Beer=Беер, Beffort=Беффор, Behrens=Беренс
  Beicht=Байхт, Bellion=Бельон, Bender=Бендер, Benz=Бенц, Berchem=Берхем, Berens=Беренс
  Berg=Берг, Berger=Бергер, Bergmann=Бергман, Bernasconi=Бернаскони, Berndt=Берндт
  Bertemes=Бертемес, Betschart=Бечарт, Bettelheim=Беттельхайм, Beyer=Байер, Bian=Биан
  Bieri=Бири, Biever=Бивер, Bigler=Биглер, Binder=Биндер, Binsfeld=Бинсфельд, Bintz=Бинц
  Bischof=Бишоф, Bischoff=Бишофф, Biver=Бивер, Biwer=Бивер, Blarer=Бларер, Blaser=Блазер
  Blau=Блау, Bloch=Блох, Blum=Блюм, Blume=Блюме, Blumenthal=Блюменталь, Bock=Бокк
  Bode=Боде, Boesch=Бёш, Bofferding=Боффердинг, Böhm=Бём, Böhme=Бёме, Bolliger=Боллигер
  Bommertz=Боммерц, Bondy=Бонди, Bosshard=Босхард, Böttcher=Бётхер, Brandis=Брандис
  Brandl=Брандль, Brandstätter=Брандштеттер, Brandt=Брандт, Brasseur=Брассёр, Braun=Браун
  Brenner=Бреннер, Brennwald=Бреннвальд, Breuer=Бройер, Brinkmann=Бринкман, Brömse=Брёмзе
  Bruckner=Брукнер, Brückner=Брюкнер, Brugger=Бруггер, Brunner=Бруннер, Brütsch=Брюч
  Bucher=Бухер, Buchholz=Буххольц, Büchi=Бюхи, Buchner=Бухнер, Bühler=Бюлер, Bührer=Бюрер
  Bullinger=Буллингер, Burckhardt=Буркхардт, Burger=Бургер, Bürgi=Бюрги
  Burkhardt=Буркхардт, Bürki=Бюрки, Burri=Бурри, Busch=Буш, Buser=Бузер, Busse=Буссе
  Büttner=Бюттнер, Calmes=Кальмес, Casella=Казелла, Christen=Кристен, Clasen=Класен
  Clees=Клес, Cohen=Коэн, Cohn=Кон, Collart=Коллар, Colling=Коллинг, Conzemius=Конземиус
  Cravatte=Краватт, d'Ansembourg=д'Ансамбур, Daleiden=Далайден, Darbellay=Дарбелле
  Daubenfeld=Даубенфельд, de Luxembourg=де Люксембур, de Muyser=де Мюйзер
  de Tornaco=де Торнако, Decker=Деккер, Dentzer=Денцер, Deutsch=Дойч, Diederich=Дидерих
  Diesbach=Дисбах, Diethelm=Дитхельм, Dietz=Диц, Dondelinger=Донделингер, Döring=Дёринг
  Duchscher=Дукшер, Duhr=Дур, Dürer=Дюрер, Dutreux=Дютрё, Ebert=Эберт, Ebner=Эбнер
  Ecker=Эккер, Eckert=Эккерт, Eckstein=Экштайн, Eder=Эдер, Edlibach=Эдлибах, Egger=Эггер
  Egli=Эгли, Ehinger=Эингер, Ehlers=Элерс, Ehrlich=Эрлих, Eichenberger=Айхенбергер
  Eichhorn=Айххорн, Eischen=Айшен, Eisler=Айслер, Elter=Эльтер, Engel=Энгель
  Engelhardt=Энгельхардт, Epstein=Эпштейн, Erdmann=Эрдман, Erlach=Эрлах
  Erpelding=Эрпельдинг, Ersfeld=Эрсфельд, Ertl=Эртль, Escher=Эшер, Esterházy=Эстерхази
  Etterlin=Эттерлин, Eugster=Ойгстер, Even=Эвен, Ewen=Эвен, Eyschen=Айшен, Faber=Фабер
  Faesch=Феш, Fandel=Фандель, Fasching=Фашинг, Fässler=Фесслер, Feer=Феер, Fehr=Фер
  Feierabend=Файерабенд, Feiereisen=Файерайзен, Feller=Феллер, Fellner=Фелльнер
  Felten=Фельтен, Fiedler=Фидлер, Fink=Финк, Fischer=Фишер, Fix=Фикс, Flammang=Фламманг
  Fleischmann=Фляйшман, Flick=Флик, Flückiger=Флюкигер, Flüe=Флюэ, Foehr=Фёр, Fonck=Фонк
  Forster=Форстер, Förster=Фёрстер, Franck=Франк, Franke=Франке, Frankl=Франкль, Frei=Фрай
  Freud=Фрейд, Freudenberg=Фройденберг, Freund=Фройнд, Frey=Фрай, Frick=Фрик
  Fricke=Фрикке, Frieden=Фриден, Friedli=Фридли, Friedmann=Фридман, Fries=Фрис
  Frisch=Фриш, Fritsch=Фрич, Fröhlich=Фрёлих, Fuchs=Фукс, Fugger=Фуггер, Funck=Функ
  Furrer=Фуррер, Fürst=Фюрст, Gaggini=Гаджини, Gales=Галес, Gartner=Гартнер, Gasser=Гассер
  Geiershöfer=Гайерсхёфер, Geiger=Гайгер, Geiringer=Гайрингер, Geiser=Гайзер
  Gelhausen=Гельхаузен, Gemmingen=Гемминген, Gengler=Генглер, Genoud=Женуд, Gerber=Гербер
  Gerson=Герсон, Geyer=Гайер, Giger=Гигер, Gillen=Гиллен, Gilson=Жильсон, Glaser=Глазер
  Glesener=Глезенер, Gloden=Глоден, Gloor=Глор, Gmür=Гмюр, Godchaux=Годшо, Goedert=Гёдерт
  Goerens=Гёренс, Goergen=Гёрген, Goldschmidt=Гольдшмидт, Goldschmit=Гольдшмит, Graf=Граф
  Grandjean=Гранжан, Grebel=Гребель, Gredt=Гредт, Greisch=Грайш, Grethen=Гретен
  Grill=Грилль, Grimm=Гримм, Grob=Гробб, Grosbusch=Гросбуш, Gross=Гросс, Groß=Гросс
  Grübel=Грюбель, Gruber=Грубер, Gruet=Грюэ, Grünwald=Грюнвальд, Guggisberg=Гуггисберг
  Gutmann=Гутман, Guttmann=Гутман, Haagen=Хаген, Haas=Хаас, Haase=Хаазе, Habsburg=Габсбург
  Hackl=Хакль, Hafner=Хафнер, Hager=Хагер, Hahn=Ган, Haider=Хайдер, Haller=Халлер
  Halsdorf=Хальсдорф, Hamer=Хамер, Hämmerle=Хеммерле, Hansen=Хансен, Hartl=Хартль
  Hasler=Хаслер, Hastert=Хастерт, Hauer=Хауэр, Haupert=Хауперт, Hauser=Хаузер, Heck=Хек
  Heger=Хегер, Heilig=Хайлиг, Heim=Хайм, Hein=Хайн, Heindl=Хайндль, Heinemann=Хайнеман
  Heinen=Хайнен, Heiniger=Хайнигер, Heintz=Хайнц, Helbling=Хельблинг
  Heldenstein=Хельденштайн, Heller=Хеллер, Helminger=Хельмингер, Hemmer=Хеммер
  Henkel=Хенкель, Hennig=Хенниг, Hentges=Хентгес, Herrmann=Херрман, Herz=Герц
  Herzog=Херцог, Hess=Хесс, Hesse=Гессе, Heymann=Хайман, Hilger=Хильгер, Hippert=Хипперт
  Hirsch=Хирш, Hirschvogel=Хиршфогель, Hirzel=Хирцель, Hödl=Хёдль, Hofbauer=Хофбауэр
  Hofer=Хофер, Hoffmann=Хоффман, Hofmann=Хофман, Holzach=Хольцах, Holzer=Хольцер
  Holzinger=Хольцингер, Holzschuher=Хольцшуэр, Honegger=Хонеггер, Hoppe=Хоппе, Horak=Хорак
  Horn=Хорн, Horvath=Хорват, Hoscheit=Хошайт, Hotz=Хотц, Huber=Хубер, Huberty=Хуберти
  Hübner=Хюбнер, Huemer=Хюмер, Hug=Гуг, Hulten=Хультен, Humer=Хумер, Hunziker=Хунцикер
  Hürlimann=Хюрлиман, Hutten=Гуттен, Hutter=Хуттер, Imhof=Имхоф, Imhoff=Имхофф, Irmi=Ирми
  Israel=Исраэль, Jaccard=Жаккар, Jacobi=Якоби, Jacobs=Якобс, Jacoby=Якоби, Jaeger=Йегер
  Jäger=Йегер, Jäggi=Йегги, Jahn=Ян, Jansen=Янсен, Jeitz=Йайц, Jelinek=Елинек, Jenni=Йенни
  Jenny=Йенни, Jordan=Йордан, Junck=Юнк, Juncker=Юнкер, Jung=Юнг, Jungblut=Юнгблут
  Jungers=Юнгерс, Jungwirth=Юнгвирт, Junod=Жюно, Kägi=Кеги, Kahn=Кан, Kainz=Кайнц
  Kaiser=Кайзер, Kälin=Келин, Kaltenbrunner=Кальтенбруннер, Karner=Карнер
  Kartheiser=Картхайзер, Katz=Кац, Kauffmann=Кауфман, Kaufmann=Кауфман, Kayser=Кайзер
  Keiffer=Кайффер, Kellen=Келлен, Keller=Келлер, Kemp=Кемп, Kerger=Кергер
  Kerkring=Керкринг, Kern=Керн, Kessler=Кесслер, Kieffer=Киффер, Kinsch=Кинш
  Kirchner=Кирхнер, Kirpach=Кирпах, Kirsch=Кирш, Klein=Кляйн, Klensch=Кленш
  Klingenberg=Клингенберг, Kluge=Клюге, Knaff=Кнафф, Knecht=Кнехт, Knepper=Кнеппер
  Koch=Кох, Koenig=Кёниг, Kofler=Кофлер, Kogler=Коглер, Kohl=Коль, Kohler=Колер
  Köhler=Кёлер, Kohn=Кон, Kolb=Кольб, Koller=Коллер, Kollwelter=Кольвельтер, König=Кёниг
  Konsbruck=Консбрук, Konter=Контер, Kopp=Копп, Koppes=Коппес, Körner=Кёрнер
  Koster=Костер, Köster=Кёстер, Krack=Кракк, Krafft=Краффт, Kraft=Крафт, Kramer=Крамер
  Krämer=Кремер, Krammer=Краммер, Kraus=Краус, Krause=Краузе, Krebs=Кребс, Krecké=Креке
  Kremer=Кремер, Krenn=Кренн, Krieps=Крипс, Krier=Крир, Krug=Круг, Krüger=Крюгер
  Kruse=Крузе, Kuhn=Кун, Kühn=Кюн, Küng=Кюнг, Kunz=Кунц, Kunze=Кунце, Kurz=Курц
  Kutschera=Кучера, Kutter=Куттер, Lackner=Лакнер, Lahure=Лаюр, Lamesch=Ламеш
  Landolt=Ландольт, Lang=Ланг, Lange=Ланге, Langer=Лангер, Lavater=Лафатер, Lechner=Лехнер
  Lederer=Ледерер, Leeb=Леб, Lefort=Лефор, Lehmann=Леман, Lehner=Ленер, Leitner=Лайтнер
  Lenert=Ленерт, Lentz=Ленц, Lenz=Ленц, Letsch=Летч, Leu=Лой, Leuenberger=Лойенбергер
  Leurs=Лёрс, Leutenegger=Лойтенеггер, Leuthold=Лойтхольд, Levy=Леви, Liechti=Лихти
  Lienhard=Линхард, Liez=Лиц, Lindemann=Линдеман, Linden=Линден, Lindner=Линднер
  Link=Линк, Linster=Линстер, Lippmann=Липман, Locher=Локер, Loesch=Лёш, Löffler=Лёффлер
  Lohmann=Ломан, Lorang=Лоранг, Losch=Лош, Loschetter=Лошеттер, Loutsch=Лутч
  Löwenstein=Лёвенштайн, Löwy=Лёви, Luja=Люжа, Lüscher=Люшер, Luther=Лютер, Lüthi=Люти
  Lux=Люкс, Maas=Маас, Macher=Махер, Mader=Мадер, Mäder=Медер, Maier=Майер, Mair=Майр
  Majerus=Майерус, Mandl=Мандль, Mangen=Манген, Mann=Манн, Manser=Манзер, Maresch=Мареш
  Margreiter=Марграйтер, Margue=Марг, Marson=Марсон, Mart=Март, Marti=Марти, Marx=Маркс
  Massard=Массар, Matt=Матт, Matter=Маттер, Maurer=Маурер, Mauruschatt=Маурушат, May=Май
  Mayer=Майер, Mayr=Майр, Mayrhofer=Майрхофер, Mayrisch=Майриш, Medinger=Медингер
  Mehlen=Мелен, Meier=Майер, Meisch=Майш, Meister=Майстер, Menager=Менаже, Mergen=Мерген
  Mersch=Мерш, Mertens=Мертенс, Merz=Мерц, Messner=Месснер, Mettler=Меттлер, Metz=Мец
  Metzler=Мецлер, Meyer=Майер, Meyers=Майерс, Meylan=Мелан, Michaelis=Михаэлис
  Michels=Михельс, Mitterer=Миттерер, Moes=Мус, Mohr=Мор, Molitor=Молитор, Möller=Мёллер
  Mosar=Мозар, Moser=Мозер, Mousel=Музель, Müller=Мюллер, Munchen=Мюнхен, Nagel=Нагель
  Nägeli=Негели, Namur=Намюр, Naumann=Науман, Neubauer=Нойбауэр, Neuens=Нойенс
  Neuenschwander=Нойеншвандер, Neuman=Нойман, Neumann=Нойман, Neuwirth=Нойвирт, Ney=Ней
  Nickel=Никкель, Nilles=Ниллес, Noesen=Нёзен, Nothomb=Нотомб, Nowak=Новак
  Nowotny=Новотны, Nurenberg=Нуренберг, Odermatt=Одерматт, Offenburg=Оффенбург
  Olinger=Олингер, Oppenheimer=Оппенхаймер, Ortner=Ортнер, Ott=Отт, Paleari=Палеари
  Palgen=Пальген, Pappenheim=Паппенхайм, Pauly=Паули, Peiffer=Пайффер, Pescatore=Пескаторе
  Pesch=Пеш, Peters=Петерс, Petersen=Петерсен, Petry=Петри, Peyer=Пайер, Pfeifer=Пфайфер
  Pfeiffer=Пфайффер, Pfeil=Пфайль, Pfister=Пфистер, Philippart=Филиппар, Pichler=Пихлер
  Pick=Пикк, Pidoll=Питолль, Piguet=Пиге, Pilz=Пильц, Pleskow=Плесков, Pletschette=Плечетт
  Pohl=Поль, Polfer=Польфер, Pollak=Поллак, Poos=Поос, Popp=Попп, Popper=Поппер
  Portmann=Портман, Posch=Пош, Prinz=Принц, Probst=Пробст, Pühringer=Пюрингер, Putz=Пуц
  Pütz=Пютц, Raab=Рааб, Rantzau=Ранцау, Raths=Ратс, Rauch=Раух, Raus=Раус, Rausch=Рауш
  Reckinger=Рекингер, Reding=Рединг, Redl=Редль, Reich=Райх, Reichert=Райхерт
  Reichling=Райхлинг, Reiffers=Райфферс, Reinhardt=Райнхардт, Reisinger=Райзингер
  Reiter=Райтер, Renner=Реннер, Resch=Реш, Reuter=Ройтер, Reymond=Реймон, Richter=Рихтер
  Riedel=Ридель, Rieder=Ридер, Riedl=Ридль, Rieger=Ригер, Ries=Рис, Risch=Риш
  Rischard=Ришар, Ritter=Риттер, Rode=Роде, Rodesch=Родеш, Rohner=Ронер, Rohr=Рор
  Röist=Рёйст, Roller=Роллер, Rollinger=Роллингер, Römer=Рёмер, Rosenbaum=Розенбаум
  Rosenberg=Розенберг, Rosenfeld=Розенфельд, Rosenthal=Розенталь, Roth=Рот
  Rothermel=Ротермель, Rothschild=Ротшильд, Rüegg=Рюэгг, Rusca=Руска, Russinger=Руссингер
  Sachs=Закс, Sailer=Зайлер, Salentiny=Салентини, Sander=Зандер, Sandoz=Сандоз
  Sauer=Зауэр, Schaack=Шаак, Schaad=Шад, Schaefer=Шефер, Schäfer=Шефер, Schaller=Шаллер
  Schär=Шер, Schärer=Шерер, Schaub=Шауб, Schaumberg=Шаумберг, Schaus=Шаус, Schedel=Шедель
  Scheer=Шеер, Scheffer=Шеффер, Scheidegger=Шайдеггер, Scheitler=Шайтлер, Schenk=Шенк
  Schenker=Шенкер, Scherrer=Шеррер, Scheuer=Шойер, Schiller=Шиллер, Schilling=Шиллинг
  Schiltz=Шильц, Schindler=Шиндлер, Schiner=Шинер, Schintgen=Шинтген, Schlager=Шлагер
  Schläpfer=Шлепфер, Schlatter=Шлаттер, Schlechter=Шлехтер, Schlegel=Шлегель
  Schlesinger=Шлезингер, Schlögl=Шлёгль, Schlumpf=Шлумпф, Schlüter=Шлютер, Schmid=Шмид
  Schmidt=Шмидт, Schmit=Шмит, Schmitt=Шмитт, Schmitz=Шмитц, Schneider=Шнайдер
  Schnyder=Шнидер, Schober=Шобер, Schoch=Шох, Schockmel=Шокмель, Scholz=Шольц
  Schönenberger=Шёненбергер, Schönfeld=Шёнфельд, Schrader=Шрадер, Schramm=Шрамм
  Schreiber=Шрайбер, Schreiner=Шрайнер, Schröder=Шрёдер, Schroeder=Шрёдер, Schubert=Шуберт
  Schuler=Шулер, Schulte=Шульте, Schultz=Шульц, Schulz=Шульц, Schulze=Шульце
  Schumacher=Шумахер, Schumann=Шуман, Schummer=Шуммер, Schuster=Шустер, Schütz=Шютц
  Schwaiger=Швайгер, Schwarz=Шварц, Schwarzenbach=Шварценбах, Schweiger=Швайгер
  Schweizer=Швайцер, Schwend=Швенд, Seidel=Зайдель, Seidl=Зайдль, Seifert=Зайферт
  Seiler=Зайлер, Seitz=Зайц, Seligmann=Зелигман, Senn=Зенн, Servais=Серве, Sieber=Зибер
  Siegenthaler=Зигенталер, Sigrist=Зигрист, Simons=Симонс, Singer=Зингер, Sinner=Зиннер
  Solari=Солари, Sommer=Зоммер, Sowa=Зова, Spautz=Шпауц, Spielmann=Шпильман
  Spitzer=Шпитцер, Stadler=Штадлер, Stahl=Шталь, Stähli=Штели, Stalder=Штальдер
  Stamm=Штамм, Stangl=Штангль, Staub=Штауб, Staudinger=Штаудингер, Stauffer=Штауффер
  Steichen=Штайхен, Steiger=Штайгер, Stein=Штайн, Steindl=Штайндль, Steiner=Штайнер
  Steininger=Штайнингер, Steinmann=Штайнман, Steinmetz=Штайнмец, Stern=Штерн
  Stettler=Штеттлер, Stimmer=Штиммер, Stocker=Штоккер, Stöckli=Штёкли, Stöger=Штёгер
  Stokar=Штокар, Stolz=Штольц, Strasser=Штрассер, Strauss=Штраус, Strobl=Штробль
  Stromer=Штромер, Stucki=Штукки, Studer=Штудер, Sturm=Штурм, Suter=Зутер, Sutter=Зуттер
  Swoboda=Свобода, Szyszkowitz=Шишковиц, Tanner=Таннер, Tetzel=Тецель, Thaler=Талер
  Thalhammer=Тальхаммер, Thalmann=Тальман, Theis=Тайс, Theisen=Тайзен, Thewes=Тевес
  Thiel=Тиль, Thiele=Тиле, Thilges=Тильгес, Thill=Тилль, Thinnes=Тиннес, Thoma=Тома
  Thomann=Томан, Thorn=Торн, Thull=Тулль, Thurner=Турнер, Tillier=Тиллье, Tobler=Тоблер
  Trummer=Труммер, Tschudi=Чуди, Tucher=Тухер, Uhl=Уль, Ullrich=Ульрих, Ulveling=Ульвелинг
  Unden=Унден, Unger=Унгер, Urban=Урбан, Urbany=Урбани, Vannérus=Ваннерус
  Varnbüler=Фарнбюлер, Villiger=Филлигер, Vischer=Фишер, Vogel=Фогель, Vogl=Фогль
  Vogt=Фогт, Voigt=Фойгт, Volckamer=Фолькамер, von der Schulenburg=фон дер Шуленбург
  von François=фон Франсуа, von Trapp=фон Трапп, Voss=Фосс, Wagener=Вагенер, Wagner=Вагнер
  Walder=Вальдер, Wallner=Валльнер, Wampach=Вампах, Wanner=Ваннер, Wantz=Ванц
  Waringo=Варинго, Wattenwyl=Ваттенвиль, Weber=Вебер, Wegner=Вегнер, Wehenkel=Веенкель
  Wehrer=Верер, Wehrli=Верли, Weibel=Вайбель, Weicker=Вайкер, Weidinger=Вайдингер
  Weidmann=Вайдман, Weil=Вайль, Weinberger=Вайнбергер, Weinzierl=Вайнцирль, Weirich=Вайрих
  Weis=Вайс, Weise=Вайзе, Weiss=Вайс, Weiß=Вайс, Welser=Вельзер, Welter=Вельтер
  Wendt=Вендт, Wenger=Венгер, Wengler=Венглер, Wessely=Вессели, Westphal=Вестфаль
  Wettstein=Веттштайн, Weydert=Вайдерт, Weyer=Вайер, Wicki=Викки, Widmann=Видман
  Widmer=Видмер, Wiener=Винер, Wieser=Визер, Wiesinger=Визингер, Wild=Вильд, Wimmer=Виммер
  Winckler=Винклер, Winkler=Винклер, Winter=Винтер, Wirion=Вирион, Wirth=Вирт, Wirz=Вирц
  Witry=Витри, Witt=Витт, Witte=Витте, Wohlfart=Вольфарт, Wolff=Вольфф, Wolter=Вольтер
  Wunsch=Вунш, Wurth=Вурт, Wüthrich=Вютрих, Wyler=Вилер, Wyss=Висс, Zach=Цах
  Zander=Цандер, Zaugg=Цаугг, Zauner=Цаунер, Zbinden=Цбинден, Zechner=Цехнер
  Zehnder=Цендер, Zeller=Целлер, Zichy=Зичи, Ziegler=Циглер, Zimmer=Циммер
  Zimmermann=Циммерман, Zollinger=Цоллингер, Zürcher=Цюрхер, Zweifel=Цвайфель
`);

export const places = dictionary(`
  Aarburg=Арбург, Altstetten=Альтштеттен, Attinghausen=Аттингхаузен, Augsburg=Аугсбург
  Babenberg=Бабенберг, Baden=Баден, Ballenstedt=Балленштедт, Basel=Базель, Bayern=Байерн
  Beinwil=Байнвиль, Bern=Берн, Biberegg=Биберегг, Bremen=Бремен, Burgund=Бургунд
  Bussnang=Буснанг, Chur=Кур, Disentis=Дизентис, Einsiedeln=Айнзидельн
  Eppenstein=Эппенштайн, Erlach=Эрлах, Falkenstein=Фалькенштайн, Fenis=Фенис
  Frauenberg=Фрауенберг, Freising=Фрайзинг, Groitzsch=Гройч, Güttingen=Гюттинген
  Habsburg=Габсбург, Hagenbuch=Хагенбух, Halberstadt=Хальберштадт
  Haldensleben=Хальденслебен, Hallwyl=Хальвиль, Hasenburg=Хазенбург
  Hildesheim=Хильдесхайм, Hohenstaufen=Гогенштауфен, Isenburg=Изенбург, Kärnten=Кернтен
  Klingen=Клинген, Köln=Кёльн, Konstanz=Констанц, Kyburg=Кибург, Lubeck=Любек
  Magdeburg=Магдебург, Mainz=Майнц, Mammern=Маммерн, Matsch=Мач, Matzingen=Матцинген
  Meissen=Майсен, Meißen=Майсен, Merseburg=Мерзебург, Mörsberg=Мёрсберг, Nassau=Нассау
  Nellenburg=Нелленбург, Neuenburg=Нойенбург, Oltigen=Ольтиген, Passau=Пассау
  Ramstein=Рамштайн, Rapperswil=Рапперсвиль, Regensburg=Регенсбург, Reinach=Райнах
  Rheinau=Райнау, Sachsen=Заксен, Salzburg=Зальцбург, Sax=Закс, Schwaben=Швабен
  Schwanden=Шванден, St. Gallen=Санкт-Галлен, Tarasp=Тарасп, Tegerfelden=Тегерфельден
  Thun=Тун, Thuringen=Тюринген, Thüringen=Тюринген, Trier=Трир, Wagenhausen=Вагенхаузен
  Weißenburg=Вайсенбург, Wetzikon=Вецикон, Winkelried=Винкельрид, Worms=Вормс
  Zatzikhoven=Цацикхофен
`);

export const trades = dictionary(`
  Becker=Пекарь/Пекарша, Fischer=Рыбак/Рыбачка, Gerber=Кожевник/Кожевница
  Muller=Мельник/Мельничиха, Schmied=Кузнец/Кузнечиха, Schneider=Портной/Портниха
  Topfer=Гончар/Гончарша, Weber=Ткач/Ткачиха
`);

export const titles = dictionary(`
  Sir=Рыцарь, Lord=Господин, Lady=Госпожа, Herr Doktor=Герр Доктор, Herr=Герр
  Pfarrer=Пастор, Frau Doktor=Фрау Доктор, Frau=Фрау, Fräulein=Фройляйн, Junker=Юнкер
`);
