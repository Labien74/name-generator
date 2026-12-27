import { dictionary } from "./compose";

/**
 * Испанские имена, фамилии и места по-русски: Испания, вся испанская Америка,
 * ацтеки и инки.
 *
 * - `ll` и `ñ` — «ль» и «нь» с мягкой гласной, `z` и мягкая `c` — «с», `j` — «х»;
 * - каталонские, баскские и галисийские имена — по-своему: `Jordi` — «Жорди»,
 *   `Arantxa` — «Аранча», `Xoán` — «Шоан»;
 * - имена и фамилии других народов — на их языке: `Brown` — «Браун»;
 * - ацтекские и инкские записаны по-испански, `x` у ацтеков — «ш».
 */
export const given = dictionary(`
  Aarón=Аарон, Abdon=Абдон, Abel=Абель, Abigail=Абигейл, Abraham=Абраам, Achim=Ахим
  Ada=Ада, Adalberto=Адальберто, Adán=Адан, Adela=Адела, Adelaida=Аделайда
  Adelaide=Аделаида, Adelia=Аделия, Adelina=Аделина, Adelivia=Аделивия, Adolfo=Адольфо, Adrià=Адриа
  Adrián=Адриан, Adriana=Адриана, Adriano=Адриано, Agapito=Агапито
  Agripina=Агриппина, Águeda=Агеда, Agustí=Агусти, Agustín=Агустин, Agustina=Агустина
  Aida=Айда, Aída=Аида, Aimar=Аймар, Aina=Айна, Ainara=Айнара, Ainhoa=Айноа, Airas=Айрас
  Aitana=Айтана, Aitor=Айтор, Aiur=Аюр, Alain=Ален, Alan=Алан, Alba=Альба, Albert=Альберт
  Alberto=Альберто, Albino=Альбино, Alcides=Альсидес, Aldo=Альдо, Aldonça=Алдонса
  Aldonza=Альдонса, Aleida=Алейда, Aleix=Алеш, Alejandra=Алехандра
  Alejandrina=Алехандрина, Alejandro=Алехандро, Alejo=Алехо, Alessandra=Алессандра
  Alessia=Алессия, Alex=Алекс, Álex=Алекс, Àlex=Алекс, Alexander=Александр
  Alexandra=Александра, Alexandre=Александр, Alexei=Алексей, Alexis=Алексис
  Alfons=Альфонс, Alfonso=Альфонсо, Alfred=Альфред, Alfredo=Альфредо, Alice=Алиса
  Alicia=Алисия, Alina=Алина, Alison=Элисон, Allan=Аллан, Alma=Альма, Almodis=Альмодис
  Almudena=Альмудена, Alonso=Алонсо, Altagracia=Альтаграсия, Álvar=Альвар
  Álvaro=Альваро, Amable=Амабле, Amadeo=Амадео, Amadeu=Амадеу, Amador=Амадор, Amaia=Амайя
  Amalia=Амалия, Amanda=Аманда, Amando=Амандо, Amarilis=Амарилис, Amaro=Амаро, Ámbar=Амбар
  Ambrosio=Амбросио, Amelia=Амелия, América=Америка, Américo=Америко, Amira=Амира
  Amparo=Ампаро, Ana=Ана, Anabel=Анабель, Anacaona=Анакаона, Anacleta=Анаклета
  Anacleto=Анаклето, Analía=Аналия, Anastasie=Анастаси, Anastasio=Анастасио, Ander=Андер
  Anderson=Андерсон, Andoni=Андони, André=Андре, Andrea=Андреа, Andreína=Андреина
  Andrés=Андрес, Andreu=Андреу, Andrey=Андрей, Andy=Энди, Ane=Ане
  Ángel=Анхель, Àngel=Анжел, Ángela=Анхела, Ángeles=Анхелес
  Angélica=Анхелика, Angelina=Анхелина, Angelique=Анжелика, Àngels=Анжелс, Angie=Энджи
  Aníbal=Анибаль, Aniceto=Анисето, Anita=Анита, Anna=Анна, Anny=Анни, Anselmo=Ансельмо
  Antenor=Антенор, Anthony=Энтони, Antía=Антия, Antoinette=Антуанетта, Anton=Антон
  Antón=Антон, Antonella=Антонелла, Antoni=Антони, Antonia=Антония, Antònia=Антония
  Antonieta=Антоньета, Antonino=Антонино, Antonio=Антонио, Anxo=Аншо
  Apolinar=Аполинар, Apolinario=Аполинарио, Araceli=Арасели, Aracelis=Араселис, Aragonta=Арагонта
  Arantxa=Аранча, Arantza=Аранца, Arcadio=Аркадио, Ariadna=Ариадна, Ariana=Ариана
  Arianna=Арианна, Arias=Ариас, Ariel=Ариэль, Arístides=Аристидес, Aritz=Ариц
  Arkaitz=Аркайц, Armando=Армандо, Arminda=Арминда, Arnaldo=Арнальдо, Arnaleta=Арналета
  Arnau=Арнау, Arnoldo=Арнольдо, Arnulfo=Арнульфо, Aroa=Ароа, Arsenio=Арсенио
  Arthur=Артур, Artur=Артур, Arturo=Артуро, Ascensión=Асенсион, Asensio=Асенсио
  Ashley=Эшли, Asier=Асьер, Assona=Ассона, Assumpció=Ассумсьо, Astrid=Астрид
  Asunción=Асунсион, Atanasio=Атанасио, Atilano=Атилано, Atilio=Атилио, Augusta=Аугуста
  Augustina=Аугустина, Augusto=Аугусто, Áurea=Ауреа, Aurelia=Аурелия, Aureliano=Аурелиано
  Aurelio=Аурелио, Aurembiaix=Аурембьяш, Auria=Аурия, Aurora=Аурора, Ava=Ава
  Avelina=Авелина, Avelino=Авелино, Aymée=Эме, Aznar=Аснар, Baldomero=Бальдомеро
  Baltasar=Бальтасар, Balthazar=Бальтасар, Bárbara=Барбара, Barbarita=Барбарита, Bartola=Бартола
  Bartolomé=Бартоломе, Bartomeu=Бартомеу, Basilio=Басилио, Basilisa=Басилиса
  Bautista=Баутиста, Beatriz=Беатрис, Begoña=Бегонья, Belén=Белен
  Belisario=Белисарио, Belkis=Белькис, Beñat=Беньят, Benedicta=Бенедикта
  Benedicto=Бенедикто, Benicio=Бенисио, Benigno=Бенигно, Benilde=Бенильде, Benita=Бенита
  Benito=Бенито, Benjamín=Бенхамин, Berenguela=Беренгела
  Berenguer=Беренгер, Berenguera=Беренгера, Berenice=Беренисе, Bermudo=Бермудо
  Bernabé=Бернабе, Bernal=Берналь, Bernarda=Бернарда, Bernardina=Бернардина
  Bernardino=Бернардино, Bernardo=Бернардо, Bernat=Бернат, Berta=Берта, Bertha=Берта
  Bertilda=Бертильда, Betsabé=Бетсабе, Betshabé=Бетсабе, Betty=Бетти, Beverly=Беверли, Bianca=Бьянка
  Biel=Биэль, Bienvenido=Бьенвенидо, Blanca=Бланка, Blas=Блас, Blasco=Бласко
  Bolívar=Боливар, Bonaventura=Бонавентура, Bonifacio=Бонифасио, Borja=Борха
  Borrell=Боррель, Brais=Брайс, Braulio=Браулио, Brayan=Брайан, Brenda=Бренда
  Brian=Брайан, Brianda=Брианда, Brígida=Брихида, Brigitte=Брижит, Bruno=Бруно
  Bryan=Брайан, Buenaventura=Буэнавентура, Byron=Байрон, Calixto=Каликсто, Camila=Камила
  Camille=Камиль, Camilo=Камило, Candela=Кандела, Candelaria=Канделария, Cándido=Кандидо
  Caridad=Каридад, Carina=Карина, Carla=Карла, Carles=Карлес, Carlos=Карлос
  Carlota=Карлота, Carme=Карме, Carmela=Кармела, Carmelo=Кармело, Carmen=Кармен
  Carmina=Кармина, Carmita=Кармита, Carol=Кароль, Carolina=Каролина, Casiano=Касиано
  Casilda=Касильда, Casimira=Касимира, Casimiro=Касимиро, Catalina=Каталина
  Caterina=Катерина, Cayetano=Каэтано, Cecilia=Сесилия, Cecilio=Сесилио
  Celedonio=Селедонио, Celeste=Селесте, Celestino=Селестино, Celia=Селия, Celsa=Сельса
  Celso=Сельсо, César=Сесар, Cesarina=Сесарина, Chantal=Шанталь, Charles=Чарльз
  Christian=Кристиан, Cinthia=Синтия, Cipriano=Сиприано, Ciriaco=Сириако, Cirilo=Сирило
  Ciro=Сиро, Clara=Клара, Claudia=Клаудия, Clàudia=Клаудия, Claudio=Клаудио
  Clelia=Клелия, Clemente=Клементе, Cleto=Клето, Clodomiro=Клодомиро, Clodoveo=Клодовео
  Clorinda=Клоринда, Clotilde=Клотильда, Concepció=Консепсьо, Concepción=Консепсион
  Concha=Конча, Conchita=Кончита, Conny=Конни, Conrado=Конрадо, Constantino=Константино
  Constanza=Констанса, Consuelo=Консуэло, Conxita=Кончита, Corina=Корина
  Cornelio=Корнелио, Cosme=Косме, Crisóstomo=Крисостомо, Cristian=Кристиан
  Cristián=Кристиан, Cristina=Кристина, Cristóbal=Кристобаль, Cristobalina=Кристобалина
  Cruz=Крус, Dadildis=Дадильдис, Dahiana=Даяна, Daiana=Дайана
  Daisy=Дейзи, Damasa=Дамаса, Damián=Дамиан, Danel=Данель, Dani=Дани, Daniel=Даниэль
  Daniela=Даниэла, Danna=Данна, Danny=Дэнни, Dardo=Дардо, Darío=Дарио, David=Давид
  Dayana=Даяна, Delfín=Дельфин, Delfina=Дельфина, Delia=Делия
  Delmira=Дельмира, Demetria=Деметрия, Demetrio=Деметрио, Denisse=Дениссе, Denny=Денни
  Derlis=Дерлис, Desiderio=Десидерио, Diana=Диана, Dídac=Дидак, Diego=Диего, Digna=Дигна
  Dionisia=Дионисия, Dionisio=Дионисио, Dios=Диос, Dolores=Долорес, Dolors=Долорс
  Domènec=Доменек, Doménica=Доменика, Dominga=Доминга, Domingo=Доминго, Domitila=Домитила
  Donato=Донато, Dora=Дора, Dorila=Дорила, Doris=Дорис, Dorothy=Дороти, Douglas=Дуглас
  Dulce=Дульсе, Durán=Дуран, Dylan=Дилан, Eddie=Эдди, Edgar=Эдгар, Édgar=Эдгар
  Edgardo=Эдгардо, Edison=Эдисон, Edith=Эдит, Edmundo=Эдмундо, Edna=Эдна, Edson=Эдсон
  Eduard=Эдуард, Eduardo=Эдуардо, Edurne=Эдурне, Eduviges=Эдувихес
  Edward=Эдвард, Edwin=Эдвин, Efraín=Эфраин, Egilona=Эхилона, Egoitz=Эгойц, Eider=Эйдер, Eladia=Эладия
  Eladio=Эладио, Elaine=Элейн, Elbio=Эльбио, Eldiarda=Эльдиарда, Elena=Элена
  Eleonora=Элеонора, Eliana=Элиана, Elías=Элиас, Eligio=Элихио, Elina=Элина
  Eliodoro=Элиодоро, Elionor=Элионор, Elisa=Элиса, Elisabet=Элизабет, Elisabeth=Элизабет
  Elisenda=Элисенда, Eliseo=Элисео, Eliza=Элиза, Elizabeth=Элизабет, Elizardo=Элисардо
  Elmira=Эльмира, Elodia=Элодия, Eloi=Элой, Eloísa=Элоиса, Eloy=Элой
  Elsa=Эльза, Elupina=Элупина, Elvira=Эльвира, Emanuel=Эмануэль, Emelina=Эмелина, Emely=Эмели
  Emeterio=Эметерио, Emil=Эмиль, Emile=Эмиль, Émile=Эмиль, Emili=Эмили, Emilia=Эмилия
  Emília=Эмилия, Emiliana=Эмилиана, Emiliano=Эмилиано, Emilio=Эмилио, Emily=Эмили
  Emma=Эмма, Emmanuel=Эммануэль, Encarna=Энкарна, Encarnación=Энкарнасион, Eneko=Энеко
  Engracia=Энграсия, Enna=Энна, Enric=Энрик, Enrique=Энрике, Enriqueta=Энрикета, Enzo=Энцо
  Epifanio=Эпифанио, Ercilia=Эрсилия, Erenia=Эрения, Eric=Эрик, Erick=Эрик, Erik=Эрик
  Erika=Эрика, Ermelindo=Эрмелиндо, Ermengol=Эрменгол
  Ermesinda=Эрмесинда, Ernest=Эрнест, Ernestina=Эрнестина
  Ernesto=Эрнесто, Erwin=Эрвин, Escipión=Эсипион, Escolástica=Эсколастика
  Esperanza=Эсперанса, Estanislao=Эстанислао, Esteban=Эстебан, Estefania=Эстефания
  Estefanía=Эстефания, Estela=Эстела, Ester=Эстер, Esteve=Эстеве, Esther=Эстер
  Estibaliz=Эстибалис, Estrella=Эстрелья, Etelvina=Этельвина, Ethan=Итан, Ethel=Этель
  Eufemia=Эуфемия, Eufrasia=Эуфрасия, Eugenia=Эухения, Eugenio=Эухенио, Eulalia=Эулалия
  Eulàlia=Эулалия, Eulogia=Эулохия, Eulogio=Эулохио, Eusebio=Эусебио, Eustaquio=Эустакио
  Eva=Эва, Evangelina=Эванхелина, Evaristo=Эваристо, Evelio=Эвелио, Evelyn=Эвелин
  Exequiel=Эксекиэль, Ezequiel=Эсекиэль, Fabián=Фабиан, Fabiana=Фабиана, Fabio=Фабио
  Fabiola=Фабиола, Facundo=Факундо, Fadrique=Фадрике, Fandila=Фандила, Fanny=Фанни
  Fátima=Фатима, Faustina=Фаустина, Faustino=Фаустино, Fausto=Фаусто, Favila=Фавила
  Federico=Федерико, Felicia=Фелисия, Feliciana=Фелисиана, Feliciano=Фелисиано
  Felicidad=Фелисидад, Felicitas=Фелиситас, Felícitas=Фелиситас, Felipe=Фелипе
  Felisa=Фелиса, Félix=Феликс, Fèlix=Феликс, Ferdinand=Фердинанд
  Fermín=Фермин, Fermina=Фермина, Fernán=Фернан, Fernanda=Фернанда, Fernando=Фернандо
  Ferran=Ферран, Fidel=Фидель, Fidela=Фидела
  Filareto=Филарето, Filomena=Филомена, Fiordaliza=Фиордалиса
  Fiorella=Фьорелла, Flavio=Флавио, Flérida=Флерида, Flor=Флор, Flora=Флора, Florencia=Флоренсия
  Florencio=Флоренсио, Florentina=Флорентина, Florentino=Флорентино, Fortún=Фортун
  Fortunato=Фортунато, Fran=Фран, Frances=Франсес, Francesc=Франсеск, Francesca=Франсеска
  Francesco=Франческо, Francisca=Франсиска, Francisco=Франсиско, Franco=Франко
  Frank=Франк, Franklin=Франклин, Franz=Франц, Fred=Фред, Freddy=Фредди, Frederic=Фредерик
  Fresia=Фресия, Friedrich=Фридрих, Froilán=Фройлан
  Froilana=Фройлана, Fructuoso=Фруктуосо, Fruela=Фруэла
  Fulgencio=Фульхенсио, Fulgenzio=Фульхенсио, Gabino=Габино, Gabriel=Габриэль
  Gabriela=Габриэла, Gabriella=Габриэлла, Gabrielle=Габриэль, Gael=Гаэль, Gaizka=Гайска
  Galindo=Галиндо, Galo=Гало, Garazi=Гараси, García=Гарсия, Gaspar=Гаспар, Gastón=Гастон
  Gaudiosa=Гаудиоса, Gema=Хема, Gemma=Хемма, Genara=Хенара, Genaro=Хенаро, Génesis=Хенесис
  Genoveva=Хеновева, George=Джордж, Georges=Жорж, Georgina=Хеорхина, Geraldine=Джеральдин
  Gerard=Жерар, Gerardo=Херардо, Gerhard=Герхард, Germán=Херман, Gerónima=Херонима, Gerónimo=Херонимо
  Gertrudis=Хертрудис, Gervasio=Хервасио, Gianna=Джанна, Gil=Хиль, Gilabert=Хилаберт
  Gilberto=Хильберто, Gilda=Хильда, Gina=Джина, Ginés=Хинес, Giovanna=Джованна
  Gisela=Хисела, Giselle=Жизель, Gladys=Гладис, Gloria=Глория, Glòria=Глория, Gómez=Гомес
  Gontrodo=Гонтродо, Gonzalo=Гонсало, Gorka=Горка, Gracia=Грасия, Graciana=Грасиана
  Graciela=Грасиэла, Graziella=Грациелла, Gregoria=Грегория, Gregorio=Грегорио
  Grettel=Гретель, Grimanesa=Гриманеса, Griselda=Грисельда, Guadalupe=Гуадалупе
  Gueraula=Гераула, Guido=Гидо, Guillem=Гильем, Guillermo=Гильермо, Guiomar=Гиомар
  Gumersindo=Гумерсиндо, Gustav=Густав, Gustavo=Густаво, Guterre=Гутерре
  Gutierre=Гутьерре, Hans=Ханс, Hebe=Эбе, Héctor=Эктор, Heinrich=Генрих, Helen=Хелен
  Helena=Элена, Heliodoro=Элиодоро, Hemeterio=Эметерио, Henrietta=Генриетта, Henriette=Генриетта
  Henrique=Энрике, Henry=Генри, Hercilia=Эрсилия, Heriberto=Эриберто, Hermenegildo=Эрменехильдо
  Hermes=Эрмес, Herminia=Эрминия, Hernán=Эрнан, Hernando=Эрнандо, Hertha=Герта
  Higinio=Ихинио, Hilario=Иларио, Hilarion=Иларион, Hilda=Ильда, Hipolita=Иполита
  Hipólita=Иполита, Hipólito=Иполито, Hiram=Хирам, Honorato=Онорато, Honorina=Онорина
  Horacio=Орасио, Hortensia=Ортенсия, Hugo=Уго, Humberto=Умберто, Iago=Иаго, Ian=Иан
  Ibai=Ибай, Ibon=Ибон, Idoia=Идойя, Ignacia=Игнасия, Ignacio=Игнасио, Ignasi=Игнаси
  Igor=Игорь, Iker=Икер, Ildefonso=Ильдефонсо, Ileana=Илеана, Imanol=Иманоль, Imma=Имма
  Iñaki=Иньяки, Indira=Индира, Inés=Инес, Ingilberga=Инхильберга, Ingrid=Ингрид
  Iñigo=Иньиго, Íñigo=Иньиго, Inmaculada=Инмакулада
  Inocencia=Иносенсия, Ion=Ион, Irati=Ирати, Iratxe=Ираче
  Irene=Ирене, Iria=Ирия, Irina=Ирина, Iris=Ирис, Irma=Ирма, Isaac=Исаак, Isabel=Исабель
  Isabella=Изабелла, Isabelle=Изабель, Isaura=Исаура, Isidora=Исидора, Isidoro=Исидоро
  Isidre=Исидре, Isidro=Исидро, Ismael=Исмаэль, Israel=Исраэль, Italia=Италия
  Itxaso=Ичасо, Itzel=Ицель, Itziar=Ициар, Iván=Иван, Ivonne=Ивонна
  Izaro=Исаро, Izaskun=Исаскун, Jacinta=Хасинта, Jacinto=Хасинто, Jacoba=Хакоба
  Jacobo=Хакобо, Jacqueline=Жаклин, Jaime=Хайме, Jairo=Хайро, Jan=Ян, Jane=Джейн
  Januario=Хануарио, Jaume=Жауме, Javi=Хави, Javier=Хавьер, Javiera=Хавьера
  Jazmín=Жасмин, Jean=Жан, Jeanne=Жанна, Jefferson=Джефферсон, Jenaro=Хенаро
  Jennifer=Дженнифер, Jenny=Дженни, Jerónima=Херонима, Jerónimo=Херонимо, Jessica=Джессика
  Jesús=Хесус, Jhon=Джон, Jimena=Химена, Jimeno=Химено, Joan=Жоан
  Joana=Жоана, Joanna=Джоанна, Joaquim=Жоаким, Joaquín=Хоакин, Joaquina=Хоакина
  Joel=Хоэль, Johan=Йохан, Johann=Йоханн, Johanna=Йоханна, John=Джон, Johnny=Джонни
  Jokin=Йокин, Jon=Йон, Jonathan=Джонатан, Jone=Йоне, Jordi=Жорди, Jorge=Хорхе
  José=Хосе, Joseba=Хосеба, Josefa=Хосефа, Josefina=Хосефина, Josep=Жозеп, Josepa=Жозепа
  Joseph=Джозеф, Josepha=Хосефа, Josu=Хосу, Josué=Хосуэ, Juan=Хуан, Juana=Хуана
  Juanita=Хуанита, Judas=Худас, Judit=Худит, Judith=Худит, Julen=Хулен, Julia=Хулия
  Júlia=Жулия, Julián=Хулиан, Juliana=Хулиана, Julieta=Хульета, Julio=Хулио
  Julissa=Джулисса, June=Джун, Junior=Джуниор, Justa=Хуста, Justiniana=Хустиниана
  Justino=Хустино, Justo=Хусто, Karel=Карел, Karen=Карен, Karina=Карина, Karl=Карл
  Karla=Карла, Katherine=Кэтрин, Kathleen=Кэтлин, Kelvin=Кельвин
  Kepa=Кепа, Kevin=Кевин, Kiara=Киара, Kimberly=Кимберли, Koldo=Кольдо, Kristina=Кристина
  Kurt=Курт, Ladislao=Ладислао, Laia=Лайя, Lander=Ландер, Lara=Лара, Larissa=Лариса
  Lastenia=Ластения, Laura=Лаура, Laure=Лора, Laureano=Лауреано, Lauro=Лауро
  Lautaro=Лаутаро, Lázaro=Ласаро, Leandro=Леандро, Leidy=Лейди, Leire=Лейре, Leo=Лео
  Leocadia=Леокадия, Leocadio=Леокадио, Leocricia=Леокрисия, León=Леон, Léon=Леон
  Leona=Леона, Leonardo=Леонардо, Leonel=Леонель, Leonidas=Леонидас, Leónidas=Леонидас
  Leonor=Леонор, Leonora=Леонора, Leopoldo=Леопольдо, Leticia=Летисия
  Leyanis=Леянис, Leydi=Лейди, Leyre=Лейре, Lía=Лия, Liam=Лиам, Liana=Лиана
  Liberato=Либерато, Libertad=Либертад, Liborio=Либорио, Librado=Либрадо
  Lidia=Лидия, Lidio=Лидио, Lilia=Лилия, Lilian=Лилиан
  Lilián=Лилиан, Liliana=Лилиана, Liliosa=Лилиоса, Lillian=Лиллиан, Lilly=Лилли, Lily=Лили
  Lina=Лина, Lindaura=Линдаура, Lino=Лино, Lisandra=Лисандра, Lisbeth=Лисбет, Liset=Лисет, Livia=Ливия
  Liz=Лис, Lizardo=Лисардо, Llorenç=Льоренс, Lluís=Льюис, Lluïsa=Льюиса, Loida=Лойда
  Lola=Лола, Lolita=Лолита, Lope=Лопе, Lorea=Лореа, Lorena=Лорена, Lorenza=Лоренса
  Lorenzo=Лоренсо, Loreta=Лорета, Loreto=Лорето, Louis=Луис, Lourdes=Лурдес, Luana=Луана
  Lucas=Лукас, Lucía=Лусия, Luciana=Лусиана, Luciano=Лусиано, Lucila=Лусила
  Lucio=Лусио, Lucrecia=Лукресия, Lucy=Люси, Luigi=Луиджи, Luis=Луис, Luís=Луис
  Luisa=Луиса, Luisana=Луисана, Luka=Лука, Luna=Луна, Lupe=Лупе, Luz=Лус, Lydia=Лидия
  Mabel=Мабель, Macarena=Макарена, Macario=Макарио, Maddi=Мадди, Madeline=Мадлен
  Madelyn=Мэделин, Mafalda=Мафальда, Magali=Магали, Magaly=Магали, Magda=Магда
  Magdalena=Магдалена, Maialen=Майялен, Maider=Майдер, Maikel=Майкел, Maitane=Майтане
  Maite=Майте, Malen=Мален, Malena=Малена, Mamerto=Мамерто, Manel=Манел, Manny=Мэнни
  Manolo=Маноло, Manu=Ману, Manuel=Мануэль, Manuela=Мануэла, Mar=Мар, Marc=Марк
  Marcel=Марсель, Marcela=Марсела, Marcelina=Марселина, Marcelino=Марселино
  Marcelle=Марсель, Marcelo=Марсело, Marcia=Марсия, Marcial=Марсиаль, Marco=Марко
  Marcos=Маркос, Marga=Марга, Margalida=Маргалида, Margarida=Маргарида
  Margarita=Маргарита, Marguerite=Маргарита, Maria=Мария, Marià=Мариа, María=Мария
  Marian=Мариан, Mariana=Мариана, Marianela=Марианела, Marianne=Марианна, Mariano=Мариано
  Maribel=Марибель, Marie=Мари, Mariela=Мариэла, Marieta=Марьета, Marina=Марина
  Marino=Марино, Mario=Марио, Mariona=Мариона, Mariquita=Марикита, Marisa=Мариса
  Marisol=Марисоль, Marita=Марита, Maritza=Марица, Mark=Марк, Markel=Маркель, Marlene=Марлен
  Marlon=Марлон, Marta=Марта, Martha=Марта, Martí=Марти
  Martín=Мартин, Martina=Мартина, Martiniano=Мартиниано, Maruja=Маруха, Marvin=Марвин
  Mary=Мэри, Matea=Матеа, Mateo=Матео, Mathías=Матиас, Matías=Матиас, Matilde=Матильде
  Matrull=Матруль, Maureen=Морин, Mauricio=Маурисио, Mauro=Мауро, Max=Макс
  Maximiliano=Максимилиано, Maximino=Максимино, Máximo=Максимо, Maylin=Майлин, Mayor=Маёр
  Mayra=Майра, Medarda=Медарда, Medardo=Медардо, Melanie=Мелани, Melchor=Мельчор, Melchora=Мельчора
  Melissa=Мелисса, Melitón=Мелитон, Mencía=Менсия, Menendo=Менендо, Mercadera=Меркадера
  Mercè=Мерсе, Mercedes=Мерседес, Meritxell=Меричель, Mey=Мей, Mia=Мия, Mía=Мия
  Micaela=Микаэла, Michael=Майкл, Michaela=Микаэла, Michel=Мишель, Michella=Мишель
  Michelle=Мишель, Miguel=Мигель, Miguelina=Мигелина, Mike=Майк, Mikel=Микель
  Milagros=Милагрос, Milena=Милена, Milton=Мильтон, Minerva=Минерва, Miquel=Микел
  Mireia=Мирейя, Miren=Мирен, Miriam=Мириам, Miró=Миро, Mirta=Мирта, Mirtha=Мирта
  Modesta=Модеста, Modesto=Модесто, Mohamed=Мохамед, Moisés=Моисес, Mónica=Моника
  Mònica=Моника, Monina=Монина, Monserrate=Монсеррате
  Montse=Монсе, Montserrat=Монсеррат, Moritz=Мориц
  Munia=Муния, Munio=Мунио, Muño=Муньо, Myriam=Мириам, Myrna=Мирна, Nacho=Начо
  Nadia=Надя, Nahia=Найя, Nahuel=Науэль, Naiara=Наяра, Nancy=Нэнси, Narcís=Нарсис
  Narcisa=Нарсиса, Narciso=Нарсисо, Natalia=Наталия, Natàlia=Наталия, Natalie=Натали
  Nataly=Натали, Nataniel=Натаниэль, Natasha=Наташа, Nathalie=Натали, Nathaly=Натали
  Natividad=Нативидад, Nazario=Насарио, Nekane=Некане, Nélida=Нелида, Nelly=Нелли
  Nelson=Нельсон, Nelsy=Нелси, Nemesio=Немесио, Nepomuceno=Непомусено, Neptalí=Нептали
  Nerea=Нереа, Néstor=Нестор, Neus=Неус, Nicanor=Никанор, Nicasio=Никасио, Nicolás=Николас
  Nicolasa=Николаса, Nicole=Николь, Nicolino=Николино, Nieves=Ньевес
  Nil=Ниль, Nilda=Нильда, Nina=Нина, Nitza=Ница, Niurka=Ниурка, Noah=Ноа, Noelia=Ноэлия
  Noemí=Ноэми, Nolasco=Ноласко, Nona=Нона, Nora=Нора, Norberta=Норберта, Norberto=Норберто
  Norma=Норма, Numa=Нума, Nunila=Нунила, Nunilona=Нунилона, Nuño=Нуньо, Nuria=Нурия
  Núria=Нурия, Nylia=Нилия, Octavio=Октавио, Odalys=Одалис, Odilia=Одилия, Ofelia=Офелия
  Oier=Ойер, Oihan=Ойан, Oihana=Ойана, Olatz=Олац, Olegario=Олегарио, Olga=Ольга
  Oliba=Олиба, Olimpia=Олимпия, Olimpio=Олимпио, Olinda=Олинда, Olive=Олив, Oliver=Оливер
  Oliverio=Оливерио, Olivia=Оливия, Omar=Омар, Ona=Она, Onneca=Оннека, Ordoño=Ордоньо
  Orestes=Орестес, Orfilia=Орфилия, Oriana=Ориана, Oriol=Ориоль, Orlando=Орландо
  Óscar=Оскар, Osmany=Османи, Osmar=Осмар, Osoiro=Осойро, Osorio=Осорио
  Osvaldo=Освальдо, Oswaldo=Освальдо, Otilia=Отилия, Otto=Отто, Oveco=Овеко, Ovidio=Овидио
  Pablo=Пабло, Pacífica=Пасифика, Paco=Пако
  Palmira=Пальмира, Paloma=Палома, Pamela=Памела, Pancha=Панча
  Pantaleón=Панталеон, Paola=Паола, Paquita=Пакита, Pascual=Паскуаль
  Patricia=Патрисия, Patricio=Патрисио, Patxi=Пачи, Pau=Пау, Paul=Пауль, Paula=Паула
  Paulette=Полетт, Paulina=Паулина, Paulino=Паулино, Paz=Пас, Pedro=Педро, Pelayo=Пелайо
  Pep=Пеп, Pepa=Пепа, Pepe=Пепе, Pepita=Пепита, Pere=Пере, Perla=Перла, Petra=Петра
  Petrona=Петрона, Petronila=Петронила, Piedad=Пьедад, Piero=Пьеро, Pilar=Пилар, Pío=Пио
  Plácido=Пласидо, Pol=Поль, Policarpo=Поликарпо, Polita=Полита, Ponce=Понсе, Porfirio=Порфирио
  Potenciana=Потенсиана, Priscilla=Присцилла, Próspero=Просперо, Prudencio=Пруденсио
  Pura=Пура, Purificación=Пурификасион, Quim=Ким, Quintín=Кинтин, Rachel=Рейчел
  Radegunda=Радегунда, Rafael=Рафаэль, Rafaela=Рафаэла, Raimundo=Раймундо, Ramiro=Рамиро
  Ramón=Рамон, Ramona=Рамона, Randall=Рэндалл, Ranlo=Ранло, Raquel=Ракель
  Raúl=Рауль, Raül=Рауль, Raymond=Рэймонд, Rebeca=Ребека, Rebecca=Ребекка
  Recemundo=Ресемундо, Reciberga=Ресиберга, Regina=Рехина, Regino=Рехино
  Reinaldo=Рейнальдо, Reinier=Рейнир, Remedios=Ремедиос, Remigio=Ремихио, Renata=Рената
  Renato=Ренато, René=Рене, Renée=Рене, Renzo=Ренцо, Reyes=Рейес, Ricard=Рикард
  Ricardo=Рикардо, Richard=Ричард, Rigoberto=Ригоберто, Rita=Рита, Robert=Роберт
  Roberto=Роберто, Roc=Рок, Rocío=Росио, Rodolfo=Родольфо, Rodrigo=Родриго, Rodulfo=Родульфо
  Rogelio=Рохелио, Roger=Роджер, Róger=Рохер, Rogerio=Рохерио, Rolando=Роландо
  Román=Роман, Romina=Ромина, Rómulo=Ромуло, Ronald=Рональд, Roque=Роке, Rosa=Роса
  Rosalía=Росалия, Rosario=Росарио, Rose=Роза, Rosendo=Росендо
  Roser=Росер, Rosita=Росита, Rosmery=Росмери, Roxana=Роксана, Roy=Рой
  Rubén=Рубен, Rudecindo=Рудесиндо, Rudesindo=Рудесиндо, Rufino=Руфино, Ruperto=Руперто
  Ruth=Рут, Ruy=Руй, Sabel=Сабель, Sabrina=Сабрина, Sagrario=Саграрио, Saioa=Сайоа
  Salomé=Саломе, Salvador=Сальвадор, Salvadora=Сальвадора, Samantha=Саманта
  Sampiro=Сампиро, Samuel=Самуэль, Sancha=Санча, Sancho=Санчо
  Sandra=Сандра, Sandy=Сэнди, Santi=Санти, Santiago=Сантьяго, Santos=Сантос, Sara=Сара
  Sarah=Сара, Saturio=Сатурио, Saturnino=Сатурнино, Saúl=Сауль, Saurina=Саурина
  Sebastià=Себастья, Sebastián=Себастиан, Sebastiana=Себастиана, Segundo=Сегундо
  Serafín=Серафин, Serafina=Серафина, Sergi=Сержи, Sergio=Серхио
  Servando=Сервандо, Severiano=Севериано, Severo=Северо, Sheila=Шейла, Sheyla=Шейла
  Shirley=Ширли, Sibila=Сибила, Sila=Сила, Silo=Сило, Silvana=Сильвана, Silvano=Сильвано
  Silveria=Сильверия, Silvestre=Сильвестре, Silvia=Сильвия, Sílvia=Сильвия
  Silvina=Сильвина, Silvio=Сильвио, Simón=Симон, Simona=Симона, Simone=Симона
  Sinforiano=Синфориано, Sinforoso=Синфоросо, Sixta=Сикста, Sixto=Сиксто, Socorro=Сокорро
  Socrates=Сократес, Sofía=София, Sol=Соль, Solange=Соланж, Solano=Солано
  Soledad=Соледад, Sonia=Соня, Sònia=Соня
  Sophia=София, Sotero=Сотеро, Stella=Стелла, Stephanie=Стефани
  Steven=Стивен, Suero=Суэро, Suniario=Суниарио, Sunifredo=Сунифредо, Susana=Сусана
  Sylvia=Сильвия, Tadeo=Тадео, Tamara=Тамара
  Tania=Таня, Társila=Тарсила, Tatiana=Татьяна, Tecla=Текла
  Tello=Тельо, Teodorico=Теодорико, Teodoro=Теодоро, Teodulfo=Теодульфо, Teófilo=Теофило
  Teresa=Тереса, Thalía=Талия, Théodore=Теодор, Thérèse=Тереза, Thiago=Тьяго
  Timbora=Тимбора, Timoteo=Тимотео, Tito=Тито, Tobías=Тобиас, Toda=Тода
  Tomás=Томас, Tomàs=Томас, Tomasa=Томаса, Toni=Тони, Tony=Тони, Toribio=Торибио
  Tránsito=Трансито, Trina=Трина, Trinidad=Тринидад, Tulio=Тулио
  Ubalda=Убальда, Ubaldino=Убальдино, Ulises=Улисес, Ulpiano=Ульпиано
  Unai=Унай, Urbana=Урбана, Urko=Урко, Urraca=Уррака, Úrsula=Урсула, Uxue=Ушуэ
  Valentín=Валентин, Valentina=Валентина, Valeria=Валерия, Valerie=Валери, Vanesa=Ванеса
  Vanessa=Ванесса, Vasco=Васко, Vela=Вела, Venancio=Венансио, Ventura=Вентура, Vera=Вера
  Veremundo=Веремундо, Verónica=Вероника, Vicenç=Висенс, Vicent=Висент, Vicenta=Висента
  Vicente=Висенте, Victor=Виктор, Víctor=Виктор, Victoria=Виктория, Victoriano=Викториано
  Victorino=Викторино, Vidal=Видаль, Vilma=Вильма, Vimarano=Вимарано, Violant=Виолант
  Violante=Виоланте, Violeta=Виолета, Virgilia=Вирхилия, Virgilio=Вирхилио
  Virginia=Вирхиния, Viriato=Вириато, Vivian=Вивиан, Viviana=Вивиана, Waldina=Вальдина
  Walter=Вальтер, Wanda=Ванда, Washington=Вашингтон, Wenceslao=Венсеслао, Wendy=Венди
  Wifredo=Вифредо, Wilhelm=Вильгельм, William=Уильям, Willie=Вилли, Wilma=Вильма
  Wilmer=Вильмер, Wilson=Вильсон, Xabi=Шаби, Xabier=Шабьер, Xavi=Хави
  Xavier=Хавьер, Xesús=Шесус, Ximena=Химена, Xiomara=Сьомара, Xoán=Шоан, Xosé=Шосе
  Xulio=Шулио, Yadira=Ядира, Yamilé=Ямиле, Yanet=Янет, Yanina=Янина, Yara=Яра
  Yarisley=Ярислей, Yeray=Йерай, Yessica=Йессика, Ygnacia=Игнасия, Yoan=Йоан, Yoel=Йоэль
  Yohana=Йоана, Yolanda=Йоланда, Yordan=Йордан, Yuliet=Юлиет, Yvonne=Ивонна, Zelmira=Сельмира
  Zenaida=Сенайда, Zoe=Зоэ, Zoila=Сойла, Zoilo=Сойло, Zoraida=Сорайда
`);

/** Фамилии. Та, что пишется как такое же имя, берётся из `given`. */
export const surnames = dictionary(`
  Abad=Абад, Abadie=Абади, Aballí=Абальи, Abaroa=Абароа, Abbo=Аббо
  Abdala=Абдала, Abreu=Абреу, Aceval=Асеваль, Acevedo=Асеведо, Achával=Ачаваль
  Acosta=Акоста, Acosta y Lara=Акоста-и-Лара, Acuña=Акунья, Adam=Адам, Adames=Адамес
  Adorno=Адорно, Adriani=Адриани, Ageyev=Агеев, Agirre=Агирре, Agorio=Агорио
  Agostini=Агостини, Agramonte=Аграмонте, Aguayo=Агуайо, Agüero=Агуэро, Aguerre=Агерре
  Aguiar=Агиар, Aguilar=Агилар, Aguilera=Агилера, Aguirre=Агирре, Ahlfeld=Альфельд
  Ahumada=Аумада, Álamo=Аламо, Alandia=Аландия, Alanoca=Аланока, Alarco=Аларко
  Alarcón=Аларкон, Alayza=Алайса, Albertazzi=Альбертацци, Albizu=Альбису, Alborno=Альборно
  Albornoz=Альборнос, Alburquerque=Альбуркерке, Alcántara=Алькантара, Alcaraz=Алькарас
  Alcázar=Алькасар, Alcívar=Альсивар, Alcocer=Алькосер, Alcorta=Алькорта, Aldama=Альдама
  Aldao=Альдао, Alderete=Альдерете, Aldunate=Альдунате, Alegría=Алегрия, Alemany=Алемани
  Alessandri=Алессандри, Alfaro=Альфаро, Alfau=Альфау, Alfonseca=Альфонсека
  Alfónsez=Альфонсес, Alfonzo=Альфонсо, Aliaga=Алиага, Alicea=Алисеа, Allende=Альенде
  Alloza=Альоса, Almada=Альмада, Almeida=Альмейда, Almonte=Альмонте, Alomar=Аломар
  Alsina=Альсина, Altamirano=Альтамирано, Altuna=Альтуна, Alva=Альва, Alvarado=Альварадо
  Alvarenga=Альваренга, Álvarez=Альварес, Alvear=Альвеар, Alves=Альвес
  Álvez=Альвес, Alzamora=Альсамора, Amaral=Амараль, Amarilla=Амарилья, Amarillo=Амарильо
  Amat=Амат, Amaya=Амая, Ameghino=Амегино, Amoedo=Амоэдо, Amunátegui=Амунатеги, Anaya=Аная
  Anckermann=Анкерман, Andrada=Андрада, Andrade=Андраде, Áñez=Аньес, Angulo=Ангуло
  Antezana=Антесана, Antommarchi=Антоммарки, Antuña=Антунья, Anzoátegui=Ансоатеги
  Aparicio=Апарисио, Apaza=Апаса, Aponte=Апонте, Appel=Аппель, Aquino=Акино, Aragón=Арагон
  Aramayo=Арамайо, Aramburu=Арамбуру, Aramburú=Арамбуру, Arana=Арана, Aranaz=Аранас
  Arancibia=Арансибия, Aranda=Аранда, Arango=Аранго, Aranguren=Арангурен, Aráoz=Араос
  Araujo=Араухо, Araújo=Араухо, Aravena=Аравена, Araya=Арая, Arbiza=Арбиса
  Arboleda=Арболеда, Arcaya=Аркая, Arce=Арсе, Aréchaga=Аречага, Arellano=Арельяно
  Arenas=Аренас, Arens=Аренс, Arévalo=Аревало, Argerich=Архерич, Argomedo=Аргомедо
  Arguedas=Аргедас, Argüello=Аргуэльо, Arismendi=Арисменди, Aristizábal=Аристисабаль
  Arizaga=Арисага, Arizpe=Ариспе, Ariztía=Аристия, Armand=Арман, Armas=Армас
  Armenteros=Арментерос, Arnao=Арнао, Arocena=Аросена, Arredondo=Арредондо
  Arriaga=Арриага, Arriagada=Арриагада, Arrieta=Арриета, Arroyo=Арройо, Arrúa=Арруа
  Arruebarrena=Арруэбаррена, Arteaga=Артеага, Artigas=Артигас
  Artola=Артола, Arvelo=Арвело, Arzac=Арсак
  Arze=Арсе, Ascázubi=Аскасуби, Asenjo=Асенхо
  Aspiazu=Аспиасу, Astaburuaga=Астабуруага, Astete=Астете, Astol=Астоль
  Aubriot=Обрио, Austria=Аустрия, Ávalos=Авалос, Aveiro=Авейро, Avellaneda=Авельянеда
  Avendaño=Авенданьо, Ávila=Авила, Avilés=Авилес, Avril=Авриль, Ayala=Аяла, Ayora=Айора
  Ayoví=Айови, Azcárate=Аскарате, Aznárez=Аснарес, Azúa=Асуа, Azuaje=Асуахе, Badia=Бадия
  Badilla=Бадилья, Báez=Баэс, Baeza=Баэса, Bahamonde=Баамонде, Balcarce=Балькарсе
  Balcells=Бальселс, Baldivieso=Бальдивьесо, Baldó=Бальдо, Baldomir=Бальдомир, Baldorioty=Бальдориоти
  Ballester=Бальестер, Ballesteros=Бальестерос, Ballivián=Бальивиан, Ballón=Бальон
  Ballou=Баллу, Balmaceda=Бальмаседа, Balseiro=Бальсейро
  Bannen=Баннен, Baptista=Баптиста, Baquerizo=Бакерисо
  Barahona=Бараона, Baralt=Баральт, Barbagelata=Барбаджелата, Barberena=Барберена
  Barbero=Барберо, Barbieri=Барбьери, Barbosa=Барбоса, Barbot=Барбот, Barboza=Барбоса
  Barca=Барка, Barceló=Барсело, Bárcena=Барсена, Bareiro=Барейро, Baroffio=Бароффио
  Barquero=Баркеро, Barrantes=Баррантес, Barreda=Барреда, Barreiro=Баррейро
  Barrenetxea=Барренечеа, Barrera=Баррера, Barreto=Баррето, Barrett=Барретт
  Barrientos=Барриентос, Barriga=Баррига, Barriola=Барриола, Barrios=Барриос
  Barros=Баррос, Basadre=Басадре, Basavilbaso=Басавильбасо, Bastidas=Бастидас
  Batista=Батиста, Batlle=Батлье, Battaglia=Баттаглиа, Bauzá=Бауса, Bayley=Бейли
  Bazán=Басан, Bazil=Басиль, Becerra=Бесерра, Bedoya=Бедоя, Bedregal=Бедрегаль
  Bejarano=Бехарано, Belasco=Беласко, Belaúnde=Белаунде, Bell=Белл, Bello=Бельо
  Belloso=Бельосо, Beltrán=Бельтран, Beltré=Бельтре, Belyayev=Беляев, Benavides=Бенавидес
  Bencosme=Бенкосме, Benítez=Бенитес, Bennett=Беннетт
  Bentancor=Бентанкор, Bentín=Бентин, Berges=Берхес, Bermejo=Бермехо, Bermúdez=Бермудес
  Bernales=Берналес, Berríos=Берриос, Berro=Берро, Berroa=Берроа, Bertoni=Бертони
  Bertran=Бертран, Betancourt=Бетанкур, Betancur=Бетанкур
  Bezanilla=Бесанилья, Bianchi=Бьянки, Bilbao=Бильбао, Blanck=Бланк, Blanco=Бланко
  Blanes=Бланес, Blest=Блест, Bobadilla=Бобадилья, Bocanegra=Боканегра, Bogado=Богадо
  Bogarín=Богарин, Boggio=Боджо, Boglietti=Больетти, Boix=Бойш, Bolaños=Боланьос
  Bolognesi=Болоньези, Bolognini=Болоньини, Bona=Бона, Bonald=Бональд, Bonet=Бонет
  Bonifaz=Бонифас, Bonilla=Бонилья, Bonnet=Боннет, Borbón=Бурбон, Borda=Борда
  Bordón=Бордон, Borges=Борхес, Borràs=Боррас, Borrero=Борреро, Bosch=Бош, Bosque=Боске
  Botero=Ботеро, Bottaro=Боттаро, Bouchard=Бушар, Boza=Боса, Bozzano=Боццано, Brache=Браче
  Brandau=Брандау, Brandt=Брандт, Brau=Брау, Bravo=Браво, Bray=Брай, Brenes=Бренес, Briceño=Брисеньо
  Brito=Брито, Britos=Бритос, Brizuela=Брисуэла, Brown=Браун, Bruel=Брюэль
  Bucaram=Букарам, Bueno=Буэно, Bunge=Бунге, Bunster=Банстер, Burgos=Бургос
  Buruaga=Буруага, Buscalioni=Бускалиони, Busquets=Бускетс, Bustamante=Бустаманте
  Bustos=Бустос, Caba=Каба, Caballero=Кабальеро, Cabañas=Кабаньяс, Cabello=Кабельо
  Cabero=Каберо, Cabezas=Кабесас, Cabral=Кабраль, Cabré=Кабре, Cabrera=Кабрера
  Cáceres=Касерес, Cadena=Кадена, Cadogan=Кадоган, Cafferata=Каффарата, Caggiano=Каджано
  Caicedo=Кайседо, Caimari=Каймари, Cajías=Кахиас, Calcaño=Кальканьо, Calderón=Кальдерон
  Calle=Калье, Calvo=Кальво, Camacho=Камачо, Camargo=Камарго, Camejo=Камехо
  Campbell=Кэмпбелл, Campero=Камперо, Campo=Кампо, Campodónico=Камподонико, Campos=Кампос
  Camps=Кампс, Canale=Канале, Canales=Каналес, Canals=Канальс, Canaveris=Канаверис, Canavery=Канавери
  Cancel=Кансель, Cancela=Кансела, Canessa=Канесса, Cañete=Каньете, Canevaro=Каневаро
  Cano=Кано, Canseco=Кансеко, Cantero=Кантеро, Cantillano=Кантильяно, Cantilo=Кантило
  Capdevila=Капдевила, Capó=Капо, Capurro=Капурро, Caraballo=Карабальо, Carballo=Карбальо
  Carbo=Карбо, Carbonell=Карбонель, Cárdenas=Карденас, Cardona=Кардона, Cardoso=Кардосо
  Cardozo=Кардосо, Carmona=Кармона, Caro=Каро, Carranza=Карранса, Carrasco=Карраско
  Carrasquilla=Карраскилья, Carreño=Карреньо, Carrera=Каррера, Carreras=Каррерас
  Carrillo=Каррильо, Carrión=Каррион, Carrizo=Каррисо, Cartagena=Картахена
  Carvajal=Карвахаль, Carvallo=Карвальо, Casado=Касадо, Casal=Касаль, Casals=Касальс
  Casanova=Касанова, Casanovas=Касановас, Casares=Касарес, Casas=Касас
  Castañeda=Кастаньеда, Castaño=Кастаньо, Castellanos=Кастельянос, Castelli=Кастелли
  Castells=Кастельс, Castilla=Кастилья, Castillo=Кастильо, Castro=Кастро, Cavero=Каверо
  Cedeño=Седеньо, Centurión=Сентурион, Cepeda=Сепеда, Cerda=Серда, Cerón=Серон
  Cervantes=Сервантес, Cervera=Сервера, Céspedes=Сеспедес, Cestero=Сестеро
  Cevallos=Севальос, Chacón=Чакон, Chala=Чала, Chalbaud=Чальбо, Chamorro=Чаморро
  Chaparro=Чапарро, Chatain=Шатен, Chavarría=Чаваррия
  Chaverri=Чаверри, Chaves=Чавес, Chávez=Чавес, Chavier=Чавьер, Checa=Чека, Chilavert=Чилаверт
  Chinchilla=Чинчилья, Chiriboga=Чирибога, Chirinos=Чиринос, Chirveches=Чирвечес
  Choque=Чоке, Cid=Сид, Cifuentes=Сифуэнтес, Cintrón=Синтрон, Cisneros=Сиснерос
  Cisternas=Систернас, Claure=Клауре, Clavell=Клавель, Clavijo=Клавихо, Codas=Кодас
  Codina=Кодина, Cohen=Коэн, Coimbra=Коймбра, Colberg=Кольберг, Colina=Колина, Coll=Коль
  Collazo=Кольясо, Colmán=Кольман, Colmenares=Кольменарес, Colombo=Коломбо
  Colomer=Коломер, Colón=Колон, Colque=Кольке, Comas=Комас, Conde=Конде, Condori=Кондори
  Contreras=Контрерас, Cooper=Купер, Corchado=Корчадо, Cordero=Кордеро, Córdoba=Кордоба
  Córdova=Кордова, Cornejo=Корнехо, Coronado=Коронадо, Coronel=Коронель, Corozo=Коросо
  Correa=Корреа, Cortés=Кортес, Cortez=Кортес, Corvalán=Корвалан, Costa=Коста
  Costales=Косталес, Coto=Кото, Cotto=Котто, Couto=Коуто, Cova=Кова
  Covarrubias=Коваррубиас, Cox=Кокс, Crespo=Креспо, Cristaldo=Кристальдо
  Cristóval=Кристоваль, Crocco=Крокко, Cubas=Кубас, Cubero=Куберо, Cuchí=Кучи, Cuéllar=Куэльяр
  Cuenca=Куэнка, Cuero=Куэро, Cuervo=Куэрво, Cuesta=Куэста, Cuevas=Куэвас, Cullen=Каллен
  Curbelo=Курбело, Cusicanqui=Кусиканки, Da Ponte=Да Понте, da Silva=да Силва, Daga=Дага
  Dagnino=Даньино, Daireaux=Деро, Dalmau=Дальмау, Dávalos=Давалос, Dávila=Давила
  Davis=Дэвис, Decamps=Декан, Decoud=Декуд, Delgado=Дельгадо, Demaría=Демария
  Denegri=Денегри, Denis=Денис, Dennett=Деннетт, Desangles=Дезангль, Despaigne=Деспень
  Desvernine=Девернин, Díaz=Диас, Dickson=Диксон, Dieppa=Дьеппа, Díez=Диес, Dihigo=Дииго
  Dolz=Дольс, Domecq=Домек, Domènech=Доменек, Domenech=Доменеч, Domínguez=Домингес
  Dominici=Доминичи, Donoso=Доносо, Dorrego=Доррего, dos Santos=дос Сантос
  Drummond=Драммонд, Duaita=Дуайта, Duarte=Дуарте, Dupont=Дюпон, Dupuy=Дюпюи, Duque=Дуке
  Duran=Дуран, Eastman=Истман, Echagüe=Эчагуэ, Echandi=Эчанди, Echaurren=Эчауррен
  Echavarría=Эчаваррия, Echevarría=Эчеваррия, Echeverria=Эчеверрия, Echeverría=Эчеверрия
  Edwards=Эдвардс, Egaña=Эганья, Eguiguren=Эгигурен, Egusquiza=Эгускиса
  Elicegui=Элисеги, Elizondo=Элисондо, Ellauri=Эльяури, Elmore=Элмор, Elordi=Элорди
  Elorduy=Элордуй, Elzaburu=Эльсабуру, Enciso=Энсисо, Endara=Эндара, Enríquez=Энрикес, Ernst=Эрнст
  Errázuriz=Эррасурис, Escalada=Эскалада, Escalante=Эскаланте, Escalera=Эскалера
  Escardó=Эскардо, Escobar=Эскобар, Escobedo=Эскобедо, Escudero=Эскудеро, Escurra=Эскурра
  Escuti=Эскути, Escutia=Эскутия, Esguerra=Эсгерра, Espada=Эспада, Espinal=Эспиналь
  Espínola=Эспинола, Espinosa=Эспиноса, Espinoza=Эспиноса, Esquivel=Эскивель
  Esquivias=Эскивиас, Estenssoro=Эстенссоро
  Esteves=Эстевес, Estigarribia=Эстигаррибия, Estrada=Эстрада
  Estupiñán=Эступиньян, Etcheverry=Этчеверри, Etxebarria=Эчебаррия, Etxeberria=Эчеберрия
  Ezcurra=Эскурра, Fabini=Фабини, Fabra=Фабра, Fabregat=Фабрегат, Facio=Фасио
  Faingezicht=Файнгезихт, Fajardo=Фахардо, Falcón=Фалькон, Farfán=Фарфан, Farías=Фариас
  Febres=Фебрес, Felde=Фельде, Féliz=Фелис, Fernández=Фернандес
  Ferrari=Феррари, Ferré=Ферре, Ferreira=Феррейра, Ferreiro=Феррейро, Ferrer=Феррер
  Ferrero=Ферреро, Ferreyra=Феррейра, Ferreyros=Феррейрос, Fiallo=Фиальо, Fierro=Фьерро
  Figari=Фигари, Figueras=Фигерас, Figueredo=Фигередо, Figueroa=Фигероа, Firpo=Фирпо
  Fleitas=Флейтас, Florentín=Флорентин, Flores=Флорес, Flórez=Флорес
  Fonseca=Фонсека, Font=Фонт, Fontana=Фонтана, Fontecilla=Фонтесилья, Forero=Фореро
  Fortuna=Фортуна, Fortúnez=Фортунес, Frade=Фраде, Francia=Франсия, Freire=Фрейре, Freitas=Фрейтас
  Frers=Фрерс, Frías=Фриас, Friedmann=Фридман, Froilaz=Фройлас, Frutos=Фрутос
  Fuenmayor=Фуэнмайор, Fuente=Фуэнте, Fuentes=Фуэнтес, Funes=Фунес, Gabaldón=Габальдон
  Gache=Гаш, Gadea=Гадеа, Gaggero=Гаджеро, Gagini=Гаджини, Gajardo=Гахардо, Galán=Галан
  Galarza=Галарса, Galeano=Галеано, Galecio=Галесио, Galíndez=Галиндес, Gallardo=Гальярдо
  Gallego=Гальего, Gallegos=Гальегос, Gallinal=Гальиналь, Gallo=Гальо, Galván=Гальван
  Gálvez=Гальвес, Galvis=Гальвис, Gamarra=Гамарра, Gamboa=Гамбоа, Gaminara=Гаминара, Gandía=Гандия
  Gaona=Гаона, Garavito=Гаравито, Garay=Гарай, Garcés=Гарсес, Garcete=Гарсете
  Garicoits=Гарикойц, Garland=Гарланд, Garmendia=Гармендия, Garnier=Гарнье
  Garrido=Гарридо, Garriga=Гаррига, Garza=Гарса, Garzón=Гарсон, Gautier=Готье
  Gaviria=Гавирия, Gaxiola=Гаксиола, Gaztañaga=Гастаньяга, Gelabert=Хелаберт
  Giberga=Хиберга, Gilbert=Гилберт, Gill=Гилл, Giménez=Хименес
  Gimeno=Химено, Giner=Хинер, Giorgi=Джорджи, Giot=Жио, Giraldo=Хиральдо, Giuffra=Джуффра
  Giuria=Джурия, Godoi=Годой, Godoy=Годой, Golmayo=Гольмайо, Gomensoro=Гоменсоро
  Gondra=Гондра, Gonell=Гонель, Gonzaga=Гонсага, Gonzales=Гонсалес, Gonzáles=Гонсалес
  González=Гонсалес, Gorostiaga=Горостиага, Gorostidi=Горостиди, Goyeneche=Гойенече
  Gramajo=Грамахо, Granadillo=Гранадильо, Granado=Гранадо, Granados=Гранадос
  Granda=Гранда, Grant=Грант, Graterol=Гратероль, Grau=Грау, Gray=Грей, Gross=Гросс
  Guadalajara=Гуадалахара, Gual=Гуаль, Guardia=Гуардия, Guasch=Гуаск, Güell=Гуэль
  Güemes=Гуэмес, Guerra=Герра, Guerrero=Герреро, Guevara=Гевара, Guggiari=Гуджари
  Guier=Гиер, Guilarte=Гиларте, Guillén=Гильен, Guinand=Гинан, Guiteras=Гитерас
  Guízar=Гисар, Gülich=Гюлих, Gutiérrez=Гутьеррес, Guzmán=Гусман, Haedo=Аэдо, Hahn=Хан
  Hamilton=Гамильтон, Harrison=Харрисон
  Hassler=Хасслер, Hechavarría=Эчаваррия, Henao=Энао, Henríquez=Энрикес
  Heredia=Эредия, Hermosa=Эрмоса, Hermosilla=Эрмосилья, Hernández=Эрнандес, Herrera=Эррера
  Herrera y Obes=Эррера-и-Обес, Herrero=Эрреро, Hertzog=Херцог, Hevia=Эвия
  Hidalgo=Идальго, Hine=Хайн, Hinojosa=Инохоса, Hochschild=Хохшильд
  Holguín=Ольгин, Holmberg=Хольмберг, Hostos=Остос, Hoyos=Ойос, Huamán=Уаман, Huerta=Уэрта
  Huidobro=Уидобро, Hurtado=Уртадо, Ibáñez=Ибаньес, Ibarra=Ибарра, Iberico=Иберико
  Icaza=Икаса, Idrobo=Идробо, Iglesias=Иглесиас, Imbert=Имберт, Infante=Инфанте
  Íñiguez=Иньигес, Inostroza=Иностроса, Insfran=Инсфран, Intriago=Интриаго
  Iragorry=Ирагорри, Irala=Ирала, Iriarte=Ириарте, Irigoyen=Иригойен, Irizarry=Ирисарри
  Irrazábal=Иррасабаль, Isaza=Исаса, Iturbe=Итурбе, Iturbide=Итурбиде, Izquierdo=Искиердо
  Izquieta=Искиета, Jahn=Ян, Jaimes=Хаймес, Jara=Хара, Jaramillo=Харамильо
  Jimenes=Хименес, Jiménez=Хименес, Johnson=Джонсон, Jones=Джонс
  Jordán=Хордан, Jovellanos=Ховельянос, Jover=Ховер
  Juarbe=Хуарбе, Juárez=Хуарес, Jude=Джуд, Jufré=Хуфре
  Justiniano=Хустиниано, Klassen=Классен, Knoop=Кнооп, Krämer=Кремер, Kreutzer=Крейцер
  Kriege=Криге, Kundt=Кундт, Labarthe=Лабарт, Laborde=Лаборде
  Lafone=Лафоне, Lago=Лаго, Lagos=Лагос, Lamas=Ламас, Lambert=Ламберт, Lamberti=Ламберти
  Landa=Ланда, Landestoy=Ландестой, Landívar=Ландивар, Lapido=Лапидо, Larco=Ларко
  Largacha=Ларгача, Larghero=Ларгеро, Larrabure=Ларрабуре, Larraín=Ларраин
  Larrañaga=Ларраньяга, Larrazábal=Ларрасабаль, Larrea=Ларреа, Larreta=Ларрета
  Lasso=Лассо, Latorre=Латорре, Lavalle=Лавалье, Lazcano=Ласкано, Lazo=Ласо
  Le Cappellain=Ле Каппелен, Leal=Леаль, Leaño=Леаньо, Lebrón=Леброн, Lecuna=Лекуна
  Lecuona=Лекуона, Ledesma=Ледесма, Ledgard=Ледгард, Leduc=Ледюк, Leguía=Легия
  Leguizamón=Легисамон, Lehmann=Леман, Leiva=Лейва, Lema=Лема, Lemos=Лемос
  Lepanto=Лепанто, Lepiani=Лепиани, Lerena=Лерена, Lessmann=Лессман, Letelier=Летельер
  Lévano=Левано, Leyva=Лейва, Lezcano=Лескано, Lillo=Лильо, Lima=Лима, Linares=Линарес
  Lira=Лира, Lissón=Лиссон, Lizano=Лисано, Llano=Льяно, Lleras=Льерас, Llona=Льона
  Llopis=Льопис, Llorens=Льоренс, Lloréns=Льоренс
  Llosa=Льоса, Lloyd=Ллойд, Lluberas=Льюберас, Loayza=Лоайса, Lobatón=Лобатон
  Lobo=Лобо, Lobos=Лобос, Loizaga=Лойсага, Lomascaba=Ломаскаба, Lombardi=Ломбарди
  Lombardo=Ломбардо, Lomuto=Ломуто, Londoño=Лондоньо, Loor=Лоор, López=Лопес, Lora=Лора
  Losada=Лосада, Lossada=Лоссада, Loudet=Луде, Lowry=Лоури, Loynaz=Лойнас, Loza=Лоса
  Lozano=Лосано, Lucero=Лусеро, Luciani=Лучиани, Lugo=Луго, Luisi=Луизи, Luque=Луке
  Luzuriaga=Лусуриага, Lynch=Линч, Lyra=Лира, Macedo=Маседо
  Maceo=Масео, Machado=Мачадо, Machaín=Мачаин, Machicado=Мачикадо, Machuca=Мачука
  Macías=Масиас, MacKinney=Маккинни, Madariaga=Мадариага, Madero=Мадеро
  Madrigal=Мадригаль, Maeso=Маэсо, Magaña=Маганья, Magariños=Магариньос, Maidana=Майдана
  Maiz=Маис, Maíz=Маис, Málaga=Малага, Maldonado=Мальдонадо, Mallorquín=Мальоркин
  Malo=Мало, Mamani=Мамани, Mancicidor=Мансисидор, Mangual=Мангуаль
  Manosalvas=Маносальвас, Manrique=Манрике, Mansilla=Мансилья, Manzano=Мансано
  Maradona=Марадона, Marcano=Маркано, Marí=Мари, Mariani=Мариани, Mariátegui=Мариатеги
  Marín=Марин, Márquez=Маркес, Marrero=Марреро, Marte=Марте
  Martínez=Мартинес, Marxuach=Маршуач, Marzana=Марсана, Mas=Мас, Mata=Мата, Matamoros=Матаморос
  Matarrita=Матаррита, Mateu=Матеу, Matheus=Матеус
  Matienzo=Матьенсо, Matos=Матос, Matte=Матте, Mattei=Маттеи, Matto=Матто
  Maturana=Матурана, Maura=Маура, Mauri=Маури, May=Мэй, Mayer=Майер, Mayo=Майо
  Maza=Маса, McDonald=Макдональд, Medina=Медина, Medrano=Медрано
  Mejía=Мехия, Mejías=Мехиас, Meléndez=Мелендес, Melero=Мелеро
  Melgar=Мельгар, Melgarejo=Мельгарехо, Mello=Мелло, Melo=Мело, Mena=Мена, Menacho=Меначо
  Méndez=Мендес, Mendieta=Мендиета, Mendilaharsu=Мендилаарсу, Mendoza=Мендоса, Mendy=Менди
  Menéndez=Менендес, Meneses=Менесес, Menocal=Менокаль, Mera=Мера, Mercado=Меркадо
  Merino=Мерино, Merlo=Мерло, Mesa=Меса, Mesén=Месен, Mestre=Местре, Meza=Меса
  Mezzera=Медзера, Michelena=Мичелена, Mier=Мьер, Mijares=Михарес, Milans=Миланс
  Milesi=Милези, Miller=Миллер, Mina=Мина, Minelli=Минелли, Mir=Мир, Mirabal=Мирабаль
  Miralles=Миральес, Miranda=Миранда, Mitre=Митре, Moctezuma=Моктесума, Moguel=Могель
  Mojica=Мохика, Molas=Молас, Moleiro=Молейро, Molero=Молеро, Molina=Молина
  Molinos=Молинос, Molins=Молинс, Möller=Мёллер, Monagas=Монагас, Monasterios=Монастериос
  Moncayo=Монкайо, Mondino=Мондино, Monegal=Монегаль, Monge=Монхе, Monges=Монхес
  Monje=Монхе, Monroig=Монрой, Montalvo=Монтальво, Montañez=Монтаньес, Montaño=Монтаньо
  Monte=Монте, Monteagudo=Монтеагудо, Montenegro=Монтенегро, Montero=Монтеро
  Montes=Монтес, Montesinos=Монтесинос, Monteverde=Монтеверде, Monti=Монти
  Montiel=Монтиэль, Montoya=Монтоя, Montt=Монт, Montúfar=Монтуфар, Moore=Мур, Mora=Мора
  Moraga=Морага, Morales=Моралес, Morán=Моран, Moratorio=Мораторио, Moreira=Морейра
  Morel=Морель, Moreno=Морено, Morillo=Морильо, Morínigo=Мориниго, Morla=Морла
  Moscoso=Москосо, Mosqueira=Москейра, Mosquera=Москера, Mosso=Моссо, Mota=Мота, Moya=Мойя
  Moyano=Мояно, Mujía=Мухия, Müller=Мюллер, Muñiz=Муньис, Muñoz=Муньос, Murillo=Мурильо
  Murua=Муруа, Mutis=Мутис, Nadal=Надаль, Naranjo=Наранхо, Nava=Нава, Navarrete=Наваррете
  Navarro=Наварро, Navas=Навас, Navia=Навия, Nazareno=Насарено, Nebel=Небель
  Necochea=Некочеа, Negrete=Негрете, Negrón=Негрон, Neyra=Нейра, Nieto=Ньето, Nin=Нин
  Noboa=Нобоа, Nogueira=Ногейра, Noguera=Ногера, Noriega=Норьега
  Nougués=Нугес, Novoa=Новоа, Nuñez=Нуньес, Núñez=Нуньес, O'Brien=О'Брайен
  O'Higgins=О'Хиггинс, O'Leary=О'Лири, O'Neill=О'Нил, O'Reilly=О'Рейли, Obando=Обандо
  Obes=Обес, Obligado=Облигадо, Oblitas=Облитас, Obregón=Обрегон, Oca=Ока, Ocampo=Окампо
  Ocampos=Окампос, Ocando=Окандо, Ocasio=Окасио, Ochoa=Очоа, Ogilvie=Огилви, Ojeda=Охеда
  Olaechea=Олаэчеа, Olalla=Олалья, Olano=Олано, Olazábal=Оласабаль, Oliva=Олива
  Olivares=Оливарес, Olivera=Оливера, Oller=Ольер, Olmedo=Ольмедо, Olvera=Ольвера, Ondarza=Ондарса
  Ordoñez=Ордоньес, Ordóñez=Ордоньес, Oreamuno=Ореамуно, Orellana=Орельяна, Oribe=Орибе
  Orihuela=Ориуэла, Ormazábal=Ормасабаль, Orozco=Ороско, Orrego=Оррего, Ortega=Ортега
  Ortiz=Ортис, Ortuño=Ортуньо, Osma=Осма, Ospina=Оспина, Osuna=Осуна, Otamendi=Отаменди
  Otero=Отеро, Ovalle=Овалье, Ovejero=Овехеро, Oviedo=Овьедо, Oxilia=Оксилия
  Oyarzún=Оярсун, Ozuna=Осуна, Pacheco=Пачеко, Padilla=Падилья, Padrón=Падрон, Páez=Паэс
  Pagador=Пагадор, Pagán=Паган, Paiva=Пайва, Palacio=Паласио, Palacios=Паласиос
  Palau=Палау, Palenque=Паленке, Palés=Палес, Pallarés=Пальярес, Palma=Пальма, Palmieri=Пальмьери
  Palomino=Паломино, Pando=Пандо, Paniagua=Паниагуа, Panizza=Паницца, Paoli=Паоли, Parada=Парада
  Pardi=Парди, Pardo=Пардо, Paredes=Паредес, París=Парис, Parodi=Пароди, Parra=Парра
  Pastor=Пастор, Patiño=Патиньо, Pedemonte=Педемонте
  Pedreira=Педрейра, Pedroso=Педросо, Pedroza=Педроса
  Peguero=Пегеро, Peláez=Пелаэс, Pellegrini=Пеллегрини, Pellín=Пельин, Peluffo=Пелуффо
  Peña=Пенья, Peñaherrera=Пеньяэррера, Peñaranda=Пеньяранда
  Peñarrieta=Пеньярриета, Penco=Пенко, Peoli=Пеоли, Peralta=Перальта, Perdomo=Пердомо
  Perea=Переа, Pereda=Переда, Peredo=Передо, Pereira=Перейра, Pereyra=Перейра, Pérez=Перес
  Perry=Перри, Peynado=Пейнадо, Peyrellade=Пейрельяде, Pezet=Песет, Pfannl=Пфаннль
  Phelps=Фелпс, Philippi=Филиппи, Pi=Пи, Piaggio=Пьяджо, Picado=Пикадо, Pichardo=Пичардо
  Pico=Пико, Piedrahíta=Пьедраита, Pimentel=Пиментель, Pina=Пина, Pineda=Пинеда
  Pinedo=Пинедо, Piñeiro=Пиньейро, Piñeyrúa=Пиньейруа, Pino=Пино, Pinto=Пинто
  Pintos=Пинтос, Pinzón=Пинсон, Piquet=Пике, Píriz=Пирис, Pittaluga=Питталуга, Piza=Писа
  Pizarro=Писарро, Pla=Пла, Planas=Планас, Plaza=Пласа, Poblete=Поблете, Podestá=Подеста
  Poirier=Пуарье, Polanco=Поланко, Polar=Полар, Pólit=Полит, Polo=Поло, Pombo=Помбо
  Pons=Понс, Porozo=Поросо, Porras=Поррас
  Porrata=Поррата, Porta=Порта, Portales=Порталес, Portela=Портела
  Portillo=Портильо, Portuondo=Портуондо, Posada=Посада, Posadas=Посадас
  Posnansky=Познанский, Posse=Поссе, Postigo=Постиго, Pou=Поу, Pozo=Посо, Prada=Прада
  Prado=Прадо, Prats=Пратс, Preciado=Пресиадо, Prieto=Прието, Proaño=Проаньо
  Prud'Homme=Прюдом, Pruneda=Прунеда, Puch=Пуч, Puello=Пуэльо, Puelma=Пуэльма
  Puente=Пуэнте, Puga=Пуга, Puig=Пуч, Pujol=Пужоль, Pulido=Пулидо, Pupo=Пупо
  Quesada=Кесада, Quevedo=Кеведо, Quezada=Кесада, Quijano=Кихано, Quiles=Килес
  Quiñones=Киньонес, Quiñónez=Киньонес, Quintana=Кинтана, Quintanilla=Кинтанилья
  Quintela=Кинтела, Quintero=Кинтеро, Quinteros=Кинтерос, Quiroga=Кирога, Quirós=Кирос
  Quiroz=Кирос, Quispe=Киспе, Racua=Ракуа, Ráez=Раэс, Raimúndez=Раймундес, Rama=Рама
  Ramírez=Рамирес, Ramos=Рамос, Rangel=Ранхель, Ravelo=Равело, Rawson=Роусон, Rayo=Райо
  Recabarren=Рекабаррен, Recalde=Рекальде, Redondo=Редондо, Regules=Регулес, Rendón=Рендон
  Rengifo=Ренхифо, Rentería=Рентерия, Requena=Рекена, Resquín=Рескин, Restrepo=Рестрепо
  Revoredo=Реворедо, Rey=Рей, Reynolds=Рейнольдс, Riart=Риарт, Ribadeneira=Рибаденейра
  Ribas=Рибас, Ribeiro=Рибейро, Ribera=Рибера, Ribeyro=Рибейро, Ricaldoni=Рикальдони
  Ricaurte=Рикаурте, Richter=Рихтер, Rico=Рико, Riera=Риера, Riesco=Риеско, Rijo=Рихо
  Rinaldi=Ринальди, Rincón=Ринкон, Río=Рио, Ríos=Риос, Riquelme=Рикельме, Risso=Риссо
  Riva=Рива, Rivadavia=Ривадавия, Rivadeneira=Риваденейра, Rivarola=Риварола, Rivas=Ривас
  Rivera=Ривера, Rivero=Риверо, Riveros=Риверос, Robles=Роблес, Roca=Рока, Rocha=Роча
  Rochet=Рочет, Rodas=Родас, Rodó=Родо, Rodríguez=Родригес, Roig=Роч
  Rojas=Рохас, Rojo=Рохо, Roldán=Рольдан, Rolón=Ролон, Romainville=Роменвиль
  Romano=Романо, Romero=Ромеро, Romo=Ромо, Roncal=Ронкаль, Rondón=Рондон, Ros=Рос
  Rosado=Росадо, Rosales=Росалес, Rosaly=Росали
  Rosas=Росас, Rosero=Росеро, Ross=Росс, Rosselló=Россельо
  Rossi=Росси, Rosso=Россо, Rovira=Ровира, Rubino=Рубино, Rubio=Рубио, Rueda=Руэда
  Ruffinelli=Руффинелли, Ruiz=Руис, Russo=Руссо, Saa=Саа, Saavedra=Сааведра, Sáenz=Саэнс
  Sáez=Саэс, Safadi=Сафади, Saguier=Сагьер, Sáinz=Сайнс, Sala=Сала, Salamanca=Саламанка
  Salas=Салас, Salaverry=Салаверри, Salazar=Саласар, Salcedo=Сальседо, Saldaña=Сальданья
  Sales=Салес, Salgado=Сальгадо, Salinas=Салинас, Salmon=Сальмон, Salvadores=Сальвадорес
  Salvatierra=Сальватьерра, Samanez=Саманес, Samaniego=Саманьего, Samper=Сампер
  Samudio=Самудио, San=Сан, Sanabria=Санабрия, Sánchez=Санчес, Sandoval=Сандоваль
  Sanfuentes=Санфуэнтес, Sanguily=Сангили, Sanguinetti=Сангвинетти, Sanhueza=Сануэса
  Sans=Санс, Santa=Санта, Santacruz=Сантакрус, Santamaría=Сантамария
  Santamarina=Сантамарина, Santana=Сантана, Santander=Сантандер, Santini=Сантини
  Santiváñez=Сантиваньес, Sanz=Санс, Saralegui=Саралеги, Sarasti=Сарасти, Saravia=Саравия
  Sarmiento=Сармьенто, Sastre=Састре, Scarone=Скароне, Schaerer=Шерер, Schmidt=Шмидт
  Scott=Скотт, Segarra=Сегарра, Segovia=Сеговия, Segura=Сегура, Semidei=Семидеи, Seminario=Семинарио
  Seoane=Сеоане, Sepúlveda=Сепульведа, Sequeira=Секейра, Serdán=Сердан, Serna=Серна
  Serra=Серра, Serrallés=Серральес, Serrano=Серрано, Severino=Северино, Sienra=Сьенра, Sierra=Сьерра
  Siles=Силес, Silva=Сильва, Silveira=Сильвейра, Silvera=Сильвера, Silverio=Сильверио
  Smester=Сместер, Smith=Смит, Sojo=Сохо, Solà=Сола, Solar=Солар, Solari=Солари
  Soldán=Сольдан, Solé=Соле, Soler=Солер, Solís=Солис, Sologuren=Сологурен, Soria=Сория
  Soriano=Сориано, Sosa=Соса, Soto=Сото, Sotomayor=Сотомайор, Spindler=Шпиндлер
  Stagg=Стагг, Stefanich=Стефанич, Suárez=Суарес, Sucre=Сукре, Sylvain=Сильвен
  Taboada=Табоада, Talavera=Талавера, Tamayo=Тамайо, Tapia=Тапия, Tavárez=Таварес, Taveras=Таверас
  Taylor=Тейлор, Techera=Течера, Tejada=Техада, Tejeda=Техеда, Tejera=Техера
  Téllez=Тельес, Tenorio=Тенорио, Terán=Теран, Terra=Терра, Terry=Терри
  Thompson=Томпсон, Tizol=Тисоль, Tobar=Тобар
  Tola=Тола, Toledo=Толедо, Topete=Топете, Torales=Торалес
  Torino=Торино, Toro=Торо, Torre=Торре, Torrealba=Торреальба, Torreblanca=Торребланка
  Torres=Торрес, Torrez=Торрес, Torrico=Торрико
  Torriente=Торриенте, Toste=Тосте, Tous=Тоус, Tovar=Товар, Travieso=Травьесо
  Trejos=Трехос, Tristán=Тристан, Troya=Троя, Trujillo=Трухильо, Tudela=Тудела
  Ugalde=Угальде, Ugarte=Угарте, Ugón=Угон, Uhrbach=Урбах, Ulloa=Ульоа, Umaña=Уманья
  Umpiérrez=Умпиеррес, Uraga=Урага, Urbieta=Урбиета, Urdaneta=Урданета
  Urdapilleta=Урдапильета, Ureña=Уренья, Ureta=Урета, Uriarte=Уриарте, Uribe=Урибе
  Uriburu=Урибуру, Urquia=Уркия, Urretavizcaya=Урретавиская, Urrutia=Уррутия
  Uzcátegui=Ускатеги, Vaca=Вака, Valderrama=Вальдеррама, Valdés=Вальдес, Valdez=Вальдес
  Valdivia=Вальдивия, Valencia=Валенсия, Valenzuela=Валенсуэла, Valerio=Валерио
  Valero=Валеро, Valle=Валье, Vallejo=Вальехо, Vallejos=Вальехос, Valls=Вальс
  Valverde=Вальверде, Vanegas=Ванегас, Varela=Варела, Vargas=Варгас, Varona=Варона
  Varzi=Варци, Vascónez=Васконес, Vásquez=Васкес, Vaz=Ваз, Vázquez=Васкес, Vega=Вега
  Vegas=Вегас, Veiga=Вейга, Veintimilla=Вейнтимилья, Veizaga=Вейсага, Velarde=Веларде
  Velasco=Веласко, Velásquez=Веласкес, Velazco=Веласко, Velázquez=Веласкес, Vélez=Велес
  Venegas=Венегас, Vergara=Вергара, Vernaza=Вернаса, Vial=Виаль, Viana=Виана
  Vicens=Висенс, Vicuña=Викунья, Vidales=Видалес
  Vidarte=Видарте, Viera=Вьера, Vigil=Вихиль, Vila=Вила
  Vílchez=Вильчес, Villa=Вилья, Villafañe=Вильяфанье, Villafuerte=Вильяфуэрте
  Villagarcía=Вильягарсия, Villagómez=Вильягомес, Villagra=Вильягра, Villalba=Вильяльба
  Villalobos=Вильялобос, Villamil=Вильямиль, Villamir=Вильямир, Villamizar=Вильямисар
  Villanueva=Вильянуэва, Villar=Вильяр, Villarán=Вильяран, Villarreal=Вильярреаль
  Villarroel=Вильярроэль, Villaseñor=Вильясеньор, Villazón=Вильясон, Villegas=Вильегас
  Vischer=Вишер, Viteri=Витери, Vivas=Вивас, Viveros=Виверос, Vives=Вивес
  Vizcaíno=Вискаино, Vizcarra=Вискарра, Vizcarrondo=Вискаррондо, Volio=Волио, Walker=Уокер
  Warnes=Варнес, Weil=Вайль, Wernicke=Вернике, White=Уайт, Wilches=Вильчес
  Wilde=Уайльд, Williams=Уильямс, Winther=Винтер, Wong=Вонг, Wright=Райт, Yáñez=Яньес
  Yegros=Йегрос, Yépez=Йепес, Yerovi=Йерови, Ynoa=Иноа, Ypenza=Ипенса, Yraola=Ираола
  Yrarrázaval=Ираррасаваль, Yrastorza=Ирасторса, Yrazuzta=Ирасуста, Yrigoyen=Иригойен
  Yujra=Юхра, Yztueta=Истуэта, Zabala=Сабала, Zaldívar=Сальдивар, Zaldumbide=Сальдумбиде
  Zambrana=Самбрана, Zambrano=Самбрано, Zamora=Самора, Zamudio=Самудио, Zapata=Сапата
  Zárate=Сарате, Zarza=Сарса, Zavala=Савала, Zayas=Саяс, Zeballos=Себальос
  Zegarra=Сегарра, Zeno=Сено, Zepeda=Сепеда, Zerda=Серда, Zertuche=Сертуче, Zevallos=Севальос
  Zimmermann=Циммерман, Zorrilla=Соррилья, Zuazua=Суасуа, Zubeldia=Субельдия
  Zuluaga=Сулуага, Zúñiga=Суньига, Zuriarrain=Суриаррайн
`);

/** Ацтекские и инкские имена: они встречаются только у своих народов. */
export const indigenous = dictionary(`
  Acamapichtli=Акамапичтли, Ahuitzotl=Ауисотль, Aquiauhtzin=Акиауцин
  Atotoztli=Атотостли, Axayacatl=Ашаякатль, Ayocuan=Айокуан
  Azcalxochitzin=Аскальшочицин, Cacamatzin=Какамацин
  Chalchiuhnenetzin=Чальчиуненецин, Chimalpahin=Чимальпаин, Chimalpopoca=Чимальпопока
  Citlalpopoca=Ситлальпопока, Coanacochtzin=Коанакочцин
  Cuacuauhpitzahuac=Куакуапицауак, Cuacuauhtzin=Куакуауцин, Cuateotl=Куатеотль
  Cuauhtemoc=Куаутемок, Cuitlahuac=Куитлауак, Ecatzin=Экацин
  Huacaltzintli=Уакальцинтли, Huanitzin=Уаницин, Huitzilihuitl=Уицилиуитль
  Ilancueitl=Иланкуэитль, Itzcoatl=Ицкоатль, Itzcuauhtzin=Ицкуауцин
  Ixtlilxochitl=Иштлильшочитль, Macuilxochitzin=Макуильшочицин, Malinalli=Малиналли
  Matlalxochitl=Матлальшочитль, Maxixcatzin=Машишкацин, Maxtla=Маштла
  Miahuaxihuitl=Миауашиуитль, Miyahuaxochtli=Мияуашочтли, Moquihuix=Мокиуиш
  Motecuhzoma=Мотекусома, Motelchiuh=Мотельчиу, Nezahualcoyotl=Несауалькойотль
  Nezahualpilli=Несауальпилли, Papantzin=Папанцин, Petlauhtzin=Петлауцин
  Quauhtlatoa=Куаутлатоа, Quiauhxochitl=Киаушочитль, Quinatzin=Кинацин
  Tecayehuatzin=Текайеуацин, Techotlalatzin=Течотлалацин, Tecuichpoch=Текуичпоч
  Tehuetzquiti=Теуэцкити, Temiloteuctli=Темилотеуктли, Temilotzin=Темилоцин
  Tetlepanquetzal=Тетлепанкецаль, Tezcatlan=Тескатлан, Miyahuatzin=Мияуацин
  Tezozomoc=Тесосомок, Tiacapantzin=Тиакапанцин, Tizoc=Тисок, Tlacaelel=Тлакаэлель
  Tlacahuepan=Тлакауэпан, Tlacateotl=Тлакатеотль, Tlacotzin=Тлакоцин
  Tlahuicole=Тлауиколе, Tlaltecatzin=Тлальтекацин
  Tlapalizquixochtzin=Тлапалискишочцин, Tlilpotonqui=Тлильпотонки
  Toteoci=Тотеоси, Totoquihuaztli=Тотокиуастли, Tzilacatzin=Цилакацин
  Xayacamachan=Шаякамачан, Xicotencatl=Шикотенкатль, Xihuitltemoc=Шиуитльтемок
  Xiloxochtzin=Шилошочцин, Xochicueyetl=Шочикуэйетль, Xochiquentzin=Шочикенцин

  Amaru=Амару, Tupac=Тупак, Anco=Анко, Allo=Альо, Apu=Апу, Mayta=Майта
  Asarpay=Асарпай, Asto=Асто, Huaraca=Уарака, Atahualpa=Атауальпа, Auqui=Ауки
  Toma=Тома, Cahuide=Кауиде, Capac=Капак, Huari=Уари, Yupanqui=Юпанки, Cari=Кари
  Chalcuchima=Чалкучима, Challco=Чалько, Chimpu=Чимпу, Ocllo=Окльо, Chuqui=Чуки
  Huipa=Уипа, Cura=Кура, Curi=Кури, Cusi=Куси, Rimay=Римай, Guacrapaucar=Гуакрапаукар
  Hanco=Анко, Huallu=Уалью, Huascar=Уаскар, Huayna=Уайна, Illa=Илья, Inca=Инка
  Roca=Рока, Urco=Урко, Ipa=Ипа, Huaco=Уако, Lloque=Льоке, Mama=Мама
  Anahuarque=Анауарке, Chiquia=Чикия, Cora=Кора, Micay=Микай, Runtu=Рунту
  Tancaray=Танкарай, Manco=Манко, Minchacaman=Минчакаман, Ninan=Нинан
  Cuyochi=Куйочи, Pachacuti=Пачакути, Paullu=Паулью, Quilaco=Килако, Quispe=Киспе
  Sisa=Сиса, Quizquiz=Кискис, Rahua=Рауа, Ruminahui=Руминьяуи, Sayri=Сайри
  Sinchi=Синчи, Titu=Титу, Atauchi=Атаучи, Tocto=Токто, Tomay=Томай
  Huallpa=Уальпа, Viracocha=Виракоча, Yahuar=Яуар, Huacac=Уакак, Zapana=Сапана
`);

/** Испании — как есть после «де», ацтекам и инкам — в родительном после «из». */
export const places = dictionary(`
  Pamplona=Памплона, Barcelona=Барселона, Castilla=Кастилья, Asturias=Астуриас
  León=Леон, Leon=Леон, Toledo=Толедо, Aragón=Арагон, Aragon=Арагон
  Ribagorza=Рибагорса, Zamora=Самора, Segovia=Сеговия, Álava=Алава, Atarés=Атарес
  Traba=Траба, Celanova=Селанова, Córdoba=Кордоба, Navarra=Наварра, Burgos=Бургос
  Carrion=Каррион, Haro=Аро, Lara=Лара

  Tenochtitlan=Теночтитлана, Texcoco=Тескоко, Tlacopan=Тлакопана
  Tlatelolco=Тлателолько, Azcapotzalco=Аскапоцалько, Culhuacan=Кулуакана
  Coyoacan=Койоакана, Xochimilco=Шочимилько, Chalco=Чалько
  Huexotzinco=Уэшоцинко, Tlaxcala=Тлашкалы, Cholula=Чолулы, Tepeaca=Тепеаки
  Ecatepec=Экатепека, Iztapalapa=Истапалапы, Coatlichan=Коатличана
  Huexotla=Уэшотлы, Otumba=Отумбы, Teotihuacan=Теотиуакана, Xaltocan=Шальтокана
  Cuauhtitlan=Куаутитлана, Tultitlan=Тультитлана, Tlalmanalco=Тлальманалько
  Amecameca=Амекамеки, Zumpango=Сумпанго, Mixquic=Мишкика, Tenayuca=Тенаюки
  Chiconauhtla=Чиконаутлы

  Cusco=Куско, Quito=Кито, Tumipampa=Тумипампы, Cajamarca=Кахамарки
  Huanuco=Уануко, Vilcashuaman=Вилькасуамана, Vilcabamba=Вилькабамбы
  Hatun Colla=Атун-Кольи, Chucuito=Чукуито, Pachacamac=Пачакамака, Chincha=Чинчи
  Chan Chan=Чан-Чана, Ollantaytambo=Ольянтайтамбо, Pisac=Писака, Huamanga=Уаманги
  Jauja=Хаухи, Tiwanaku=Тиуанако, Cochabamba=Кочабамбы, Charcas=Чаркаса
  Chachapoyas=Чачапояса, Tarma=Тармы, Lambayeque=Ламбайеке, Tumbes=Тумбеса
  Chinchaysuyu=Чинчайсуйю, Collasuyu=Кольясуйю, Antisuyu=Антисуйю
  Cuntisuyu=Кунтисуйю
`);

/** Титулы этого языка и те общие, которые здесь значат не то, что в других странах. */
export const titles = dictionary(`
  Sir=Дон, Lord=Сеньор, Lady=Сеньора, Dame=Донья, Madam=Сеньора

  Señor=Сеньор, Señora=Сеньора, Fray=Брат, Sor=Сестра, Obispo=Епископ, Beata=Богомолка
  Virrey=Вице-Король, Oidor=Судья, Corregidor=Коррехидор, Alcalde Mayor=Главный Алькальд
  Regidor=Советник/Советница, Alguacil=Пристав, Visitador=Ревизор, Capitán=Капитан
  Alférez=Знаменосец, Adelantado=Аделантадо, Encomendero=Землевладелец/Землевладелица
  Hacendado=Помещик/Помещица, Cacique=Касик, Licenciado=Лиценциат, Bachiller=Бакалавр
  Mayordomo=Управляющий, Mercader=Купец/Купчиха, Minero=Рудокоп, Platero=Ювелир
  Gaucho=Гаучо, Vaquero=Вакеро

  Tlatoani=Тлатоани, Huey Tlatoani=Великий Тлатоани, Cihuacoatl=Сиуакоатль
  Tecuhtli=Текутли, Cihuatecuhtli=Сиуатекутли, Pilli=Пилли, Cihuapilli=Сиуапилли
  Cuauhpilli=Воин-Орёл, Ocelopilli=Воин-Ягуар, Tequihua=Воин/Воительница
  Tlacochcalcatl=Хранитель Оружия/Хранительница Оружия
  Tlacateccatl=Военачальник/Военачальница, Tetiachcauh=Наставник/Наставница
  Calpixqui=Сборщик Податей/Сборщица Податей, Petlacalcatl=Казначей
  Pochtecatl=Купец/Купчиха, Tlamacazqui=Жрец/Жрица, Teopixqui=Жрец/Жрица
  Tlamatini=Мудрец, Tlacuilo=Писарь, Ticitl=Целитель/Целительница

  Sapa Inca=Великий Инка, Coya=Койя, Ñusta=Ньюста, Curaca=Курака
  Hatun Curaca=Великий Курака, Villac Umu=Верховный Жрец/Верховная Жрица
  Tarpuntay=Жрец/Жрица, Tucuyricuc=Наместник/Наместница, Apupanaca=Апупанака
  Quipucamayoc=Хранитель Кипу/Хранительница Кипу, Amauta=Амаута, Chasqui=Гонец
  Camayoc=Смотритель/Смотрительница, Mamacuna=Мамакона, Aclla=Дева Солнца
`);
