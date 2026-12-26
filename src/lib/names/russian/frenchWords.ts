import { dictionary } from "./compose";

/**
 * Французские имена, фамилии и места по-русски: Франция, франки, французская
 * Канада и Новая Франция, а отдельным абзацем — то, что добавили Бельгия,
 * Швейцария и Люксембург.
 *
 * - устоявшееся написание важнее побуквенного: Шарлотта, Генриетта, Дюма;
 * - франкские имена — как в русских книгах по истории: Хильдерик, Пипин;
 * - имена других народов — как их зовут в этой стране: `Youssef` — «Юсеф».
 */
export const given = dictionary(`
  Abbon=Аббон, Abdelkader=Абделькадер, Abel=Абель, Achille=Ашиль, Adalbéron=Адальберон
  Adam=Адам, Adelaide=Аделаида, Adélaïde=Аделаида, Adélard=Аделар, Adèle=Адель
  Adelheid=Адельхейда, Adeline=Аделин, Adémar=Адемар, Adolphe=Адольф, Adrien=Адриен
  Adrienne=Адриенна, Aelis=Аэлис, Agathe=Агата, Aglaé=Аглая, Agnes=Аньес, Agnès=Аньес
  Ahmed=Ахмед, Aimé=Эме, Aimée=Эме, Aimery=Эмери, Aimoin=Эмуан, Alain=Ален, Alan=Алан
  Alban=Альбан, Albéric=Альберик, Albert=Альбер, Albertine=Альбертина
  Aldegonde=Альдегонда, Aldetrude=Альдетруда, Alèthe=Алет, Alex=Алекс
  Alexandra=Александра, Alexandre=Александр, Alexandrine=Александрина, Alexia=Алексия
  Alexis=Алексис, Alfred=Альфред, Ali=Али, Alice=Алиса, Alicia=Алисия, Aliénor=Алиенора
  Aline=Алин, Alix=Аликс, Alizée=Ализе, Allan=Аллан, Alphonse=Альфонс, Amable=Амабль
  Amalberge=Амальберга, Amandine=Амандин, Amaury=Амори, Ambre=Амбр, Amédée=Амедей
  Amélie=Амели, Amicie=Амиси, Amine=Амин, Anaïs=Анаис, Anatole=Анатоль, Andre=Андре
  André=Андре, Andréa=Андреа, Andrée=Андре, Andy=Энди, Angadrême=Ангадрема, Ange=Анж
  Angèle=Анжель, Angélique=Анжелика, Anita=Анита, Anna=Анна, Annabelle=Аннабель, Anne=Анна
  Annette=Аннетт, Annick=Анник, Annie=Анни, Anségise=Ансегиз, Ansgar=Ансгар
  Anthony=Антони, Antoine=Антуан, Antoinette=Антуанетта, Antonin=Антонен, Antonio=Антонио
  Ariane=Ариана, Aristide=Аристид, Arlette=Арлетт, Armand=Арман, Armelle=Армель
  Arnaud=Арно, Arnoul=Арнуль, Arnulf=Арнульф, Arthur=Артур, Asceline=Аселина, Aubry=Обри
  Aude=Од, Audeburge=Одебурга, Audrey=Одри, Augusta=Огюста, Auguste=Огюст
  Augustin=Огюстен, Augustine=Огюстина, Aurélia=Орелия, Aurelie=Орели, Aurélie=Орели
  Aurélien=Орельен, Aurore=Орор, Austreberthe=Остреберта, Axel=Аксель, Axelle=Аксель
  Aymeric=Эмерик, Baptiste=Батист, Barbara=Барбара, Barbe=Барб, Barthélemy=Бартелеми
  Bastien=Бастьен, Baudouin=Бодуэн, Beatrice=Беатрис, Béatrice=Беатрис, Beatrix=Беатрикс
  Bénédicte=Бенедикт, Benjamin=Бенжамен, Benoît=Бенуа, Berengar=Беренгар, Bérenger=Беранже
  Bernadette=Бернадетт, Bernard=Бернар, Bertha=Берта, Berthe=Берта, Bertille=Бертиль
  Bertrada=Бертрада, Bertrade=Бертрада, Bertrand=Бертран, Betty=Бетти, Blanche=Бланш
  Blandine=Бландин, Bonaventure=Бонавантюр, Bonne=Бонна, Boris=Борис, Boson=Бозон
  Bouchard=Бушар, Brice=Брис, Brigitte=Брижит, Brunhild=Брунгильда, Bruno=Бруно
  Bryan=Брайан, Camille=Камиль, Candice=Кандис, Capucine=Капюсин, Carine=Карин
  Carla=Карла, Carloman=Карломан, Carlos=Карлос, Carol=Кароль, Carole=Кароль
  Caroline=Каролин, Casimir=Казимир, Cassandre=Кассандра, Catherine=Катрин, Cathy=Кати
  Cécile=Сесиль, Cedric=Седрик, Cédric=Седрик, Célia=Селия, Céline=Селин, César=Сезар
  Chantal=Шанталь, Charlène=Шарлен, Charles=Шарль, Charlie=Шарли, Charline=Шарлин
  Charlotte=Шарлотта, Childeric=Хильдерик, Chlodovech=Хлодвиг, Chloé=Хлоя
  Christel=Кристель, Christelle=Кристель, Christian=Кристиан, Christiane=Кристиана
  Christine=Кристин, Christophe=Кристоф, Christopher=Кристофер, Cindy=Синди, Claire=Клер
  Clara=Клара, Clarisse=Кларисса, Claude=Клод, Claudette=Клодетт, Claudie=Клоди
  Claudine=Клодин, Clemence=Клеманс, Clémence=Клеманс, Clement=Клеман, Clément=Клеман
  Clémentine=Клементина, Clotilde=Клотильда, Colette=Колетт, Colin=Колен, Coline=Колин
  Conan=Конан, Constance=Констанс, Constant=Констан, Coralie=Корали, Corentin=Корантен
  Corine=Корин, Corinne=Коринна, Cynthia=Синтия, Cyrielle=Сириэль, Cyril=Сирил
  Cyrille=Сирилл, Dagobert=Дагобер, Damien=Дамьен, Daniel=Даниэль, Daniele=Даниэль
  Danièle=Даниэль, Danielle=Даниэль, Dany=Дани, David=Давид, Déborah=Дебора
  Delphine=Дельфина, Denis=Дени, Denise=Дениза, Denys=Дени, Désiré=Дезире, Diane=Диана
  Didier=Дидье, Diego=Диего, Dimitri=Димитри, Doete=Доэта, Dominique=Доминик
  Dorian=Дориан, Dorothée=Доротея, Douceline=Дуселина, Drogon=Дрогон, Dylan=Дилан
  Eddy=Эдди, Edgar=Эдгар, Edith=Эдит, Édith=Эдит, Edme=Эдм, Edmée=Эдме, Edmond=Эдмон
  Edouard=Эдуар, Édouard=Эдуар, Éléonore=Элеонора, Éliane=Элиана, Élie=Эли, Elisa=Элиза
  Elisabeth=Элизабет, Élisabeth=Элизабет, Elise=Элиза, Élise=Элиза, Elizabeth=Элизабет
  Elodie=Элоди, Élodie=Элоди, Éloïse=Элоиза, Elsa=Эльза, Elzéar=Эльзеар, Émeline=Эмелин
  Emile=Эмиль, Émile=Эмиль, Emilie=Эмили, Émilie=Эмили, Émilien=Эмильен, Emma=Эмма
  Emmanuel=Эммануэль, Emmanuelle=Эммануэль, Enguerrand=Ангерран, Enzo=Энзо
  Erembourg=Эрембурга, Eric=Эрик, Éric=Эрик, Erick=Эрик, Erik=Эрик, Ermengard=Эрменгарда
  Ermengarde=Эрменгарда, Ermentrude=Эрментруда, Ermine=Эрмина, Ernest=Эрнест
  Ernestine=Эрнестина, Erwan=Эрван, Esclarmonde=Эсклармонда, Estelle=Эстель, Esther=Эстер
  Etienne=Этьен, Étienne=Этьен, Étiennette=Этьеннетта, Eudes=Эд, Eugène=Эжен
  Eugénie=Эжени, Eustache=Эсташ, Eustachie=Эсташи, Eva=Ева, Éva=Ева, Ève=Ева
  Evelyne=Эвелин, Évelyne=Эвелин, Évrard=Эврар, Fabien=Фабьен, Fabienne=Фабьенна
  Fabrice=Фабрис, Fanny=Фанни, Farid=Фарид, Félicie=Фелиси, Félicité=Фелисите
  Félix=Феликс, Ferdinand=Фердинан, Fernand=Фернан, Fernande=Фернанда, Flavie=Флави
  Flodoard=Флодоард, Flora=Флора, Florence=Флоранс, Florent=Флоран, Florian=Флориан
  Floriane=Флориана, Foulques=Фульк, France=Франс, Francine=Франсин, Francis=Франсис
  Franck=Франк, François=Франсуа, Françoise=Франсуаза, Frank=Франк, Fred=Фред
  Freddy=Фредди, Fredegund=Фредегонда, Frederic=Фредерик, Frédéric=Фредерик
  Frédérique=Фредерика, Frédérune=Фредеруна, Frédésende=Фредесенда, Fulk=Фульк
  Gabriel=Габриэль, Gabrielle=Габриэль, Gaby=Габи, Gaël=Гаэль, Gaëlle=Гаэль, Gaëtan=Гаэтан
  Garnier=Гарнье, Garsende=Гарсенда, Gary=Гари, Gaspard=Гаспар, Gaston=Гастон
  Gaucher=Гоше, Gauthier=Готье, Gautier=Готье, Genevieve=Женевьева, Geneviève=Женевьева
  Geoffrey=Жоффре, Geoffroy=Жоффруа, George=Жорж, Georges=Жорж, Georgette=Жоржетта
  Gérald=Жеральд, Géraldine=Жеральдина, Gerard=Жерар, Gérard=Жерар, Géraud=Жеро
  Gerberge=Герберга, Germain=Жермен, Germaine=Жермена, Gervais=Жерве, Ghislain=Гислен
  Ghislaine=Гислена, Giannis=Яннис, Gilbert=Жильбер, Gilberte=Жильберта, Gildas=Жильда
  Gilles=Жиль, Ginette=Жинетт, Girard=Жирар, Girart=Жирар, Gisela=Гизела, Gisèle=Жизель
  Gislebert=Жильбер, Godefroi=Годфруа, Grégoire=Грегуар, Gregory=Грегори, Grégory=Грегори
  Guerin=Герен, Guérin=Герен, Guichard=Гишар, Guigone=Гигона, Guigues=Гиг, Guillaume=Гийом
  Guillemette=Гийеметта, Gunnor=Гуннора, Guntram=Гунтрам, Gustave=Гюстав, Guy=Ги
  Gwendoline=Гвендолин, Hadrien=Адриен, Hakim=Хаким, Havoise=Авуаза, Hector=Эктор
  Helene=Элен, Hélène=Элен, Hélisenne=Элизенна, Héloïse=Элоиза, Henri=Анри
  Henriette=Генриетта, Henry=Анри, Herrade=Геррада, Hersende=Эрсенда, Hervé=Эрве
  Hildebrand=Хильдебранд, Hildegard=Хильдегарда, Hildegarde=Хильдегарда, Hilduin=Хильдуин
  Hiltrude=Хильтруда, Hippolyte=Ипполит, Hodierne=Одьерна, Honoré=Оноре, Hortense=Ортанс
  Hubert=Юбер, Hugo=Юго, Hugues=Гуго, Huguette=Югетт, Ibrahim=Ибрагим, Ibrahima=Ибраима
  Ide=Ида, Ignace=Игнас, Igor=Игорь, Inès=Инес, Ingelger=Ингельгер, Ingrid=Ингрид
  Irène=Ирен, Iris=Ирис, Irma=Ирма, Isabeau=Изабо, Isabel=Изабель, Isabelle=Изабель
  Isidore=Исидор, Ivan=Иван, Jack=Жак, Jackie=Жаки, Jacky=Жаки, Jacqueline=Жаклин
  Jacquemette=Жакметта, Jacques=Жак, Jacquette=Жакетта, Jade=Жад, James=Джеймс, Jane=Жанна
  Janick=Жаник, Janine=Жанин, Jany=Жани, Jason=Джейсон, Jean=Жан, Jeanine=Жанин
  Jeanne=Жанна, Jeannette=Жаннетта, Jeannine=Жаннин, Jehan=Жеан, Jehanne=Жеанна
  Jennifer=Дженнифер, Jenny=Дженни, Jérémie=Жереми, Jeremy=Жереми, Jérémy=Жереми
  Jerome=Жером, Jérôme=Жером, Jessica=Джессика, Jimmy=Джимми, Joachim=Жоашен, Joan=Жоан
  Jocelyne=Жослин, Joel=Жоэль, Joël=Жоэль, Joëlle=Жоэль, Johan=Йоан, Johann=Йоанн
  Johanna=Йоханна, Johanne=Жоанна, John=Джон, Jonathan=Жонатан, Jordan=Жордан, Joris=Жорис
  José=Жозе, Josée=Жозе, Joseph=Жозеф, Joséphine=Жозефина, Josephte=Жозефта
  Josette=Жозетта, Josiane=Жозиана, Josselin=Жослен, Juan=Хуан, Judith=Жюдит, Jules=Жюль
  Julia=Жюлия, Julian=Жюлиан, Julie=Жюли, Julien=Жюльен, Juliette=Жюльетта, Justin=Жюстен
  Justine=Жюстина, Karen=Карен, Karim=Карим, Karine=Карин, Karl=Карл, Katia=Катя
  Kelly=Келли, Kevin=Кевин, Kévin=Кевин, Kim=Ким, Laetitia=Летиция, Laëtitia=Летиция
  Laura=Лора, Laure=Лора, Laurence=Лоранс, Laurent=Лоран, Lauriane=Лориана, Laurie=Лори
  Lea=Леа, Léa=Леа, Leila=Лейла, Leïla=Лейла, Léna=Лена, Léo=Лео, Leon=Леон, Léon=Леон
  Léonard=Леонар, Léonce=Леонс, Léonie=Леони, Léontine=Леонтина, Léopold=Леопольд
  Lesceline=Леселина, Leslie=Лесли, Lilian=Лилиан, Liliane=Лилиана, Lily=Лили, Lina=Лина
  Linda=Линда, Lionel=Лионель, Lisa=Лиза, Lise=Лиз, Liutgarde=Лиутгарда, Loïc=Лоик
  Lola=Лола, Lorne=Лорн, Lothaire=Лотарь, Lothar=Лотарь, Lou=Лу, Louis=Луи, Louise=Луиза
  Loup=Лу, Luc=Люк, Lucas=Люка, Luce=Люс, Lucette=Люсетт, Lucie=Люси, Lucien=Люсьен
  Lucienne=Люсьенна, Lucile=Люсиль, Lucy=Люси, Ludger=Людже, Ludivine=Людивин
  Ludovic=Людовик, Lydia=Лидия, Lydie=Лиди, Mabile=Мабиль, Macée=Масе, Macette=Масетта
  Madelberte=Мадельберта, Madeleine=Мадлен, Maël=Маэль, Maeva=Маэва, Magali=Магали
  Magalie=Магали, Mahaut=Маго, Malvina=Мальвина, Mamadou=Мамаду, Manon=Манон
  Manuel=Манюэль, Marc=Марк, Marceau=Марсо, Marcel=Марсель, Marcelle=Марсель, Marco=Марко
  Margaux=Марго, Margot=Марго, Marguerite=Маргарита, Maria=Мария, Marianne=Марианна
  Marie=Мари, Marielle=Мариэль, Marina=Марина, Marine=Марин, Mario=Марио, Marion=Марион
  Marius=Мариус, Marjorie=Маржори, Marthe=Марта, Martial=Марсьяль, Martin=Мартен
  Martine=Мартина, Marvin=Марвин, Mary=Мэри, Maryline=Мэрилин, Maryse=Мариза
  Maryvonne=Маривонна, Mathias=Матиас, Mathieu=Матьё, Mathilde=Матильда, Mathis=Матис
  Mathurin=Матюрен, Matteo=Маттео, Matthias=Матиас, Matthieu=Матьё, Maud=Мод, Maude=Мод
  Maurice=Морис, Max=Макс, Maxellende=Максельенда, Maxence=Максанс, Maxime=Максим
  Maya=Майя, Mehdi=Мехди, Melanie=Мелани, Mélanie=Мелани, Mélissa=Мелисса, Melvin=Мелвин
  Mia=Мия, Michael=Микаэль, Michaël=Микаэль, Michel=Мишель, Michele=Мишель, Michèle=Мишель
  Micheline=Мишлин, Michelle=Мишель, Mickael=Микаэль, Mickaël=Микаэль, Milon=Милон
  Mireille=Мирей, Mohamed=Мохамед, Moïse=Моиз, Monique=Моник, Morgan=Морган
  Morgane=Моргана, Moussa=Муса, Muhammad=Мухаммад, Muriel=Мюриэль, Murielle=Мюриэль
  Mustapha=Мустафа, Myriam=Мириам, Nabil=Набиль, Nadège=Надеж, Nadia=Надя, Nadine=Надин
  Napoléon=Наполеон, Narcisse=Нарсис, Natacha=Наташа, Nathalie=Натали, Nathan=Натан
  Nelly=Нелли, Nicolas=Николя, Nicole=Николь, Nina=Нина, Noah=Ноа, Noé=Ноэ, Noel=Ноэль
  Noël=Ноэль, Noëlle=Ноэль, Noémie=Ноэми, Nolwenn=Нольвенн, Norbert=Норбер, Océane=Осеан
  Octave=Октав, Odette=Одетта, Odile=Одиль, Odo=Одо, Odon=Одон, Olga=Ольга, Olivia=Оливия
  Olivier=Оливье, Omar=Омар, Ombeline=Омбелина, Onfroi=Онфруа, Ophélie=Офели, Oscar=Оскар
  Pablo=Пабло, Pascal=Паскаль, Pascale=Паскаль, Paschal=Паскаль, Patrice=Патрис
  Patricia=Патрисия, Patrick=Патрик, Paul=Поль, Paule=Поль, Paulette=Полетт
  Pauline=Полина, Pepin=Пипин, Pernelle=Пернель, Pernette=Пернетта, Péronnette=Перонетта
  Perrette=Перретта, Perrine=Перрин, Peter=Петер, Pétronille=Петронилла, Philibert=Филибер
  Philiberte=Филиберта, Philippa=Филиппа, Philippe=Филипп, Philomène=Филомена, Pier=Пьер
  Pierre=Пьер, Pierrette=Пьеретта, Pierrick=Пьеррик, Poppa=Поппа, Prosper=Проспер
  Quentin=Кантен, Rachel=Рашель, Rachid=Рашид, Radegonde=Радегонда, Raimbaut=Рембо
  Rainulf=Райнульф, Ramnulf=Рамнульф, Raoul=Рауль, Raphael=Рафаэль, Raphaël=Рафаэль
  Raphaëlle=Рафаэль, Ratbod=Ратбод, Raymond=Раймон, Raymonde=Раймонда, Regine=Режин
  Régine=Режин, Regis=Режис, Régis=Режис, Rémi=Реми, Rémy=Реми, Renaud=Рено, René=Рене
  Renée=Рене, Renelde=Ренельда, Richard=Ришар, Richarde=Рихарда, Richilde=Рихильда
  Richildis=Рихильда, Rictrude=Риктруда, Robert=Робер, Robin=Робен, Rodolphe=Родольф
  Roger=Роже, Roland=Ролан, Romain=Ромен, Romane=Роман, Romuald=Ромуальд, Ronan=Ронан
  Rosalie=Розали, Rose=Роза, Roseline=Розелин, Roselyne=Розелин, Rotrude=Ротруда
  Roxanne=Роксана, Rudy=Руди, Sabine=Сабина, Sabrina=Сабрина, Sacha=Саша
  Salaberge=Салаберга, Samir=Самир, Samuel=Самюэль, Samy=Сами, Sancie=Санси, Sandra=Сандра
  Sandrine=Сандрин, Sandy=Сэнди, Sara=Сара, Sarah=Сара, Sebastien=Себастьен
  Sébastien=Себастьен, Séraphin=Серафен, Serge=Серж, Séverine=Северина, Sibylle=Сибилла
  Sigibert=Сигиберт, Simon=Симон, Simone=Симона, Sofiane=Софиан, Solange=Соланж
  Solène=Солен, Sonia=Соня, Sophie=Софи, Stanislas=Станислас, Steeve=Стив, Stefan=Стефан
  Stephane=Стефан, Stéphane=Стефан, Stephanie=Стефани, Stéphanie=Стефани, Steve=Стив
  Steven=Стивен, Suzanne=Сюзанна, Sylvain=Сильвен, Sylvia=Сильвия, Sylviane=Сильвиана
  Sylvie=Сильви, Tamara=Тамара, Tanguy=Танги, Tatiana=Татьяна, Teddy=Тедди, Théo=Тео
  Théodérade=Теодерада, Théodore=Теодор, Theodrada=Теодрада, Théophile=Теофиль
  Thérèse=Тереза, Theuderic=Теодорих, Thibaud=Тибо, Thibault=Тибо, Thibaut=Тибо
  Thierry=Тьерри, Thomas=Тома, Tiago=Тьяго, Tibors=Тибор, Timothée=Тимоте, Tiphaine=Тифен
  Tom=Том, Tony=Тони, Toussaint=Туссен, Tristan=Тристан, Ugo=Уго, Valentin=Валентен
  Valentine=Валентина, Valerie=Валери, Valérie=Валери, Vanessa=Ванесса
  Vénérande=Венеранда, Veronique=Вероник, Véronique=Вероник, Victoire=Виктуар
  Victor=Виктор, Victoria=Виктория, Victorine=Викторина, Vincent=Венсан, Violaine=Виолен
  Virginie=Виржини, Viviane=Вивиана, Vivien=Вивьен, Vladimir=Владимир, Waldrada=Вальдрада
  Walter=Вальтер, Waudru=Водрю, Wichard=Вихард, Wilfrid=Вильфрид, Wilfried=Вильфрид
  William=Уильям, Willy=Вилли, Wivine=Вивина, Xavier=Ксавье, Yann=Янн, Yannick=Янник
  Yannis=Яннис, Yassine=Ясин, Yoan=Йоан, Yoann=Йоанн, Yohan=Йоан, Yohann=Йоанн
  Yolande=Иоланда, Youssef=Юсеф, Yvan=Иван, Yves=Ив, Yvette=Иветта, Yvon=Ивон
  Yvonne=Ивонна, Zoé=Зоэ

  Ambroise=Амбруаз, Angeline=Анжелина, Arsène=Арсен, Blaise=Блез, Cathie=Кати
  Chrétien=Кретьен, Corneille=Корнель, Egide=Эжид, Euphrasie=Эфрази, Firmin=Фирмен
  Gontier=Гонтье, Guerric=Геррик, Hilaire=Илер, Hugonette=Юганетта, Idelette=Иделетта
  Jaquette=Жакетта, Jeannot=Жанно, Jerôme=Жером, Joelle=Жоэль, Joscelin=Жослен, Josse=Жосс
  Maïté=Маите, Mariette=Мариетта, Mermette=Мерметта, Octavie=Октавия, Othon=Отон
  Remi=Реми, Remy=Реми, Roberte=Роберта, Rolende=Роланда, Rolette=Ролетта, Rosine=Розина
  Séraphine=Серафина, Sidonie=Сидони, Simonne=Симона, Urbain=Урбен, Valère=Валер
  Zénon=Зенон
`);

/** Фамилии. Та, что пишется как такое же имя, берётся из `given`. */
export const surnames = dictionary(`
  Abadie=Абади, Allard=Аллар, Amiot=Амьо, Andrieu=Андриё, Archambault=Аршамбо, Aubert=Обер
  Audet=Оде, Baby=Баби, Baillairgé=Байерже, Bailly=Байи, Barbier=Барбье, Baron=Барон
  Barré=Барре, Bazin=Базен, Beaubien=Бобьен, Beaulieu=Больё, Beaumont=Бомон, Bédard=Бедар
  Bélanger=Беланже, Bellay=Белле, Benoist=Бенуа, Benoit=Бенуа, Bérard=Берар, Berger=Берже
  Bergeron=Бержерон, Bernier=Бернье, Berthelet=Бертле, Berthelot=Бертло, Berthet=Берте
  Berthier=Бертье, Bertin=Бертен, Bérubé=Берюбе, Besnard=Бенар, Besson=Бессон, Bigot=Биго
  Bissot=Биссо, Blainville=Бленвиль, Blais=Бле, Blanc=Блан, Blanchard=Бланшар
  Blanchet=Бланше, Bloch=Блох, Blondel=Блондель, Blum=Блюм, Bois=Буа, Bonaparte=Бонапарт
  Bonnet=Бонне, Bouc=Бук, Boucher=Буше, Boucherville=Бушервиль, Bouchet=Буше
  Bouchette=Бушетт, Boudreau=Будро, Boulanger=Буланже, Bourdages=Бурдаж, Bourdin=Бурден
  Bourdon=Бурдон, Bourg=Бур, Bourgeois=Буржуа, Bousquet=Буске, Bouvet=Буве, Bouvier=Бувье
  Boyer=Буайе, Breton=Бретон, Briçonnet=Брисонне, Brodeau=Бродо, Brun=Брюн, Bruneau=Брюно
  Brunel=Брюнель, Brunet=Брюне, Budé=Бюде, Buisson=Бюиссон, Bureau=Бюро, Cahen=Каэн
  Carlier=Карлье, Caron=Карон, Carpentier=Карпантье, Carré=Карре, Carrère=Каррер
  Casgrain=Кагрен, Céloron=Селорон, Charbonneau=Шарбонно, Charpentier=Шарпантье
  Chartier=Шартье, Chastel=Шастель, Chauvet=Шове, Chauvin=Шовен, Cherrier=Шерье
  Chevalier=Шевалье, Chevallier=Шевалье, Clerc=Клер, Clermont=Клермон, Cloutier=Клутье
  Cœur=Кёр, Cohen=Коэн, Collet=Колле, Collin=Коллен, Colombe=Коломб, Cordier=Кордье
  Coste=Кост, Côté=Коте, Couillard=Куйяр, Coulon=Кулон, Courtois=Куртуа, Cousin=Кузен
  Couture=Кутюр, Couturier=Кутюрье, Crespin=Креспен, d'Ailleboust=д'Айбу
  d'Orléans=д'Орлеан, Delage=Делаж, Delaunay=Делоне, Delmas=Дельмас, Demers=Демер
  Deschamps=Дешан, Desjardins=Дежарден, Devaux=Дево, Dion=Дион, Dionne=Дионн
  Dorion=Дорион, Doucet=Дусе, Dreyfus=Дрейфус, Drolet=Дроле, Dubé=Дюбе, Dubois=Дюбуа
  Duchesnay=Дюшене, Duclos=Дюкло, Dufour=Дюфур, Dufresne=Дюфрен, Dugas=Дюга, Dumas=Дюма
  Dumont=Дюмон, Dupont=Дюпон, Duprat=Дюпра, Dupré=Дюпре, Dupuis=Дюпюи, Dupuy=Дюпюи
  Durand=Дюран, Duval=Дюваль, Ehrer=Эрер, Estienne=Этьен, Fabre=Фабр, Faribault=Фарибо
  Faure=Фор, Fauré=Форе, Favre=Фавр, Ferrand=Ферран, Ferrari=Феррари, Flamel=Фламель
  Fleury=Флёри, Fontaine=Фонтен, Fortier=Фортье, Fortin=Фортен, Fould=Фульд
  Fourcade=Фуркад, Fournier=Фурнье, Franchère=Франшер, Froment=Фроман, Gagné=Ганье
  Gagnon=Ганьон, Gaillard=Гайяр, Garcia=Гарсия, García=Гарсия, Gaspé=Гаспе, Gaudin=Годен
  Gaultier=Готье, Gay=Ге, Gillet=Жилле, Gingras=Женгра, Giraud=Жиро, Giroux=Жиру
  Godard=Годар, Gosselin=Госслен, Goulet=Гуле, Grandpré=Гранпре, Granville=Гранвиль
  Grenier=Гренье, Gros=Гро, Guay=Ге, Guillard=Гийяр, Guillon=Гийон, Guillot=Гийо
  Guillou=Гийу, Guyon=Гийон, Guyot=Гюйо, Habert=Абер, Hamel=Амель, Hébert=Эбер
  Hertel=Эртель, Huet=Юэ, Humbert=Юмбер, Imbert=Эмбер, Jacob=Жакоб, Jacquet=Жаке
  Jolliet=Жолье, Joly=Жоли, Joubert=Жубер, Jourdan=Журдан, Juchereau=Жюшро, Kahn=Кан
  Klein=Клейн, Koechlin=Кёклен, Labelle=Лабель, Laborde=Лаборд, Lacombe=Лакомб
  Lacoste=Лакост, Lacroix=Лакруа, Lafont=Лафон, Lagarde=Лагард, Lagrange=Лагранж
  Lagueux=Лагё, Lambert=Ламбер, Lamy=Лами, Lanaudière=Ланодьер, Landry=Ландри
  Langlois=Ланглуа, Lapointe=Лапуэнт, Laporte=Лапорт, Larocque=Ларок, Laterrière=Латерьер
  Laval=Лаваль, Lavoie=Лавуа, Le Ber=Ле Бер, le Fèvre=ле Февр, Le Gall=Ле Галль
  Le Goff=Ле Гофф, Le Moyne=Ле Муан, Le Roux=Ле Ру, Le Roy=Ле Руа, Leblanc=Леблан
  Lebrun=Лебрен, Leclerc=Леклер, Leclercq=Леклерк, Lecomte=Леконт, Leduc=Ледюк
  Lefebvre=Лефевр, Lefèvre=Лефевр, Legardeur=Легардёр, Legendre=Лежандр, Léger=Леже
  Legrand=Легран, Lejeune=Лежён, Lemaire=Лемер, Lemaître=Леметр, Lemieux=Лемьё
  Lemoine=Лемуан, Lenoir=Ленуар, Leroux=Леру, Leroy=Леруа, Lessard=Лессар
  Levasseur=Левассёр, Lévêque=Левек, Lévesque=Левек, Levy=Леви, Lévy=Леви, Lombard=Ломбар
  Lotbinière=Лотбиньер, Loysel=Луазель, Maillard=Майяр, Maillou=Майю, Malhiot=Мальо
  Mallet=Малле, Marchal=Маршаль, Marchand=Маршан, Marcoux=Марку, Margane=Марган
  Mariauchau=Мариошо, Marin=Марен, Marot=Маро, Martel=Мартель, Martinet=Мартине
  Martinez=Мартинес, Marty=Марти, Masson=Массон, Massue=Массю, Maury=Мори, Mayer=Майер
  Menard=Менар, Ménard=Менар, Mercier=Мерсье, Merle=Мерль, Méthot=Мето, Meunier=Мёнье
  Meyer=Мейер, Michaud=Мишо, Millet=Милле, Miville=Мивиль, Monnier=Монье, Monod=Моно
  Montfort=Монфор, Moreau=Моро, Morel=Морель, Morin=Морен, Moulin=Мулен, Muller=Мюллер
  Müller=Мюллер, Muret=Мюре, Nadeau=Надо, Ouellet=Уэлле, Pagès=Пажес, Painchaud=Пеншо
  Panet=Пане, Papineau=Папино, Paquet=Паке, Paradis=Паради, Paré=Паре, Parent=Паран
  Paris=Пари, Pascaud=Паско, Pasquier=Паскье, Pelletier=Пеллетье, Perez=Перес
  Perrault=Перро, Perret=Перре, Perrier=Перье, Perrin=Перрен, Perrot=Перро, Petit=Пети
  Peuvret=Пёвре, Picard=Пикар, Pithou=Питу, Plante=Плант, Poirier=Пуарье, Pons=Понс
  Poulain=Пулен, Poulin=Пулен, Pouliot=Пульо, Poullain=Пуллен, Prat=Пра, Prévost=Прево
  Proulx=Пру, Pujol=Пюжоль, Quesnel=Кенель, Raynal=Рейналь, Raynaud=Рейно, Regnault=Реньо
  Renard=Ренар, Rey=Рей, Reynaud=Рейно, Richier=Ришье, Rioux=Рью, Rivière=Ривьер
  Roberge=Роберж, Robineau=Робино, Roche=Рош, Rolin=Ролен, Rolland=Роллан, Rossi=Росси
  Rousseau=Руссо, Roussel=Руссель, Rousset=Руссе, Rouville=Рувиль, Roux=Ру, Roy=Руа
  Royer=Руайе, Sabatier=Сабатье, Sales=Саль, Schmitt=Шмитт, Schneider=Шнейдер, Taché=Таше
  Talbot=Тальбо, Tarieu=Тарьё, Taschereau=Ташро, Thériault=Терьо, Tonnancour=Тоннанкур
  Tremblay=Трамбле, Turcotte=Тюркотт, Turgeon=Тюржон, Vallée=Валле, Vasseur=Вассёр
  Verdier=Вердье, Vérendrye=Верандри, Vial=Вьяль, Vidal=Видаль, Viger=Виже
  Villeneuve=Вильнёв, Villiers=Вилье, Wagner=Вагнер, Weber=Вебер, Weill=Вейль

  Bethune=Бетюн, Bodart=Бодар, Bodson=Бодсон, Borchgrave=Борхграве, Brasseur=Брассёр
  Cambier=Камбье, Charlier=Шарлье, Close=Клос, Collard=Коллар, Couvreur=Куврёр
  Delfosse=Дельфосс, Delvaux=Дельво, Deprez=Депре, Dethier=Детье, Evrard=Эврар, Frère=Фрер
  Goffin=Гоффен, Hardy=Арди, Humblet=Эмбле, Jaspar=Жаспар, Lambotte=Ламботт, Ledoux=Леду
  Libert=Либер, Ligne=Линь, Mansion=Мансьон, Maréchal=Марешаль, Massart=Массар
  Mérode=Мерод, Michaux=Мишо, Mortier=Мортье, Neufville=Нёвиль, Nothomb=Нотомб
  Parmentier=Парментье, Payen=Пайен, Servais=Серве, Tavernier=Тавернье, Thiry=Тири
`);

/** Франкские имена, которые в новой Франции читаются иначе. */
export const givenByCulture: Record<string, Map<string, string>> = {
  frankish: dictionary(`
    Baudouin=Балдуин, Bernard=Бернард, Charles=Карл, Gerard=Герард, Judith=Юдифь
    Louis=Людовик, Raymond=Раймунд, Robert=Роберт
  `),
};

/** Франкам — в родительном падеже после «из», остальным — как есть после «де». */
export const places = dictionary(`
  Vermandois=Вермандуа, Anjou=Анжу, Aquitaine=Аквитании, Neustrie=Нейстрии
  Austrasie=Австразии, Provence=Прованса, Toulouse=Тулузы, Flandre=Фландрии
  Bourgogne=Бургундии, Lorraine=Лотарингии, Poitiers=Пуатье, Soissons=Суассона

  Montfort=Монфор, Beaumont=Бомон, Chartres=Шартр, Blois=Блуа, Nevers=Невер
  Rouen=Руан, Senlis=Санлис, Vendome=Вандом, Clermont=Клермон, Laon=Лан
`);

/** Ремёсла вместо фамилии, Франция 1100–1300 годов: по роду носителя. */
export const trades = dictionary(`
  Fevre=Кузнец/Кузнечиха, Boulanger=Булочник/Булочница
  Charpentier=Плотник/Плотничиха, Tisserand=Ткач/Ткачиха, Mercier=Торговец/Торговка
  Pelletier=Меховщик/Меховщица, Barbier=Цирюльник/Цирюльница
  Tonnelier=Бондарь/Бондариха
`);

/** Титулы этого языка и те общие, которые здесь значат не то, что в других странах. */
export const titles = dictionary(`
  Sir=Мессир, Lord=Сеньор, Lady=Дама, Provost=Прево, Bailiff=Бальи

  Monsieur=Месье, Madame=Мадам, Mademoiselle=Мадемуазель, Maître=Мэтр, Sieur=Сьёр
  Seigneur=Сеньор, Seigneuresse=Сеньора, Monseigneur=Монсеньор
  Abbé=Аббат, Monsieur l'abbé=Господин Аббат, Curé=Кюре, Vicaire=Викарий/Викарий
  Frère=Брат, Soeur=Сестра, Mère=Матушка, Veuve=Вдова

  Intendant=Интендант, Capitaine=Капитан, Député=Депутат, Notaire=Нотариус
  Gendarme=Жандарм, Zouave=Зуав, Patriote=Патриот, Chirurgien=Хирург
  Habitant=Поселенец/Поселенка, Interprète=Переводчик/Переводчица
  Voyageur=Путник/Путница, Coureur des bois=Лесной Бродяга, Draveur=Сплавщик
  Bûcheron=Лесоруб, Forgeron=Кузнец, Meunier=Мельник/Мельничиха
  Aubergiste=Трактирщик/Трактирщица, Marchand=Торговец/Торговка, Marchande=Торговка
  Couturière=Портниха, Sage-femme=Повитуха, Maîtresse d'école=Учительница
`);
