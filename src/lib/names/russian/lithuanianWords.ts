import { dictionary } from "./compose";

/**
 * Литва по звучанию: «Йонас», «Гедиминас», «Казлаускас». Замужнюю и девичью формы
 * фамилии, «Казлаускене» и «Казлаускайте», собирает `eastern.ts`.
 */
export const given = dictionary(`
  Abraomas=Абраомас, Adolfas=Адольфас, Adomas=Адомас, Aivaras=Айварас, Albertas=Альбертас
  Albinas=Альбинас, Aleksandras=Александрас, Alfonsas=Альфонсас, Alfredas=Альфредас
  Algimantas=Альгимантас, Algirdas=Альгирдас, Algis=Альгис, Alvydas=Альвидас
  Andrius=Андрюс, Antanas=Антанас, Arnas=Арнас, Artūras=Артурас, Arūnas=Арунас
  Arvydas=Арвидас, Audrius=Аудрюс, Augustas=Аугустас, Augustinas=Аугустинас
  Aurimas=Ауримас, Baltramiejus=Балтрамеюс, Balys=Балис, Benas=Бенас
  Benediktas=Бенедиктас, Bogdanas=Богданас, Bronius=Бронюс, Butautas=Бутаутас
  Česlovas=Чесловас, Dainius=Дайнюс, Darius=Дарюс, Deividas=Дейвидас, Dimitras=Димитрас
  Domantas=Домантас, Dominykas=Доминикас, Donatas=Донатас, Dovydas=Довидас
  Edgaras=Эдгарас, Edmundas=Эдмундас, Eduardas=Эдуардас, Edvinas=Эдвинас
  Egidijus=Эгидиюс, Ernestas=Эрнестас, Eugenijus=Эугениюс, Evaldas=Эвалдас
  Feliksas=Феликсас, Gabrielius=Габриэлюс, Gediminas=Гедиминас, Giedrius=Гедрюс
  Gintaras=Гинтарас, Gintautas=Гинтаутас, Grigalius=Григалюс, Gytis=Гитис
  Henrikas=Хенрикас, Herkus=Геркус, Ignas=Игнас, Israel=Исраэль, Jaunius=Яунюс
  Jaunutis=Яунутис, Jeronimas=Йеронимас, Jogaila=Йогайла, Jokūbas=Йокубас
  Jonušas=Йонушас, Juozapas=Юозапас, Juozas=Юозас, Jurgis=Юргис, Jurša=Юрша, Justas=Юстас
  Justinas=Юстинас, Kajus=Каюс, Karigaila=Каригайла, Karijotas=Кариётас, Karolis=Каролис
  Kasparas=Каспарас, Kazimieras=Казимерас, Kazys=Казис, Kęstutis=Кястутис
  Konstantinas=Константинас, Kostas=Костас, Kristupas=Криступас, Laurynas=Лауринас
  Lengvenis=Лянгвянис, Leonas=Леонас, Linas=Линас, Liubartas=Любартас, Liudas=Людас
  Liudvikas=Людвикас, Mantas=Мантас, Marius=Марюс, Markas=Маркас, Martynas=Мартинас
  Matas=Матас, Merkelis=Мяркялис, Mikalojus=Микалоюс, Mikas=Микас, Mikhail=Михаил
  Mindaugas=Миндаугас, Motiejus=Мотеюс, Mykolas=Миколас, Nerijus=Нериюс, Nikolay=Николай
  Paulius=Паулюс, Petras=Пятрас, Pijus=Пиюс, Povilas=Повилас, Pranas=Пранас
  Pranciškus=Пранцишкус, Radvila=Радвила, Raimundas=Раймундас, Ramūnas=Рамунас
  Remigijus=Ремигиюс, Ričardas=Ричардас, Rimantas=Римантас, Robertas=Робертас
  Rokas=Рокас, Rolandas=Роландас, Romas=Ромас, Rumbaudas=Румбаудас, Rytis=Ритис
  Šarūnas=Шарунас, Saulius=Саулюс, Sigitas=Сигитас, Simonas=Симонас, Skirgaila=Скиргайла
  Skuminas=Скуминас, Stanislovas=Станисловас, Stankus=Станкус, Stasys=Стасис
  Steponas=Степонас, Sudimantas=Судимантас, Sudivojus=Судивоюс, Švitrigaila=Свитригайла
  Tadas=Тадас, Tautgirdas=Таутгирдас, Tautvilas=Таутвилас, Tautvydas=Таутвидас
  Teodoras=Теодорас, Tomas=Томас, Traidenis=Трайденис, Vaclovas=Вацловас
  Vaidotas=Вайдотас, Vaitiekus=Вайтекус, Valdas=Валдас, Valerijonas=Валерийонас
  Vidmantas=Видмантас, Viktoras=Викторас, Vilius=Вилюс, Vincas=Винцас, Vladas=Владас
  Vygantas=Вигантас, Vytautas=Витаутас, Zenonas=Зенонас, Žygimantas=Жигимантас

  Agnė=Агне, Agnija=Агния, Aigustė=Айгусте, Aistė=Айсте, Akvilė=Аквиле, Albina=Альбина
  Aldona=Альдона, Amelija=Амелия, Angelė=Ангеле, Antanina=Антанина, Asta=Аста
  Audronė=Аудроне, Aušra=Аушра, Barbora=Барбора, Birutė=Бируте, Brigita=Бригита
  Bronė=Броне, Chana=Хана, Daiva=Дайва, Dalia=Даля, Danguolė=Дангуоле, Danutė=Дануте
  Darata=Дарата, Deimantė=Дейманте, Donata=Доната, Dovilė=Довиле, Edita=Эдита, Eglė=Эгле
  Elija=Элия, Elvyra=Эльвира, Elžbieta=Эльжбета, Emilija=Эмилия, Eugenija=Эугения
  Evelina=Эвелина, Fedora=Федора, Felicija=Фелиция, Gabija=Габия, Gabrielė=Габриэле
  Genovaitė=Геновайте, Giedrė=Гедре, Gintarė=Гинтаре, Grazhina=Гражина, Ieva=Иева
  Indrė=Индре, Iveta=Ивета, Jadvyga=Ядвига, Joana=Йоана, Jovita=Йовита, Julija=Юлия
  Jūratė=Юрате, Jurga=Юрга, Jurgita=Юргита, Juzė=Юзе, Kamilė=Камиле
  Konstancija=Констанция, Kotryna=Котрина, Ksawera=Ксавера, Laima=Лайма, Laimutė=Лаймуте
  Lėja=Лея, Leokadija=Леокадия, Lidija=Лидия, Liepa=Лиепа, Liucija=Люция, Loreta=Лорета
  Luknė=Лукне, Lyudmila=Людмила, Marcjanna=Марцианна, Marija=Мария, Marijona=Марийона
  Maryam=Марьям, Matilda=Матильда, Miklausė=Миклаусе, Milda=Мильда, Nijolė=Нийоле
  Ona=Она, Patricija=Патриция, Petronėlė=Петронеле, Raina=Райна, Rasa=Раса
  Rimgailė=Римгайле, Rūta=Рута, Salomėja=Саломея, Simona=Симона, Sofija=София, Sonia=Соня
  Stanislava=Станислава, Stasė=Стасе, Teodora=Теодора, Ugnė=Угне, Urte=Урте, Vaida=Вайда
  Valerija=Валерия, Vanda=Ванда, Vasilisa=Василиса, Viktorija=Виктория
  Viktoriya=Виктория, Vilija=Вилия, Vilma=Вильма, Violeta=Виолета, Virginija=Виргиния
  Zita=Зита, Živilė=Живиле, Zofija=Зофия, Zuzana=Зузана
`);

export const surnames = dictionary(`
  Gorski=Гурский
  Abramowitz=Абрамович, Adomaitis=Адомайтис, Aleksandraitis=Александрайтис
  Aleksandravičius=Александравичюс, Alšėniškis=Альшенишкис, Ancker=Анкер
  Andriuškevičius=Андрюшкявичюс, Armonas=Армонас, Astikas=Астикас, Astrauskas=Астраускас
  Bagdonas=Багдонас, Balčiūnas=Бальчюнас, Balsys=Бальсис, Banionis=Банионис
  Baranauskas=Баранаускас, Bartkus=Барткус, Berkman=Беркман, Bernstein=Бернштейн
  Bilevičius=Билявичюс, Biržiška=Биржишка, Budrys=Будрис, Butkus=Буткус
  Čartoriskis=Чарторискис, Chodkevičius=Ходкявичюс, Dalewski=Далевский
  Dambrauskas=Дамбраускас, Dargis=Даргис, Daukša=Даукша, Ereminas=Ереминас
  Feinberg=Фейнберг, Geniušas=Генюшас, Giedraitis=Гедрайтис, Giedroyć=Гедройц
  Glemžaitė=Глемжайте, Goldberg=Гольдберг, Goštautas=Гоштаутас, Gricius=Грицюс
  Grigaitis=Григайтис, Grigonis=Григонис, Grinius=Гринюс, Grybauskas=Грибаускас
  Gudaitis=Гудайтис, Gustaitis=Густайтис, Gutauskas=Гутаускас, Gylys=Гилис
  Hornostajus=Горностаюс, Iljiničius=Ильиничюс, Ivanauskas=Иванаускас
  Jankauskas=Янкаускас, Jasaitis=Ясайтис, Jovaiša=Йовайша, Jurevičius=Юрявичюс
  Kairys=Кайрис, Kaminskas=Каминскас, Kaplan=Каплан, Karosas=Каросас, Karvelis=Карвялис
  Kavaliauskas=Каваляускас, Kazlauskas=Казлаускас, Kęsgaila=Кясгайла
  Kęsgailaitė=Кясгайлайте, Kęstutaitis=Кястутайтис, Kiška=Кишка, Klimas=Климас
  Kovner=Ковнер, Kubilius=Кубилюс, Kudirka=Кудирка, Kukta=Кукта, Kulvietis=Кульветис
  Kupstas=Купстас, Landau=Ландау, Lapinskas=Лапинскас, Levitan=Левитан
  Mackevičius=Мацкявичюс, Mandelshtam=Мандельштам, Manvydas=Манвидас
  Marcinkevičius=Марцинкявичюс, Markauskas=Маркаускас, Masiulis=Масюлис
  Matulionis=Матулёнис, Mažvydas=Мажвидас, Mickevičius=Мицкявичюс
  Mikalauskas=Микалаускас, Milašius=Милашюс, Mockus=Моцкус, Motiejūnas=Мотеюнас
  Navickas=Навицкас, Nemira=Немира, Norkus=Норкус, Pacas=Пацас, Parczewski=Парчевский
  Paulauskas=Паулаускас, Petkūnas=Пяткунас, Petraitis=Пятрайтис, Petrauskas=Пятраускас
  Petrulis=Пятрулис, Piłsudski=Пилсудский, Plebański=Плебанский, Plechavičius=Плехавичюс
  Pocius=Поцюс, Rabinovich=Рабинович, Rabinowitz=Рабинович, Radvanas=Радванас
  Radvilaitė=Радвилайте, Rakauskas=Ракаускас, Ramanauskas=Раманаускас
  Rėklaitis=Реклайтис, Rouba=Роуба, Ruzgys=Рузгис, Rymkiewicz=Рымкевич
  Sakalauskas=Сакалаускас, Šalčius=Шальчюс, Sanguška=Сангушка, Sapiega=Сапега
  Savickas=Савицкас, Shapira=Шапиро, Siemaszko=Семашко, Šimkus=Шимкус
  Sleńdziński=Слендзинский, Šliūpas=Шлюпас, Staniewicz=Станевич, Stankevičius=Станкявичюс
  Staugaitis=Стаугайтис, Steinberg=Штейнберг, Tiškevičius=Тишкявичюс
  Tyszkiewicz=Тышкевич, Urbonas=Урбонас, Vailokaitis=Вайлокайтис, Vaitkus=Вайткус
  Valaitis=Валайтис, Valimantaitis=Валимантайтис, Vanagas=Ванагас
  Vasiliauskas=Василяускас, Vileišis=Вилейшис, Vilentas=Вилентас, Vilkaitis=Вилкайтис
  Vitkauskas=Виткаускас, Węsławski=Венславский, Žadeikis=Жадейкис, Załuski=Залуский
  Zdanovich=Зданович, Žilinskas=Жилинскас, Žukauskas=Жукаускас
  Žygimantaitis=Жигимантайтис
`);

export const places = dictionary("");

export const titles = dictionary("");
