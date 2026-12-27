import { dictionary } from "./compose";

/**
 * Английские и ирландские имена, фамилии и места по-русски.
 *
 * Правила передачи:
 *
 * - устоявшееся написание важнее побуквенного: Джон, Генри, Хью, Вашингтон;
 * - современные ирландские имена — по произношению: `Siobhán` — «Шивон»;
 * - древнеирландские и древнеанглийские — как в русских книгах по истории:
 *   `Conchobar` — «Конхобар», `Æthelstan` — «Этельстан»;
 * - имена других народов — как их зовут в этой стране: `Juan` в США «Хуан»;
 * - пара через косую черту — мужское и женское имя с одним написанием.
 */
export const given = dictionary(`
  Aaliyah=Алия, Aaron=Аарон, Abbie=Эбби, Abby=Эбби, Abel=Эйбел, Abigail=Эбигейл
  Abijah=Абайджа, Abner=Эбнер, Abraham=Абрахам, Abram=Абрам, Ada=Ада, Adah=Ада
  Adaline=Аделин, Adam=Адам, Addie=Эдди, Addison=Эддисон, Adelaide=Аделаида
  Adelbert=Адельберт, Adele=Адель, Adelia=Аделия, Adeline=Аделин, Adella=Аделла
  Adolf=Адольф, Adolph=Адольф, Adolphus=Адольфус, Adrian=Эдриан, Adriana=Адриана
  Adrienne=Эдриенн, Aengus=Энгус, Agatha=Агата, Agnes=Агнес, Aidan=Эйдан
  Aideen=Эйдин, Aiden=Эйден, Ailbhe=Алва, Aileen=Эйлин, Ailis=Эйлиш, Ailish=Эйлиш
  Aimee=Эми, Aine=Анья, Aisling=Эшлинг, Aislinn=Эшлинн, Al=Эл, Alan=Алан
  Alana=Алана, Alanna=Аланна, Alannah=Аланна, Alanson=Алансон, Alasdair=Аласдер
  Alastair=Алистер, Albert=Альберт, Alberta=Альберта, Alden=Олден, Alec=Алек
  Alejandro=Алехандро, Aleksandr=Александр, Alex=Алекс, Alexa=Алекса
  Alexander=Александр, Alexandra=Александра, Alexandria=Александрия, Alexis=Алексис
  Alf=Альф, Alfie=Алфи, Alfred=Альфред, Algernon=Алджернон, Ali=Али, Alice=Элис
  Alicia=Алисия, Alida=Алида, Aline=Алин, Alisha=Алиша, Alison=Элисон
  Alistair=Алистер, Allan=Аллан, Allen=Аллен, Allie=Элли, Allison=Эллисон
  Ally=Элли, Alma=Альма, Almeda=Алмида, Almira=Альмира, Alonzo=Алонзо
  Aloysius=Алоизиус, Alpheus=Алфеус, Alphonsus=Альфонсус, Alton=Олтон, Alvin=Элвин
  Alyssa=Алисса, Amanda=Аманда, Amasa=Амаса, Amber=Эмбер, Ambrose=Эмброуз
  Amelia=Амелия, Amir=Амир, Amos=Эймос, Amy=Эми, Ana=Ана, Anastasia=Анастасия
  Anderson=Андерсон, Andre=Андре, Andrea=Андреа, Andrew=Эндрю, Andy=Энди
  Angel=Энджел, Angela=Анджела, Angelica=Анджелика, Angelina=Анджелина
  Angeline=Анджелин, Angelo=Анджело, Angie=Энджи, Angus=Ангус, Anita=Анита
  Ann=Энн, Anna=Анна, Annabel=Аннабель, Anne=Энн, Anne-Marie=Энн-Мари
  Annette=Аннетт, Annie=Энни, Anson=Энсон, Anthony=Энтони, Antoine=Антуан
  Antoinette=Антуанетта, Anton=Антон, Antonia=Антония, Antonio=Антонио
  Antony=Энтони, Aodh=Аэд, Aoibheann=Ивин, Aoife=Ифа, Aonghus=Энгус, April=Эйприл
  Arabella=Арабелла, Archibald=Арчибальд, Archie=Арчи, Aria=Ария, Ariana=Ариана
  Arianna=Арианна, Ariel=Ариэль, Arlene=Арлин, Arnold=Арнольд, Art=Арт
  Arthur=Артур, Asa=Эйса, Asenath=Асенат, Ashleigh=Эшли, Ashley=Эшли
  Ashling=Эшлинг, Aubrey=Обри, Audrey=Одри, August=Август, Augusta=Августа
  Augustine=Огастин, Augustus=Огастес, Aurelia=Аурелия, Austin=Остин, Autumn=Отем
  Ava=Ава, Avery=Эйвери, Avril=Аврил
  Bailey=Бейли, Bairbre=Барбре, Barbara=Барбара, Barnaby=Барнаби, Barney=Барни
  Barrie=Барри, Barry=Барри, Bartholomew=Бартоломью, Basil=Бэзил
  Bathsheba=Батшеба, Beatrice=Беатрис, Beau=Бо, Becky=Бекки, Belinda=Белинда
  Bell=Белл, Bella=Белла, Belle=Белль, Ben=Бен, Benedict=Бенедикт
  Benjamin=Бенджамин, Benny=Бенни, Bernadette=Бернадетт, Bernard=Бернард
  Bernice=Бернис, Bernie=Берни, Bert=Берт, Berta=Берта, Bertha=Берта, Bertie=Берти
  Bertram=Бертрам, Beryl=Берил, Bess=Бесс, Bessie=Бесси, Beth=Бет, Bethan=Бетан
  Bethany=Бетани, Bethiah=Бетайя, Betsey=Бетси, Betsy=Бетси, Bette=Бетт
  Betty=Бетти, Beulah=Бьюла, Beverly=Беверли, Bianca=Бьянка, Biddy=Бидди
  Bill=Билл, Billie=Билли, Billy=Билли, Blake=Блейк, Blanche=Бланш, Bob=Боб
  Bobby=Бобби, Bonnie=Бонни, Boris=Борис, Boyd=Бойд, Brad=Брэд, Bradley=Брэдли
  Brady=Брейди, Brandi=Брэнди, Brandon=Брэндон, Brayden=Брейден, Breandán=Брендан
  Breda=Брида, Brenda=Бренда, Brendan=Брендан, Brent=Брент, Brett=Бретт
  Brian=Брайан, Briana=Брианна, Brianna=Брианна, Bridget=Бриджет, Bridie=Брайди
  Brigid=Бриджид, Brittany=Бриттани, Brittney=Бриттни, Brock=Брок, Brooke=Брук
  Brooklyn=Бруклин, Bruce=Брюс, Bryan=Брайан, Bryant=Брайант
  Bryce=Брайс, Bríd=Брид, Buck=Бак, Bud=Бад, Buddy=Бадди, Burton=Бёртон, Butch=Бутч
  Byron=Байрон
  Caitlin=Кейтлин, Caitriona=Катриона, Caitríona=Катриона, Calbhach=Калвах
  Caleb=Калеб, Callum=Каллум, Calum=Калум, Calvagh=Калвах, Calvin=Кэлвин, Cam=Кэм
  Cameron=Кэмерон, Camila=Камила, Camilla=Камилла, Camille=Камилла
  Candace=Кэндис, Candice=Кэндис, Caoimhe=Кива, Caoimhín=Кивин, Cara=Кара
  Carl=Карл, Carla=Карла, Carlos=Карлос, Carlotta=Карлотта, Carlton=Карлтон
  Carly=Карли, Carmel=Кармел, Carmen=Кармен, Carol=Кэрол, Carole=Кэрол
  Carolina=Каролина, Caroline=Кэролайн, Carolyn=Кэролин, Carrie=Кэрри
  Carroll=Кэрролл, Carson=Карсон, Carter=Картер, Casey=Кейси, Cassandra=Кассандра
  Cassidy=Кэссиди, Cassie=Кэсси, Cathal=Кахал, Catharine=Кэтрин
  Catherina=Катерина, Catherine=Кэтрин, Cathy=Кэти, Catriona=Катриона
  Cearbhall=Кервал, Cecelia=Сесилия, Cecil=Сесил, Cecilia=Сесилия, Cecily=Сесили
  Cedric=Седрик, Celeste=Селеста, Celia=Селия, Celine=Селин, Chad=Чад
  Charity=Чарити, Charlene=Шарлин, Charles=Чарльз, Charlie=Чарли
  Charlotte=Шарлотта, Chase=Чейз, Chauncey=Чонси, Chelsea=Челси, Cheryl=Шерил
  Chester=Честер, Chet=Чет, Chip=Чип, Chloe=Хлоя, Chris=Крис, Christian=Кристиан
  Christiana=Кристиана, Christina=Кристина, Christine=Кристин
  Christopher=Кристофер, Christy=Кристи, Chuck=Чак, Cian=Киан, Ciara=Кира
  Ciaran=Киран, Ciarán=Киран, Cillian=Киллиан, Cindy=Синди, Claire=Клэр
  Clara=Клара, Clare=Клэр, Clarence=Кларенс, Clarissa=Кларисса, Clark=Кларк
  Claude=Клод, Claudia=Клаудия, Clay=Клей, Clayton=Клейтон, Clement=Клемент
  Cliff=Клифф, Clifford=Клиффорд, Clifton=Клифтон, Clint=Клинт, Clinton=Клинтон
  Clive=Клайв, Clodagh=Клода, Clyde=Клайд, Clíodhna=Клиона, Cobhlair=Ковлар
  Cody=Коди, Cole=Коул, Colette=Колетт, Colin=Колин, Colleen=Коллин, Collin=Коллин
  Colm=Колм, Colman=Колман, Colum=Колум, Con=Кон, Conal=Конал, Conan=Конан
  Connie=Конни, Connor=Коннор, Conor=Конор, Conrad=Конрад, Constance=Констанс
  Constantia=Констанция, Consuelo=Консуэло, Cooper=Купер, Cora=Кора
  Cordelia=Корделия, Corey=Кори, Corinne=Коринн, Cormac=Кормак, Cornelia=Корнелия
  Cornelius=Корнелиус, Cory=Кори, Courtney=Кортни, Craig=Крейг, Crawford=Кроуфорд
  Cristina=Кристина, Crystal=Кристал, Curt=Курт, Curtis=Кёртис, Cynthia=Синтия
  Cyril=Сирил, Cyrus=Сайрус, Cáit=Кайт
  Daire=Дара, Daisy=Дейзи, Dale=Дейл, Dallas=Даллас, Damian=Дэмиан, Damien=Дэмиен
  Damon=Деймон, Dan=Дэн, Dana=Дейна, Dane=Дейн, Daniel=Дэниел, Daniela=Даниэла
  Danielle=Даниэль, Danny=Дэнни, Dante=Данте, Daphne=Дафна, Dara=Дара
  Darach=Дарах, Darina=Дарина, Darius=Дариус, Darlene=Дарлин, Darnell=Дарнелл
  Darragh=Дарра, Darrell=Даррелл, Darren=Даррен, Darryl=Дэррил, Daryl=Дэрил
  Dave=Дейв, David=Дэвид, Dawn=Дон, Dean=Дин, Deanna=Дианна, Dearbhla=Дервла
  Deb=Деб, Debbie=Дебби, Deborah=Дебора, Debra=Дебра, Declan=Деклан, Dee=Ди
  Deirdre=Дейрдре, Delbert=Делберт, Delia=Делия, Della=Делла, Demetrius=Деметриус
  Denis=Денис, Denise=Дениз, Dennis=Деннис, Derek=Дерек, Dermot=Дермот
  Derrick=Деррик, Des=Дес, Desiree=Дезире, Desmond=Десмонд, Dessie=Десси
  Destiny=Дестини, Devin=Девин, Devon=Девон, Dewey=Дьюи, Dexter=Декстер
  Diana=Диана, Diane=Дайан, Dianne=Дайанн, Diarmait=Диармайт, Diarmuid=Дирмид
  Dick=Дик, Diego=Диего, Dixie=Дикси, Doc=Док, Doireann=Дирин, Dolly=Долли
  Dolores=Долорес, Domhnall=Донал, Dominic=Доминик, Dominick=Доминик
  Dominique=Доминик, Don=Дон, Donal=Донал, Donald=Дональд, Donalda=Дональда
  Donie=Дони, Donna=Донна, Donnacha=Донаха, Donnchadh=Донаха, Donovan=Донован
  Dora=Дора, Dorcas=Доркас, Doreen=Дорин, Doris=Дорис, Dorothea=Доротея
  Dorothy=Дороти, Doug=Даг, Douglas=Дуглас, Drew=Дрю, Duane=Дуэйн, Dudley=Дадли
  Duncan=Дункан, Dustin=Дастин, Dwayne=Дуэйн, Dwight=Дуайт, Dylan=Дилан
  Dáibhí=Дайви, Dónal=Донал, Dónall=Донал
  Eamon=Эймон, Eamonn=Эймон, Earl=Эрл, Earle=Эрл, Eben=Эбен, Ebenezer=Эбенезер
  Ed=Эд, Eddie=Эдди, Edel=Идел, Edgar=Эдгар, Edith=Эдит, Edmond=Эдмонд
  Edmund=Эдмунд, Edna=Эдна, Edward=Эдвард, Edwin=Эдвин, Edwina=Эдвина, Effie=Эффи
  Egidia=Эгидия, Eibhlín=Эвлин, Eileen=Айлин, Eimear=Имер, Eithne=Этна
  Elaine=Элейн, Elbert=Элберт, Elbridge=Элбридж, Eleanor=Элеонора, Electa=Электа
  Elena=Елена, Eli=Илай, Elias=Элайас, Elijah=Элайджа, Elinor=Элинор
  Eliphalet=Элифалет, Elisabeth=Элизабет, Elise=Элиза, Elisha=Элиша, Eliza=Элайза
  Elizabeth=Элизабет, Ella=Элла, Elle=Эль, Ellen=Эллен, Ellie=Элли, Elliot=Эллиот
  Elliott=Эллиотт, Ellis=Эллис, Ellsworth=Элсуорт, Elmer=Элмер, Elmina=Элмина
  Eloise=Элоиза, Elsa=Эльза, Elsie=Элси, Elvira=Эльвира, Emanuel=Эмануэль
  Emeline=Эмелин, Emer=Эмер, Emerson=Эмерсон, Emery=Эмери, Emil=Эмиль
  Emilie=Эмили, Emily=Эмили, Emma=Эмма, Emmanuel=Эммануэль, Emmet=Эммет
  Emmett=Эммет, Emory=Эмори, Enda=Энда, Enid=Энид, Enoch=Енох, Enya=Энья
  Eoghan=Оуэн, Eoin=Оуэн, Ephraim=Эфраим, Erastus=Эрастус, Eric=Эрик, Erica=Эрика
  Erik=Эрик, Erika=Эрика, Erin=Эрин, Ernest=Эрнест, Ernestine=Эрнестина
  Ernie=Эрни, Ernst=Эрнст, Erwin=Эрвин, Estella=Эстелла, Estelle=Эстель
  Esther=Эстер, Ethan=Итан, Ethel=Этель, Ethna=Этна, Etta=Этта, Euan=Юэн
  Eugene=Юджин, Eugenia=Юджиния, Eugenie=Юджини, Eunice=Юнис, Euphemia=Юфимия
  Eva=Ева, Evan=Эван, Evangeline=Эванджелина, Eve=Ева, Evelyn=Эвелин
  Everett=Эверетт, Evie=Иви, Ewan=Юэн, Ezekiel=Иезекииль, Ezra=Эзра
  Faith=Фейт, Fannie=Фанни, Fanny=Фанни, Fay=Фэй, Faye=Фэй, Fearghal=Фергал
  Felicia=Фелиция, Felicity=Фелисити, Felix=Феликс, Ferdinand=Фердинанд
  Fergal=Фергал, Fergus=Фергус, Fern=Ферн, Fernando=Фернандо, Fiach=Фиах
  Fiachra=Фиахра, Fiadh=Фиа, Fidelia=Фиделия, Fidelma=Фидельма, Finbar=Финбар
  Finbarr=Финбарр, Finlay=Финли, Finn=Финн, Finola=Финола, Fintan=Финтан
  Fiona=Фиона, Fionn=Финн, Fionnuala=Финнула, Fletcher=Флетчер, Flor=Флор
  Flora=Флора, Florence=Флоренс, Floride=Флорид, Floyd=Флойд, Forrest=Форрест
  Foster=Фостер, Fran=Фрэн, Frances=Фрэнсис, Francesca=Франческа
  Francine=Франсин, Francis=Фрэнсис, Francisco=Франсиско, Frank=Фрэнк
  Frankie=Фрэнки, Franklin=Франклин, Franz=Франц, Fraser=Фрейзер, Fred=Фред
  Freddie=Фредди, Frederic=Фредерик, Frederick=Фредерик, Freya=Фрея, Frieda=Фрида
  Friedrich=Фридрих, Fritz=Фриц, Fulk=Фульк
  Gabe=Гейб, Gabriel=Габриэль, Gabriela=Габриэла, Gabriella=Габриэлла
  Gabrielle=Габриэль, Gail=Гейл, Gamaliel=Гамалиэль, Gardner=Гарднер, Gareth=Гарет
  Garret=Гаррет, Garrett=Гарретт, Garry=Гарри, Gary=Гэри, Gavin=Гэвин, Gayle=Гейл
  Gearóid=Гэройд, Geertje=Гертье, Gemma=Джемма, Gene=Джин, Genesis=Дженесис
  Genevieve=Дженевив, Geoff=Джефф, Geoffrey=Джеффри, Georg=Георг, George=Джордж
  Georgia=Джорджия, Georgiana=Джорджиана, Georgie=Джорджи, Georgina=Джорджина
  Ger=Джер, Gerald=Джеральд, Geraldine=Джеральдина, Gerard=Джерард, Gerry=Джерри
  Gertrude=Гертруда, Gideon=Гидеон, Gil=Гил, Gilbert=Гилберт, Giles=Джайлс
  Gillian=Джиллиан, Gina=Джина, Gladys=Глэдис, Glen=Глен, Glenn=Гленн
  Gloria=Глория, Glyn=Глин, Godfrey=Годфри, Gordon=Гордон, Grace=Грейс
  Graeme=Грэм, Graham=Грэм, Grant=Грант, Grayson=Грейсон, Greg=Грег
  Gregg=Грегг, Gregory=Грегори, Greta=Грета, Gretchen=Гретхен, Griffith=Гриффит
  Grover=Гровер, Gráinne=Грания, Gus=Гас, Gustav=Густав, Gustave=Гюстав
  Gustavus=Густавус, Guy=Гай, Gwen=Гвен, Gwendolyn=Гвендолин
  Hailey=Хейли, Hal=Хэл, Haley=Хейли, Hall=Холл, Hallie=Хэлли, Hamilton=Гамильтон
  Hamish=Хэмиш, Hank=Хэнк, Hanna=Ханна, Hannah=Ханна, Hans=Ганс, Harlan=Харлан
  Harold=Гарольд, Harper=Харпер, Harriet=Гарриет, Harriett=Гарриет
  Harriette=Гарриет, Harris=Харрис, Harrison=Гаррисон, Harry=Гарри, Harvey=Харви
  Hattie=Хэтти, Hayley=Хейли, Hazel=Хейзел, Heather=Хезер, Hector=Гектор
  Heidi=Хайди, Heinrich=Генрих, Helen=Хелен, Helena=Хелена, Helene=Хелен
  Henri=Анри, Henrietta=Генриетта, Henriette=Генриетта
  Henry=Генри, Hepzibah=Хепзиба, Herb=Херб, Herbert=Герберт, Herman=Герман
  Hermann=Герман, Hester=Эстер, Hettie=Хетти, Hezekiah=Хезекайя, Hilary=Хилари
  Hilda=Хильда, Hildegarde=Хильдегарда, Hillary=Хиллари, Hilletje=Хиллетье
  Hiram=Хайрам, Hobart=Хобарт, Hollie=Холли, Holly=Холли, Homer=Гомер, Honor=Онор
  Honora=Онора, Honoria=Онория, Hope=Хоуп, Horace=Хорас, Horatio=Горацио
  Hortense=Гортензия, Howard=Говард, Hubert=Хьюберт, Hugh=Хью, Hugo=Хьюго
  Hulda=Хульда, Humphrey=Хамфри, Hunter=Хантер, Huw=Хью
  Iain=Иэн, Ian=Иэн, Ichabod=Икабод, Ida=Ида, Imelda=Имельда, Imogen=Имоджен
  Ina=Ина, Increase=Инкрис, Inez=Инес, Ingrid=Ингрид, Iona=Айона, Ione=Айони
  Ira=Айра, Irene=Айрин, Iris=Айрис, Irma=Ирма, Irving=Ирвинг, Irwin=Ирвин
  Isaac=Айзек, Isabel=Изабель, Isabella=Изабелла
  Isabelle=Изабель, Isaiah=Исайя, Isla=Айла, Isobel=Изобель, Israel=Израэль
  Iva=Айва, Ivan=Айван, Ivor=Айвор, Ivy=Айви
  Jabez=Джейбез, Jack=Джек, Jackie=Джеки, Jackson=Джексон, Jaclyn=Джаклин
  Jacob=Джейкоб, Jacobus=Якобус, Jacqueline=Жаклин, Jacqui=Джеки, Jade=Джейд
  Jaime=Джейми, Jake=Джейк, Jalen=Джейлен, Jamal=Джамал, Jamar=Джамар
  James=Джеймс, Jamie=Джейми, Jan=Ян/Джэн, Jana=Яна, Jane=Джейн, Janelle=Джанель
  Janet=Джанет, Janette=Джанет, Janice=Дженис, Jared=Джаред, Jarlath=Джарлат
  Jasmine=Жасмин, Jason=Джейсон, Jasper=Джаспер, Javier=Хавьер, Jaxon=Джексон
  Jay=Джей, Jayden=Джейден, Jaylen=Джейлен, Jayne=Джейн, Jean=Джин
  Jeanette=Жанетт, Jeanne=Жанна, Jeannette=Жанетт, Jedediah=Джедедайя
  Jeff=Джефф, Jefferson=Джефферсон, Jeffrey=Джеффри, Jemima=Джемайма
  Jemma=Джемма, Jen=Джен, Jenn=Дженн, Jenna=Дженна, Jennie=Дженни
  Jennifer=Дженнифер, Jenny=Дженни, Jeremiah=Джеремайя, Jeremy=Джереми
  Jermaine=Джермейн, Jerome=Джером, Jerry=Джерри, Jerusha=Джеруша, Jess=Джесс
  Jesse=Джесси, Jessica=Джессика, Jessie=Джесси, Jill=Джилл, Jillian=Джиллиан
  Jim=Джим, Jimmy=Джимми, Jo=Джо, Joan=Джоан, Joann=Джоанн, Joanna=Джоанна
  Joanne=Джоанн, Job=Джоб, Jocelyn=Джослин, Jock=Джок, Jodie=Джоди, Jody=Джоди
  Joe=Джо, Joel=Джоэл, Joey=Джоуи, Johann=Иоганн, Johanna=Джоанна
  Johannes=Йоханнес, John=Джон, John Paul=Джон Пол, Johnny=Джонни
  Joice=Джойс, Jon=Джон, Jonas=Джонас, Jonathan=Джонатан
  Jonny=Джонни, Jordan=Джордан, Jorge=Хорхе, Josef=Йозеф, Joseph=Джозеф
  Josephine=Джозефина, Josh=Джош, Joshua=Джошуа, Josiah=Джосайя, Josie=Джози
  José=Хосе, Joy=Джой, Joyce=Джойс, Juan=Хуан, Juanita=Хуанита, Judith=Джудит
  Judson=Джадсон, Judy=Джуди, Jules=Джулс, Julia=Джулия, Julian=Джулиан
  Juliana=Джулиана, Julie=Джули, Juliet=Джульет, Juliette=Джульетта, Julius=Джулиус
  June=Джун, Junior=Джуниор, Junius=Джуниус, Justin=Джастин, Justine=Джастин
  Kaitlin=Кейтлин, Kaitlyn=Кейтлин, Kara=Кара, Karen=Карен, Karin=Карин, Karl=Карл
  Kat=Кэт, Kate=Кейт, Katharine=Кэтрин, Katherine=Кэтрин, Kathleen=Кэтлин
  Kathryn=Кэтрин, Kathy=Кэти, Katie=Кэти, Katrina=Катрина, Katy=Кэти, Kay=Кей
  Kayla=Кейла, Kaylee=Кейли, Kayleigh=Кейли, Keith=Кит, Kelley=Келли, Kelli=Келли
  Kellie=Келли, Kelly=Келли, Kelsey=Келси, Kelvin=Келвин, Ken=Кен, Kendall=Кендалл
  Kendra=Кендра, Kennedy=Кеннеди, Kenneth=Кеннет, Kenny=Кенни, Kent=Кент
  Kerry=Керри, Kevin=Кевин, Keziah=Кезайя, Kiara=Киара, Kieran=Киран, Kieron=Кирон
  Killian=Киллиан, Kim=Ким, Kimberley=Кимберли, Kimberly=Кимберли, King=Кинг
  Kirk=Кирк, Kirsten=Кирстен, Kirsty=Кирсти, Kit=Кит, Kitty=Китти, Kris=Крис
  Krista=Криста, Kristen=Кристен, Kristi=Кристи, Kristian=Кристиан, Kristin=Кристин
  Kristina=Кристина, Kristine=Кристин, Krystal=Кристал, Kurt=Курт, Kyle=Кайл
  Kylie=Кайли
  Lacey=Лейси, Lafayette=Лафайет, Lamar=Ламар, Lamont=Ламонт, Lana=Лана, Lance=Лэнс
  Landon=Лэндон, Lara=Лара, Larry=Ларри, Laura=Лора, Laurel=Лорел, Lauren=Лорен
  Laurence=Лоуренс, Laurie=Лори, Lauryn=Лорин, Lavinia=Лавиния, Lawrence=Лоуренс
  Layla=Лейла, Leah=Лия, Leander=Леандер, Leanne=Лианн, Lee=Ли, Leigh=Ли, Leila=Лейла
  Lela=Лила, Leland=Леланд, Lemuel=Лемюэл, Len=Лен, Lena=Лена, Lenore=Ленора
  Leo=Лео, Leon=Леон, Leona=Леона, Leonard=Леонард, Leonora=Леонора
  Leopold=Леопольд, Leroy=Лерой, Les=Лес, Lesley=Лесли, Leslie=Лесли, Lester=Лестер
  Letitia=Летиция, Levi=Леви, Lew=Лью, Lewis=Льюис, Lexi=Лекси, Liam=Лиам
  Libbie=Либби, Lida=Лида, Lila=Лайла, Lilian=Лилиан, Lilla=Лилла, Lillian=Лиллиан
  Lillie=Лилли, Lily=Лили, Lina=Лина, Lincoln=Линкольн, Linda=Линда, Lindsay=Линдси
  Lindsey=Линдси, Lionel=Лайонел, Lisa=Лиза, Liz=Лиз, Liza=Лайза, Lizzie=Лиззи
  Lloyd=Ллойд, Lochlann=Лохланн, Logan=Логан, Lois=Лоис, Lola=Лола, Lora=Лора
  Lorcan=Лоркан, Loren=Лорен, Lorenzo=Лоренцо, Loretta=Лоретта, Lori=Лори
  Lorna=Лорна, Lorne=Лорн, Lorraine=Лоррейн, Lottie=Лотти, Lou=Лу, Louella=Луэлла
  Louis=Луи, Louisa=Луиза, Louise=Луиза, Lowell=Лоуэлл, Luca=Лука, Lucas=Лукас
  Lucia=Люсия, Lucie=Люси, Lucien=Люсьен, Lucile=Люсиль, Lucille=Люсиль
  Lucinda=Люсинда, Lucius=Люциус, Lucretia=Лукреция, Lucy=Люси, Ludwig=Людвиг
  Luella=Луэлла, Luis=Луис, Luise=Луиза, Luke=Люк, Lula=Лула, Lulu=Лулу, Luna=Луна
  Luther=Лютер, Lydia=Лидия, Lyle=Лайл, Lyman=Лайман, Lyn=Лин, Lynda=Линда
  Lynn=Линн, Lynne=Линн
  Mabel=Мейбл, Mabelle=Мейбелл, Mack=Мак, Mackenzie=Маккензи, Maddie=Мэдди
  Madeleine=Мадлен, Madeline=Мэдлин, Madge=Мэдж, Madison=Мэдисон, Mae=Мэй
  Maeve=Мейв, Maggie=Мэгги, Maghnus=Магнус, Maighréad=Майред, Maire=Мойра
  Mairead=Мерейд, Mairgréag=Майргрег, Mairéad=Мерейд, Maisie=Мейзи
  Malcolm=Малкольм, Malik=Малик, Mallory=Мэллори, Malvina=Мальвина, Mamie=Мейми
  Mandy=Мэнди, Manuel=Мануэль, Manus=Манус, Mara=Мара, Marc=Марк, Marcia=Марша
  Marco=Марко, Marcus=Маркус, Margaret=Маргарет, Margarete=Маргарете
  Margaretta=Маргаретта, Margarita=Маргарита, Margery=Марджери, Margie=Марджи
  Margo=Марго, Margot=Марго, Marguerite=Маргарита, Maria=Мария, Mariah=Мэрайя
  Marian=Мэриан, Mariana=Мариана, Marianne=Марианна, Marie=Мари, Marietta=Мариэтта
  Marilyn=Мэрилин, Marina=Марина, Mario=Марио, Marion=Мэрион, Marisa=Мариса
  Marissa=Марисса, Marita=Марита, Marjorie=Марджори, Mark=Марк, Marla=Марла
  Marlene=Марлин, Marlon=Марлон, Marsha=Марша, Marshall=Маршалл, Marta=Марта
  Martha=Марта, Martin=Мартин, Marty=Марти, Martyn=Мартин, Marvin=Марвин, Mary=Мэри
  Mason=Мейсон, Mathilde=Матильда, Matilda=Матильда, Matt=Мэтт, Matthew=Мэттью
  Matthias=Маттиас, Mattie=Мэтти, Matty=Мэтти, Maud=Мод, Maude=Мод, Maura=Мора
  Maureen=Морин, Maurice=Морис, Max=Макс, Maxine=Максин, Maxwell=Максвелл, May=Мэй
  Maya=Майя, Mayme=Мейми, Meg=Мег, Megan=Меган, Meghan=Меган, Mel=Мел
  Melanie=Мелани, Melesina=Мелезина, Melinda=Мелинда, Melissa=Мелисса
  Melville=Мелвилл, Melvin=Мелвин, Mercedes=Мерседес, Mercy=Мерси, Meredith=Мередит
  Merrill=Меррилл, Merritt=Мерритт, Mervyn=Мервин, Meta=Мета, Mia=Мия, Micah=Мика
  Michael=Майкл, Michaela=Микаэла, Micheal=Михал, Michele=Мишель, Michelle=Мишель
  Micheál=Михал, Mick=Мик, Mickey=Микки, Miguel=Мигель, Mike=Майк, Mila=Мила
  Mildred=Милдред, Miles=Майлз, Miller=Миллер, Millicent=Миллисент, Millie=Милли
  Milo=Майло, Milton=Милтон, Mimi=Мими, Mina=Мина, Minerva=Минерва, Minna=Минна
  Minnie=Минни, Miranda=Миранда, Miriam=Мириам, Mitch=Митч, Mitchell=Митчелл
  Moira=Мойра, Mollie=Молли, Molly=Молли, Mona=Мона, Monica=Моника, Monique=Моник
  Monroe=Монро, Montgomery=Монтгомери, Morgan=Морган, Morris=Моррис
  Mortimer=Мортимер, Morton=Мортон, Moses=Мозес, Moya=Мойя, Muhammad=Мухаммад
  Muireann=Муирин, Muiris=Мурис, Muriel=Мюриэл, Murray=Мюррей, Myles=Майлз, Myra=Майра
  Myron=Майрон, Myrtle=Миртл, Máire=Мойра, Máirtín=Мартин, Máirín=Морин, Mícheál=Михал
  Nadia=Надя, Nadine=Надин, Nan=Нэн, Nancy=Нэнси, Nannie=Нэнни, Naomi=Наоми
  Natalia=Наталия, Natalie=Натали, Natasha=Наташа, Nate=Нейт, Nathan=Натан
  Nathaniel=Натаниэль, Neal=Нил, Neasa=Несса, Ned=Нед, Nehemiah=Неемия, Neil=Нил
  Nell=Нелл, Nellie=Нелли, Nelly=Нелли, Nelson=Нельсон, Nessa=Несса, Nettie=Нетти
  Neva=Нива, Nevaeh=Невея, Neville=Невилл, Newton=Ньютон, Nia=Ниа, Niall=Найл
  Niamh=Нив, Nichola=Никола, Nicholas=Николас, Nichole=Николь, Nick=Ник, Nicky=Ники
  Nicola=Никола, Nicole=Николь, Nicolás=Николас, Nigel=Найджел, Nikki=Никки, Nina=Нина
  Noah=Ноа, Noble=Нобл, Noel=Ноэл, Noelle=Ноэль, Nolan=Нолан, Nora=Нора, Norah=Нора
  Norm=Норм, Norma=Норма, Norman=Норман, Normand=Норманд, Nuala=Нуала, Nóirín=Норин
  Obadiah=Обадайя, Octavia=Октавия, Oisin=Ошин, Oisín=Ошин, Ole=Уле, Olga=Ольга
  Olive=Олив, Oliver=Оливер, Olivia=Оливия, Ollie=Олли, Omar=Омар, Opal=Опал
  Ophelia=Офелия, Ora=Ора, Orla=Орла, Orlando=Орландо, Orrin=Оррин, Orville=Орвилл
  Oscar=Оскар, Otis=Отис, Otto=Отто, Owen=Оуэн
  Paddy=Пэдди, Padraic=Порик, Paige=Пейдж, Pam=Пэм, Pamela=Памела, Parker=Паркер
  Pat=Пэт, Patience=Пейшенс, Patricia=Патриция, Patrick=Патрик, Patsy=Пэтси
  Patti=Пэтти, Patty=Пэтти, Paudge=Подж, Paudie=Пауди, Paul=Пол, Paula=Пола
  Pauline=Полин, Peadar=Падар, Pearl=Перл, Pearse=Пирс, Pedro=Педро, Peg=Пег
  Peggy=Пегги, Peleg=Пелег, Penelope=Пенелопа, Penny=Пенни, Percival=Персиваль
  Percy=Перси, Permelia=Пермелия, Perry=Перри, Pete=Пит, Peter=Питер
  Petronilla=Петронилла, Phebe=Фиби, Phil=Фил, Philip=Филип, Philippa=Филиппа
  Phillip=Филлип, Philo=Файло, Philomena=Филомена, Phineas=Финеас, Phoebe=Фиби
  Phyllis=Филлис, Pierce=Пирс, Pierre=Пьер, Piers=Пирс, Polly=Полли, Poppy=Поппи
  Porter=Портер, Preston=Престон, Priscilla=Присцилла, Proinsias=Проншиас
  Prudence=Пруденс, Pádraig=Падриг, Pádraigín=Падригин
  Quincy=Куинси, Quinn=Куинн
  Rachael=Рейчел, Rachel=Рейчел, Rae=Рэй, Rafael=Рафаэль, Ralph=Ральф, Ramona=Рамона
  Randall=Рэндалл, Randolph=Рэндольф, Randy=Рэнди, Raquel=Ракель, Rashad=Рашад, Ray=Рэй
  Raymond=Рэймонд, Rebecca=Ребекка, Rebekah=Ребекка, Reece=Рис, Reed=Рид, Reg=Редж
  Reggie=Реджи, Regina=Реджина, Reginald=Реджинальд, Rena=Рина, Renee=Рене
  Reuben=Рубен, Rex=Рекс, Rhoda=Рода, Rhonda=Ронда, Rhys=Рис, Ricardo=Рикардо
  Rich=Рич, Richard=Ричард, Richie=Ричи, Rick=Рик, Ricky=Рикки, Riley=Райли, Rita=Рита
  Rob=Роб, Robbie=Робби, Robert=Роберт, Roberta=Роберта, Roberto=Роберто, Robin=Робин
  Robyn=Робин, Rod=Род, Roderick=Родерик, Rodney=Родни, Roger=Роджер, Roland=Роланд
  Rollin=Роллин, Ron=Рон, Ronald=Рональд, Ronan=Ронан, Ronnie=Ронни, Rory=Рори
  Rosa=Роза, Rosaleen=Розалин, Rosalie=Розали, Rosalind=Розалинд, Rosamond=Розамонд
  Rosanna=Розанна, Roscoe=Роско, Rose=Роуз, Rosemary=Розмари, Rosetta=Розетта
  Rosie=Рози, Rosina=Розина, Ross=Росс, Roswell=Росуэлл, Rowena=Ровена, Rowland=Роуленд
  Roxanne=Роксана, Roy=Рой, Royal=Ройал, Ruairi=Рори, Ruairí=Рори, Ruby=Руби
  Rudolf=Рудольф, Rudolph=Рудольф, Rudy=Руди, Rufus=Руфус, Rupert=Руперт, Russ=Расс
  Russell=Рассел, Ruth=Рут, Ryan=Райан, Rían=Риан, Róisín=Рошин
  Sabrina=Сабрина, Sadie=Сэди, Sallie=Салли, Sally=Салли, Salvatore=Сальваторе, Sam=Сэм
  Samantha=Саманта, Sammy=Сэмми, Samuel=Сэмюэл, Sandra=Сандра, Sandy=Сэнди
  Sanford=Сэнфорд, Saoirse=Сирша, Sara=Сара, Sarah=Сара, Sasha=Саша, Savannah=Саванна
  Scarlett=Скарлетт, Scott=Скотт, Seamus=Шеймус, Sean=Шон, Sebastian=Себастьян
  Selma=Сельма, Seosamh=Шосав, Serena=Серена, Seth=Сет, Seymour=Сеймур, Seán=Шон
  Shane=Шейн, Shannon=Шеннон, Shaquille=Шакил, Sharon=Шэрон, Shaun=Шон, Shauna=Шона
  Shawn=Шон, Shay=Шей, Sheila=Шейла, Shelby=Шелби, Sheldon=Шелдон, Shelley=Шелли
  Sherman=Шерман, Sherry=Шерри, Sheryl=Шерил, Shirley=Ширли, Shona=Шона, Sian=Шан
  Sid=Сид, Sidney=Сидни, Sierra=Сьерра, Silas=Сайлас, Simeon=Симеон, Simon=Саймон
  Simone=Симона, Sinead=Шинейд, Sinéad=Шинейд, Siobhan=Шивон, Siobhán=Шивон
  Siofra=Шифра, Sofia=София, Solomon=Соломон, Sonia=Соня, Sonny=Сонни, Sophia=София
  Sophie=Софи, Sophronia=Софрония, Sorcha=Сорха, Spencer=Спенсер, Stacey=Стейси
  Stacy=Стейси, Stan=Стэн, Stanley=Стэнли, Stefan=Стефан, Stella=Стелла
  Stephanie=Стефани, Stephen=Стивен, Steve=Стив, Steven=Стивен, Stewart=Стюарт
  Stuart=Стюарт, Sue=Сью, Summer=Саммер, Sumner=Самнер, Susan=Сьюзен, Susanna=Сюзанна
  Susannah=Сюзанна, Susanne=Сюзанна, Susie=Сьюзи, Suzanne=Сюзанна, Sybil=Сибил
  Sydney=Сидни, Sylvester=Сильвестр, Sylvia=Сильвия, Séamas=Шеймас, Séamus=Шеймус
  Síle=Шила
  Tabitha=Табита, Tadhg=Тайг, Tamara=Тамара, Tammy=Тэмми, Tanner=Таннер, Tara=Тара
  Taylor=Тейлор, Ted=Тед, Teddy=Тедди, Temperance=Темперанс, Terence=Теренс
  Teresa=Тереза, Teri=Тери, Terrance=Терранс, Terrell=Террелл, Terrence=Терренс
  Terri=Терри, Terry=Терри, Tess=Тесс, Tessa=Тесса, Thaddeus=Таддеус
  Thankful=Тэнкфул, Thelma=Тельма, Theo=Тео, Theodora=Теодора, Theodore=Теодор
  Theodosia=Теодосия, Theophilus=Теофилус, Theresa=Тереза, Therese=Тереза
  Thomas=Томас, Tia=Тиа, Tiffany=Тиффани, Tim=Тим, Timmy=Тимми
  Timothy=Тимоти, Tina=Тина, Tobias=Тобиас, Toby=Тоби, Todd=Тодд, Tom=Том, Tomas=Томас
  Tommy=Томми, Tomás=Томас, Toni=Тони, Tony=Тони, Tori=Тори, Tracey=Трейси, Tracy=Трейси
  Travis=Трэвис, Tre=Трей, Trent=Трент, Trevor=Тревор, Trey=Трей, Tricia=Триша
  Trish=Триш, Tristan=Тристан, Troy=Трой, Truman=Трумэн, Tyler=Тайлер, Tyrone=Тайрон
  Tyson=Тайсон
  Uilliam=Уильям, Ulysses=Улисс, Una=Уна, Ursula=Урсула
  Val=Вэл, Valentine=Валентайн, Valerie=Валери, Van=Вэн, Vanessa=Ванесса, Vera=Вера
  Verna=Верна, Vernon=Вернон, Veronica=Вероника, Vic=Вик, Vicki=Вики, Vicky=Вики
  Victor=Виктор, Victoria=Виктория, Vida=Вида, Vince=Винс, Vincent=Винсент, Vinny=Винни
  Viola=Виола, Violet=Вайолет, Virgil=Вирджил, Virginia=Вирджиния, Vivian=Вивиан
  Vivien=Вивьен, Vivienne=Вивьен
  Waldo=Уолдо, Walker=Уокер, Wallace=Уоллес, Wally=Уолли, Walt=Уолт, Walter=Уолтер
  Wanda=Ванда, Ward=Уорд, Warner=Уорнер, Warren=Уоррен, Washington=Вашингтон
  Watson=Уотсон, Wayne=Уэйн, Webster=Уэбстер, Wendell=Уэнделл, Wendy=Венди, Wes=Уэс
  Wesley=Уэсли, Whitney=Уитни, Wilbur=Уилбур, Wilfred=Уилфред, Wilfrid=Уилфрид
  Wilhelm=Вильгельм, Wilhelmina=Вильгельмина, Wilhelmine=Вильгельмина, Will=Уилл
  Willa=Уилла, Willard=Уиллард, William=Уильям, Willie=Уилли
  Willis=Уиллис, Willow=Уиллоу, Wilma=Вильма, Wilson=Уилсон, Winfield=Уинфилд
  Winifred=Уинифред, Winona=Вайнона, Winston=Уинстон, Winthrop=Уинтроп, Wyatt=Уайатт
  Xavier=Ксавье, Yasmin=Ясмин, Yvette=Иветт, Yvonne=Ивонн
  Zac=Зак, Zach=Зак, Zachariah=Закария, Zachary=Закари, Zack=Зак, Zak=Зак, Zara=Зара
  Zephaniah=Зефанайя, Zipporah=Зиппора, Zita=Зита, Zoe=Зои, Zoey=Зои, Zoë=Зои
  Áine=Анья, Éabha=Эйва, Éamon=Эймон, Éamonn=Эймон, Úna=Уна

  Waltheof=Вальтеоф, Baldwin=Болдуин, Warin=Уорин, Drogo=Дрого, Ranulf=Ранульф
  Odo=Одо, Serlo=Серло, Gervase=Джервейс, Uhtred=Утред, Wace=Уэйс, Aelred=Элред
  Eustace=Юстас, Jocelin=Джоселин, Haymo=Хеймо, Osbert=Осберт, Anselm=Ансельм
  Theobald=Теобальд, Avice=Эйвис, Rohese=Роэз, Rosamund=Розамунд, Ela=Эла
  Hawise=Хависа, Amice=Амиса, Aveline=Авелина, Gruffudd=Грифид, Dafydd=Давид
  Owain=Оуайн, Llywelyn=Лливелин, Ieuan=Йеуан, Lachlan=Лахлан, Hywel=Хивел
  Jacquetta=Жакетта, Gwerful=Гвервил, Gwladus=Гвладис, Marged=Маргед, Mariota=Мариота
  Lettice=Леттис, Magdalen=Магдалена

  Æthelred=Этельред, Eadric=Эдрик, Wulfstan=Вульфстан, Leofric=Леофрик
  Godwine=Годвин, Ælfric=Эльфрик, Beorhtric=Беортрик, Cuthbert=Катберт
  Dunstan=Дунстан, Eadmund=Эдмунд, Oswald=Освальд, Osric=Осрик, Sigeric=Сигерик
  Wulfric=Вульфрик, Beornwulf=Беорнвульф, Ceolwulf=Кеолвульф, Eadwig=Эдвиг
  Ælfheah=Эльфеа, Æthelstan=Этельстан, Byrhtnoth=Бюрхтнот, Hereward=Херевард
  Wiglaf=Виглаф, Swithun=Свитун, Eadgar=Эдгар, Æthelwold=Этельвольд
  Alchmund=Алхмунд, Siward=Сивард, Eadnoth=Эднот, Alcuin=Алкуин, Bede=Беда, Acca=Акка
  Egwin=Эгвин, Cynewulf=Кюневульф, Ecgberht=Эгберт, Botwulf=Ботвульф, Cedd=Кедд
  Ceolfrith=Кеолфрит, Cuthmann=Кутман, Earconwald=Эрконвальд, Godric=Годрик
  Ordgar=Ордгар, Cyneweard=Кюневеард, Dryhthelm=Дритхельм, Ælla=Элла, Tostig=Тостиг
  Eadwulf=Эдвульф, Leofwine=Леофвин, Gyrth=Гирт, Æthelwine=Этельвин, Leofgar=Леофгар
  Morcar=Моркар, Offa=Оффа, Ælfwine=Эльфвин, Penda=Пенда, Ecgfrith=Эгфрит
  Aldhelm=Альдхельм

  Æthelflæd=Этельфледа, Eadgifu=Эдгифу, Ælfgifu=Эльфгифу, Wulfrun=Вульфрун
  Godgifu=Годгифу, Cwenburh=Квенбурга, Eadburh=Эдбурга, Hildeburh=Хильдебурга
  Leofgifu=Леофгифу, Mildthryth=Милдрит, Osgifu=Осгифу, Sæthryth=Сэтрит
  Wulfgifu=Вульфгифу, Æthelthryth=Этельтрит, Beorhtgifu=Беортгифу, Eanflæd=Энфледа
  Hereswith=Хересвита, Seaxburh=Саксбурга, Fritheswith=Фридесвита, Osthryth=Острит
  Edburga=Эдбурга, Werburgh=Вербурга, Æthelburh=Этельбурга, Ælfflæd=Эльфледа
  Ælfthryth=Эльфтрит, Eanswith=Энсвита, Æbbe=Эбба, Cuthburh=Кутбурга
  Wulfhild=Вульфхильда, Ermenburga=Эрменбурга, Mildburh=Милдбурга
  Wihtburh=Витбурга, Wendreda=Вендреда, Gunhilde=Гунхильда, Osanna=Осанна

  Áed=Аэд, Conchobar=Конхобар, Domnall=Домналл, Muirchertach=Муйрхертах, Flann=Фланн
  Ruaidrí=Руайдри, Lorcán=Лоркан, Tadg=Тадг, Eógan=Эоган, Donnchad=Доннхад
  Sitriuc=Ситрик, Óengus=Энгус, Blathmac=Блатмак, Gofraid=Гофрайд, Finan=Финан
  Colmán=Колман, Cellach=Келлах, Congalach=Конгалах, Flaithbertach=Флайтбертах
  Fíonsneachta=Финснехта, Cináed=Кинаэд, Foillan=Фойллан, Ragnall=Рагналл, Ímar=Имар
  Ailerán=Айлеран, Coirpre=Койрпре, Coman=Коман, Conghal=Конгал, Conn=Конн
  Cumméne=Куммене, Cáenchomrac=Каэнхомрак, Dungal=Дунгал, Enna=Энна, Fursa=Фурса
  Féchín=Фехин, Guaire=Гуайре, Mainchín=Манхин, Muirchú=Муйрху, Muireadhach=Муйредах
  Murchad=Мурхад, Máenach=Маэнах, Seachnassach=Сехнуссах, Tigernach=Тигернах
  Ultan=Ултан, Loingseach=Лойнгсех, Toirdhealbhach=Тойрделбах, Imar=Имар
  Diarmaid=Диармайд, Fedlim=Федлим, Ascall=Аскалл, Uilleag=Уиллег, Ualtar=Уалтар
  Amhlaeibh=Амлайб, Muirgheas=Муйргес, Risteárd=Риштард

  Gormlaith=Гормлайт, Dervorgilla=Дерворгилла, Mór=Мора, Sadb=Садб, Órlaith=Орлайт
  Lassar=Лассар, Muirenn=Муйренн, Ailbe=Айлбе, Cacht=Кахт, Findabair=Финдабайр
  Étaín=Этайн, Rónnat=Роннат, Bébinn=Бебинн, Liadain=Лиадайн, Damhnait=Давнат
  Samthann=Самтанн, Uallach=Уаллах, Derbforgaill=Дербфоргайл

  Adoniram=Адонирам, Aeneas=Эней, Amariah=Амария, Asahel=Асахел, Asaph=Асаф, Azariah=Азария
  Azubah=Азуба, Barnabas=Барнабас, Benoni=Бенони, Boston=Бостон, Diadama=Диадама
  Eleazer=Элеазер, Eliakim=Элиаким, Elihu=Элайху, Elnathan=Элнатан, Enos=Инос
  Experience=Экспириенс, Freelove=Фрилав, Gloriana=Глориана, Handley=Хэндли, Huldah=Хульда
  Japhet=Джафет, Jehiel=Джехиел, Jethro=Джетро, Justus=Джастус, Laleah=Лалия, Lot=Лот
  Magdalene=Магдалена, Malachi=Малакай, Mehitable=Мехитабель, Murdoch=Мёрдок, Salome=Саломея
  Sampson=Сэмпсон, Shubael=Шубаэл, Tamar=Тамар, Thomasine=Томасина, Uriah=Юрайя
  Zebulon=Завулон
`);

/** Имена, которые в этой культуре читаются не так, как записано выше. */
export const givenByCulture: Record<string, Map<string, string>> = {
  US: dictionary("Louis=Луис"),
  anglo_saxon: dictionary("Cuthbert=Кутберт, Wilfrid=Вильфрид"),
  gaelic: dictionary(`
    Brian=Бриан, Niall=Ниалл, Domhnall=Домналл, Donnchadh=Доннхад, Tadhg=Тадг
    Cearbhall=Кербалл, Eithne=Этне
  `),
};

/** Фамилии. Та, что пишется как такое же имя, берётся из `given`. */
export const surnames = dictionary(`
  Abbot=Эббот, Abbott=Эбботт, Adams=Адамс, Adler=Адлер, Ahern=Ахерн, Aldrich=Олдрич
  Ames=Эймс, Andrews=Эндрюс, Appleton=Эпплтон, Armstrong=Армстронг, Atkinson=Аткинсон
  Babcock=Бэбкок, Bacon=Бэкон, Baird=Бэрд, Baker=Бейкер, Ball=Болл, Banks=Бэнкс
  Barber=Барбер, Barker=Баркер, Barlow=Барлоу, Barnes=Барнс, Barnett=Барнетт
  Barrett=Барретт, Barron=Баррон, Bartlett=Бартлетт, Barton=Бартон, Bates=Бейтс
  Baxter=Бакстер, Beach=Бич, Beck=Бек, Becker=Беккер, Behan=Биэн, Belton=Белтон
  Bennett=Беннетт, Benson=Бенсон, Beresford=Бересфорд, Berger=Бергер, Bergin=Бергин
  Bernstein=Бернстайн, Berry=Берри, Bertrand=Бертран, Biddle=Биддл, Bigelow=Бигелоу
  Bishop=Бишоп, Black=Блэк, Blair=Блэр, Bliss=Блисс, Boland=Боланд, Bond=Бонд
  Booth=Бут, Bourke=Бёрк, Bowen=Боуэн, Bowman=Боуман, Boylan=Бойлан, Boyle=Бойл
  Bradford=Брэдфорд, Breathnach=Бранах, Brennan=Бреннан, Breslin=Бреслин
  Brewer=Брюэр, Briggs=Бриггс, Brooks=Брукс, Brown=Браун, Browne=Браун, Buchanan=Бьюкенен
  Buckley=Бакли, Burgess=Бёрджесс, Burke=Бёрк, Burnell=Бёрнелл, Burns=Бёрнс, Bush=Буш
  Butler=Батлер, Buxton=Бакстон, Byrne=Бирн
  Caffrey=Каффри, Cahill=Кэхилл, Caldwell=Колдуэлл, Campbell=Кэмпбелл, Cannon=Кэннон
  Carey=Кэри, Carlson=Карлсон, Carney=Карни, Carpenter=Карпентер, Carr=Карр
  Carty=Карти, Chamberlain=Чемберлен, Chambers=Чемберс, Chandler=Чандлер
  Chapman=Чепмен, Chen=Чен, Cheney=Чейни, Chisholm=Чизхолм, Clancy=Клэнси
  Clarke=Кларк, Cleary=Клири, Cobb=Кобб, Coffey=Коффи, Coffin=Коффин, Cohen=Коэн
  Coleman=Коулман, Collins=Коллинз, Conboy=Конбой, Conley=Конли, Connolly=Коннолли
  Conroy=Конрой, Conway=Конуэй, Cook=Кук, Cooke=Кук, Coolidge=Кулидж, Cooney=Куни
  Corcoran=Коркоран, Cosgrave=Косгрейв, Coughlan=Кофлан, Cox=Кокс, Crane=Крейн
  Creagh=Крей, Cronin=Кронин, Crosby=Кросби, Cross=Кросс, Crotty=Кротти
  Crowley=Кроули, Cruz=Крус, Cullen=Каллен, Cummings=Каммингс, Cummins=Камминс
  Cunningham=Каннингем, Curry=Карри, Cusack=Кьюсак, Cutler=Катлер
  Daly=Дейли, Davenport=Давенпорт, Davidson=Дэвидсон, Davies=Дэвис, Davis=Дэвис
  Dawson=Доусон, Day=Дэй, Deane=Дин, Delaney=Делейни, Dempsey=Демпси, Devlin=Девлин
  Diaz=Диас, Dickinson=Дикинсон, Dickson=Диксон, Dillon=Диллон, Dixon=Диксон
  Dodge=Додж, Doherty=Доэрти, Dolan=Долан, Donnellan=Доннеллан, Donnelly=Доннелли
  Dooley=Дули, Dowling=Даулинг, Downey=Дауни, Doyle=Дойл, Drake=Дрейк, Duffy=Даффи
  Duggan=Дагган, Dunn=Данн, Dunne=Данн, Dwyer=Дуайер, Dyer=Дайер
  Eaton=Итон, Edwards=Эдвардс, Egan=Иган, Ely=Эли, Enright=Энрайт, Esmonde=Эсмонд
  Evans=Эванс, Ewing=Юинг
  Fallon=Фэллон, Fanning=Фэннинг, Farrell=Фаррелл, Feeney=Фини, Fennelly=Феннелли
  Ferguson=Фергюсон, Field=Филд, Fischer=Фишер, Fisher=Фишер, FitzGerald=Фицджеральд
  Fitzgerald=Фицджеральд, Fitzgibbon=Фицгиббон, Fitzmaurice=Фицморис
  Fitzpatrick=Фицпатрик, Flanagan=Фланаган, Fleming=Флеминг, Flores=Флорес
  Flynn=Флинн, Foley=Фоули, Foote=Фут, Forbes=Форбс, Ford=Форд, Fowler=Фаулер, Fox=Фокс
  Frazier=Фрейзер, Freeman=Фримен, French=Френч, Friedman=Фридман, Frost=Фрост
  Fuller=Фуллер, Furlong=Ферлонг
  Gallagher=Галлахер, Galvin=Гэлвин, Garcia=Гарсия, Gardiner=Гардинер
  Gates=Гейтс, Gibbs=Гиббс, Gibson=Гибсон, Gill=Гилл, Gleason=Глисон, Gleeson=Глисон
  Goddard=Годдард, Goldberg=Голдберг, Goldstein=Голдстайн, Gomez=Гомес
  Gonzalez=Гонсалес, Good=Гуд, Goodman=Гудман, Goodrich=Гудрич, Goodwin=Гудвин
  Gorman=Горман, Gould=Гулд, Graves=Грейвс, Gray=Грей, Green=Грин, Greene=Грин
  Greenwood=Гринвуд, Griffin=Гриффин, Griffiths=Гриффитс, Gross=Гросс
  Guinness=Гиннесс, Gutierrez=Гутьеррес, Gwynn=Гвинн
  Hackett=Хэкетт, Hale=Хейл, Hammond=Хэммонд, Hansen=Хансен, Hanson=Хэнсон
  Harding=Хардинг, Hardy=Харди, Harrington=Харрингтон, Hart=Харт, Harte=Харт
  Hartnett=Хартнетт, Haskell=Хаскелл, Hatch=Хэтч, Haughey=Хоги, Hawkins=Хокинс
  Hayden=Хейден, Hayes=Хейс, Haynes=Хейнс, Healy=Хили, Hegarty=Хегарти
  Henderson=Хендерсон, Hennessy=Хеннесси, Hernandez=Эрнандес, Hicks=Хикс
  Higgins=Хиггинс, Hill=Хилл, Hodges=Ходжес, Hoffman=Хоффман, Hogan=Хоган
  Holland=Холланд, Holmes=Холмс, Holt=Холт, Hopkins=Хопкинс, Horgan=Хорган
  Horton=Хортон, Howe=Хау, Howell=Хауэлл, Howling=Хаулинг, Hoyt=Хойт, Hubbard=Хаббард
  Hudson=Хадсон, Hughes=Хьюз, Hull=Халл, Humphreys=Хамфрис, Hunt=Хант
  Huntington=Хантингтон, Hutchinson=Хатчинсон, Hyde=Хайд
  Inge=Индж
  Jacobs=Джейкобс, Jenkins=Дженкинс, Jennings=Дженнингс, Jensen=Дженсен
  Johnson=Джонсон, Johnston=Джонстон, Jones=Джонс
  Kane=Кейн, Kaplan=Каплан, Katz=Кац, Kavanagh=Кавана, Keane=Кин, Kearney=Карни
  Kearns=Кернс, Keating=Китинг, Kelleher=Келлехер, Keller=Келлер, Kellogg=Келлогг
  Keogh=Кио, Kerr=Керр, Khan=Хан, Kiely=Кили, Kiernan=Кирнан, Kimball=Кимболл
  Kinsella=Кинселла, Knapp=Нэпп, Knight=Найт, Knowlton=Ноултон, Knox=Нокс, Kramer=Крамер
  Lamb=Лэмб, Lambert=Ламберт, Landry=Ландри, Lane=Лейн, Lang=Лэнг, Larkin=Ларкин
  Larson=Ларсон, Lawlor=Лолор, Lawson=Лоусон, Leahy=Лихи, Leavitt=Ливитт
  Lenihan=Ленихан, Lennon=Леннон, Levy=Леви, Lindauer=Линдауэр, Little=Литтл
  Livingston=Ливингстон, Long=Лонг, Loomis=Лумис, Lopez=Лопес, Lord=Лорд, Love=Лав
  Lowe=Лоу, Lowry=Лаури, Lynch=Линч, Lyons=Лайонс, Lyster=Листер
  MacDonald=Макдональд, MacGauran=Магауран, MacKay=Маккей, MacLeod=Маклауд
  MacMurrough-Kavanagh=Макмарроу-Кавана, Macdonald=Макдональд, Madden=Мэдден
  Magee=Маги, Magrath=Маграт, Maguire=Магуайр, Maher=Мар, Mahony=Махони
  Malone=Малоун, Mann=Манн, Manning=Мэннинг, Mannion=Мэннион, Marsh=Марш
  Martinez=Мартинес, Mather=Мэзер, Matthews=Мэттьюс, Mayer=Майер, McBride=Макбрайд
  McCabe=Маккейб, McCann=Макканн, McCarthy=Маккарти, McCormack=Маккормак
  McCormick=Маккормик, McCoy=Маккой, McDermott=Макдермотт, McDonagh=Макдона
  McDonald=Макдональд, McDonnell=Макдоннелл, McEvoy=Макэвой, McGinley=Макгинли
  McGrath=Макграт, McGuinness=Макгиннесс, McHugh=Макхью, McKay=Маккей
  McKenna=Маккенна, McKenzie=Маккензи, McLaughlin=Маклафлин, McLean=Маклин
  McLeod=Маклауд, McLoughlin=Маклафлин, McMahon=Макмэн, McManus=Макманус
  McMillan=Макмиллан, McNamara=Макнамара, McNulty=Макналти, McQuaid=Маккуэйд
  Meagher=Мар, Meyer=Мейер, Millar=Миллар, Mills=Миллс, Molloy=Моллой, Moloney=Молони
  Mooney=Муни, Moore=Мур, Morales=Моралес, Moran=Моран, Morrison=Моррисон
  Morrissey=Моррисси, Morse=Морзе, Moss=Мосс, Moulton=Моултон, Moynihan=Мойнихан
  Mulcahy=Малкахи, Mullen=Маллен, Mullins=Маллинс, Mulvihill=Малвихилл, Munro=Манро
  Murphy=Мёрфи, Myers=Майерс
  Nash=Нэш, Netterville=Неттервилл, Newman=Ньюман, Nguyen=Нгуен, Nichols=Николс
  Nicholson=Николсон, Noonan=Нунан, Norris=Норрис, Norton=Нортон, Noyes=Нойес
  O'Brien=О'Брайен, O'Byrne=О'Бирн, O'Callaghan=О'Каллахан, O'Carroll=О'Кэрролл
  O'Connell=О'Коннелл, O'Connor=О'Коннор, O'Dea=О'Ди, O'Devany=О'Девани
  O'Doherty=О'Доэрти, O'Donnell=О'Доннелл, O'Donoghue=О'Донохью, O'Donovan=О'Донован
  O'Driscoll=О'Дрисколл, O'Flaherty=О'Флаэрти, O'Gallagher=О'Галлахер, O'Grady=О'Грейди
  O'Halloran=О'Халлоран, O'Hanlon=О'Ханлон, O'Hara=О'Хара, O'Hurley=О'Херли
  O'Keeffe=О'Киф, O'Kelly=О'Келли, O'Leary=О'Лири, O'Loughlin=О'Лафлин
  O'Mahony=О'Махони, O'Malley=О'Мэлли, O'Moore=О'Мур, O'More=О'Мор, O'Neill=О'Нил
  O'Quinn=О'Куинн, O'Reilly=О'Рейли, O'Rourke=О'Рурк, O'Ryan=О'Райан, O'Shea=О'Ши
  O'Sullivan=О'Салливан, O'Toole=О'Тул, Ortiz=Ортис, Osborn=Осборн, Owens=Оуэнс
  Page=Пейдж, Palmer=Палмер, Parsons=Парсонс, Patel=Патель, Paterson=Патерсон
  Patterson=Паттерсон, Payne=Пейн, Peabody=Пибоди, Peale=Пил, Pearce=Пирс
  Pearson=Пирсон, Peck=Пек, Pendleton=Пендлтон, Perez=Перес, Perkins=Перкинс
  Peters=Питерс, Peterson=Петерсон, Phelan=Фелан, Phelps=Фелпс, Phillips=Филлипс
  Pickering=Пикеринг, Plunkett=Планкетт, Post=Пост, Potter=Поттер, Powell=Пауэлл
  Power=Пауэр, Powers=Пауэрс, Pratt=Пратт, Prendergast=Прендергаст, Prescott=Прескотт
  Price=Прайс, Purcell=Пёрселл, Putnam=Патнэм
  Ramirez=Рамирес, Ramsay=Рамзи, Ramsey=Рэмси, Read=Рид, Redmond=Редмонд, Rees=Рис
  Reeves=Ривз, Reid=Рид, Reilly=Рейли, Reyes=Рейес, Reynolds=Рейнольдс, Rhodes=Роудс
  Rice=Райс, Richards=Ричардс, Richardson=Ричардсон, Ritchie=Ритчи, Rivera=Ривера
  Robbins=Роббинс, Roberts=Робертс, Robertson=Робертсон, Robinson=Робинсон
  Robson=Робсон, Roche=Роуч, Rodriguez=Родригес, Rodríguez=Родригес, Rogers=Роджерс
  Roosevelt=Рузвельт, Rosen=Розен, Rosenberg=Розенберг, Roth=Рот, Rowe=Роу
  Sanchez=Санчес, Sanders=Сандерс, Sargent=Сарджент, Saunders=Сондерс, Savage=Сэвидж
  Schmidt=Шмидт, Schneider=Шнайдер, Schultz=Шульц, Schwartz=Шварц, Shapiro=Шапиро
  Sharp=Шарп, Shaw=Шоу, Sheehan=Шихан, Sheehy=Шихи, Shepard=Шепард, Sheridan=Шеридан
  Simpson=Симпсон, Sims=Симс, Sinclair=Синклер, Skinner=Скиннер, Smith=Смит, Smyth=Смит
  Snow=Сноу, Snyder=Снайдер, Spillane=Спиллейн, Sprague=Спрейг, Stanihurst=Станихерст
  Stearns=Стернс, Steel=Стил, Steele=Стил, Stein=Стайн, Stephens=Стивенс, Stern=Стерн
  Stevens=Стивенс, Stevenson=Стивенсон, Stockton=Стоктон, Stokes=Стоукс, Stone=Стоун
  Stoney=Стоуни, Strong=Стронг, Sullivan=Салливан, Sutherland=Сазерленд, Sutton=Саттон
  Sweeney=Суини, Swift=Свифт
  Thayer=Тейер, Thompson=Томпсон, Thomson=Томсон
  Thornton=Торнтон, Torres=Торрес, Townsend=Таунсенд
  Treacy=Трейси, Tucker=Такер, Turner=Тёрнер, Twomey=Туми
  Wade=Уэйд, Wagner=Вагнер, Wall=Уолл, Walsh=Уолш, Walton=Уолтон, Washburn=Уошберн
  Watkins=Уоткинс, Watts=Уоттс, Weaver=Уивер, Webb=Уэбб, Weber=Вебер, Weiss=Вайс
  Welch=Уэлч, Wells=Уэллс, West=Уэст, Wheeler=Уилер, Whelan=Уилан, White=Уайт
  Wilcox=Уилкокс, Wilkinson=Уилкинсон, Williams=Уильямс
  Williamson=Уильямсон, Winslow=Уинслоу
  Wolf=Вулф, Wolfe=Вулф, Wood=Вуд, Woodlock=Вудлок, Woodruff=Вудрафф, Woods=Вудс
  Woodward=Вудворд, Wright=Райт
  Young=Янг, Zimmerman=Циммерман, de Valera=де Валера

  Clerk=Кларк, Forester=Форестер, Shepherd=Шеперд, Thatcher=Тэтчер, Sawyer=Сойер
  Grey=Грей, FitzAlan=Фицалан, Woodville=Вудвилл, Stafford=Стаффорд, Tudor=Тюдор
  Hay=Хэй, Talbot=Толбот, Beaufort=Бофорт, Courtenay=Куртене, Hastings=Гастингс
  Ferrers=Феррерс, Willoughby=Уиллоуби, Hepburn=Хепбёрн, Audley=Одли, Berkeley=Беркли
  Cromwell=Кромвель, Carew=Кэрью, Paston=Пастон

  Alline=Аллайн, Almon=Олмон, Balcom=Балком, Barnhart=Барнхарт, Barnum=Барнум, Beals=Билс
  Beckwith=Беквит, Beebe=Биби, Belcher=Белчер, Bent=Бент, Berteaux=Берто, Blowers=Блоуэрс
  Bowlby=Боулби, Brackenridge=Бракенридж, Bradshaw=Брэдшоу, Brenton=Брентон, Buell=Бьюэлл
  Bulger=Балджер, Burbidge=Бёрбидж, Burch=Бёрч, Byles=Байлс, Cadman=Кэдман, Cain=Кейн
  Calder=Колдер, Cartwright=Картрайт, Case=Кейс, Casselman=Кассельман, Charlton=Чарльтон
  Chesley=Чесли, Chipman=Чипман, Christie=Кристи, Cocking=Кокинг, Cooley=Кули, Cottnam=Коттнем
  Creelman=Крилман, Creighton=Крейтон, Croscup=Кроскап, Crowe=Кроу, Crumb=Крамб
  Cryderman=Крайдерман, Dafoe=Дефо, Danforth=Данфорт, Daniels=Дэниелс
  Denson=Денсон, Dibblee=Дибли, Dimock=Димок, Dugan=Дуган, Dunham=Данэм, Dunlap=Данлэп
  Durland=Дерланд, Eddy=Эдди, Empey=Эмпи, Etter=Эттер, Fairfield=Фэрфилд, Farlinger=Фарлингер
  Farnsworth=Фарнсуорт, Faulkner=Фолкнер, Fellows=Феллоуз, Ferris=Феррис, Fillis=Филлис
  Finkle=Финкл, Forsyth=Форсайт, Fortune=Форчун, Gallinger=Галлингер, Garland=Гарленд
  Gerrish=Герриш, Gesner=Геснер, Gibbons=Гиббонс, Gilchrist=Гилкрист, Gilliatt=Гиллиат
  Glassford=Глассфорд, Goldsmith=Голдсмит, Goreham=Горэм, Goucher=Гаучер, Grass=Грасс
  Haines=Хейнс, Hare=Хэйр, Hawkesworth=Хоксуорт, Hawley=Хоули, Hearne=Хирн, Heck=Хек
  Herchmer=Херкмер, Hogle=Хогл, How=Хау, Hutchins=Хатчинс, Hyatt=Хайатт, Jarvis=Джарвис
  Jessup=Джессап, Kemp=Кемп, Kielley=Кили, Kirby=Кирби, Lampman=Лэмпман, Lilly=Лилли
  Longley=Лонгли, Losee=Лоси, Loucks=Лаукс, Lovett=Ловетт, Lymburner=Лимбёрнер, Lynds=Линдс
  Macaulay=Маколей, Macdonell=Макдонелл, Margeson=Марджесон, Markland=Маркленд
  Marston=Марстон, McGillivray=Макгилливрей, McNutt=Макнатт, Messenger=Мессенджер
  Milbury=Милбери, Morden=Морден, Mosher=Мошер, Mott=Мотт, Murchison=Мёрчисон, Nesbitt=Несбитт
  Odell=Оделл, Orser=Орсер, Pagan=Пейган, Parks=Паркс, Payzant=Пейзант, Peyton=Пейтон
  Phinney=Финни, Pond=Понд, Prindle=Приндл, Pritchard=Притчард, Purdy=Парди
  Ricketson=Рикетсон, Roach=Роуч, Robins=Робинс, Roblin=Роблин, Ruggles=Рагглс, Rumsey=Рамси
  Rutherford=Резерфорд, Ruttan=Раттан, Ryckman=Рикман, Schurman=Шурман, Seccombe=Секом
  Secord=Секорд, Servos=Сервос, Shaver=Шейвер, Sherwood=Шервуд, Simmons=Симмонс, Slade=Слейд
  Slingerland=Слингерленд, Springer=Спрингер, Sproule=Спроул, Spurr=Спарр, Studholme=Стадхолм
  Swayze=Суэйзи, Taverner=Тавернер, Thorne=Торн, Tidmarsh=Тидмарш, Tomison=Томисон, Tonge=Тонг
  Tupper=Таппер, Turnor=Тёрнор, Tuttle=Таттл, Twining=Твайнинг, Uniacke=Юниак
  Vanalstine=Ванолстин, Vanbuskirk=Ванбаскёрк, Vroom=Врум, Weekes=Уикс, Welton=Уэлтон
  Wenman=Уэнман, Westbrook=Уэстбрук, Wheelock=Уилок, Whitman=Уитмен, Wilkins=Уилкинс
  Willcocks=Уилкокс, Willett=Уиллетт, Winchester=Уинчестер, Winniett=Уинниет
  Wintermute=Уинтермьют, Wiswall=Уизуолл, Woodbury=Вудбери, Woodcock=Вудкок, Yuill=Юилл
`);

/** Место в родительном падеже после «из», после `de` — как есть. */
export const places = dictionary(`
  Wessex=Уэссекса, Mercia=Мерсии, Northumbria=Нортумбрии, Kent=Кента
  East Anglia=Восточной Англии, Wintanceaster=Винтанчестера, Eoforwic=Эофорвика
  Lunden=Лундена, Hamtun=Хамтуна, Exanceaster=Эксанчестера
  Gleawanceaster=Глеванчестера, Snotingaham=Снотингахама

  York=Йорка, Lincoln=Линкольна, Norwich=Нориджа, Bristol=Бристоля
  Winchester=Уинчестера, Coventry=Ковентри, Durham=Дарема, Salisbury=Солсбери
  Chester=Честера, Exeter=Эксетера, Oxford=Оксфорда, Beverley=Беверли

  Waterford=Уотерфорда, Drogheda=Дроэды, Armagh=Армы, Thomond=Томонда
  Ormond=Ормонда, Connacht=Коннахта, Offaly=Оффали, Carrick=Каррика

  Burgh=Бург, Clare=Клэр, Lacy=Ласи, Cogan=Коган, Prendergast=Прендергаст
  Meath=Мит
`);

/** Ремёсла вместо фамилии, Англия 1100–1300 годов: по роду носителя. */
export const trades = dictionary(`
  Smith=Кузнец/Кузнечиха, Baker=Булочник/Булочница, Miller=Мельник/Мельничиха
  Fletcher=Стрелодел/Стрелоделка, Wright=Плотник/Плотничиха
  Chapman=Торговец/Торговка, Tanner=Кожевник/Кожевница
  Dyer=Красильщик/Красильщица, Mason=Каменщик/Каменщица, Cook=Повар/Повариха
  Carter=Возчик/Возчица, Shepherd=Пастух/Пастушка
`);

/** Гэльские `Fair` и `Dark` — о волосах, а не о красоте и нраве. */
export const gaelicEpithets = dictionary("Fair=Светловолосый, Dark=Темноволосый");
