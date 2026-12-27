import { dictionary } from "./compose";

/**
 * Израиль. Арабские имена его жителей ищутся в арабском словаре.
 *
 * Ивритские имена — как их пишут в Израиле по-русски: «Ицхак», «Моше», «Йегуда». Фамилии из
 * Европы — по-европейски: «Фридман», «Вейцман».
 *
 * Слова записаны без артикля и женского рода, их добавляют правила в `oriental.ts`.
 */
export const given = dictionary(`
  Abba=Абба, Abraham=Авраам, Aharon=Аарон, Aliza=Ализа, Alon=Алон, Amit=Амит, Amnon=Амнон
  Amos=Амос, Anat=Анат, Anna=Анна, Arie=Арье, Aryeh=Арье, Asaf=Асаф, Avi=Ави, Avigdor=Авигдор
  Aviv=Авив, Aviva=Авива, Avraham=Авраам, Ayelet=Аелет
  Bar=Бар, Baruch=Барух, Bat-Sheva=Бат-Шева, Batya=Батья
  Bilhah=Билха, Binyamin=Биньямин, Bracha=Браха, Chaim=Хаим, Chaya=Хая, Chen=Хен, Dafna=Дафна
  Dan=Дан, Danielle=Даниэль, David=Давид, Dorit=Дорит, Dov=Дов, Dvora=Двора, Eden=Эден, Edna=Эдна
  Efrat=Эфрат, Eitan=Эйтан, Elad=Элад, Eleazar=Элеазар, Eli=Эли, Eliahu=Элиягу, Eliezer=Элиэзер
  Elisheva=Элишева, Eliyahu=Элиягу, Ephraim=Эфраим, Eran=Эран, Eyal=Эяль, Gal=Галь
  Gideon=Гидеон, Gil=Гиль, Gita=Гита, Gitl=Гитл
  Golda=Голда, Guy=Гай, Hadar=Хадар, Hadas=Хадас, Hadassa=Хадасса, Haim=Хаим
  Hannah=Ханна, Hanoch=Ханох, Hassia=Хася, Hayuta=Хаюта, Hemda=Хемда, Hila=Хила, Hillel=Гилель
  Idan=Идан, Ido=Идо, Ilan=Илан, Ilana=Илана, Inbal=Инбаль, Inbar=Инбар, Iris=Ирис, Irit=Ирит
  Israel=Исраэль, Itamar=Итамар, Itay=Итай, Jacob=Яков, Jehuda=Йегуда, Jonathan=Йонатан
  Joseph=Йосеф, Juda=Йегуда, Judah=Йегуда, Judith=Юдит, Karimeh=Кариме, Karin=Карин, Keren=Керен
  Lea=Лея, Leah=Лея, Liat=Лиат, Lior=Лиор
  Liran=Лиран, Liron=Лирон, Maayan=Мааян, Malka=Малка, Masha=Маша
  Matan=Матан, Matityahu=Матитьягу, Meir=Меир, Melech=Мелех, Menachem=Менахем, Menahem=Менахем
  Mendel=Мендель, Meytal=Мейталь, Michael=Михаэль, Michal=Михаль, Mika=Мика, Miki=Мики, Miri=Мири
  Miriam=Мирьям, Mor=Мор, Moran=Моран, Mordecai=Мордехай, Mordechai=Мордехай
  Moshe=Моше, Myriam=Мирьям, Naama=Наама, Nachum=Нахум, Nadav=Надав, Naftali=Нафтали, Nahum=Нахум
  Naomi=Наоми, Nehemiah=Нехемия, Neta=Нета, Nima=Нима, Nir=Нир, Nisan=Нисан, Nissim=Нисим, Noa=Ноа
  Nurit=Нурит, Oded=Одед, Ofir=Офир, Ofra=Офра, Omri=Омри, Ora=Ора, Ori=Ори, Orit=Орит, Orly=Орли
  Orna=Орна, Penina=Пнина, Pesach=Песах, Pinchas=Пинхас, Pnina=Пнина, Puah=Пуа
  Rachel=Рахель, Reuven=Реувен, Rina=Рина
  Rivka=Ривка, Ron=Рон, Roni=Рони, Ronit=Ронит, Rotem=Ротем, Roy=Рой, Ruth=Рут, Shabtai=Шабтай
  Shahar=Шахар, Shai=Шай, Shalom=Шалом, Shani=Шани, Sharon=Шарон, Shaul=Шауль, Shay=Шай
  Shimon=Шимон, Shir=Шир, Shira=Шира, Shlomit=Шломит, Shlomo=Шломо, Shneur=Шнеур, Shoshana=Шошана
  Shraga=Шрага, Shulamit=Шуламит, Simcha=Симха, Sivan=Сиван, Smadar=Смадар
  Tal=Таль, Tali=Тали, Tom=Том, Tomer=Томер, Tova=Това, Tzila=Цила, Tzipora=Ципора, Uri=Ури
  Yaacov=Яаков, Yaakov=Яаков, Yael=Яэль, Yair=Яир, Yaniv=Янив, Yarden=Ярден, Yechiel=Йехиэль
  Yehoshua=Йегошуа, Yehuda=Йегуда, Yehudit=Йегудит, Yeshayahu=Йешаягу, Yisrael=Исраэль
  Yitzhak=Ицхак, Yoav=Йоав, Yona=Йона, Yonatan=Йонатан, Yoram=Йорам, Yosef=Йосеф, Yossi=Йоси
  Yuval=Юваль, Zalman=Залман, Ze'ev=Зеэв, Zeev=Зеэв, Zevi=Цви, Zion=Цион, Zohar=Зохар
  Zrubavel=Зрубавель, Zvi=Цви
`);

/** Фамилии, которых нет среди имён или которые пишутся иначе. */
export const surnames = dictionary(`
  Abramsky=Абрамский, Abravanel=Абраванель, Ades=Адес, Agadati=Агадати, Agmon=Агмон, Agnon=Агнон
  Aharoni=Аарони, Ahimeir=Ахимеир, Alhadeff=Альхадеф, Almog=Альмог, Aloni=Алони
  Amdursky=Амдурский, Arad=Арад, Aran=Аран, Arber=Арбер, Ardon=Ардон, Arvanitakis=Арванитакис
  Ascheim=Ашхайм, Asherman=Ашерман, Ashkenazi=Ашкенази, Ashlag=Ашлаг, Ashman=Ашман, Atias=Атиас
  Auster=Аустер, Avigur=Авигур, Avisar=Ависар, Avivi=Авиви, Avrunin=Аврунин, Axelrod=Аксельрод
  Badner=Баднер, Bakst=Бакст, Baldensperger=Бальденшпергер, Baraban=Барабан, Barash=Бараш
  Barats=Барац, Baratz=Барац, Barg=Барг, Barkai=Баркай, Beidas=Бейдас, Belkind=Белкинд
  Benari=Бенари, Benenson=Бененсон, Bengis=Бенгис, Benvenisti=Бенвенисти, Berendsohn=Берендсон
  Berger=Бергер, Berggrün=Берггрюн, Berlowitz=Берлович, Berman=Берман, Bezek=Безек
  Bickermann=Бикерман, Biram=Бирам, Bojko=Бойко, Boyko=Бойко, Brinker=Бринкер, Brisker=Брискер
  Brushteyn=Бруштейн, Burstein=Бурштейн, Carmi=Карми, Carmon=Кармон, Charlap=Харлап
  Chelouche=Шлуш, Chertok=Черток, Churgin=Чургин, Cohen=Коэн, Dadon=Дадон, Dagan=Даган
  Dahan=Дахан, Davidov=Давидов, Dayan=Даян, de-Shalit=де Шалит, Dinur=Динур, Dobkin=Добкин
  Dori=Дори, Doron=Дорон, Dror=Дрор, Dushkin=Душкин, Duvdevani=Дувдевани, Edri=Эдри, Efrati=Эфрати
  Egozi=Эгози, Eisenman=Айзенман, Elk=Эльк, Elyashiv=Эльяшив, Erlich=Эрлих, Eshel=Эшель
  Eshkol=Эшколь, Feldman=Фельдман, Fichman=Фихман, Fishkin=Фишкин, Flinker=Флинкер
  Flörsheim=Флёрсхайм, Friedman=Фридман, Gaon=Гаон, Gavriêl=Гавриэль, Gellman=Гельман
  Gluskin=Глускин, Golan=Голан, Goldberg=Гольдберг, Goren=Горен, Gorfinkel=Горфинкель
  Greenberg=Гринберг, Gross=Гросс, Gruenwald=Грюнвальд, Grüntal=Грюнталь, Gurion=Гурион
  Hameiri=Хамеири, Hantke=Гантке, Harel=Харель, Harit=Харит, Harpaz=Харпаз, Hatchwell=Хачуэл
  Haviv=Хавив, Hazan=Хазан, Hazzan=Хаззан, Herberg=Герберг, Hochberg=Хохберг, Hurvitz=Гурвиц
  Hushi=Хуши, Israeli=Исраэли, Janco=Янко, Jarblum=Жарблюм, Kadmon=Кадмон, Kaplan=Каплан, Katz=Кац
  Kaznelson=Кацнельсон, Khadra=Хадра, Klein=Кляйн, Koren=Корен, Landau=Ландау, Landsman=Ландсман
  Lev=Лев, Levi=Леви, Levin=Левин, Levy=Леви, Maimon=Маймон, Maman=Маман
  Miller=Миллер, Mizrahi=Мизрахи, Nachmani=Нахмани, Paz=Паз, Peled=Пелед, Peleg=Пелег
  Peretz=Перец, Porat=Порат, Rabinovich=Рабинович, Raviv=Равив, Raz=Раз, Rekhter=Рехтер
  Ronen=Ронен, Rosen=Розен, Rosenfeld=Розенфельд, Roth=Рот, Rotman=Ротман, Rubin=Рубин
  Rubinstein=Рубинштейн, Schatz=Шац, Segal=Сегал, Segev=Сегев, Sela=Села, Shalev=Шалев
  Shamir=Шамир, Shapira=Шапира, Shochat=Шохат, Solomon=Соломон, Stern=Штерн, Tamir=Тамир
  Ticho=Тихо, Toledano=Толедано, Tzur=Цур, Vardi=Варди, Weiss=Вайс, Weizmann=Вейцман
  Zahavi=Захави, Zamir=Замир, Ziv=Зив
`);
