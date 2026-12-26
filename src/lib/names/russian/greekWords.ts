import { dictionary } from "./compose";

/**
 * Греция, Кипр и Византия. У Византии имена и дома такие, как в русских книгах по
 * её истории: «Алексей Комнин», «Феодора», «Иоанн Кантакузин». Они слева от черты;
 * справа — новогреческое чтение: `Georgios=Георгий|Георгиос`.
 */
export const given = dictionary(`
  Adamantios=Адамантиос, Adonis=Адонис, Agostino=Агостино, Ahmed=Ахмед, Ahmet=Ахмет
  Aimilios=Эмилиос, Alekos=Алекос, Alexander=Александр, Alexandro=Алессандро
  Alexandros=Александр|Александрос, Alexios=Алексей, Alexis=Алексис, Alfred=Альфред
  Ali=Али, Amvrosios=Амвросиос, Anastas=Анастас, Anastasios=Анастасий|Анастасиос
  Andrea=Андреа, Andreas=Андрей|Андреас, Andronikos=Андроник, Andros=Андрос, Anestis=Анестис
  Angelo=Анджело, Angelos=Ангел|Ангелос, Angely=Ангели, Anthimos=Анфим, Anton=Антон
  Antonio=Антонио, Antonios=Антоний|Антониос, Antonis=Антонис, Apostolos=Апостолос
  Arethas=Арефа, Argyrios=Аргириос, Argyris=Аргирис, Aris=Арис, Aristidis=Аристидис
  Aristotelis=Аристотелис, Arsenios=Арсений, Arthur=Артур, Aryirios=Аргириос
  Atanas=Атанас, Athanasios=Афанасий|Атанасиос, Athos=Атос, Babis=Бабис, Bardas=Варда
  Barlaam=Варлаам, Basileios=Василий, Bessarion=Виссарион
  Charalampos=Харалампос, Charilaos=Харилаос, Charles=Чарльз, Christakis=Христакис
  Christodoulos=Христодулос, Christoforos=Христофорос
  Christophoros=Христофор, Christos=Христос, Cyrille=Сирил
  Damianos=Дамиан, Daniel=Даниэль, David=Давид, Demetrio=Деметрио
  Demetrios=Димитрий|Димитриос, Dimitar=Димитр, Dimitri=Димитри, Dimitrios=Димитриос
  Dimitris=Димитрис, Dimosthenis=Димостенис, Dine=Дине, Dinos=Динос
  Dionysios=Дионисий|Дионисиос, Domenico=Доменико, Doros=Дорос, Efstathios=Эфстатиос
  Efthimios=Эфтимиос, Efthimis=Эфтимис, Elias=Илия|Элиас, Emin=Эмин, Emmanouil=Эммануил
  Emmanuel=Эммануил, Epameinondas=Эпаминондас, Epiphanios=Епифаний
  Eratosthenis=Эратостенис, Eugenios=Евгений, Euphemios=Евфимий, Eustathios=Евстафий
  Eustratios=Евстратий, Euthymios=Евфимий, Eutychios=Евтихий, Evaggelis=Эвангелис
  Evagoras=Эвагорас, Evangelos=Эвангелос, Evgenios=Эвгениос, Fatin=Фатин
  Filippos=Филиппос, Fivos=Фивос, Foma=Фома, Fotis=Фотис, Fragiskos=Франгискос
  Francisco=Франсиско, Frixos=Фриксос, Gabriel=Гавриил
  Gennadios=Геннадий, George=Джордж, Georges=Жорж, Georgi=Георги
  Georgios=Георгий|Георгиос, Gerasimos=Герасимос, Germanos=Герман, Giannis=Яннис
  Giorgio=Джорджо, Giorgos=Йоргос, Giovanni=Джованни, Gregorios=Григорий
  Grigorios=Григориос, Haridemos=Харидемос, Haris=Харис, Hasan=Хасан, Herakleios=Ираклий
  Hristo=Христо, Hüseyin=Хусейн, Iakovos=Иаков|Иаковос, Ieronimos=Иеронимос
  Ignatios=Игнатий, Ilias=Илиас, Ioakeim=Иоаким, Ioannes=Иоанн, Ioannis=Иоаннис
  Ioánnis=Иоаннис, Ioseph=Иосиф, Iosif=Иосиф, Iraklis=Ираклис, Isaakios=Исаак
  Isidoros=Исидор, Ivan=Иван, Jacques=Жак, Jean=Жан, John=Джон, Joseph=Джозеф
  Kallinikos=Каллиник, Kallistos=Каллист, Kamil=Камиль
  Konstantinos=Константин|Константинос, Konstantios=Константий, Kosmas=Косма|Космас
  Kostas=Костас, Kostis=Костис, Kypros=Кипрос, Kyriakos=Кириак|Кирьякос
  Kyrillos=Кирилл|Кириллос, Lakis=Лакис, Lambros=Ламброс, Lazaros=Лазарь
  Lefteris=Лефтерис, Leon=Лев|Леон, Leontios=Леонтий|Леонтиос, Lisos=Лисос, Louis=Луис
  Loukas=Лука|Лукас, Mahmud=Махмуд, Makarios=Макарий|Макариос, Makis=Макис, Manolis=Манолис
  Manuel=Мануил, Marco=Марко, Marinos=Маринос, Marios=Мариос, Markos=Марк|Маркос
  Matthaios=Матфей, Maximos=Максим, Mehmet=Мехмет, Menelaos=Менелаос
  Methodios=Мефодий, Michael=Михаил|Михаэль, Michail=Михаил, Michalakis=Михалакис
  Michalis=Михалис, Michel=Мишель, Mikhail=Михаил, Miltiades=Мильтиадис, Mustafa=Мустафа
  Napoleon=Наполеон, Necmi=Неджми, Neilos=Нил, Neophitos=Неофитос
  Neophytos=Неофитос, Nicolas=Николас, Nikephoros=Никифор, Niketas=Никита
  Nikola=Никола, Nikolaos=Николай|Николаос, Nikólaos=Николаос, Nikolas=Николас
  Nikolay=Николай, Nikon=Никон, Nikos=Никос, Orestes=Орестес, Othon=Отон, Pampos=Пампос
  Panagiotis=Панайотис, Panagis=Панайис, Panicos=Паникос, Panos=Панос, Pantelis=Пантелис
  Paolo=Паоло, Parthenios=Партениос, Paschalis=Паскалис, Paul=Пауль, Paulos=Павел
  Pavel=Павел, Pavlos=Павлос, Periklis=Периклис, Petros=Пётр|Петрос, Philaretos=Филарет
  Philotheos=Филофей, Photios=Фотий, Pieris=Пиерис, Pietro=Пьетро, Platon=Платон
  Prodromos=Продромос, Raphael=Рафаэль, Renos=Ренос, Romanos=Роман
  Samuel=Самуэль, Savvas=Саввас, Sergios=Сергий, Sisinnios=Сисинний
  Sophocles=Софоклис, Sotirios=Сотириос, Sotiris=Сотирис, Spiros=Спирос
  Spyridon=Спиридон, Stamatios=Стаматиос, Stathis=Статис, Stavros=Ставрос, Stefan=Стефан
  Stefanos=Стефанос, Stelios=Стелиос, Stephanos=Стефан
  Stylianos=Стилиан|Стилианос, Şükrü=Шюкрю, Symeon=Симеон, Takis=Такис, Tasos=Тасос
  Thanasis=Танасис, Thanos=Танос, Themistoklis=Темистоклис, Theodoros=Феодор|Теодорос
  Theodosios=Феодосий, Theoharis=Теохарис, Theophanes=Феофан
  Theophilos=Феофил, Theophylaktos=Феофилакт, Thomas=Фома|Томас
  Tiberios=Тиверий, Timoleon=Тимолеон, Triantafyllos=Триантафиллос, Vangelis=Вангелис
  Vasil=Васил, Vasileios=Василиос, Vasilis=Василис, Vasos=Васос, Vassilios=Василиос
  Vincenzo=Винченцо, Yanaki=Янаки, Yannakis=Яннакис, Yannos=Яннос, Yiangos=Янгос
  Zacharias=Захария|Захариас, Zenon=Зенон

  Adriana=Адриана, Afroditi=Афродити, Agathe=Агафия, Agne=Агния
  Aikaterine=Екатерина, Aikaterini=Екатерини, Alexandra=Александра, Alexia=Алексия
  Aliki=Алики, Amalia=Амалия, Anastasia=Анастасия, Andri=Андри, Andria=Андрия
  Andriana=Андриана, Androula=Андрула, Angeliki=Ангелики, Angelina=Ангелина, Anna=Анна
  Anthousa=Анфуса, Antigoni=Антигони, Antonia=Антония, Artemis=Артемис, Aspasia=Аспасия
  Athanasia=Афанасия, Athena=Атена, Athina=Атина, Augoustina=Августина
  Barbara=Варвара, Charito=Харито, Christiana=Христиана, Christina=Христина
  Chrysoula=Хрисула, Chryssa=Хрисса, Cybele=Кибела, Daniella=Даниэлла, Daphne=Дафна
  Despina=Деспина, Diamantina=Диамантина, Dimitra=Димитра, Dina=Дина, Dora=Дора
  Edith=Эдит, Efi=Эфи, Efrosine=Эфросини, Eftyhia=Эфтихия, Eirene=Ирина
  Ekaterina=Екатерина, Eleftheria=Элефтерия, Elena=Елена, Eleni=Элени, Elina=Элина
  Elisabet=Элисабет, Elisavet=Элисавет, Eliza=Элиза, Elizabeth=Элизабет, Elli=Элли
  Ellie=Элли, Elpinike=Эльпиника, Elsi=Элси, Emilia=Эмилия, Emily=Эмили
  Epiphaneia=Епифания, Erato=Эрато, Esme=Эсме, Ester=Эстер, Eudokia=Евдокия
  Eudoxia=Евдоксия, Eugenia=Евгения, Eugenie=Эжени, Eugénie=Эжени, Euphrosyne=Евфросиния
  Eupraxia=Евпраксия, Eva=Эва, Evangelia=Эвангелия, Evangelina=Эвангелина
  Evanthia=Эвантия, Evgenia=Эвгения, Evi=Эви, Fani=Фани, Fausta=Фавста, Fikriye=Фикрие
  Filippa=Филиппа, Fotini=Фотини, Georgia=Георгия, Giota=Йота, Gogo=Гого, Grace=Грейс
  Gregoria=Григория, Hatice=Хатидже, Helen=Хелен, Helena=Елена, Helene=Элен, Ida=Ида
  Ifigenia=Ифигения, Ioanna=Иоанна, Irene=Ирена, Irini=Ирини, Isabella=Изабелла
  Jenny=Дженни, Joanna=Иоанна, Juana=Хуана, Juliana=Юлиана, Kalinikia=Калиникия
  Kalliopi=Каллиопи, Kalomaria=Каломария, Karolina=Каролина, Kassia=Кассия
  Katerina=Катерина, Kathinka=Катинка, Katia=Катя, Katina=Катина, Keti=Кети, Kira=Кира
  Kleoniki=Клеоники, Kleopatra=Клеопатра, Konstantia=Констанция
  Konstantina=Константина, Kyra=Кира, Kyriaki=Кирьяки, Lela=Лела, Lena=Лена, Lia=Лия
  Lila=Лила, Lili=Лили, Lily=Лили, Lina=Лина, Ludovica=Людовика, Lydia=Лидия
  Makbule=Макбуле, Mara=Мара, Margaret=Маргарет, Margarita=Маргарита, Marguerite=Маргерит
  Maria=Мария, Mariam=Мариам, Marianna=Марианна, Marie=Мари, Mariella=Мариэлла
  Marika=Марика, Marilena=Марилена, Marina=Марина, Marissa=Марисса, Mariya=Мария
  Maro=Маро, Maroula=Марула, Marta=Марта, Martha=Марта, Martina=Мартина, Mary=Мэри
  Mathilde=Матильда, Matilde=Матильда, Megalo=Мегало, Melissena=Мелиссина
  Natalia=Наталия, Natasa=Наташа, Nefeli=Нефели, Niki=Ники, Nikoleta=Николета, Nina=Нина
  Odette=Одетта, Olga=Ольга, Olivia=Оливия, Olympia=Олимпия, Panagiota=Панайота
  Paraskeve=Параскева, Paraskevi=Параскеви, Pelagia=Пелагия, Petra=Петра
  Poulcheria=Пульхерия, Prokopia=Прокопия, Regina=Регина, Rena=Рена, Rita=Рита
  Roula=Рула, Roza=Роза, Sabiha=Сабиха, Sara=Сара, Simonis=Симонида, Sofia=София
  Sofía=София, Sophia=София, Stefania=Стефания, Stella=Стелла, Stephanie=Стефани
  Stiliani=Стилиани, Tania=Таня, Tatiana=Татьяна, Teresa=Тереза, Thalia=Талия
  Thamar=Тамара, Thekla=Фёкла, Theodora=Феодора|Теодора, Theodosia=Феодосия
  Theodote=Феодота, Theoktiste=Феоктиста, Theophano=Феофано, Thomais=Фомаида
  Todorka=Тодорка, Valentina=Валентина, Vangeliya=Вангелия, Varvara=Варвара
  Vasiliki=Василики, Vaso=Васо, Vicky=Вики, Viktoria=Виктория, Virginia=Вирджиния
  Voula=Вула, Xenia=Ксения, Yelena=Елена, Yuliya=Юлия, Zampia=Дзампия, Zehra=Зехра
  Zlata=Злата, Zoe=Зоя|Зои, Zoë=Зои, Zoya=Зоя, Zübeyde=Зюбейде
`);

/** Женская форма новых греческих фамилий собирается, у византийских домов она своя. */
export const surnames = dictionary(`
  Achilleos=Ахиллеос, Adamou=Адаму, Afxentiou=Афксентиу, Agapiou=Агапиу
  Agapitos=Агапитос, Aivaliotis=Айвалиотис, Aker=Акер, Alexandropoulos=Александропулос
  Alexandrou=Александру, Alexiou=Алексиу, Alexopoulos=Алексопулос, Alivizatos=Аливизатос
  Aloneftis=Алонефтис, Anagnostopoulos=Анагностопулос, Anastasiadis=Анастасиадис
  Anastasiou=Анастасиу, Anastasopoulos=Анастасопулос, Andreadakis=Андреадакис
  Andreou=Андреу, Andreyev=Андреев/Андреева, Andrianopoulos=Андрианопулос
  Angelides=Ангелидис, Angelopoulos=Ангелопулос, Anninos=Аннинос
  Antonakopoulos=Антонакопулос, Antoniadis=Антониадис, Antoniou=Антониу
  Antonopoulos=Антонопулос, Apergis=Апергис, Apostolakis=Апостолакис
  Apostolidis=Апостолидис, Aradipiotes=Арадипиотис, Araouzos=Араузос
  Aravantinos=Аравантинос, Argyriadis=Аргириадис
  Aristotelous=Аристотелус, Artymatas=Артиматас, Asimakopoulos=Асимакопулос
  Aslanidis=Асланидис, Aspiotis=Аспиотис, Assiotis=Ассиотис, Athanasiadis=Атанасиадис
  Athanasopoulos=Атанасопулос, Avgerinos=Авгеринос, Avlonitis=Авлонитис, Aziz=Азиз
  Bey=Бей, Botsaris=Боцарис, Buchkov=Бучков/Бучкова, Çami=Чами, Carasso=Карассо
  Cariddi=Каридди, Charalambides=Хараламбидис, Charalambous=Хараламбус
  Charalampous=Хараламбус, Chasiotis=Хасиотис, Chatzigiannis=Хадзияннис
  Chatzinicolaou=Хадзиниколау, Chatzis=Хадзис, Chatzopoulos=Хадзопулос
  Chervenivanov=Червениванов/Червениванова, Chopov=Чопов/Чопова
  Christodoulidis=Христодулидис, Christodoulou=Христодулу, Christofi=Христофи
  Christofias=Христофиас, Christoforidis=Христофоридис, Christophides=Христофидис
  Christophorou=Христофору, Christopoulos=Христопулос, Christou=Христу
  Chrysanthou=Хрисанту, Chrysoloras=Хрисолорас, Chrysostomou=Хрисостому
  Cleanthous=Клеантус, Clerides=Клиридис, Constantin=Константин, Constantinou=Константину
  Costa=Коста, Damianidis=Дамианидис, Damianou=Дамиану, Daskalakis=Даскалакис
  Deligiannis=Делияннис, Demosthenous=Демостенус, Dervis=Дервис, Diamantis=Диамантис
  Diamantopoulos=Диамантопулос, Dimitrakopoulos=Димитракопулос, Dimitriadis=Димитриадис
  Dimitriou=Димитриу, Dimitrov=Димитров/Димитрова, Dimopoulos=Димопулос, Dimou=Диму
  Dino=Дино, Dragoumis=Драгумис, Drakos=Дракос, Drivas=Дривас
  Dumblakov=Думблаков/Думблакова, Economides=Икономидис, Efstathiou=Эфстатиу, Elia=Элиа
  Eliades=Элиадис, Emfietzis=Эмфиедзис, Erotokritou=Эротокриту, Esmer=Эсмер
  Evaggelides=Эвангелидис, Evangelatos=Эвангелатос, Evangelou=Эвангелу, Facontis=Факонтис
  Fantis=Фантис, Fieros=Фиерос, Filippides=Филиппидис, Florakis=Флоракис
  Flourentzou=Флуренцу, Foti=Фоти, Fotiadis=Фотиадис, Fotiou=Фотиу, Fotopoulos=Фотопулос
  Fragkos=Франгос, Fragkou=Франгу, Frangoudis=Франгудис, Gakis=Гакис
  Gavrielides=Гавриилидис, Gavriilidis=Гавриилидис, Georgadjis=Георгаджис
  Georgantas=Георгантас, Georgiades=Георгиадис, Georgiadis=Георгиадис, Georgiou=Георгиу
  Giannakopoulos=Яннакопулос, Giannopoulos=Яннопулос, Giannoulis=Яннулис
  Giotopoulos=Йотопулос, Gonatas=Гонатас, Goumas=Гумас, Grammatikopoulos=Грамматикопулос
  Grigoriadis=Григориадис, Grivas=Гривас, Hadjicaros=Хаджикарос
  Hadjigeorgiou=Хаджигеоргиу, Hadjioannou=Хаджииоанну, Haggigrigoriou=Хаджигригориу
  Haggipavlou=Хаджипавлу, Iakovides=Яковидис, Ierides=Иеридис, Iliev=Илиев/Илиева
  Ioannidis=Иоаннидис, Ioannou=Иоанну, Iordanidis=Йорданидис, Israel=Исраэль
  Ivanov=Иванов/Иванова, Kakoullis=Какуллис, Kalli=Калли, Kalogeropoulos=Калогеропулос
  Kalogiannis=Калояннис, Kambouroglou=Камбуроглу, Kampas=Кампас, Kanaris=Канарис
  Kanellopoulos=Канеллопулос, Kapsalis=Капсалис, Karabelas=Карабелас
  Karageorgiades=Карагеоргиадис, Karagiannis=Караяннис, Karakatsanis=Каракацанис
  Karanastasis=Каранастасис, Karas=Карас, Kareklas=Кареклас, Karoullas=Каруллас
  Karvelas=Карвелас, Katsaros=Кацарос, Katsounotos=Кацунотос, Katsourides=Кацуридис
  Kazakos=Казакос, Kazamias=Казамиас, Kefalas=Кефалас, Kehayias=Кехайяс
  Khadzhiev=Хаджиев/Хаджиева, Kittis=Киттис, Kokkinakis=Коккинакис, Kokkinos=Коккинос
  Konstantinidis=Константинидис, Konstantinou=Константину
  Konstantinov=Константинов/Константинова, Konstantopoulos=Константопулос
  Kontides=Контидис, Kontogouris=Контогурис, Kontopoulos=Контопулос, Kontos=Контос
  Kostopoulos=Костопулос, Kostoulas=Костулас, Kotzias=Кодзиас, Koufos=Куфос
  Koukouma=Кукума, Koulouris=Кулурис, Koundouros=Кундурос, Kourakis=Куракис, Kouros=Курос
  Kriezis=Криезис, Kritikos=Критикос, Kulukundis=Кулукундис, Kyprianou=Киприану
  Kyriacou=Кирьяку, Kyriakidis=Кирьякидис, Kyriakopoulos=Кирьякопулос, Kyriakou=Кирьяку
  Kyriazis=Кирьязис, Kyritsis=Кирицис, Kyrou=Киру, Ladas=Ладас, Lanitis=Ланитис
  Lazaridis=Лазаридис, Lazarou=Лазару, Lenas=Ленас, Leonidou=Леониду, Liasides=Лиасидис
  Litras=Литрас, Liveras=Ливерас, Logothetis=Логотетис, Loizides=Лоизидис, Loizou=Лоизу
  Lordos=Лордос, Louizou=Луизу, Louka=Лука, Madzharov=Маджаров/Маджарова
  Makrides=Макридис, Makridis=Макридис, Makris=Макрис, Maltezos=Мальтезос
  Marinakis=Маринакис, Maris=Марис, Markides=Маркидис, Markopoulos=Маркопулос
  Matsis=Мацис, Mavrides=Мавридис, Mavrogordato=Маврогордато, Mavrokordatos=Маврокордатос
  Mavromatis=Мавроматис, Mavromichalis=Мавромихалис, Mavronicolas=Маврониколас
  Mavropoulos=Мавропулос, Mavroyiannis=Маврояннис, Mavrozomes=Маврозом, Mavrozomissa=Маврозомисса
  Melas=Мелас, Mercouris=Меркурис
  Metaxas=Метаксас, Mexis=Мексис, Michaelides=Михаилидис, Michalopoulos=Михалопулос
  Mikellides=Микеллидис, Mina=Мина, Mindler=Миндлер, Mitropoulos=Митропулос
  Mitsopoulos=Мицопулос, Moushiouttas=Мушиуттас, Mouskos=Мускос, Mylonas=Милонас
  Mytaras=Митарас, Negris=Негрис, Neocleous=Неоклеус, Neophytou=Неофиту
  Nicolaides=Николаидис, Nicolaou=Николау, Nikolopoulos=Николопулос, Notaris=Нотарис
  Oikonomopoulos=Икономопулос, Oikonomou=Иконому, Orphanides=Орфанидис, Pallis=Паллис
  Panagidis=Панайидис, Panagiotopoulos=Панайотопулос, Panagopoulos=Панагопулос
  Panayi=Панайи, Panayiotou=Панайоту, Pangalos=Пангалос, Pantelides=Пантелидис
  Papachristodoulou=Папахристодулу, Papachristos=Папахристос, Papacostas=Папакостас
  Papadakis=Пападакис, Papadiamantopoulos=Пападиамантопулос, Papadimitriou=Пападимитриу
  Papadopoulos=Пападопулос, Papageorgiou=Папагеоргиу, Papahagi=Папахаджи
  Papaioannou=Папаиоанну, Papakonstantinou=Папаконстантину, Papandreou=Папандреу
  Papandréou=Папандреу, Papanikolaou=Папаниколау, Papathanasiou=Папатанасиу
  Papavasileiou=Папавасилиу, Papayiannis=Папаяннис, Papazoglou=Папазоглу
  Papoutsis=Папуцис, Pappas=Паппас, Patrikios=Патрикиос, Patsalides=Пацалидис
  Pavlidis=Павлидис, Pavlou=Павлу, Pelekanos=Пелеканос, Perdicaris=Пердикарис
  Persakis=Персакис, Petersen=Петерсен, Petkov=Петков/Петкова, Petridis=Петридис
  Petrou=Петру, Petrov=Петров/Петрова, Pierides=Пиеридис, Pissis=Писсис, Pittas=Питтас
  Pittokopitis=Питтокопитис, Pogonchev=Погончев/Погончева, Politis=Политис
  Polychronidis=Полихронидис, Popov=Попов/Попова, Potamitis=Потамитис
  Pourgourides=Пургуридис, Prokopiou=Прокопиу, Protopapas=Протопапас, Psillides=Псиллидис
  Ralli=Ралли, Rallis=Раллис, Rentzos=Ренцос, Rodosthenous=Родостенус, Rossos=Россос
  Rouphos=Руфос, Sakellariou=Сакеллариу, Salem=Салем, Salvagos=Сальвагос, Samaras=Самарас
  Santamas=Сантамас, Sarris=Саррис, Savva=Савва, Savvides=Саввидис, Severis=Северис
  Sfakianakis=Сфакианакис, Shiakalis=Шиакалис, Simítis=Симитис, Simopoulos=Симопулос
  Skarvelis=Скарвелис, Skouras=Скурас, Skourtis=Скуртис, Skylakakis=Скилакакис
  Solomides=Соломидис, Sophokleous=Софоклеус, Souroullas=Суруллас, Sozos=Созос
  Spanos=Спанос, Stamoulis=Стамулис, Stathatos=Стататос, Stathopoulos=Статопулос
  Stavrakis=Ставракис, Stavropoulos=Ставропулос, Stavrou=Ставру, Stefanou=Стефану
  Stephanopoulos=Стефанопулос, Stilianou=Стилиану, Stylianides=Стилианидис
  Stylianou=Стилиану, Symeonidis=Симеонидис, Themistocleous=Темистоклеус
  Theocharis=Теохарис, Theodoridis=Теодоридис, Theodoropoulos=Теодоропулос
  Theodorou=Теодору, Theodotou=Теодоту, Theodoulou=Теодулу, Theotokis=Теотокис
  Tornaritis=Торнаритис, Toumazis=Тумазис, Triantafyllidis=Триантафиллидис
  Triantafyllou=Триантафиллу, Trikoupis=Трикупис, Tsakalotos=Цакалотос, Vasileiou=Василиу
  Vassiliadis=Василиадис, Venizelos=Венизелос, Vlachos=Влахос, Votsis=Воцис
  Xanthopoulos=Ксантопулос, Xenofontos=Ксенофонтос, Xenos=Ксенос, Yiangou=Янгу
  Zachariades=Захариадис, Zachariou=Захариу, Zafiriou=Зафириу, Zaimīs=Заимис
  Zambas=Замбас, Zervos=Зервос, Ziogas=Зиогас, Zografos=Зографос

  Akropolites=Акрополит, Akropolitissa=Акрополитисса, Apokaukissa=Апокавкисса, Apokaukos=Апокавк
  Argyropoulina=Аргиропулина, Argyropoulos=Аргиропул|Аргиропулос, Argyros=Аргир|Аргирос
  Asanes=Асень, Asanina=Асанина, Botaneiates=Вотаниат, Botaneiatissa=Вотаниатисса
  Branaina=Вранена, Branas=Врана, Bryennios=Вриенний, Bryennissa=Вриенниса
  Choumnaina=Хумнена, Choumnos=Хумн, Dalassene=Далассина, Dalassenos=Далассин
  Diogenes=Диоген, Diogenissa=Диогенисса, Doukaina=Дукена, Doukas=Дука|Дукас
  Eudaimonoioannes=Евдемоноиоанн, Eudaimonoioannina=Евдемоноиоаннина, Gabalas=Гавала
  Gabraina=Гаврена, Gabras=Гавра, Kabasilas=Кавасила, Kamaterissa=Каматирисса
  Kamateros=Каматир, Kantakouzene=Кантакузина, Kantakouzenos=Кантакузин
  Komnene=Комнина, Komnenos=Комнин, Kontostephanos=Контостефан, Kourkouas=Куркуас
  Kourtikes=Куртикий, Krinites=Кринит, Lampakes=Лампак, Laskarina=Ласкарина
  Laskaris=Ласкарис, Lekapene=Лакапина, Lekapenos=Лакапин
  Makrembolites=Макремволит, Makrembolitissa=Макремволитисса, Maleina=Малеина
  Maleinos=Малеин, Maliasenos=Малиасин, Melissene=Мелиссина, Melissenos=Мелиссин
  Metochites=Метохит, Metochitissa=Метохитисса, Monomachos=Мономах, Mouzalon=Музалон
  Nostongonissa=Ностонгонисса, Notaras=Нотара, Palaiologina=Палеологиня
  Palaiologos=Палеолог, Petraliphas=Петралифа, Petraliphina=Петралифина
  Philanthropene=Филантропина, Philanthropenos=Филантропин, Phokaina=Фокена, Phokas=Фока
  Raoul=Рауль, Raoulaina=Раулена, Skleraina=Склирена, Skleros=Склир, Sphrantzes=Сфрандзи
  Strategopoulina=Стратигопулина, Strategopoulos=Стратигопул, Tarchaneiotes=Тарханиот
  Tarchaneiotissa=Тарханиотисса, Taronites=Таронит, Taronitissa=Таронитисса
  Tornikes=Торник, Tornikina=Торникина, Tornikios=Торникий, Vatatzes=Ватац
  Vatatzaina=Ватацена, Vatatzina=Ватацина
`);

export const places = dictionary("");

/** Византия: чины понятными словами, самые известные — по звучанию. */
export const titles = dictionary(`
  Archon=Архонт, Archontissa=Архонтисса, Augousta=Императрица, Basileus=Император
  Basilissa=Императрица, Chartoularios=Архивариус, Despoina=Госпожа, Despotes=Деспот
  Diakonissa=Дьяконисса, Domestikos=Полководец, Doukissa=Наместница, Doux=Наместник
  Droungarios=Флотоводец, Hegoumene=Игуменья, Hegoumenos=Игумен, Kaisar=Кесарь
  Kaisarissa=Кесарица, Kephale=Градоначальник, Kouropalates=Хранитель Дворца
  Logothetes=Канцлер, Magistros=Магистр, Mesazon=Первый Советник, Patrikia=Патрицианка
  Patrikios=Патриций, Protosebaste=Протосеваста, Protosebastos=Протосеваст
  Protospatharios=Старший Меченосец, Protospatharissa=Придворная Дама
  Protostrator=Главный Конюший, Protostratorissa=Придворная Дама
  Protovestiarios=Главный Казначей, Protovestiarissa=Старшая Фрейлина, Sebaste=Севаста
  Sebastokrator=Севастократор, Sebastokratorissa=Севастократорица, Sebastos=Севаст
  Spatharios=Меченосец, Strategissa=Наместница, Strategos=Стратиг
  Stratopedarches=Начальник Войска, Zoste=Фрейлина
`);
