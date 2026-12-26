import { dictionary } from "./compose";

/**
 * Итальянские имена, фамилии и места по-русски.
 *
 * - `z` — «ц», в начале «дз»; `s` между гласными — «з»; удвоения сохраняются;
 * - `gli` и `gn` — «льи» и «нь», `ch` и `gh` — «к» и «г»;
 * - имена других народов — на их языке: `Hannes` — «Ханнес».
 */
export const given = dictionary(`
  Aaron=Аарон, Abbondanza=Аббонданца, Accursia=Аккурсия, Achille=Акилле, Ada=Ада
  Adalberto=Адальберто, Adam=Адам, Adelaide=Аделаида, Adelasia=Аделазия, Adele=Аделе
  Adolfo=Адольфо, Adriana=Адриана, Adriano=Адриано, Ageltrude=Агельтруда, Agnello=Аньелло
  Agnese=Аньезе, Agostino=Агостино, Aione=Айоне, Alan=Алан, Alba=Альба, Alberada=Альберада
  Alberico=Альберико, Alberta=Альберта, Albertina=Альбертина, Alberto=Альберто
  Albina=Альбина, Albino=Альбино, Alda=Альда, Aldo=Альдо, Alejandro=Алехандро
  Aleksej=Алексей, Alessandra=Алессандра, Alessandro=Алессандро, Alessia=Алессия
  Alessio=Алессио, Alex=Алекс, Alexander=Александр, Alexandra=Александра, Alfio=Альфио
  Alfonsina=Альфонсина, Alfonso=Альфонсо, Alfredo=Альфредо, Alice=Аличе, Allegra=Аллегра
  Alvaro=Альваро, Amalia=Амалия, Amato=Амато, Ambra=Амбра, Ambrogio=Амброджо
  Amedeo=Амедео, Amelia=Амелия, Anastasia=Анастазия, Anastasio=Анастазио, André=Андре
  Andrea=Андреа, Andreas=Андреас, Andreina=Андреина, Andrés=Андрес, Angela=Анджела
  Angelica=Анджелика, Angelina=Анджелина, Angelo=Анджело, Aniello=Аньелло, Anita=Анита
  Anna=Анна, Annalisa=Аннализа, Annamaria=Аннамария, Annibale=Аннибале, Anselmo=Ансельмо
  Anthony=Энтони, Anton=Антон, Antonella=Антонелла, Antonello=Антонелло, Antonia=Антония
  Antonietta=Антоньетта, Antonino=Антонино, Antonio=Антонио, Arduino=Ардуино
  Arianna=Арианна, Armando=Армандо, Armin=Армин, Arnaldo=Арнальдо, Arnolfo=Арнольфо
  Arrigo=Арриго, Arturo=Артуро, Asia=Азия, Assunta=Ассунта, Atenolfo=Атенольфо
  Attilio=Аттилио, Attone=Аттоне, August=Август, Augusta=Аугуста, Augusto=Аугусто
  Aurelia=Аурелия, Aurelio=Аурелио, Aurora=Аурора, Azzurra=Адзурра
  Baldassarre=Бальдассарре, Barbara=Барбара, Bartolomea=Бартоломея, Bartolomeo=Бартоломео
  Basilio=Базилио, Battista=Баттиста, Battistina=Баттистина, Beatrice=Беатриче
  Bella=Белла, Benedetta=Бенедетта, Benedetto=Бенедетто, Beniamino=Беньямино
  Benito=Бенито, Benjamin=Бенджамин, Benvenuta=Бенвенута, Beppe=Беппе, Berardo=Берардо
  Berengario=Беренгарио, Bernardino=Бернардино, Bernardo=Бернардо, Berta=Берта
  Bettisia=Беттизия, Biagio=Бьяджо, Bianca=Бьянка, Bice=Биче, Bona=Бона
  Bonacossa=Бонакосса, Bonaventura=Бонавентура, Bonifacio=Бонифачо, Bosone=Бозоне
  Brian=Брайан, Brigida=Бриджида, Bruna=Бруна, Bruno=Бруно, Bryan=Брайан
  Calogero=Калоджеро, Camilla=Камилла, Camillo=Камилло, Carla=Карла, Carlo=Карло
  Carlotta=Карлотта, Carmela=Кармела, Carmelo=Кармело, Carmen=Кармен, Carmine=Кармине
  Carola=Карола, Carolina=Каролина, Caroline=Каролин, Cassandra=Кассандра
  Caterina=Катерина, Cecilia=Чечилия, Celeste=Челесте, Cesare=Чезаре, Cesira=Чезира
  Charles=Чарльз, Chelidonia=Келидония, Chiara=Кьяра, Christian=Кристиан
  Christopher=Кристофер, Cianchella=Чанкелла, Cinzia=Чинция, Ciro=Чиро, Clara=Клара
  Clarice=Клариче, Clarissa=Кларисса, Claudia=Клаудия, Claudio=Клаудио, Clelia=Клелия
  Clemente=Клементе, Clementina=Клементина, Cleofe=Клеофе, Colomba=Коломба
  Concetta=Кончетта, Contessina=Контессина, Corinna=Коринна, Cornelia=Корнелия
  Corrado=Коррадо, Cosimo=Козимо, Costantino=Костантино, Costanza=Костанца
  Crescenzio=Крешенцио, Cristian=Кристиан, Cristiana=Кристиана, Cristiano=Кристиано
  Cristina=Кристина, Cristoforo=Кристофоро, Cunegonda=Кунегонда, Dalila=Далила
  Damiano=Дамиано, Daniel=Даниэль, Daniela=Даниэла, Daniele=Даниэле, Danilo=Данило
  Dante=Данте, Daria=Дария, Dario=Дарио, David=Давид, Davide=Давиде, Debora=Дебора
  Deborah=Дебора, Denis=Денис, Denise=Дениз, Dennis=Деннис, Desiderata=Дезидерата
  Desiderio=Дезидерио, Diana=Диана, Diego=Диего, Diletta=Дилетта, Dimitri=Димитри
  Dina=Дина, Dino=Дино, Domenica=Доменика, Domenico=Доменико, Dominik=Доминик
  Donata=Доната, Donatella=Донателла, Donato=Донато, Dora=Дора, Dorotea=Доротея
  Duilio=Дуилио, Edda=Эдда, Edoardo=Эдоардо, Eduardo=Эдуардо, Edvige=Эдвидже
  Egidio=Эджидио, Elda=Эльда, Elena=Элена, Elenora=Эленора, Eleonora=Элеонора
  Elettra=Элеттра, Elia=Элиа, Elio=Элио, Elisa=Элиза, Elisabetta=Элизабетта
  Elizabeth=Элизабет, Elsa=Эльза, Elvira=Эльвира, Emanuel=Эмануэль, Emanuela=Эмануэла
  Emanuele=Эмануэле, Emilia=Эмилия, Emiliano=Эмилиано, Emilio=Эмилио, Emily=Эмили
  Emma=Эмма, Emmanuel=Эммануэль, Emmanuele=Эммануэле, Ennio=Эннио, Enrica=Энрика
  Enrichetta=Энрикетта, Enrico=Энрико, Enza=Энца, Enzo=Энцо, Eraldo=Эральдо, Ercole=Эрколе
  Eremburga=Эрембурга, Eric=Эрик, Erica=Эрика, Erik=Эрик, Erika=Эрика, Ermanno=Эрманно
  Erminia=Эрминия, Erminio=Эрминио, Ernesta=Эрнеста, Ernestina=Эрнестина, Ernesto=Эрнесто
  Eros=Эрос, Ester=Эстер, Ettore=Этторе, Eugenia=Эуджения, Eugenio=Эудженио, Eva=Эва
  Evelina=Эвелина, Ezio=Эцио, Fabian=Фабиан, Fabiana=Фабиана, Fabiano=Фабиано, Fabio=Фабио
  Fabrizio=Фабрицио, Fanny=Фанни, Fausta=Фауста, Faustina=Фаустина, Fausto=Фаусто
  Federica=Федерика, Federico=Федерико, Felice=Феличе, Ferdinando=Фердинандо
  Fernanda=Фернанда, Fernando=Фернандо, Ferruccio=Ферруччо, Fiammetta=Фьямметта
  Filippa=Филиппа, Filippo=Филиппо, Filomena=Филомена, Fiorella=Фьорелла
  Fiorenza=Фьоренца, Fiorenzo=Фьоренцо, Flaminia=Фламиния, Flavia=Флавия, Flavio=Флавио
  Flora=Флора, Florian=Флориан, Fortunata=Фортуната, Fortunato=Фортунато, Franca=Франка
  Francesca=Франческа, Franceschina=Франческина, Francesco=Франческо, Franco=Франко
  Franz=Франц, Fulvia=Фульвия, Fulvio=Фульвио, Furio=Фурио, Gabriel=Габриэль
  Gabriele=Габриэле, Gabriella=Габриэлла, Gaetano=Гаэтано, Gaia=Гайя
  Gaitelgrima=Гайтельгрима, Gaja=Гайя, Galeazzo=Галеаццо, Garibaldo=Гарибальдо
  Gaspare=Гаспаре, Gastone=Гастоне, Gemma=Джемма, Gennaro=Дженнаро, Gentile=Джентиле
  Gerardo=Джерардо, Gerberga=Герберга, Germana=Джермана, Germano=Джермано
  Gherardesca=Герардеска, Gherardo=Герардо, Ghisla=Гисла, Giacinta=Джачинта
  Giacinto=Джачинто, Giacomo=Джакомо, Giada=Джада, Giambattista=Джамбаттиста
  Giampaolo=Джампаоло, Giampiero=Джампьеро, Gian=Джан, Giancarlo=Джанкарло
  Gianfranco=Джанфранко, Gianluca=Джанлука, Gianluigi=Джанлуиджи, Gianmarco=Джанмарко
  Gianmaria=Джанмария, Gianna=Джанна, Gianni=Джанни, Gianpaolo=Джанпаоло
  Gianpiero=Джанпьеро, Gigi=Джиджи, Gigliola=Джильола, Gilberto=Джильберто, Gilda=Джильда
  Gina=Джина, Ginevra=Джиневра, Gino=Джино, Gioacchino=Джоаккино, Gioele=Джоэле
  Gioia=Джойя, Gionata=Джоната, Giordano=Джордано, Giorgia=Джорджа, Giorgio=Джорджо
  Giovanna=Джованна, Giovanni=Джованни, Giovanniccia=Джованничча, Girolama=Джиролама
  Girolamo=Джироламо, Gisella=Джизелла, Gisulfo=Джизульфо, Giuditta=Джудитта
  Giulia=Джулия, Giuliana=Джулиана, Giuliano=Джулиано, Giulio=Джулио, Giuseppa=Джузеппа
  Giuseppe=Джузеппе, Giuseppina=Джузеппина, Giustina=Джустина, Giusy=Джузи, Glauco=Глауко
  Gloria=Глория, Goffredo=Гоффредо, Grazia=Грация, Graziano=Грациано, Graziella=Грациелла
  Gregorio=Грегорио, Greta=Грета, Grimoaldo=Гримоальдо, Guaimario=Гваймарио
  Gualdrada=Гвальдрада, Gualtiero=Гвальтьеро, Guarino=Гварино, Guglielmo=Гульельмо
  Guido=Гвидо, Gustavo=Густаво, Hannes=Ханнес, Hélène=Элен, Iacopo=Якопо, Ida=Ида
  Ignazio=Иньяцио, Igor=Игорь, Ilaria=Илария, Ildebrando=Ильдебрандо, Ildegarda=Ильдегарда
  Ilenia=Иления, Imelda=Имельда, Ines=Инес, Ippolita=Ипполита, Ippolito=Ипполито
  Irene=Ирене, Irma=Ирма, Isa=Иза, Isabella=Изабелла, Isotta=Изотта, Italo=Итало
  Ivan=Иван, Ivana=Ивана, Ivano=Ивано, Ivo=Иво, Jacopa=Якопа, Jacopo=Якопо, Jasmine=Жасмин
  Jennifer=Дженнифер, Jenny=Дженни, Jessica=Джессика, Johann=Йоханн, John=Джон
  Jolanda=Йоланда, Jole=Йоле, Jonathan=Джонатан, Josef=Йозеф, Joseph=Джозеф, Juan=Хуан
  Julian=Юлиан, Juri=Юри, Karin=Карин, Karl=Карл, Katia=Катя, Kevin=Кевин
  Lamberto=Ламберто, Landolfo=Ландольфо, Lanfranco=Ланфранко, Lara=Лара, Laudomia=Лаудомия
  Laura=Лаура, Lavinia=Лавиния, Lea=Леа, Leandro=Леандро, Leo=Лео, Leonardo=Леонардо
  Leone=Леоне, Leopoldo=Леопольдо, Letizia=Летиция, Lia=Лия, Liana=Лиана, Libero=Либеро
  Licia=Личия, Lidia=Лидия, Liliana=Лилиана, Lina=Лина, Linda=Линда, Lino=Лино, Lisa=Лиза
  Lisabetta=Лизабетта, Liutprando=Лиутпрандо, Livia=Ливия, Livio=Ливио, Lodovico=Лодовико
  Loredana=Лоредана, Lorella=Лорелла, Lorena=Лорена, Lorenza=Лоренца, Lorenzo=Лоренцо
  Loris=Лорис, Louis=Луи, Louise=Луиза, Luana=Луана, Luca=Лука, Lucas=Лукас, Lucia=Лучия
  Luciana=Лучана, Luciano=Лучано, Lucilla=Лучилла, Lucio=Лучо, Lucrezia=Лукреция
  Ludovica=Лудовика, Ludovico=Лудовико, Luigi=Луиджи, Luigia=Луиджа, Luigina=Луиджина
  Luis=Луис, Luisa=Луиза, Luisella=Луизелла, Lukas=Лукас, Luna=Луна, Macalda=Макальда
  Maddalena=Маддалена, Magda=Магда, Manfredi=Манфреди, Manlio=Манлио, Manolo=Маноло
  Manuel=Мануэль, Manuela=Мануэла, Manuele=Мануэле, Mara=Мара, Marcantonio=Маркантонио
  Marcella=Марчелла, Marcello=Марчелло, Marchesella=Маркезелла, Marco=Марко, Marcus=Маркус
  Margherita=Маргерита, Maria=Мария, Mariangela=Марианджела, Marianna=Марианна
  Mariano=Мариано, Marica=Марика, Marie=Мари, Mariella=Мариэлла, Marietta=Мариэтта
  Marika=Марика, Marilena=Марилена, Marina=Марина, Marino=Марино, Mario=Марио
  Marisa=Мариза, Marozia=Мароция, Marta=Марта, Martin=Мартин, Martina=Мартина
  Martino=Мартино, Mary=Мэри, Marzia=Марция, Massimiliano=Массимилиано, Massimo=Массимо
  Matías=Матиас, Matilde=Матильде, Matteo=Маттео, Matthias=Маттиас, Mattia=Маттиа
  Maura=Маура, Maurizio=Маурицио, Mauro=Мауро, Max=Макс, Melissa=Мелисса, Michael=Михаэль
  Michela=Микела, Michelangelo=Микеланджело, Michele=Микеле, Micol=Миколь, Milena=Милена
  Mimmo=Миммо, Mino=Мино, Mirco=Мирко, Mirella=Мирелла, Miriam=Мириам, Mirko=Мирко
  Monica=Моника, Moreno=Морено, Myriam=Мириам, Nadia=Надя, Natale=Натале, Natalia=Наталия
  Nella=Нелла, Nello=Нелло, Niccolò=Никколо, Nicholas=Николас, Nicola=Никола
  Nicolas=Николас, Nicolás=Николас, Nicole=Николь, Nicoletta=Николетта, Nicolò=Николо
  Nina=Нина, Nino=Нино, Noemi=Ноэми, Nunzio=Нунцио, Oberto=Оберто, Obizzo=Обиццо
  Oderisio=Одеризио, Olga=Ольга, Olimpia=Олимпия, Oliver=Оливер, Olivia=Оливия
  Oliviero=Оливьеро, Omar=Омар, Orazio=Орацио, Oreste=Оресте, Oriana=Ориана
  Orietta=Орьетта, Orlando=Орландо, Ornella=Орнелла, Orso=Орсо, Orsola=Орсола
  Orsolina=Орсолина, Ortolana=Ортолана, Oscar=Оскар, Osvaldo=Освальдо, Otello=Отелло
  Ottaviano=Оттавиано, Ottavio=Оттавио, Ottone=Оттоне, Ottorino=Отторино, Pablo=Пабло
  Pamela=Памела, Pandolfo=Пандольфо, Paola=Паола, Paolina=Паолина, Paolo=Паоло
  Pasquale=Паскуале, Patrick=Патрик, Patrizia=Патриция, Patrizio=Патрицио, Paul=Пауль
  Peter=Петер, Petra=Петра, Philip=Филип, Philipp=Филипп, Pia=Пия, Piccarda=Пиккарда
  Pier=Пьер, Piera=Пьера, Pierangelo=Пьеранджело, Piergiorgio=Пьерджорджо, Pierina=Пьерина
  Pierluigi=Пьерлуиджи, Piero=Пьеро, Pierpaolo=Пьерпаоло, Pietra=Пьетра, Pietro=Пьетро
  Pina=Пина, Pino=Пино, Pio=Пио, Polissena=Полиссена, Porzia=Порция, Primo=Примо
  Rachele=Ракеле, Raffaele=Раффаэле, Raffaella=Раффаэлла, Raffaello=Раффаэлло
  Raimondo=Раймондо, Ranieri=Раньери, Raphael=Рафаэль, Rebecca=Ребекка, Remo=Ремо
  Renata=Рената, Renato=Ренато, Renzo=Ренцо, Riccardo=Риккардо, Richelida=Рикелида
  Richilda=Рикильда, Rina=Рина, Rinaldo=Ринальдо, Rino=Рино, Rita=Рита, Robert=Роберт
  Roberta=Роберта, Roberto=Роберто, Rocco=Рокко, Rodelinda=Роделинда, Rodolfo=Родольфо
  Rolando=Роландо, Romano=Романо, Romeo=Ромео, Romina=Ромина, Romolo=Ромоло, Rosa=Роза
  Rosalba=Розальба, Rosanna=Розанна, Rosaria=Розария, Rosario=Розарио, Rosetta=Розетта
  Rosina=Розина, Rossana=Россана, Rossella=Росселла, Ruben=Рубен, Ruggero=Руджеро
  Sabina=Сабина, Sabrina=Сабрина, Salvatore=Сальваторе, Samantha=Саманта, Samuel=Самуэль
  Samuele=Самуэле, Sandra=Сандра, Sandro=Сандро, Sante=Санте, Santo=Санто
  Santuccia=Сантучча, Sapìa=Сапия, Sara=Сара, Sarah=Сара, Saverio=Саверио
  Scipione=Шипионе, Sebastian=Себастьян, Sebastiano=Себастьяно, Serafina=Серафина
  Serena=Серена, Sergio=Серджо, Severino=Северино, Sibilla=Сибилла
  Sichelgaita=Сикельгайта, Silvana=Сильвана, Silvano=Сильвано, Silvia=Сильвия
  Silvio=Сильвио, Simon=Симон, Simona=Симона, Simone=Симоне, Simonetta=Симонетта
  Sofia=София, Sonia=Соня, Sophie=Софи, Sperandea=Сперандея, Speronella=Сперонелла
  Stamira=Стамира, Stefan=Стефан, Stefania=Стефания, Stefano=Стефано, Stella=Стелла
  Susanna=Сузанна, Sveva=Свева, Taddea=Таддея, Tamara=Тамара, Tania=Таня
  Tarsilla=Тарсилла, Tatiana=Татьяна, Teobaldo=Теобальдо, Teodora=Теодора, Teodoro=Теодоро
  Teodote=Теодоте, Teresa=Тереза, Thomas=Томас, Tina=Тина, Tito=Тито, Tiziana=Тициана
  Tiziano=Тициано, Tobias=Тобиас, Tommasina=Томмазина, Tommaso=Томмазо, Toni=Тони
  Tonino=Тонино, Tony=Тони, Tullio=Туллио, Ubaldesca=Убальдеска, Ubaldo=Убальдо
  Uberto=Уберто, Ugo=Уго, Ugolino=Уголино, Uguccione=Угуччоне, Umberto=Умберто
  Umiliana=Умилиана, Valentina=Валентина, Valentino=Валентино, Valeria=Валерия
  Valerio=Валерио, Valter=Вальтер, Vanessa=Ванесса, Vanna=Ванна, Vasco=Васко, Vera=Вера
  Verde=Верде, Verdiana=Вердиана, Verena=Верена, Veronica=Вероника, Vincenza=Винченца
  Vincenzo=Винченцо, Vinicio=Виничо, Viola=Виола, Violante=Виоланте, Virgilio=Вирджилио
  Virginia=Вирджиния, Virginio=Вирджинио, Vitale=Витале, Vito=Вито, Vittoria=Виттория
  Vittorio=Витторио, Viviana=Вивиана, Waldrada=Вальдрада, Walter=Вальтер, Wanda=Ванда
  Willa=Вилла, William=Уильям, Wilma=Вильма, Ylenia=Иления, Yuri=Юрий
`);

/** Фамилии. Та, что пишется как такое же имя, берётся из `given`. */
export const surnames = dictionary(`
  Adorno=Адорно, Agostini=Агостини, Albanese=Альбанезе, Alberti=Альберти
  Albertini=Альбертини, Angeli=Анджели, Angelini=Анджелини, Angelis=Анджелис
  Antonelli=Антонелли, Antonini=Антонини, Arena=Арена, Ariosto=Ариосто, Ascoli=Асколи
  Baglioni=Бальони, Bagnoli=Баньоли, Baldi=Бальди, Baldini=Бальдини, Bandini=Бандини
  Barbaro=Барбаро, Barbieri=Барбьери, Bardi=Барди, Barone=Бароне, Baroni=Барони
  Bartoli=Бартоли, Bartolini=Бартолини, Basile=Базиле, Bassi=Басси, Basso=Бассо
  Battaglia=Батталья, Belli=Белли, Bellini=Беллини, Bembo=Бембо, Benedetti=Бенедетти
  Bentivoglio=Бентивольо, Benvenuti=Бенвенути, Beretta=Беретта, Bernardi=Бернарди
  Bernardini=Бернардини, Berti=Берти, Bertini=Бертини, Betti=Бетти, Bettini=Беттини
  Bevilacqua=Бевилаккуа, Bianchi=Бьянки, Bianchini=Бьянкини, Bianco=Бьянко
  Bignami=Биньями, Bini=Бини, Biondi=Бьонди, Bonetti=Бонетти, Boni=Бони
  Borbón-Dos Sicilias=Бурбон-Сицилийский/Бурбон-Сицилийская, Borghi=Борги
  Borromeo=Борромео, Bossi=Босси, Brambilla=Брамбилла, Brunetti=Брунетти, Bruni=Бруни
  Bucci=Буччи, Buonaccorsi=Буонаккорси, Calabrese=Калабрезе, Calvi=Кальви, Cantoni=Кантони
  Cappelli=Каппелли, Cappello=Каппелло, Capponi=Каппони, Caputo=Капуто
  Caracciolo=Караччоло, Carafa=Карафа, Carbone=Карбоне, Carrara=Каррара, Carta=Карта
  Caruso=Карузо, Casati=Казати, Caselli=Казелли, Castellani=Кастеллани, Castelli=Кастелли
  Castiglione=Кастильоне, Castiglioni=Кастильони, Catalano=Каталано, Cattaneo=Каттанео
  Cavalli=Кавалли, Cavallini=Каваллини, Ceccarelli=Чеккарелли, Cecchi=Чекки
  Cecconi=Чеккони, Cerruti=Черрути, Chiesa=Кьеза, Cipriani=Чиприани, Clerici=Клеричи
  Colombo=Коломбо, Colonna=Колонна, Contarini=Контарини, Conte=Конте, Conti=Конти
  Coppola=Коппола, Corsi=Корси, Corsini=Корсини, Corti=Корти, Costa=Коста
  Costantini=Костантини, Crespi=Креспи, Crippa=Криппа, Crivelli=Кривелли, Croce=Кроче
  D'Agostino=Д'Агостино, D'Alessandro=Д'Алессандро, D'Ambrosio=Д'Амброзио, D'Amico=Д'Амико
  D'Angelo=Д'Анджело, Damiani=Дамиани, Dolfin=Дольфин, Donati=Донати, Doria=Дория
  Esposito=Эспозито, Fabbri=Фаббри, Fabris=Фабрис, Farina=Фарина, Farnese=Фарнезе
  Ferrara=Феррара, Ferrari=Феррари, Ferrario=Феррарио, Ferraris=Феррарис, Ferraro=Ферраро
  Ferrero=Ферреро, Ferretti=Ферретти, Ferri=Ферри, Ferro=Ферро, Fieschi=Фьески
  Fiore=Фьоре, Fontana=Фонтана, Forti=Форти, Fossati=Фоссати, Foti=Фоти
  Franceschini=Франческини, Franchi=Франки, Fregoso=Фрегозо, Fumagalli=Фумагалли
  Fusco=Фуско, Gabrielli=Габриелли, Galli=Галли, Gallo=Галло, Gamba=Гамба
  Garibaldi=Гарибальди, Gasparini=Гаспарини, Gatti=Гатти, Gatto=Гатто, Gentili=Джентили
  Giannini=Джаннини, Gigli=Джильи, Giordani=Джордани, Giorgi=Джорджи
  Giovannini=Джованнини, Giuliani=Джулиани, Giusti=Джусти, Gonzaga=Гонцага, Gori=Гори
  Grandi=Гранди, Grassi=Грасси, Grasso=Грассо, Greco=Греко, Grimaldi=Гримальди
  Grossi=Гросси, Guerra=Гверра, Guerrini=Гверрини, Guicciardini=Гвиччардини, Guidi=Гвиди
  Innocenti=Инноченти, Landi=Ланди, Lanza=Ланца, Lazzarini=Лаццарини, Lenzi=Ленци
  Leonardi=Леонарди, Leoni=Леони, Levi=Леви, Locatelli=Локателли, Lombardi=Ломбарди
  Lombardo=Ломбардо, Longo=Лонго, Macchi=Макки, Machiavelli=Макиавелли, Maggi=Маджи
  Magnani=Маньяни, Magni=Маньи, Malatesta=Малатеста, Manca=Манка, Mancini=Манчини
  Mancuso=Манкузо, Mantovani=Мантовани, Manzoni=Манцони, Marchetti=Маркетти, Marchi=Марки
  Mari=Мари, Mariani=Мариани, Marini=Марини, Mariotti=Мариотти, Martelli=Мартелли
  Martinelli=Мартинелли, Martini=Мартини, Masi=Мази, Masini=Мазини, Mauri=Маури
  Mazza=Мацца, Mazzoni=Маццони, Medici=Медичи, Merlo=Мерло, Messina=Мессина, Milani=Милани
  Molinari=Молинари, Montanari=Монтанари, Montefeltro=Монтефельтро, Monti=Монти
  Morandi=Моранди, Morelli=Морелли, Moretti=Моретти, Mori=Мори, Moro=Моро, Moroni=Морони
  Morosini=Морозини, Morpurgo=Морпурго, Mosca=Моска, Motta=Мотта, Napoli=Наполи
  Napolitano=Наполитано, Nardi=Нарди, Negri=Негри, Neri=Нери, Nicolini=Николини
  Novelli=Новелли, Olivieri=Оливьери, Orlandi=Орланди, Orsini=Орсини, Pace=Паче
  Pagani=Пагани, Pagano=Пагано, Palmieri=Пальмьери, Palumbo=Палумбо, Parisi=Паризи
  Parodi=Пароди, Pasini=Пазини, Pastore=Пасторе, Pazzi=Пацци, Pellegrini=Пеллегрини
  Pellegrino=Пеллегрино, Pepe=Пепе, Pesce=Пеше, Petrucci=Петруччи, Piazza=Пьяцца
  Piccolomini=Пикколомини, Pinto=Пинто, Piras=Пирас, Pisani=Пизани, Poggi=Поджи, Poli=Поли
  Porro=Порро, Pozzi=Поцци, Pucci=Пуччи, Raimondi=Раймонди, Riario=Риарио
  Riccardi=Риккарди, Ricci=Риччи, Ricciardi=Риччарди, Rinaldi=Ринальди, Riva=Рива
  Rizzi=Рицци, Rizzo=Риццо, Rocca=Рокка, Romagnoli=Романьоли, Romani=Романи, Rosati=Розати
  Rosi=Рози, Rossetti=Россетти, Rossi=Росси, Rosso=Россо, Rota=Рота, Rovere=Ровере
  Rucellai=Ручеллаи, Ruggeri=Руджери, Ruggiero=Руджеро, Ruspoli=Русполи, Russo=Руссо
  Sabatini=Сабатини, Sacchi=Сакки, Sala=Сала, Salerno=Салерно, Salvadori=Сальвадори
  Salviati=Сальвиати, Sanctis=Санктис, Sanna=Санна, Santi=Санти, Santini=Сантини
  Santis=Сантис, Santoro=Санторо, Sartori=Сартори, Savini=Савини, Scotti=Скотти
  Serafini=Серафини, Serra=Серра, Sforza=Сфорца, Silvestri=Сильвестри, Soderini=Содерини
  Sorrentino=Соррентино, Spinelli=Спинелли, Spinola=Спинола, Strozzi=Строцци
  Tedeschi=Тедески, Testa=Теста, Tommasi=Томмази, Torelli=Торелли, Tosi=Този
  Vaccaro=Ваккаро, Valente=Валенте, Valenti=Валенти, Valentini=Валентини, Ventura=Вентура
  Venturi=Вентури, Venturini=Вентурини, Villa=Вилла, Villani=Виллани, Visconti=Висконти
  Vitali=Витали, Viviani=Вивиани, Volpi=Вольпи, Zanetti=Дзанетти
`);

/** Как есть после «ди» и «да». */
export const places = dictionary(`
  Milano=Милано, Salerno=Салерно, Napoli=Наполи, Benevento=Беневенто, Pavia=Павия
  Toscana=Тоскана, Lucca=Лукка, Bari=Бари, Messina=Мессина, Capua=Капуа
  Verona=Верона, Spoleto=Сполето, Conversano=Конверсано, Vercelli=Верчелли
  Firenze=Фиренце, Bobbio=Боббио, Pisa=Пиза, Siena=Сиена, Padova=Падова
  Cremona=Кремона, Rimini=Римини, Arezzo=Ареццо, Bologna=Болонья
`);

/** Титулы этого языка и те общие, которые здесь значат не то, что в других странах. */
export const titles = dictionary(`
  Sir=Мессер, Lord=Синьор, Lady=Синьора, Dame=Донна, Madam=Синьора, Maestro=Маэстро

  Signor=Синьор, Signora=Синьора, Signorina=Синьорина, Cavaliere=Кавалер
  Commendatore=Коммендаторе
`);
