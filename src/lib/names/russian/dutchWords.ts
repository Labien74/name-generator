import { dictionary } from "./compose";

/**
 * Нидерландские и фламандские имена, фамилии и места по-русски. Французские слова
 * Бельгии лежат в `frenchWords.ts`.
 *
 * - oe — «у», ui и ij — «ёй» и «ей»: Бур, Кёйпер, Дейк;
 * - место, у которого по-русски своё имя, пишется им: `Luik` — «Льеж».
 */
export const given = dictionary(`
  Aad=Аад, Aaltje=Алтье, Aaron=Аарон, Aart=Арт, Ab=Абб, Abraham=Абрахам, Achiel=Ахил
  Ad=Адд, Ada=Ада, Adalar=Адалар, Adam=Адам, Adela=Адела, Adelbert=Аделберт
  Adelbold=Аделболд, Adelman=Аделман, Adolf=Адольф, Adri=Адри, Adriaan=Адриан
  Adriaen=Адриан, Adriana=Адриана, Adrianus=Адрианус, Aefgen=Афген, Aert=Арт, Agatha=Агата
  Agia=Агия, Agnes=Агнес, Agneta=Агнета, Aibert=Айберт, Alard=Алард, Alberik=Алберик
  Alberon=Альберон, Albert=Альберт, Albertine=Альбертина, Albertus=Альбертус, Aleid=Алейд
  Aleida=Алейда, Aleidis=Алейда, Alena=Алена, Alessandro=Алессандро, Alessio=Алессио
  Aletta=Алетта, Alex=Алекс, Alexander=Александр, Alexandra=Александра, Aleyt=Алейт
  Alfons=Альфонс, Alfred=Альфред, Alger=Альгер, Ali=Али, Alice=Алиса, Alida=Алида
  Alijt=Алейт, Allard=Аллард, Aloïs=Алоис, Aloysius=Алоизиус, Alpaida=Альпаида
  Alphonsus=Альфонсус, Amalberga=Амальберга, Amalia=Амалия, Amber=Амбер, Amelia=Амелия
  Amelie=Амели, Amy=Эми, An=Ан, André=Андре, Andrea=Андреа, Andreas=Андреас
  Andries=Андрис, Angela=Ангела, Angelina=Анджелина, Aniek=Аник, Anita=Анита, Anja=Аня
  Anke=Анке, Ann=Анн, Anna=Анна, Anne=Анна, Anneke=Аннеке, Anneleen=Аннелен
  Annelien=Аннелин, Annelies=Аннелис, Annemarie=Аннемари, Annemie=Аннеми, Annemiek=Аннемик
  Annemieke=Аннемике, Annet=Аннет, Annetje=Аннетье, Annette=Аннетта, Annie=Анни
  Anouk=Анук, Ans=Анс, Ansfried=Ансфрид, Anthonie=Антони, Anthonis=Антонис, Anthony=Антони
  Antje=Антье, Antoine=Антуан, Antoinette=Антуанетта, Anton=Антон, Antonia=Антония
  Antonie=Антони, Antonius=Антониус, Antoon=Антон, Arend=Аренд, Arent=Арент, Arie=Ари
  Arjan=Арьян, Arjen=Арьен, Armgert=Армгерт, Arne=Арне, Arno=Арно, Arnold=Арнольд
  Arnoldus=Арнолдус, Arnulf=Арнульф, Arthur=Артур, Astrid=Астрид, Ats=Атс, August=Август
  Augustinus=Августин, Augustus=Аугустус, Auke=Ауке, Babette=Бабетта, Badeloge=Баделоге
  Balderik=Балдерик, Balthasar=Балтазар, Barbara=Барбара, Barber=Барбер, Barend=Баренд
  Barry=Барри, Bart=Барт, Bartholomeus=Бартоломеус, Bas=Бас, Bastiaan=Бастиан, Bea=Беа
  Beau=Бо, Beerte=Берте, Beetke=Бетке, Begga=Бегга, Ben=Бен, Benedictus=Бенедиктус
  Benjamin=Бенджамин, Bente=Бенте, Berend=Беренд, Berendina=Берендина, Bernard=Бернард
  Bernardus=Бернардус, Bernold=Бернолд, Bert=Берт, Bertha=Берта, Bertulf=Бертульф
  Bertus=Бертус, Betje=Бетье, Betsy=Бетси, Betty=Бетти, Bianca=Бьянка, Bieke=Бике
  Birgit=Биргит, Bjorn=Бьорн, Björn=Бьорн, Bo=Бо, Bob=Боб, Boris=Борис
  Boudewijn=Баудевейн, Bouwe=Бауве, Boy=Бой, Bram=Брам, Brecht=Брехт, Brent=Брент
  Brian=Брайан, Brigitte=Бригитта, Britt=Бритт, Bryan=Брайан, Burchard=Бурхард
  Calleken=Каллекен, Calvin=Калвин, Carel=Карел, Carl=Карл, Carla=Карла, Carlijn=Карлейн
  Carlo=Карло, Carmen=Кармен, Carolien=Каролин, Carolina=Каролина, Caroline=Каролина
  Carolus=Каролус, Caspar=Каспар, Casper=Каспер, Catelijne=Кателейне, Catharina=Катарина
  Catheline=Кателина, Catherine=Катрин, Cecile=Сесиль, Cecilia=Цецилия, Cees=Кес
  Celina=Селина, Celine=Селин, Chantal=Шанталь, Charles=Шарль, Charlotte=Шарлотта
  Chris=Крис, Christiaan=Христиан, Christian=Кристиан, Christina=Кристина
  Christine=Кристина, Christoffel=Кристоффел, Chrodegang=Хродеганг, Cimburga=Цимбурга
  Cindy=Синди, Claes=Клаас, Claire=Клер, Clara=Клара, Clasina=Класина, Claudia=Клаудия
  Clemens=Клеменс, Clementia=Клеменция, Clementine=Клементина, Coen=Кун, Coenraad=Кунрад
  Coleta=Колета, Conny=Конни, Constantinus=Константин, Cor=Кор, Cora=Кора, Corinne=Коринна
  Cornelia=Корнелия, Cornelie=Корнели, Cornélie=Корнели, Cornelis=Корнелис
  Cornelius=Корнелиус, Corrie=Корри, Cyriel=Сирил, Daan=Даан, Dagmar=Дагмар, Daisy=Дейзи
  Dani=Дани, Daniel=Даниэль, Daniël=Даниэль, Danielle=Даниэлла, Daniëlle=Даниэлла
  Danique=Даник, Danny=Дэнни, Daphne=Дафна, Dave=Дейв, David=Давид, Davy=Дэви
  Delano=Делано, Demi=Деми, Denise=Дениза, Dennis=Деннис, Derk=Дерк, Desiderius=Дезидерий
  Dewi=Деви, Diana=Диана, Dick=Дик, Diederik=Дидерик, Dieter=Дитер, Dina=Дина, Dion=Дион
  Dirck=Дирк, Dirk=Дирк, Dirkje=Диркье, Dodon=Додон, Dolf=Долф, Dominica=Доминика
  Dominique=Доминик, Don=Дон, Dora=Дора, Dorien=Дорин, Dorothea=Доротея, Douwe=Дауве
  Dries=Дрис, Dylan=Дилан, Dymme=Димме, Dyveke=Дивеке, Ed=Эд, Eddy=Эдди, Edgard=Эдгар
  Edith=Эдит, Eduard=Эдуард, Eduardus=Эдуардус, Edward=Эдвард, Edwin=Эдвин, Eefje=Эфье
  Eelco=Элко, Eelko=Элко, Egbert=Эгберт, Elburg=Элбург, Elena=Елена, Eleonora=Элеонора
  Eliane=Элиана, Elias=Элиас, Elien=Элин, Eline=Элине, Elisabet=Элизабет
  Elisabeth=Элизабет, Elise=Элиза, Elizabeth=Элизабет, Elke=Элке, Ella=Элла, Ellen=Эллен
  Elly=Элли, Els=Элс, Else=Элсе, Elsebe=Элсебе, Elza=Эльза, Emiel=Эмиль, Emile=Эмиль
  Emilie=Эмилия, Emilius=Эмилиус, Emily=Эмили, Emma=Эмма, Emmy=Эмми, Emo=Эмо
  Engelbert=Энгельберт, Engelina=Энгелина, Eoban=Эобан, Erard=Эрард, Erckenraedt=Эркенрад
  Eric=Эрик, Erica=Эрика, Erik=Эрик, Erika=Эрика, Erluin=Эрлуин, Ermesinde=Эрмезинда
  Ermpje=Эрмпье, Erna=Эрна, Ernst=Эрнст, Erwin=Эрвин, Esmee=Эсме, Esther=Эстер
  Eugeen=Эжен, Eugenia=Евгения, Eugenie=Эжени, Eulalie=Элали, Eva=Ева, Evelien=Эвелин
  Eveline=Эвелина, Evermode=Эвермод, Evert=Эверт, Evi=Эви, Evy=Эви, Fabian=Фабиан
  Fabio=Фабио, Fastraad=Фастрада, Febe=Фебе, Felix=Феликс, Femke=Фемке
  Ferdinand=Фердинанд, Ferry=Ферри, Fien=Фин, Filip=Филип, Filippa=Филиппа, Filips=Филипс
  Finn=Финн, Fleur=Флёр, Floor=Флор, Floris=Флорис, Folcmar=Фолкмар, Fons=Фонс
  Francesca=Франческа, Francesco=Франческо, Francina=Франсина, Francisca=Франциска
  Franciscus=Франциск, Franco=Франко, François=Франсуа, Françoise=Франсуаза
  Francyne=Франсина, Frank=Франк, Franky=Фрэнки, Frans=Франс, Franz=Франц, Fred=Фред
  Frederik=Фредерик, Frederika=Фредерика, Freek=Фрек, Freya=Фрейя, Frieda=Фрида
  Frits=Фриц, Fulbert=Фульберт, Gaspar=Гаспар, Geert=Герт, Geertje=Гертье
  Geertrui=Гертрёй, Geertruid=Гертрёйд, Geertruida=Гертруда, George=Джордж, Ger=Гер
  Geraard=Герард, Gerard=Герард, Gerarda=Герарда, Gerardina=Герардина, Gerardus=Герардус
  Gerben=Гербен, Gerberga=Герберга, Gerda=Герда, Gerhard=Герхард, Gerhardus=Герхардус
  Gerrie=Герри, Gerrit=Геррит, Gert=Герт, Gertrudis=Гертруда, Ghebbe=Геббе, Gianni=Джанни
  Gijs=Гейс, Gijsbert=Гейсберт, Gijsbertus=Гейсбертус, Gijsbrecht=Гейсбрехт, Gillis=Гиллис
  Gino=Джино, Giovanni=Джованни, Glenn=Гленн, Gobert=Гоберт, Godelieve=Годеливе
  Godfried=Готфрид, Goedele=Гуделе, Greet=Грет, Gregory=Грегори, Greta=Грета, Griet=Грит
  Griete=Грите, Grietje=Гритье, Grimbald=Гримбалд, Guido=Гвидо, Guillaume=Гийом
  Gundred=Гундред, Gust=Гюст, Gustaaf=Густаф, Gustavus=Густавус, Guus=Гюс, Gwijde=Гвейде
  Hadewijch=Хадевейх, Haesje=Хасье, Han=Хан, Hanna=Ханна, Hannah=Ханна, Hanne=Ханне
  Hanneke=Ханнеке, Hannelore=Ханнелоре, Hannes=Ханнес, Hannie=Ханни, Hans=Ханс
  Hariulf=Хариульф, Harlindis=Харлинда, Harm=Харм, Harrie=Гарри, Harry=Гарри
  Hartgar=Хартгар, Hatebrand=Хатебранд, Heidi=Хейди, Heilwige=Хейлвига, Hein=Хейн
  Heleen=Хелен, Helen=Хелен, Helena=Елена, Helene=Хелена, Hélène=Элен
  Hendrickje=Хендрикье, Hendricus=Хендрикус, Hendrik=Хендрик, Hendrika=Хендрика
  Hendrikus=Хендрикус, Hendrina=Хендрина, Henk=Хенк, Hennie=Хенни, Henny=Хенни, Henri=Анри
  Henrica=Хенрика, Henricus=Хенрикус, Henrietta=Генриетта, Henriette=Генриетта
  Henriëtte=Генриетта, Henry=Генри, Herbaren=Хербарен, Herbert=Герберт, Heriburg=Герибурга
  Herman=Герман, Hermanus=Германус, Hermina=Гермина, Hermine=Гермина, Hessel=Хессел
  Hester=Хестер, Hetty=Хетти, Heylwige=Хейлвига, Hidde=Хидде, Hilda=Хильда, Hilde=Хилда
  Hildegard=Хилдегарда, Hildegrim=Хилдегрим, Hillegonda=Хиллегонда, Hubert=Хуберт
  Hubertine=Хубертина, Hubertus=Хубертус, Hucbald=Хукбальд, Hugo=Хуго, Huib=Хёйб, Huub=Хюб
  Ian=Иэн, Ida=Ида, Ilse=Илсе, Imke=Имке, Ina=Ина, Ine=Ине, Ineke=Инеке, Inez=Инес
  Inge=Инге, Ingeborg=Ингеборг, Ingrid=Ингрид, Irene=Ирена, Irina=Ирина, Iris=Ирис
  Irma=Ирма, Isa=Иса, Isaac=Исаак, Isabella=Изабелла, Isabelle=Изабель, Ivo=Иво, Jaak=Яак
  Jaap=Яап, Jack=Джек, Jacob=Якоб, Jacoba=Якоба, Jacobus=Якобус, Jacomina=Якомина
  Jacqueline=Жаклин, Jacquemijntje=Жакемейнтье, Jacques=Жак, Jade=Джейд, Jakob=Якоб
  James=Джеймс, Jamie=Джейми, Jan=Ян, Jan Baptist=Ян Баптист, Jana=Яна, Janine=Жанин
  Janneke=Яннеке, Jannetje=Яннетье, Jannie=Янни, Janny=Янни, Jarne=Ярне, Jarno=Ярно
  Jasmijn=Ясмейн, Jason=Джейсон, Jasper=Яспер, Jean=Жан, Jeanette=Жанетта, Jeanne=Жанна
  Jeannette=Жаннетта, Jef=Йеф, Jeff=Джефф, Jeffrey=Джеффри, Jelle=Йелле, Jelmer=Йелмер
  Jennifer=Дженнифер, Jenny=Дженни, Jens=Йенс, Jente=Йенте, Jeremy=Джереми, Jeroen=Йерун
  Jesper=Йеспер, Jesse=Йессе, Jessica=Джессика, Jessie=Джесси, Jet=Йет, Jill=Джилл
  Jim=Джим, Jo=Йо, Joachim=Иоахим, Joan=Йоан, Joanna=Йоанна, Joannes=Йоаннес, Job=Иов
  Jochem=Йохем, Joël=Йоэль, Joep=Юп, Joeri=Юри, Joey=Джоуи, Johan=Йохан, Johann=Иоганн
  Johanna=Йоханна, Johannes=Йоханнес, John=Джон, Johnny=Джонни, Joke=Йоке, Jolanda=Йоланда
  Jolien=Йолин, Jonas=Йонас, Jonathan=Йонатан, Joop=Йооп, Joos=Йоос, Joost=Йост, Jop=Йопп
  Jordi=Йорди, Jordy=Йорди, Joris=Йорис, Jorrit=Йоррит, Jos=Йос, José=Йозе, Joseph=Йозеф
  Josepha=Йозефа, Josephina=Йозефина, Josephine=Жозефина, Josephus=Йозефус, Joshua=Джошуа
  Josina=Йосина, Josyne=Йосине, Joy=Джой, Joyce=Джойс, Jozef=Йозеф, Judith=Юдит
  Jules=Жюль, Julia=Юлия, Julian=Юлиан, Juliana=Юлиана, Julie=Жюли, Julius=Юлиус
  Jurgen=Юрген, Justin=Джастин, Jutta=Ютта, Jutte=Ютте, Juw=Юв, Kaat=Каат, Kaj=Кай
  Kamiel=Камил, Karel=Карел, Karen=Карен, Karim=Карим, Karin=Карин, Karlijn=Карлейн
  Katharina=Катарина, Katherina=Катерина, Kathleen=Катлен, Katja=Катя, Katrien=Катрин
  Kay=Кай, Kees=Кес, Kelly=Келли, Ken=Кен, Kenau=Кенау, Kenneth=Кеннет, Kenny=Кенни
  Kevin=Кевин, Kiki=Кики, Kim=Ким, Kimberly=Кимберли, Kirsten=Кирстен, Kitty=Китти
  Klaas=Клаас, Kobe=Кобе, Koen=Кун, Koenraad=Кунрад, Koos=Коос, Kris=Крис
  Kristien=Кристин, Kristin=Кристин, Kristine=Кристина, Kristof=Кристоф, Kurt=Курт
  Kyra=Кира, Lambert=Ламберт, Lambertus=Ламбертус, Lander=Ландер, Landrada=Ландрада
  Lantbert=Лантберт, Lara=Лара, Larissa=Лариса, Lars=Ларс, Laura=Лаура, Lauren=Лорен
  Laurens=Лауренс, Leen=Леен, Leendert=Лендерт, Lena=Лена, Lennart=Леннарт
  Lenneke=Леннеке, Leo=Лео, Leon=Леон, Leonard=Леонард, Leonardus=Леонардус, Leonia=Леония
  Leonie=Леони, Leonora=Леонора, Leontine=Леонтина, Leopold=Леопольд, Leroy=Лерой
  Levi=Леви, Levina=Левина, Lex=Лекс, Lia=Лия, Liam=Лиам, Liduina=Лидвина
  Liedewij=Лидевей, Lieke=Лике, Lien=Лин, Lies=Лиз, Liesbet=Лисбет, Liesbeth=Лисбет
  Lieve=Ливе, Lieven=Ливен, Lily=Лили, Linda=Линда, Lisa=Лиза, Lisanne=Лисанна
  Lisette=Лизетта, Liudger=Людгер, Lode=Лоде, Lodewijk=Лодевейк, Loes=Лус, Lore=Лоре
  Lorenzo=Лоренцо, Lotte=Лотте, Louis=Луи, Louisa=Луиза, Louise=Луиза, Luc=Люк, Luca=Лука
  Lucas=Лукас, Lucia=Люсия, Lucie=Люси, Lucretia=Лукреция, Ludo=Людо, Ludovica=Людовика
  Ludovicus=Людовикус, Luk=Люк, Lukas=Лукас, Lut=Лют, Lutgardis=Лютгарда, Luuk=Люк
  Lydia=Лидия, Lynn=Линн, Lysbeth=Лисбет, Maaike=Майке, Maarten=Мартен, Maartje=Мартье
  Machteld=Махтелд, Magda=Магда, Magdalena=Магдалена, Maikel=Майкел, Mandy=Мэнди
  Manon=Манон, Marc=Марк, Marcel=Марсель, Marco=Марко, Marga=Марга, Margareta=Маргарета
  Margaretha=Маргарета, Margot=Марго, Margreet=Маргрет, Margriet=Маргрит
  Margriete=Маргрите, Maria=Мария, Marian=Мариан, Marianne=Марианна, Marie=Мари
  Marieke=Марике, Marietje=Маритье, Mariëtte=Мариэтта, Marigje=Маригье, Marije=Марейе
  Marijke=Марейке, Marijn=Марейн, Marina=Марина, Marinus=Маринус, Marion=Марион
  Mariska=Мариска, Marit=Марит, Marius=Мариус, Marja=Марья, Marjan=Марьян, Marjo=Марьо
  Marjolein=Марьолейн, Marjolijn=Марьолейн, Mark=Марк, Marleen=Марлен, Marlies=Марлис
  Marloes=Марлус, Marnix=Марникс, Mart=Март, Marten=Мартен, Martha=Марта, Martijn=Мартейн
  Martin=Мартин, Martina=Мартина, Martine=Мартина, Martinus=Мартинус, Marvin=Марвин
  Mary=Мэри, Marytje=Маритье, Mathieu=Матьё, Mathijs=Матейс, Mathilde=Матильда
  Mathildis=Матильда, Mats=Матс, Matthias=Маттиас, Matthijs=Маттейс, Maud=Мод
  Maureen=Морин, Maurice=Морис, Maurits=Мауриц, Max=Макс, Maxim=Максим, Maxime=Максим
  Mayken=Майкен, Mechteld=Мехтелд, Mees=Мес, Meinwerk=Мейнверк, Melania=Мелания
  Melanie=Мелани, Melchior=Мельхиор, Melis=Мелис, Melissa=Мелисса, Melle=Мелле
  Melvin=Мелвин, Mengold=Менгольд, Menko=Менко, Menno=Менно, Menso=Менсо, Merel=Мерел
  Merijn=Мерейн, Michael=Майкл, Michel=Мишель, Michelle=Мишель, Michiel=Михил, Mieke=Мике
  Mien=Мин, Miep=Мип, Mies=Мис, Mike=Майк, Mila=Мила, Milan=Милан, Milou=Милу, Mimi=Мими
  Miranda=Миранда, Miriam=Мириам, Mirjam=Мирьям, Mitch=Митч, Mitchel=Митчелл
  Mitchell=Митчелл, Mohamed=Мохамед, Monica=Моника, Monika=Моника, Monique=Моник
  Muhammad=Мухаммад, Myrthe=Мирте, Nadia=Надя, Nadine=Надин, Nancy=Нэнси, Naomi=Наоми
  Natasja=Наташа, Nathalia=Наталия, Nathalie=Натали, Nathan=Натан, Neele=Неле
  Neeltje=Нелтье, Nel=Нел, Nele=Неле, Nelleke=Неллеке, Nelly=Нелли, Nick=Ник, Nicky=Никки
  Nico=Нико, Nicolaas=Николас, Nicolaes=Николас, Nicole=Николь, Niek=Ник, Niels=Нилс
  Nienke=Нинке, Nigel=Найджел, Nikki=Никки, Nils=Нилс, Nina=Нина, Nino=Нино
  Nithard=Нитхард, Noa=Ноа, Noah=Ноа, Noor=Ноор, Noortje=Нортье, Nora=Нора, Nynke=Нинке
  Ocko=Окко, Oda=Ода, Odrada=Одрада, Olaf=Олаф, Olga=Ольга, Olivia=Оливия, Olivier=Оливье
  Omer=Омер, Onno=Онно, Oscar=Оскар, Otbert=Отберт, Otgiva=Отгива, Otto=Отто
  Pascal=Паскаль, Patricia=Патриция, Patrick=Патрик, Paul=Пауль, Paula=Паула
  Paulien=Паулин, Paulina=Паулина, Pauline=Паулина, Paulus=Паулюс, Pepijn=Пепейн
  Peter=Петер, Petra=Петра, Petronella=Петронелла, Petronilla=Петронилла, Petrus=Петрус
  Philip=Филип, Philippus=Филиппус, Philips=Филипс, Philomena=Филомена, Pibo=Пибо
  Pien=Пин, Pierre=Пьер, Piet=Пит, Pieter=Питер, Pieternella=Питернелла, Pim=Пим
  Piter=Питер, Pol=Пол, Poppo=Поппон, Priscilla=Присцилла, Puck=Пюк, Quinten=Квинтен
  Rachel=Рахел, Radboud=Радбауд, Raf=Раф, Ralph=Ралф, Ramon=Рамон, Rather=Ратер
  Raymond=Раймонд, Rebecca=Ребекка, Regina=Регина, Rein=Рейн, Reiner=Рейнер
  Reinier=Рейнир, Reinildis=Рейнильда, Reinoud=Рейнауд, Remco=Ремко, Renaat=Ренат
  Renate=Рената, René=Рене, Renée=Рене, Rens=Ренс, Renske=Ренске, Ria=Риа, Rianne=Рианна
  Ricardo=Рикардо, Ricfried=Рикфрид, Richard=Ричард, Richarda=Рихарда, Richardis=Рихарда
  Rick=Рик, Rie=Ри, Rien=Рин, Riet=Рит, Rik=Рик, Rini=Рини, Rinus=Ринус, Rita=Рита
  Rob=Роб, Robbe=Роббе, Robbert=Робберт, Robert=Роберт, Robin=Робин, Robrecht=Робрехт
  Rodney=Родни, Roel=Рул, Roelof=Рулоф, Rogier=Рогир, Roland=Роланд, Romy=Роми, Ron=Рон
  Ronald=Роналд, Ronny=Ронни, Roos=Роос, Rosa=Роза, Rosalia=Розалия, Rosalie=Розали
  Rosiana=Розиана, Roxanne=Роксана, Roy=Рой, Ruben=Рубен, Rudi=Руди, Rudolf=Рудольф
  Rudolph=Рудольф, Rudy=Руди, Rupert=Руперт, Rutger=Рютгер, Ruth=Рут, Ruud=Рюд, Ryan=Райан
  Saar=Саар, Sabine=Сабина, Salome=Саломея, Salomon=Саломон, Sam=Сэм, Samantha=Саманта
  Samuel=Самуэль, Sander=Сандер, Sandra=Сандра, Sanne=Санне, Sara=Сара, Sarah=Сара
  Saskia=Саския, Sebastiaan=Себастьян, Sebastian=Себастьян, Selma=Селма, Sem=Сэм
  Senne=Сенне, Seppe=Сеппе, Sergio=Серджо, Servaas=Сервас, Shana=Шана, Shaquille=Шакил
  Sharon=Шэрон, Sibert=Сиберт, Sibrand=Сибранд, Sicko=Сикко, Siebe=Сибе, Siger=Сигер
  Sigisbert=Сигизберт, Sikke=Сикке, Silke=Силке, Simon=Симон, Simone=Симона, Sjoerd=Шурд
  Sjors=Шорс, Soetkin=Суткин, Sofia=София, Sofie=Софи, Sonja=Соня, Sophia=София
  Sophie=Софи, Staf=Стаф, Stan=Стан, Stef=Стеф, Stefaan=Стефан, Stefan=Стефан
  Stefanie=Стефани, Steffi=Стеффи, Stephan=Стефан, Stephanie=Стефани, Sterre=Стерре
  Steven=Стивен, Stijn=Стейн, Susan=Сюзан, Susanna=Сюзанна, Susanne=Сюзанна
  Suzanna=Сюзанна, Suzanne=Сюзанна, Suze=Сюзе, Sven=Свен, Swedera=Сведера, Sylvia=Сильвия
  Tamara=Тамара, Tanchelm=Танхелм, Tania=Таня, Tanneken=Таннекен, Tara=Тара, Ted=Тед
  Tess=Тесс, Tessa=Тесса, Teun=Тён, Teunis=Тёнис, Thea=Теа, Theo=Тео, Theodard=Теодард
  Theodoor=Теодор, Theodora=Теодора, Theodorus=Теодорус, Thérèse=Тереза, Theresia=Терезия
  Theudesinda=Теодезинда, Thijs=Тейс, Thom=Том, Thomas=Томас, Tilly=Тилли, Tim=Тим
  Timo=Тимо, Timothy=Тимоти, Tina=Тина, Tine=Тине, Tineke=Тинеке, Tinne=Тинне, Titia=Тиция
  Tobias=Тобиас, Tom=Том, Ton=Тон, Tonny=Тонни, Toon=Тоон, Trijn=Трейн, Trijntje=Трейнтье
  Trudo=Трудо, Truus=Трюс, Twan=Тван, Ursula=Урсула, Valerie=Валери, Veerle=Верле
  Vera=Вера, Vic=Вик, Victor=Виктор, Vincent=Винсент, Virginia=Виргиния, Volcxken=Фолкскен
  Walbert=Вальберт, Waldetrudis=Вальдетруда, Walembert=Валемберт, Walram=Валрам
  Walter=Вальтер, Wannes=Ваннес, Ward=Вард, Waso=Васо, Wendelmoet=Венделмут, Wendy=Венди
  Werenfried=Веренфрид, Werner=Вернер, Wesley=Уэсли, Wessel=Вессел, Wibald=Вибальд
  Wichman=Вихман, Wido=Видо, Wikbert=Викберт, Wil=Вилл, Wilbrand=Вилбранд
  Wilfetrudis=Вильфетруда, Wilhelm=Вильгельм, Wilhelmina=Вильгельмина
  Wilhelmine=Вильгельмина, Wilhelmus=Вильгельмус, Will=Вилл, Willehad=Виллехад
  Willem=Виллем, Willemijn=Виллемейн, Willemina=Виллемина, Willibrord=Виллиброрд
  Willy=Вилли, Wilma=Вилма, Wim=Вим, Worp=Ворп, Wout=Ваут, Wouter=Ваутер, Xander=Ксандер
  Yana=Яна, Yannick=Янник, Yara=Яра, Youssef=Юсеф, Yvette=Иветта, Yvonne=Ивонна
  Zakaria=Закария, Zita=Зита, Zoë=Зоэ
`);

export const surnames = dictionary(`
  Aarts=Артс, Achter=Ахтер, Acker=Аккер, Ackerman=Аккерман
  Adama van Scheltema=Адама ван Схелтема, Adams=Адамс, Adriaensen=Адриансен
  Adrichem=Адрихем, Aelst=Алст, Aerts=Артс, Aken=Акен, Akkerman=Аккерман
  Akkermans=Аккерманс, Alberts=Альбертс, Amsterdam=Амстердам, Andriessen=Андриссен
  Antwerpen=Антверпен, Arkel=Аркел, Artevelde=Артевелде, Assche=Ассе
  Assendelft=Ассенделфт, Baas=Баас, Backer=Баккер, Baert=Барт, Baes=Баас, Baeyens=Байенс
  Bah=Ба, Bakker=Баккер, Bartels=Бартелс, Bastin=Бастен, Bauwens=Баувенс, Bax=Бакс
  Beaufort=Бофор, Becker=Беккер, Beckers=Беккерс, Beek=Бек, Beets=Бетс, Bekker=Беккер
  Belinfante=Белинфанте, Belle=Белле, Benali=Бенали, Beresteyn=Берестейн, Berg=Берг
  Bergen=Берген, Berger=Бергер, Bergh=Берг, Berghe=Берге, Beyens=Бейенс, Bicker=Биккер
  Bie=Би, Bladelin=Бладелин, Bleeker=Блекер, Block=Блок, Blok=Блок, Blom=Блом
  Blondeel=Блондел, Bock=Бокк, Boelens=Буленс, Boels=Булс, Boer=Бур, Boersma=Бурсма
  Bogaert=Богарт, Bogaerts=Богартс, Boissevain=Буасевен, Bommel=Боммел, Bondt=Бонт
  Bonebakker=Бонебаккер, Boon=Бон, Boone=Боне, Boonen=Бонен, Boot=Боот, Borreman=Борреман
  Borssele=Борселе, Bos=Бос, Bosch=Босх, Bosma=Босма, Bosman=Босман, Bosmans=Босманс
  Bossche=Боссе, Bossuyt=Боссёйт, Bouckaert=Баукарт, Bouma=Баума, Bouman=Бауман
  Bouts=Баутс, Bouwman=Бауман, Bouwmeester=Баумейстер, Bracke=Бракке, Brand=Бранд
  Brandt=Брандт, Brederode=Бредероде, Breydel=Брейдел, Brink=Бринк, Brinkman=Бринкман
  Broeck=Брук, Broek=Брук, Brouwer=Браувер, Brouwers=Брауверс, Brugge=Брюгге, Bruijn=Брёйн
  Bruin=Брёйн, Bruins=Брёйнс, Bruinsma=Брёйнсма, Bruyn=Брёйн, Bruyne=Брёйне, Buck=Бюк
  Buijs=Бёйс, Burg=Бюрг, Burger=Бюргер, Burgers=Бюргерс, Busch=Буш, Busschere=Бюссхере
  Buyck=Бёйк, Buys=Бёйс, Buyse=Бёйсе, Buysse=Бёйссе, Calkoen=Калкун, Caloen=Калун
  Camp=Камп, Campen=Кампен, Canter=Кантер, Ceulemans=Кёлеманс, Christiaens=Кристианс
  Claeissins=Клайссинс, Claessens=Классенс, Claeys=Клайс, Claus=Клаус, Clerck=Клерк
  Clercq=Клерк, Cock=Кок, Cockx=Кокс, Coene=Куне, Coenen=Кунен, Cohen=Коэн, Colijn=Колейн
  Collaert=Колларт, Colruyt=Колрёйт, Coninck=Конинк, Coninxloo=Конинкслоо, Cool=Коол
  Cools=Колс, Coppens=Коппенс, Coppieters=Коппитерс, Cornelissen=Корнелиссен
  Coster=Костер, Cox=Кокс, Crabeth=Крабет, Cramer=Крамер, Cremers=Кремерс, Cuyper=Кёйпер
  Cuypers=Кёйперс, d'Alcantara=д'Алькантара, d'Ursel=д'Юрсель, Daele=Дале, Daems=Дамс
  Dam=Дамм, Damen=Дамен, Damme=Дамме, de Booy=де Боой, Decker=Деккер, Deckers=Деккерс
  Declerck=Деклерк, Declercq=Деклерк, Deconinck=Деконинк, Dekama=Декама, Dekker=Деккер
  Dekkers=Деккерс, Delbaere=Делбаре, Deleu=Делё, Delft=Делфт, Demonie=Демони, Derks=Деркс
  Derksen=Дерксен, Desmet=Десмет, Deventer=Девентер, Devos=Девос, Diallo=Диалло
  Dijck=Дейк, Dijk=Дейк, Dijkstra=Дейкстра, Dillen=Диллен, Does=Дус, Dongen=Донген
  Donia=Дония, Donker=Донкер, Doorman=Дорман, Doorninck=Дорнинк, Drakestein=Дракестейн
  Drenth=Дрент, Driessen=Дриссен, Drost=Дрост, Durme=Дюрме, Dyck=Дейк, Dyk=Дейк, Eck=Эк
  Eeghen=Эген, Egmont=Эгмонт, Engel=Энгел, Engelen=Энгелен, Engels=Энгелс, Errera=Эррера
  Everaert=Эверарт, Evers=Эверс, Eyck=Эйк, Eynde=Эйнде, Faber=Фабер, Fabius=Фабиус
  Fischer=Фишер, Francken=Франкен, Franken=Франкен, Franssen=Франссен, Gaillard=Гайяр
  Geefs=Гефс, Geens=Генс, Geerts=Гертс, Geesteranus=Гестеранус, Gelder=Гелдер, Gent=Гент
  Germonprez=Жермонпре, Gerritsen=Герритсен, Gevaert=Геварт, Gevers=Геверс
  Gezelle=Гезелле, Gillès de Pélichy=Жиллес де Пелиши, Goedhart=Гудхарт, Goemaere=Гумаре
  Goes=Гус, Goethals=Гуталс, Gogh=Гог, Goltzius=Гольциус, Goossens=Госсенс, Gorter=Гортер
  Goudsmit=Гаудсмит, Graaf=Граф, Graaff=Графф, Graag=Граг, Gratama=Гратама, Groen=Грун
  Groeneveld=Груневелд, Groof=Гроф, Groot=Гроот, Groote=Гроте, Grote=Гроте, Haan=Хан
  Haas=Хас, Haecht=Хахт, Hagen=Хаген, Halbertsma=Халбертсма, Harinxma=Харинксма
  Hartman=Хартман, Hasselt=Хасселт, Hecke=Хекке, Heemskerck=Хемскерк, Heemstra=Хемстра
  Heide=Хейде, Heijden=Хейден, Hemessen=Хемессен, Hendrickx=Хендрикс, Hendriks=Хендрикс
  Hermans=Херманс, Hermsen=Хермсен, Hessels=Хесселс, Heusch=Хёс, Heuvel=Хёвел
  Heyden=Хейден, Heylen=Хейлен, Heyns=Хейнс, Hoek=Хук, Hoekstra=Хукстра, Hoey=Хой
  Hofland=Хофланд, Hofman=Хофман, Hoornaert=Хорнарт, Horenbout=Хоренбаут, Horne=Хорне
  Hoste=Хосте, Houben=Хаубен, Houten=Хаутен, Houwaert=Хауварт, Hove=Хове, Huisman=Хёйсман
  Huizinga=Хёйзинга, Hulst=Хюлст, Huybrechts=Хёйбрехтс, Huys=Хёйс, Huysmans=Хёйсманс
  Jacobs=Якобс, Jager=Ягер, Jansen=Янсен, Jansma=Янсма, Janssen=Янссен, Janssens=Янссенс
  Jong=Йонг, Jonge=Йонге, Jonker=Йонкер, Joosten=Йостен, Josselin=Жосселен, Jurgens=Юргенс
  Kamphuis=Кампхёйс, Keizer=Кейзер, Kerckhove=Керкхове, Key=Кей, Keyzer=Кейзер
  Kindt=Киндт, Klaassen=Клаассен, Klein=Клейн, Knol=Кнол, Koch=Кох, Koekkoek=Куккук
  Kok=Кок, Koning=Конинг, Koopman=Копман, Koopmans=Копманс, Koot=Коот, Koster=Костер
  Kramer=Крамер, Krol=Крол, Kroon=Кроон, Kuijpers=Кёйперс, Kuiper=Кёйпер, Kuipers=Кёйперс
  Kunst=Кюнст, Kwakkelstein=Кваккелстейн, Laan=Лан, Lambrecht=Ламбрехт
  Lambrechts=Ламбрехтс, Lammers=Ламмерс, Lanchals=Ланхалс, Lange=Ланге, Lauwers=Лауверс
  Leemans=Леманс, Leeuw=Леув, Leeuwen=Леувен, Lemmens=Лемменс, Lenaerts=Ленартс
  Leyden=Лейден, Leysen=Лейсен, Libbrecht=Либбрехт, Liefrinck=Лифринк, Lievens=Ливенс
  Linden=Линден, Lippens=Липпенс, Lokhorst=Локхорст, Loo=Ло, Loon=Лон, Lootens=Лотенс
  Maas=Маас, Maertens=Мартенс, Maes=Мас, Manders=Мендерс, Marcke=Марке, Maris=Марис
  Martena=Мартена, Martens=Мартенс, Massijs=Массейс, Mastenbroek=Мастенбрук, Meer=Мер
  Meersman=Мерсман, Meester=Местер, Meijer=Мейер, Meijers=Мейерс, Mellema=Меллема
  Merckx=Меркс, Mertens=Мертенс, Meulen=Мёлен, Meyer=Мейер, Michiels=Михилс
  Miedema=Мидема, Moens=Мунс, Molenaar=Моленар, Moll=Молл, Mooij=Моой, Moor=Моор
  Moortgat=Мортгат, Moreel=Морел, Mostaert=Мостарт, Mulder=Мюлдер, Mulders=Мюлдерс
  Muller=Мюллер, Müller=Мюллер, Muns=Мюнс, Naaldwijk=Налдвейк, Naessens=Нассенс
  Nauta=Наута, Neefs=Нефс, Nguyen=Нгуен, Niehoff=Нихофф, Nieuwenhuis=Ниувенхёйс
  Nijhoff=Нейхофф, Nyssen=Нейссен, Otten=Оттен, Pape=Папе, Pattyn=Паттейн, Pauw=Паув
  Pauwels=Паувелс, Peeters=Петерс, Peters=Петерс, Pieck=Пикк, Pierson=Пирсон
  Pieters=Питерс, Poel=Пул, Polak=Полак, Poppe=Поппе, Post=Пост, Postma=Постма
  Prins=Принс, Pronk=Пронк, Putten=Пюттен, Quarles=Кварлес, Raes=Рас, Reael=Реал
  Reeth=Рет, Regout=Регаут, Reynders=Рейндерс, Ridder=Риддер, Rietveld=Ритвелд
  Rijckevorsel=Рейкеворсел, Rijsen=Рейсен, Rockox=Рококс, Roelants=Рулантс, Roelofs=Рулофс
  Rombouts=Ромбаутс, Römer=Рёмер, Roo=Ро, Rooij=Роой, Roovere=Ровере, Rossum=Россюм
  Rutgers=Рютгерс, Rutten=Рюттен, Rysselberghe=Рейсселберге, Saelens=Саленс
  Sandberg=Сандберг, Sanders=Сандерс, Sasbout=Сасбаут, Schaap=Схап, Schaik=Схайк
  Scheffer=Схеффер, Scheltema=Схелтема, Schipper=Схиппер, Schmidt=Шмидт, Schmitz=Шмитц
  Schneider=Шнейдер, Scholten=Схолтен, Schouten=Схаутен, Schreurs=Схрёрс, Schröder=Шрёдер
  Schutte=Схютте, Schuurman=Схюрман, Segers=Сегерс, Seghers=Сегерс, Sickinga=Сиккинга
  Simonis=Симонис, Simons=Симонс, Six=Сикс, Sluter=Слютер, Smedt=Смедт, Smeets=Сметс
  Smet=Смет, Smets=Сметс, Smit=Смит, Smith=Смит, Smits=Смитс, Smulders=Смюлдерс
  Snellaert=Снелларт, Snijders=Снейдерс, Snoek=Снук, Somers=Сомерс, Sow=Соу, Spaak=Спаак
  Spanjaard=Спаньярд, Spiegel=Спигел, Staal=Стаал, Stam=Стам, Staveren=Ставерен
  Sterckx=Стеркс, Stevens=Стевенс, Steyaert=Стейарт, Stockt=Стокт, Stoffels=Стоффелс
  Stolk=Столк, Stoop=Стооп, Storme=Сторме, Swart=Сварт, Swieten=Свитен, Swinnen=Свиннен
  ten Kate=тен Кате, Terpstra=Терпстра, Teugels=Тёгелс, Theys=Тейс, Thielemans=Тилеманс
  Thijssen=Тейссен, Thys=Тейс, Timmer=Тиммер, Timmermans=Тиммерманс, Tournai=Турне
  Tromp=Тромп, Turnhout=Тюрнхаут, Ufford=Уффорд, Utenhove=Утенхове, Utrecht=Утрехт
  Valk=Валк, van Asch van Wijck=ван Асх ван Вейк, van Dam=ван Дам, Vandamme=Вандамме
  Vandenberghe=Ванденберге, Vandeputte=Вандепютте, Vandermeulen=Вандермёлен
  Vandevelde=Вандевелде, Vandewalle=Вандевалле, Veen=Вен, Veenstra=Венстра, Veerman=Верман
  Velde=Велде, Velden=Велден, Veldkamp=Велдкамп, Veltman=Велтман, Ven=Вен, Venema=Венема
  Verbeeck=Вербек, Verbeek=Вербек, Verbeke=Вербеке, Verbist=Вербист, Verboven=Вербовен
  Verbruggen=Вербрюгген, Verburg=Вербюрг, Vercruysse=Веркрёйссе, Verhaegen=Верхаген
  Verhaeghe=Верхаге, Verhagen=Верхаген, Verhelst=Верхелст, Verheyen=Верхейен
  Verhoef=Верхуф, Verhoeven=Верхувен, Verkade=Веркаде, Verkerk=Веркерк
  Verlinden=Верлинден, Vermandere=Вермандере, Vermeer=Вермер, Vermeersch=Вермерс
  Vermeiren=Вермейрен, Vermeulen=Вермёлен, Verriest=Веррист, Verschueren=Версхюрен
  Verstraete=Верстрате, Verstraeten=Верстратен, Vink=Винк, Visser=Виссер, Vliet=Влит
  Vloten=Влотен, Vogel=Вогел, Vollenhoven=Волленховен, Vonk=Вонк, Vos=Вос
  Voskuijl=Воскёйл, Vries=Врис, Vriese=Врисе, Waard=Вард, Wael=Вал, Wagenaar=Вагенар
  Wal=Вал, Wauters=Ваутерс, Weale=Уил, Weber=Вебер, Weert=Верт, Wellens=Велленс
  Wessels=Весселс, Weyden=Вейден, Wieringa=Виринга, Wiersma=Вирсма, Wijk=Вейк, Wilde=Вилде
  Willems=Виллемс, Willink=Виллинк, Winghe=Винге, Winkel=Винкел, Wit=Вит, Witt=Витт
  Witte=Витте, Witteveen=Виттевен, Wolf=Волф, Wolff=Волфф, Wolters=Волтерс
  Wouters=Ваутерс, Wuyts=Вёйтс, Wynants=Вейнантс, Zeeuw=Зеув, Zijlstra=Зейлстра
  Zonneveld=Зонневелд, Zutphen=Зютфен, Zwaan=Зваан, Zwart=Зварт
`);

export const places = dictionary(`
  Anderlecht=Андерлехт, Antoing=Антуэн, Arkel=Аркел, Artevelde=Артевелде, Avesnes=Авен
  Bloemhof=Блумхоф, Brabant=Брабант, Brogne=Бронь, Brussel=Брюссель, Cantimpré=Кантемпре
  Celles=Сель, Dinant=Динан, Doornik=Турне, Egmond=Эгмонд, Egmont=Эгмонт, Elst=Элст
  Florennes=Флоренн, Fosses=Фосс, Friesland=Фрисланд, Gelre=Гелре, Gembloers=Жамблу
  Gent=Гент, Geraardsbergen=Герардсберген, Hallum=Халлюм, Henegouwen=Хенегаувен
  Herstal=Херстал, Hoei=Юи, Holland=Холланд, Houthem=Хаутхем, Ieper=Ипр, Keppel=Кеппел
  Leuven=Лёвен, Lier=Лир, Loon=Лон, Luik=Льеж, Maastricht=Маастрихт, Maerlant=Марлант
  Mechelen=Мехелен, Moerbeke=Мурбеке, Namen=Намюр, Nijvel=Нивель, Polanen=Поланен
  Rhenen=Ренен, Schaarbeek=Схарбек, Souburg=Саубюрг, Stavelot=Ставло, Tongeren=Тонгерен
  Utrecht=Утрехт, Valkenburg=Валкенбюрг, Velsen=Велсен, Vlaanderen=Влаандерен
  Voorne=Ворне, Vreden=Вреден, Zinnik=Суаньи
`);

export const trades = dictionary(`
  Coninck=Король/Королева, Cuyper=Бондарь/Бондариха, Jonge=Молодой, Rosse=Рыжий
  Vleeschhouwer=Мясник/Мясничиха, Voogd=Опекун/Опекунша, Vos=Лис/Лиса, Vries=Фриз/Фризка
  Wael=Валлон/Валлонка, Witt=Белый, Witte=Белый
`);

export const titles = dictionary(`
  Sir=Рыцарь, Lord=Господин, Lady=Госпожа, Mijnheer=Менеер, Mevrouw=Мефрау
`);
