import { dictionary } from "./compose";

/**
 * Португальские имена, фамилии и места по-русски. Португалия и Бразилия читают
 * одно написание по-разному, и таких слов сотни, поэтому обе формы стоят рядом:
 * `Carlos=Карлуш|Карлос` — слева Португалия, справа Бразилия. Без черты слово
 * одно на всех.
 *
 * - `ão` — «ан», `lh` и `nh` — «ль» и «нь», `ch` и `x` — «ш», `o` на конце — «у»;
 * - имена других народов — на их языке: `Peter` — «Петер».
 */
export const given = dictionary(`
  Abel=Абел, Abigail=Абигейл, Abílio=Абилиу, Acácio=Акасиу, Adalberto=Адалберту, Adão=Адан
  Adelaide=Аделаида, Adélia=Аделия, Adelina=Аделина, Adelino=Аделину, Adolfo=Адолфу
  Adolpho=Адолфу, Adriana=Адриана, Adriano=Адриану, Afonso=Афонсу, Agostinha=Агоштинья
  Agostinho=Агоштинью|Агостинью, Aida=Аида, Aires=Айреш, Alan=Алан, Albano=Албану
  Albertina=Албертина, Albertino=Албертину, Alberto=Алберту, Albino=Албину
  Alcides=Алсидес, Alcino=Алсину, Alda=Алда, Aldair=Алдайр, Aleixo=Алейшу
  Alessandra=Алессандра, Alex=Алекс, Alexandra=Александра, Alexandre=Александре
  Alexis=Алексис, Alfred=Алфред, Alfredo=Алфреду, Alice=Алисе, Aline=Алине, Alípio=Алипиу
  Almiro=Алмиру, Alvaro=Алвару, Álvaro=Алвару, Alzira=Алзира, Amadeu=Амадеу, Amador=Амадор
  Amália=Амалия, Amanda=Аманда, Amândio=Амандиу, Amaro=Амару, Amélia=Амелия, Amélie=Амели
  Américo=Америку, Amilcar=Амилкар, Amílcar=Амилкар, Ana=Ана, Anabela=Анабела
  Anacleto=Анаклету, Anderson=Андерсон, Andre=Андре, André=Андре, Andrea=Андреа
  Andreia=Андрейя, Andressa=Андресса, Angela=Анжела, Ângela=Анжела, Angelina=Анжелина
  Angelo=Анжелу, Ângelo=Анжелу, Anibal=Анибал, Aníbal=Анибал, Aniceto=Анисету, Anita=Анита
  Anna=Анна, Anselmo=Анселму, Antão=Антан, Antero=Антеру, Anthony=Энтони, Antonia=Антония
  Antónia=Антония, Antônia=Антония, Antonieta=Антониета, Antonino=Антонину
  Antonio=Антониу, António=Антониу, Antônio=Антониу, Aristides=Аристидес, Arlindo=Арлинду
  Armand=Арман, Armanda=Арманда, Armando=Арманду, Arménio=Армениу, Armindo=Арминду
  Arnaldo=Арналду, Arsénio=Арсениу, Arthur=Артур, Artur=Артур, Arualdo=Аруалду
  Ascárico=Ашкарику, Assis=Ассиш|Ассис, Atão=Атан, August=Аугуст, Augusta=Аугушта
  Augusto=Аугушту|Аугусту, Aureliano=Аурелиану, Aurélio=Аурелиу, Aurora=Аурора
  Avelino=Авелину, Azevedo=Азеведу, Baltasar=Балтазар, Baptista=Баптишта|Баптиста
  Barbara=Барбара, Bárbara=Барбара, Bartolomeu=Бартоломеу, Basílio=Базилиу
  Beatriz=Беатриш|Беатрис, Belarmino=Белармину, Belchior=Белшиор, Belmiro=Белмиру
  Benedita=Бенедита, Benedito=Бенедиту, Benjamin=Бенжамин, Bento=Бенту
  Berengária=Беренгария, Bermudo=Бермуду, Bernarda=Бернарда, Bernardim=Бернардим
  Bernardina=Бернардина, Bernardino=Бернардину, Bernardo=Бернарду, Berta=Берта
  Bertha=Берта, Beto=Бету, Bianca=Бьянка, Bonifácio=Бонифасиу, Branca=Бранка
  Brás=Браш|Брас, Brianda=Брианда, Bruna=Бруна, Bruno=Бруну, Bryan=Брайан, Caetano=Каэтану
  Caio=Кайу, Camila=Камила, Camilo=Камилу, Cândida=Кандида, Candido=Кандиду
  Cândido=Кандиду, Carina=Карина, Carla=Карла, Carlos=Карлуш|Карлос, Carlota=Карлота
  Carmen=Кармен, Carmo=Карму, Carol=Карол, Carolina=Каролина, Caroline=Каролине
  Casimiro=Казимиру, Cassiano=Кассиану, Catarina=Катарина, Cátia=Катя, Cecilia=Сесилия
  Cecília=Сесилия, Cédrico=Седрику, Celeste=Селеште, Celestino=Селештину, Célia=Селия
  Celina=Селина, Celso=Селсу, César=Сезар, Cesário=Сезариу, Céu=Сеу, Charles=Чарлз
  Chico=Шику, Christian=Кристиан, Cidália=Сидалия, Cipriano=Сиприану, Clara=Клара
  Claudia=Клаудия, Cláudia=Клаудия, Cláudio=Клаудиу, Clemente=Клементе
  Conceição=Консейсан, Constança=Конштанса, Constantino=Конштантину, Consuelo=Консуэлу
  Cosme=Кожме, Costa=Кошта|Коста, Cristiana=Криштиана, Cristiane=Кристиане
  Cristiano=Криштиану|Кристиану, Cristina=Криштина|Кристина, Cristóvão=Криштован|Кристован
  Custódio=Куштодиу|Кустодиу, Dalila=Далила, Damiana=Дамиана, Damião=Дамиан, Dani=Дани
  Daniel=Даниэл, Daniela=Даниэла, Danilo=Данилу, Dany=Дани, Dario=Дариу, Davi=Дави
  David=Давид, Davide=Давиде, de Jesus=Де Жезуш, Débora=Дебора, Delfim=Делфим
  Delfina=Делфина, Denise=Денизе, Deolinda=Деолинда, Deus=Деус, Diamantino=Диамантину
  Diana=Диана, Diego=Диегу, Dimas=Димаш, Dina=Дина, Dinis=Диниш, Diniz=Диниш, Dino=Дину
  Diogo=Диогу, Dionísio=Дионизиу, Diva=Дива, Domingos=Домингуш|Домингос, Domitila=Домитила
  Dora=Дора, Dordia=Дордия, Dores=Дореш, Douglas=Дуглас, Duarte=Дуарте, Dulce=Дулсе
  Dylan=Дилан, Echega=Эшега, Edgar=Эдгар, Edgard=Эдгард, Edi=Эди, Edīte=Эдите, Edith=Эдит
  Edmundo=Эдмунду, Edna=Эдна, Edson=Эдсон, Eduarda=Эдуарда, Eduardo=Эдуарду, Egas=Эгаш
  Eliana=Элиана, Eliane=Элиане, Elias=Элиаш, Elisa=Элиза, Elisabete=Элизабете
  Elisabeth=Элизабет, Elísio=Элизиу, Elizabeth=Элизабет, Elodie=Элоди, Elsa=Эльза
  Elvira=Элвира, Elza=Эльза, Ema=Эма, Emanuel=Эмануэл, Emanuela=Эмануэла, Emídio=Эмидиу
  Emilia=Эмилия, Emília=Эмилия, Emiliano=Эмилиану, Emílio=Эмилиу, Engrácia=Энграсия
  Eric=Эрик, Érica=Эрика, Érika=Эрика, Ernesto=Эрнешту|Эрнесту, Esmeralda=Эжмералда
  Esperança=Эсперанса, Estácio=Эштасиу, Ester=Эштер, Estêvão=Эштеван|Эстеван
  Esther=Эштер|Эстер, Euclides=Эуклидес, Eufrosina=Эуфрозина, Eugénia=Эужения
  Eugênia=Эужения, Eugénio=Эужениу, Eugênio=Эужениу, Eulália=Эулалия, Eunice=Эунисе
  Eurico=Эурику, Eusébio=Эузебиу, Eva=Эва, Evaristo=Эваристу, Ezequiel=Эзекиэл
  Fabiana=Фабиана, Fabiano=Фабиану, Fabio=Фабиу, Fábio=Фабиу, Fabrício=Фабрисиу
  Fáfila=Фафила, Fatima=Фатима, Fátima=Фатима, Faustino=Фаустину, Fausto=Фаушту
  Feliciano=Фелисиану, Felicio=Фелисиу, Felipa=Фелипа, Felipe=Фелипе
  Felisberto=Фелисберту, Félix=Фелиш, Fernanda=Фернанда, Fernando=Фернанду, Fernão=Фернан
  Ferreira=Феррейра, Filipa=Филипа, Filipe=Филипе, Filomena=Филомена, Firmino=Фирмину
  Flávia=Флавия, Flávio=Флавиу, Florêncio=Флоренсиу, Fortunato=Фортунату, Francis=Франсис
  Francisca=Франсишка|Франсиска, Francisco=Франсишку|Франсиску, Franco=Франку, Fred=Фред
  Frédéric=Фредерик, Fredericksen=Фредериксен, Frederico=Фредерику, Frutuoso=Фрутуозу
  Fuas=Фуаш, Gabriel=Габриэл, Gabriela=Габриэла, Gael=Гаэл, Garcia=Гарсия
  Gaspar=Гашпар|Гаспар, Gastão=Гаштан|Гастан, Gentil=Жентил, Georgette=Жоржетта
  Georgina=Жеоржина, Geraldo=Жералду, Germano=Жерману, Gerson=Жерсон, Gertrudes=Жертрудеш
  Gervásio=Жервазиу, Gil=Жил, Gilberto=Жилберту, Gilson=Жилсон, Giovanna=Джованна
  Gisela=Жизела, Giuseppe=Джузеппе, Glória=Глория, Gomes=Гомеш|Гомес, Gonçalo=Гонсалу
  Gonzaga=Гонзага, Graça=Граса, Gregório=Грегориу, Gualberto=Гуалберту, Gualdim=Гуалдим
  Gui=Ги, Guida=Гида, Guilherme=Гильерме, Guiomar=Гиомар, Gustavo=Гуштаву|Густаву
  Hanna=Ханна, Heitor=Эйтор, Helder=Элдер, Hélder=Элдер, Helena=Элена, Hélio=Элиу
  Heloísa=Элоиза, Henrique=Энрике, Henriqueta=Энрикета, Henry=Генри, Herculano=Эркулану
  Hermann=Герман, Hermano=Эрману, Hermínio=Эрминиу, Hernâni=Эрнани, Hilário=Илариу
  Hilda=Илда, Hipólito=Иполиту, Honorato=Онорату, Honório=Онориу, Horácio=Орасиу
  Hortense=Ортанс, Hugo=Уго, Humberto=Умберту, Igor=Игор, Ilda=Илда, Ildefonso=Илдефонсу
  Inácio=Инасиу, Ines=Инеш, Inês=Инеш, Iolanda=Иоланда, Irene=Ирене, Iria=Ирия
  Irina=Ирина, Irineu=Иринеу, Iris=Ирис, Isaac=Изаак, Isabel=Изабел, Isabela=Изабела
  Isabella=Изабелла, Isaias=Изайяс, Isaura=Изаура, Isilda=Изилда, Ismael=Ижмаэл
  Israel=Исраэл, Iuri=Юри, Iva=Ива, Ivan=Иван, Ivo=Иву, Ivone=Ивоне, Jacinto=Жасинту
  Jaime=Жайме, Jamila=Жамила, Jani=Жани, Januário=Жануариу, Jaqueline=Жакелине
  Jennifer=Дженнифер, Jerónimo=Жерониму, Jerônimo=Жерониму, Jessica=Джессика
  Jéssica=Джессика, Jesuína=Жезуина, Jesus=Жезуш|Жезус, Jesús=Жезус, Joana=Жоана
  Joanna=Жоанна, Joao=Жуан, João=Жуан, Joaquim=Жуаким|Жоаким, Joaquina=Жуакина, Joe=Джо
  Joel=Жоэл, Joël=Жоэл, Johann=Йоханн, John=Джон, Jonathan=Джонатан, Jordan=Джордан
  Jorge=Жорже|Жоржи, Jose=Жозе, José=Жозе, Josefa=Жозефа, Josefina=Жозефина, Joseph=Жозеф
  Josephine=Жозефин, Josué=Жозуэ, Juan=Хуан, Julia=Жулия, Júlia=Жулия, Juliana=Жулиана
  Juliano=Жулиану, Julien=Жюльен, Julieta=Жулиета, Júlio=Жулиу, Justa=Жушта
  Justina=Жуштина, Justino=Жуштину, Karina=Карина, Kátia=Катя, Kelly=Келли, Kevin=Кевин
  Kévin=Кевин, Lara=Лара, Larissa=Лариса, Laura=Лаура, Laureano=Лауреану
  Laurinda=Лауринда, Lauro=Лауру, Leandro=Леандру, Leão=Леан, Leonardo=Леонарду
  Leonel=Леонел, Leonor=Леонор, Leopoldina=Леополдина, Leopoldo=Леополду, Letícia=Летисия
  Lia=Лия, Lídia=Лидия, Ligia=Лижия, Lilia=Лилия, Liliana=Лилиана, Lina=Лина, Linda=Линда
  Lino=Лину, Lívia=Ливия, Liz=Лис, Lopo=Лопу, Lourdes=Лурдеш|Лурдес, Lourença=Лоуренса
  Lourenço=Лоуренсу, Luana=Луана, Lucas=Лукаш|Лукас, Lúcia=Лусия, Luciana=Лусиана
  Luciano=Лусиану, Lucídio=Лусидиу, Lucília=Лусилия, Lucinda=Лусинда, Lúcio=Лусиу
  Luis=Луиш|Луис, Luís=Луиш|Луис, Luisa=Луиза, Luísa=Луиза, Luiz=Луиш|Луис, Luiza=Луиза
  Lurdes=Лурдеш, Luz=Луз, Luzia=Лузия, Madalena=Мадалена, Madragana=Мадрагана
  Mafalda=Мафалда, Maitê=Майте, Malvina=Малвина, Manoel=Маноэл, Manuel=Мануэл
  Manuela=Мануэла, Mara=Мара, Marcel=Марсел, Marcela=Марсела, Marcelino=Марселину
  Marcelo=Марселу, Márcia=Марсия, Márcio=Марсиу, Marco=Марку, Marcos=Маркуш|Маркос
  Margarida=Маргарида, Maria=Мария, María=Мария, Mariana=Мариана, Mariano=Мариану
  Marie=Мари, Marina=Марина, Mario=Мариу, Mário=Мариу, Marisa=Мариза, Marlene=Марлене
  Marta=Марта, Martim=Мартим, Martina=Мартина, Martinho=Мартинью, Marvin=Марвин, Mary=Мэри
  Mateus=Матеуш|Матеус, Matheus=Матеуш|Матеус, Mathias=Матиаш, Mathilde=Матилде
  Matias=Матиаш|Матиас, Matilde=Матилде, Maurício=Маурисиу, Mauro=Мауру, Melissa=Мелисса
  Mem=Мем, Mendo=Менду, Mercedes=Мерседеш, Mia=Мия, Micael=Микаэл, Micaela=Микаэла
  Michael=Майкл, Michelle=Мишель, Mickaël=Микаэл, Miguel=Мигел, Milton=Милтон
  Miriam=Мириам, Moisés=Моизеш, Monica=Моника, Mónica=Моника, Mônica=Моника, Monio=Мониу
  Mor=Мора, Mumadona=Мумадона, Narciso=Нарсизу, Natalia=Наталия, Natália=Наталия
  Nelly=Нелли, Nelo=Нелу, Nelson=Нелсон, Nélson=Нелсон, Nicolas=Николаш, Nicolau=Николау
  Nicole=Николь, Nilton=Нилтон, Noah=Ноа, Noemia=Ноэмия, Noémia=Ноэмия, Norberto=Норберту
  Norma=Норма, Nuno=Нуну, Octavio=Октавиу, Octávio=Октавиу, Odete=Одете, Odette=Одетт
  Ofélia=Офелия, Olga=Ольга, Olinda=Олинда, Oliver=Оливер, Olivério=Оливериу
  Olivia=Оливия, Olívia=Оливия, Olívio=Оливиу, Ondina=Ондина, Orlando=Орланду
  Oscar=Ошкар|Оскар, Óscar=Ошкар, Osvaldo=Ожвалду|Освалду, Otávio=Отавиу, Otto=Отто
  Paio=Пайу, Palmira=Палмира, Patricia=Патрисия, Patrícia=Патрисия, Patrício=Патрисиу
  Paul=Паул, Paula=Паула, Paulina=Паулина, Paulo=Паулу, Pedro=Педру, Pelágia=Пелажия
  Pepa=Пепа, Pero=Перу, Perpétua=Перпетуа, Peter=Петер, Petra=Петра, Pia=Пия, Pilar=Пилар
  Pio=Пиу, Plínio=Плиниу, Ponço=Понсу, Priscila=Присила, Prudencia=Пруденсия, Quim=Ким
  Rafael=Рафаэл, Rafaela=Рафаэла, Raimundo=Раймунду, Ramiro=Рамиру, Raquel=Ракел
  Raul=Раул, Raúl=Раул, Ravi=Рави, Regina=Режина, Reinaldo=Рейналду, Renan=Ренан
  Renata=Рената, Renato=Ренату, Rendufo=Рендуфу, Ricardo=Рикарду, Rita=Рита, Robert=Роберт
  Roberta=Роберта, Roberto=Роберту, Rodolfo=Родолфу, Rodrigo=Родригу, Roger=Рожер
  Rogério=Рожериу, Romário=Ромариу, Romeu=Ромеу, Romualdo=Ромуалду, Ronaldo=Роналду
  Rosa=Роза, Rosalina=Розалина, Rosana=Розана, Rosário=Розариу, Rosendo=Розенду
  Ruben=Рубен, Rubén=Рубен, Rúben=Рубен, Rubens=Рубенс, Rui=Руй, Rute=Руте, Ruth=Рут
  Ruy=Руй, Salomé=Саломе, Salvador=Салвадор, Samuel=Самуэл, Sancha=Санша, Sancho=Саншу
  Sandra=Сандра, Sandro=Сандру, Santiago=Сантиагу, Santos=Сантуш|Сантос, Sara=Сара
  Sarah=Сара, Saúl=Саул, Sebastião=Себаштиан|Себастиан, Senhorinha=Сеньоринья
  Serafim=Серафим, Sergio=Сержиу, Sérgio=Сержиу, Sesnando=Сежнанду, Severino=Северину
  Sidónio=Сидониу, Silvestre=Силвештре, Silvia=Силвия, Sílvia=Силвия, Silvino=Силвину
  Sílvio=Силвиу, Simão=Симан, Soeiro=Соэйру, Sofia=София, Sofía=София, Solange=Соланж
  Sonia=Соня, Sónia=Соня, Sônia=Соня, Sophia=София, Soraia=Сорайя, Stella=Стелла
  Stéphane=Стефан, Steven=Стивен, Sueiro=Суэйру, Susana=Сузана, Suzana=Сузана
  Tamara=Тамара, Tania=Таня, Tânia=Таня, Tatiana=Татьяна, Telma=Телма, Telmo=Телму
  Teodoro=Теодору, Teodósio=Теодозиу, Teófilo=Теофилу, Teotónio=Теотониу, Teresa=Тереза
  Tereza=Тереза, Thaís=Таис, Théo=Тео, Thiago=Тиагу, Tiago=Тиагу, Tito=Титу, Tomas=Томаш
  Tomás=Томаш|Томас, Tomaz=Томаш, Tomé=Томе, Toni=Тони, Tony=Тони, Tristão=Триштан|Тристан
  Ulisses=Улиссеш, Urbano=Урбану, Urraca=Уррака, Úrsula=Урсула, Valdemar=Валдемар
  Valdir=Валдир, Valentim=Валентим, Valentina=Валентина, Valéria=Валерия, Valter=Валтер
  Vamba=Вамба, Vanda=Ванда, Vanessa=Ванесса, Vania=Вания, Vânia=Вания, Vasco=Вашку
  Vera=Вера, Vergílio=Вержилиу, Veronica=Вероника, Vicência=Висенсия, Vicente=Висенте
  Victor=Виктор, Victoria=Виктория, Vímara=Вимара, Vinícius=Винисиус, Violante=Виоланте
  Violeta=Виолета, Virgilio=Виржилиу, Virgílio=Виржилиу, Virginia=Виржиния
  Virgínia=Виржиния, Vital=Витал, Vitalino=Виталину, Vitor=Витор, Vítor=Витор
  Vitória=Витория, Vitorino=Виторину, Viviane=Вивиане, Walter=Валтер, Wanda=Ванда
  Wellington=Веллингтон, Wilhelmine=Вильгельмина, William=Уильям, Wilson=Вилсон
  Xavier=Шавьер, Yannick=Янник, Yolanda=Иоланда, Youssef=Юсеф, Yvonne=Ивонн, Zé=Зе
  Zilda=Зилда, Zita=Зита
`);

/** Фамилии. Та, что пишется как такое же имя, берётся из `given`. */
export const surnames = dictionary(`
  Abbott=Эбботт, Abranches=Абраншес, Abrantes=Абрантеш, Abreu=Абреу, Aguiar=Агиар
  Aguilar=Агилар, Albuquerque=Албукерке, Alencar=Аленкар, Almada=Алмада, Almeida=Алмейда
  Alvarenga=Алваренга, Álvares=Алвареш|Алварес, Alves=Алвеш|Алвес, Amado=Амаду
  Amaral=Амарал, Amorim=Аморим, Andrade=Андраде, Andresen=Андресен, Anes=Анеш
  Antiqueira=Антикейра, Antunes=Антунеш, Aragão=Араган, Aranha=Аранья, Araripe=Арарипе
  Araújo=Араужу, Arriaga=Арриага, Ataíde=Атаиде, Ávila=Авила, Barata=Барата
  Barbosa=Барбоза, Barradas=Баррадаш, Barreto=Баррету, Barros=Барруш|Баррос
  Barroso=Баррозу, Basto=Башту, Bastos=Баштуш|Бастос, Batista=Батиста, Becker=Беккер
  Beckman=Бекман, Beirão=Бейран, Belo=Белу, Benevides=Беневидес, Bermudes=Бермудеш
  Bessa=Бесса, Bettencourt=Бетанкур, Bezerra=Безерра, Bittencourt=Битенкур, Blauw=Блау
  Boas=Боас, Bordalo=Бордалу, Borges=Боржеш|Боржес, Botelho=Ботелью, Braga=Брага
  Bragança=Браганса, Branco=Бранку, Brandão=Брандан, Brandt=Брандт, Bravo=Браву
  Brito=Бриту, Bruges=Бружеш, Bueno=Буэну, Bulcão=Булкан, Burlamaqui=Бурламаки
  Cabral=Кабрал, Cabreira=Кабрейра, Cabrita=Кабрита, Caldeira=Калдейра, Camacho=Камашу
  Câmara=Камара, Camargo=Камаргу, Campos=Кампуш|Кампос, Canabarro=Канабарру, Canto=Канту
  Cardoso=Кардозу, Carneiro=Карнейру, Carreira=Каррейра, Carvalho=Карвалью
  Castelo=Кастелу, Castilho=Каштилью, Castro=Каштру|Кастру, Cavaco=Каваку
  Cavalcante=Кавалканте, Cavalcanti=Кавалканти, Cerqueira=Серкейра, Chagas=Шагаш|Шагас
  Chamberlain=Чемберлен, Chaves=Шавеш|Шавес, Cid=Сид, Cidade=Сидаде, Clode=Клоде
  Coelho=Коэлью, Colaço=Коласу, Cordeiro=Кордейру, Corrêa=Корреа, Correia=Коррейя
  Corte=Корте, Coutinho=Коутинью, Couto=Коуту, Craveiro=Кравейру, Crespo=Крешпу
  Cruz=Круш|Крус, Cunha=Кунья, Da Ponte=Да Понте, Da Silva=Да Силва, Dantas=Дантас
  Delgado=Делгаду, Dias=Диаш|Диас, Domingues=Домингеш, Doux=Ду, Durão=Дуран, Dutra=Дутра
  Echigues=Эшигеш, Enes=Энеш, Esteves=Эштевеш, Fabritius=Фабрициус, Falcão=Фалкан
  Faria=Фария, Farias=Фариас, Farinha=Фаринья, Faro=Фару, Feitosa=Фейтоза
  Fernandes=Фернандеш|Фернандес, Ferrari=Феррари, Fialho=Фиалью, Figueiredo=Фигейреду
  Filho=Филью, Fleury=Флёри, Fonseca=Фонсека, Fontes=Фонтеш, Fortes=Фортеш, Fraga=Фрага
  França=Франса, Freire=Фрейре, Freitas=Фрейташ|Фрейтас, Frota=Фрота, Furtado=Фуртаду
  Gago=Гагу, Galhardo=Гальярду, Galvão=Галван, Gama=Гама, Gameiro=Гамейру, García=Гарсия
  Godinho=Годинью, Góis=Гойш, Gonçalves=Гонсалвеш|Гонсалвес, Gordilho=Гордилью, Gotha=Гота
  Gouveia=Гоувейя, Guedes=Гедеш|Гедес, Guerra=Герра, Guerreiro=Геррейру
  Guimarães=Гимарайнш|Гимарайнс, Gurgel=Гуржел, Gusmão=Гусман, Henriques=Энрикеш
  Holanda=Оланда, Homem=Омем, Horta=Орта, Jansen=Янсен, Jardim=Жардим, Júdice=Жудисе
  Júnior=Жуниор, Labatut=Лабатю, Lacerda=Ласерда, Lapa=Лапа, Leal=Леал, Lecor=Лекор
  Leitão=Лейтан, Leite=Лейте, Lemos=Лемуш|Лемос, Lima=Лима, Lins=Линс, Lisboa=Лижбоа
  Lobo=Лобу, Lopes=Лопеш|Лопес, Loureiro=Лоурейру, Lupi=Лупи, Macedo=Маседу
  Machado=Машаду, Maciel=Масиэл, Madeira=Мадейра, Madureira=Мадурейра
  Magalhães=Магальяйнш|Магальяйнс, Maia=Майя, Manso=Мансу, Maranhão=Мараньян
  Marinho=Маринью, Marmontel=Мармонтель, Marques=Маркеш|Маркес, Martins=Мартинш|Мартинс
  Mascarenhas=Машкареньяш|Маскареньяс, Matos=Матуш|Матос, Medeiros=Медейруш|Медейрос
  Medina=Медина, Mello=Меллу, Melo=Мелу, Mendes=Мендеш|Мендес, Mendonça=Мендонса
  Meneses=Менезеш, Menezes=Менезеш|Менезес, Mesquita=Мешкита, Miranda=Миранда, Moniz=Мониш
  Monjardim=Монжардим, Monteiro=Монтейру, Montenegro=Монтенегру, Montes=Монтес
  Moraes=Мораес, Morais=Морайш|Морайс, Moreira=Морейра, Morgado=Моргаду, Mota=Мота
  Motta=Мотта, Moura=Моура, Müller=Мюллер, Muniz=Мунис, Nascimento=Насименту
  Natividade=Нативидаде, Negreiros=Негрейрос, Neto=Нету, Neuparth=Нойпарт
  Neves=Невеш|Невес, Nobre=Нобре, Nóbrega=Нобрега, Nogueira=Ногейра, Noronha=Норонья
  Novais=Новайш, Nunes=Нунеш|Нунес, O'Neill=О'Нил, Oliveira=Оливейра, Ornelas=Орнелаш
  Pacca=Пакка, Pacheco=Пашеку, Pádua=Падуа, Pais=Пайш|Пайс, Paiva=Пайва, Palma=Палма
  Pamplona=Памплона, Pantoja=Пантожа, Paraupaba=Параупаба, Pardal=Пардал, Passos=Пассуш
  Pavao=Паван, Peixoto=Пейшоту, Pereira=Перейра, Peres=Переш, Pessoa=Пессоа
  Pestana=Пештана, Pimenta=Пимента, Pimentel=Пиментел, Pinheiro=Пиньейру, Pinho=Пинью
  Pinta=Пинта, Pinto=Пинту, Pires=Пиреш|Пирес, Pizarro=Пизарру, Portas=Порташ, Porto=Порту
  Portugal=Португал, Prado=Праду, Preto=Прету, Proença=Проэнса, Purificação=Пурификасан
  Quadros=Куадруш, Queiroz=Кейрош|Кейрос, Quina=Кина, Ramalho=Рамалью, Ramos=Рамуш|Рамос
  Rangel=Ранжел, Raposo=Рапозу, Ravasco=Раваску, Real=Реал, Rebelo=Ребелу, Rego=Регу
  Reis=Рейш|Рейс, Resende=Резенде, Rezende=Резенде, Ribas=Рибас, Ribeiro=Рибейру
  Riedel=Ридель, Rocha=Роша, Rodovalho=Родовалью, Rodrigues=Родригеш|Родригес, Romão=Роман
  Roque=Роке, Roseira=Розейра, Rossi=Росси, Roxo=Рошу, Sá=Са, Sales=Салес
  Salgueiro=Салгейру, Sampaio=Сампайу, Sanches=Саншеш, Santana=Сантана, Saraiva=Сарайва
  Sarmento=Сарменту, Schmidt=Шмидт, Schmitz=Шмиц, Seabra=Сеабра, Sena=Сена
  Sequeira=Секейра, Serra=Серра, Serrano=Серрану, Serrão=Серран, Silva=Силва
  Silveira=Силвейра, Simas=Симаш, Simões=Симойнш|Симойнс, Siqueira=Сикейра
  Soares=Соареш|Соарес, Sodré=Содре, Sousa=Соуза, Souto=Соуту, Souza=Соуза
  Tavares=Тавареш|Таварес, Teive=Тейве, Teixeira=Тейшейра, Teles=Телеш, Toledo=Толеду
  Torlades=Торладеш, Torres=Торреш|Торрес, Trindade=Триндаде, Valente=Валенте, Valle=Валле
  Varela=Варела, Vargas=Варгас, Vasconcelos=Вашконселуш|Васконселос, Vaz=Ваз, Veiga=Вейга
  Velho=Велью, Veloso=Велозу, Ventura=Вентура, Viana=Виана, Vianna=Вианна, Vidal=Видал
  Viegas=Виегаш, Vieira=Виейра, Vilar=Вилар, Vilhena=Вильена, Wagner=Вагнер
`);

/** Как есть после «де». */
export const places = dictionary(`
  Portugal=Португал, Braga=Брага, Baião=Байан, Ribadouro=Рибадору, Marnel=Марнел
  Sousa=Соуза, Basto=Башту, Soure=Соуре, Celanova=Селанова, Valadares=Валадареш
  Brito=Бриту, Soverosa=Совероза, Bragança=Браганса, Lisboa=Лижбоа
  Sequeira=Секейра, Azevedo=Азеведу, Meneses=Менезеш, Vasconcelos=Вашконселуш
  Oliveira=Оливейра, Castro=Каштру, Guilhade=Гильяде, Ataíde=Атаиде
  Calheiros=Кальейруш, Alvelos=Алвелуш, Soalhães=Соальяйнш
`);

/** Титулы этого языка и те общие, которые здесь значат не то, что в других странах. */
export const titles = dictionary(`
  Sir=Дон, Lord=Сеньор, Lady=Сеньора, Dame=Дона, Madam=Сеньора, Doña=Дона

  Dom=Дон, Dona=Дона, Senhor=Сеньор, Sinhá=Госпожа, Barão=Барон, Viúva=Вдова
  Frei=Брат, Sóror=Сестра, Madre=Матушка, Bispo=Епископ, Cônego=Каноник, Vigário=Викарий/Викарий
  Governador=Губернатор, Capitão-mor=Старший Капитан, Donatário=Владетель/Владетельница
  Desembargador=Верховный Судья, Ouvidor=Судья, Juiz=Судья, Provedor=Интендант
  Meirinho=Пристав, Almotacé=Смотритель Рынка/Смотрительница Рынка, Alferes=Знаменосец
  Bacharel=Бакалавр, Mestre=Мастер, Parteira=Повитуха, Fazendeiro=Плантатор
  Senhor de engenho=Хозяин Плантации/Хозяйка Плантации, Feitor=Надсмотрщик/Надсмотрщица
  Lavrador=Земледелец, Tropeiro=Погонщик/Погонщица, Almocreve=Погонщик/Погонщица
  Bandeirante=Бандейранте, Sertanista=Следопыт
`);
