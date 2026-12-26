import { dictionary } from "./compose";

/**
 * Румыния с Валахией и Молдавией: «Штефан», «Мирча», «Йонеску». Венгерские имена
 * Трансильвании лежат в `hungarianWords.ts`.
 */
export const given = dictionary(`
  Adolf=Адольф, Adrian=Адриан, Albert=Альберт, Alecu=Алеку, Alexandru=Александру
  Alfred=Альфред, Alin=Алин, Andreas=Андреас, Andrei=Андрей, Anton=Антон, Aron=Арон
  Artiom=Артём, Atanasie=Атанасие, Augustin=Августин, Aurel=Аурел, Balc=Балк
  Bărbat=Бэрбат, Barbu=Барбу, Basarab=Басараб, Bogdan=Богдан, Cătălin=Кэтэлин
  Ciprian=Чиприан, Claudiu=Клаудиу, Constantin=Константин, Coresi=Кореси, Cornel=Корнел
  Cosmin=Космин, Costea=Костя, Cristian=Кристиан, Cristofor=Кристофор, Damian=Дамиан
  Dan=Дан, Daniel=Даниэль, David=Давид, Denis=Денис, Dimitrie=Димитрие, Dionisie=Дионисие
  Dragoș=Драгош, Dumitru=Думитру, Eduard=Эдуард, Emanoil=Эманоил, Eugen=Еуджен
  Filip=Филип, Florin=Флорин, Francisc=Франциск, Gabriel=Габриэль, Gavril=Гаврил
  Georg=Георг, George=Джордже, Gheorghe=Георге, Grigore=Григоре, Grigorie=Григорие
  Iacob=Якоб, Iancu=Янку, Iliaș=Илиаш, Ilie=Илие, Ioan=Иоан, Ion=Ион, Ionuț=Ионуц
  Iordache=Йордаке, Iosif=Иосиф, Iuga=Юга, Iulian=Юлиан, Iuliu=Юлиу, Johann=Иоганн
  Karl=Карл, Lațcu=Лацку, Laurențiu=Лауренциу, Leca=Лека, Leon=Леон, Liviu=Ливиу
  Luca=Лука, Lucian=Лучиан, Macarie=Макарие, Marcel=Марчел, Marian=Мариан, Marius=Мариус
  Martin=Мартин, Matei=Матей, Matia=Матия, Maxim=Максим, Michael=Михаэль, Mihai=Михай
  Mihail=Михаил, Mihnea=Михня, Mikhail=Михаил, Mircea=Мирча, Moise=Моисе, Neagoe=Нягое
  Nicolae=Николае, Octavian=Октавиан, Ovidiu=Овидиу, Pătrașcu=Пэтрашку, Paul=Пауль
  Petre=Петре, Petru=Петру, Radu=Раду, Rareș=Рареш, Raul=Рауль, Răzvan=Рэзван
  Robert=Роберт, Roman=Роман, Rudolf=Рудольф, Samuel=Самуэль, Sebastian=Себастьян
  Șerban=Шербан, Sergiu=Серджиу, Silviu=Сильвиу, Simion=Симион, Sorin=Сорин
  Stefan=Штефан, Ștefan=Штефан, Teodor=Теодор, Teodosie=Теодосие, Theodor=Теодор
  Traian=Траян, Tudor=Тудор, Udrea=Удря, Valentin=Валентин, Vasile=Василе, Victor=Виктор
  Vintilă=Винтилэ, Viorel=Виорел, Virgil=Вирджил, Vlad=Влад, Vladislav=Владислав
  Voicu=Войку

  Adela=Адела, Adina=Адина, Adriana=Адриана, Agatha=Агата, Alexandra=Александра
  Alexandrina=Александрина, Alice=Аличе, Alina=Алина, Amelia=Амелия, Ana=Ана
  Anamaria=Анамария, Anastasia=Анастасия, Anastasiya=Анастасия, Anca=Анка, Andra=Андра
  Andreea=Андреа, Angela=Анджела, Angelina=Анджелина, Apolonia=Аполония, Aura=Аура
  Aurelia=Аурелия, Aurora=Аурора, Bianca=Бьянка, Călina=Кэлина, Caliopia=Калиопия
  Camelia=Камелия, Carmen=Кармен, Cătălina=Кэтэлина, Cecilia=Чечилия, Chiajna=Кьяжна
  Claudia=Клаудия, Constanța=Констанца, Corina=Корина, Cornelia=Корнелия
  Cristina=Кристина, Dana=Дана, Daniela=Даниэла, Daria=Дария, Denisa=Дениса
  Despina=Деспина, Diana=Диана, Doina=Дойна, Ecaterina=Екатерина, Elena=Елена
  Eleonora=Элеонора, Eleonore=Элеонора, Elisa=Элиса, Elisabeta=Елисабета, Eliza=Элиза
  Elvira=Эльвира, Emilia=Эмилия, Eugenia=Еуджения, Eva=Ева, Evdochia=Евдокия
  Evelina=Эвелина, Florentina=Флорентина, Florica=Флорика, Gabriela=Габриэла
  Georgeta=Джорджета, Georgiana=Джорджиана, Ileana=Иляна, Ioana=Иоана, Ionela=Ионела
  Irina=Ирина, Iulia=Юлия, Iuliana=Юлиана, Karola=Карола, Larisa=Лариса, Lavinia=Лавиния
  Lidia=Лидия, Liliana=Лилиана, Livia=Ливия, Loredana=Лоредана, Lucia=Лучия
  Luminița=Луминица, Mădălina=Мэдэлина, Magdalena=Магдалена, Margareta=Маргарета
  Mariana=Мариана, Marie=Мари, Marina=Марина, Mariya=Мария, Mihaela=Михаэла
  Mirela=Мирела, Monica=Моника, Mușata=Мушата, Nicoleta=Николета, Oana=Оана
  Otilia=Отилия, Raina=Райна, Raluca=Ралука, Ramona=Рамона, Regina=Реджина, Rodica=Родика
  Roxana=Роксана, Ruxandra=Руксандра, Silvia=Сильвия, Simona=Симона, Sofia=София
  Stana=Стана, Stanca=Станка, Ștefania=Штефания, Susanne=Сусанна, Teodora=Теодора
  Theodora=Теодора, Toni=Тони, Vasilisa=Василиса, Victoria=Виктория, Viorica=Виорика
  Voichița=Войкица, Zamfira=Замфира, Zoe=Зое
`);

export const surnames = dictionary(`
  Alexandrescu=Александреску, Angelescu=Анджелеску, Anghel=Ангел, Antonescu=Антонеску
  Arbore=Арборе, Atanasiu=Атанасиу, Avram=Аврам, Bălan=Бэлан, Băleanu=Бэляну, Bejan=Бежан
  Bibesco=Бибеско, Boerescu=Боереску, Botez=Ботез, Brătianu=Брэтиану
  Cantacuzino=Кантакузино, Ciobanu=Чобану, Coman=Коман, Constantinescu=Константинеску
  Cornea=Корня, Cosma=Косма, Costin=Костин, Cristea=Кристя, Demetrescu=Деметреску
  Dinu=Дину, Donici=Донич, Dragomir=Драгомир, Dumitrescu=Думитреску, Enache=Енаке
  Filipescu=Филипеску, Florea=Флоря, Georgescu=Джорджеску, Gheorghiu=Георгиу, Ghica=Гика
  Grigorescu=Григореску, Haller=Халлер, Hodoș=Ходош, Iliescu=Илиеску, Ionescu=Йонеску
  Joldea=Жолдя, Lahovary=Лаховари, Lăpușneanu=Лэпушняну, Lazăr=Лазэр, Lecca=Лекка
  Lupu=Лупу, Maniu=Маниу, Manu=Ману, Marin=Марин, Marinescu=Маринеску
  Mihăilescu=Михэйлеску, Moldovan=Молдован, Moldoveanul=Молдовянул, Muntean=Мунтян
  Munteanu=Мунтяну, Mureșan=Мурешан, Neagu=Нягу, Negruzzi=Негруцци, Nicolau=Николау
  Niculescu=Никулеску, Nistor=Нистор, Oprea=Опря, Petrescu=Петреску, Pop=Поп, Popa=Попа
  Popescu=Попеску, Popovici=Попович, Popp=Попп, Potcoavă=Поткоавэ, Preda=Преда
  Rădulescu=Рэдулеску, Roșca=Рошка, Rosetti=Розетти, Roth=Рот, Rusu=Русу, Sandu=Санду
  Sasul=Сасул, Simon=Симон, Stan=Стан, Stănescu=Стэнеску, Ștefănescu=Штефэнеску
  Stoica=Стойка, Sturdza=Стурдза, Suciu=Сучиу, Tănase=Тэнасе, Tătărescu=Тэтэреску
  Teodorescu=Теодореску, Toma=Тома, Vasilescu=Василеску, Vlădescu=Влэдеску
  Ziegler=Циглер, Müller=Мюллер, Schmidt=Шмидт
`);

export const places = dictionary(`
  Argeș=Арджеша, Târgoviște=Тырговиште, Suceava=Сучавы, Hunedoara=Хунедоары
  Severin=Северина, Afumați=Афумаци, Câmpulung=Кымпулунга, Buzău=Бузэу, Iași=Ясс
  Baia=Байи, Siret=Сирета, Hotin=Хотина, Brăila=Брэилы, Tismana=Тисманы
`);

export const titles = dictionary(`Boyar=Боярин, Voivode=Воевода`);
