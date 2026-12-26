import { dictionary } from "./compose";

/**
 * Венгрия по звучанию: «Дьёрдь», «Иштван», «Ласло», «Жофия». Венгры Словакии и
 * Румынии берут имена отсюда же. Отчество `Árpád fia` — «сын Арпада».
 */
export const given = dictionary(`
  Roland=Роланд, Henrik=Хенрик
  Felicie=Фелиция, Simon=Шимон, Ádám=Адам, Ágost=Агошт, Ágoston=Агоштон, Ákos=Акош
  Aladár=Аладар, Alajos=Алайош, Alfréd=Альфред, Álmos=Алмош, Ambrus=Амбруш, Andor=Андор
  András=Андраш, Antal=Антал, Apor=Апор, Árbóc=Арбоц, Ármin=Армин, Áron=Арон, Árpád=Арпад
  Artúr=Артур, Asztrik=Астрик, Attila=Аттила, Aurél=Аурел, Balázs=Балаж, Balduin=Балдуин
  Bálint=Балинт, Bánk=Банк, Barnabás=Барнабаш, Béla=Бела, Bence=Бенце, Benedek=Бенедек
  Benjámin=Беньямин, Bernát=Бернат, Bertalan=Берталан, Bőd=Бёд, Boldizsár=Болдижар
  Botond=Ботонд, Bulcsú=Булчу, Buzád=Бузад, Csaba=Чаба, Csák=Чак, Csanád=Чанад
  Dániel=Даниэль, Dávid=Давид, Demeter=Деметер, Dénes=Денеш, Dezső=Дежё, Domokos=Домокош
  Domonkos=Домонкош, Écs=Эч, Ede=Эде, Elek=Элек, Elemér=Элемер, Előd=Элёд, Emil=Эмиль
  Endre=Эндре, Ernő=Эрнё, Ernye=Эрнье, Ervin=Эрвин, Falicsi=Фаличи, Farkas=Фаркаш
  Ferenc=Ференц, Finta=Финта, Frigyes=Фридьеш, Füle=Фюле, Fülöp=Фюлёп, Gábor=Габор
  Gáspár=Гашпар, Gedeon=Гедеон, Gergely=Гергей, Gergő=Гергё, Géza=Геза, Gusztáv=Густав
  György=Дьёрдь, Győző=Дьёзё, Gyula=Дьюла, Huba=Хуба, Hugó=Хуго, Ignác=Игнац, Imre=Имре
  István=Иштван, Iván=Иван, Izidor=Изидор, Izsép=Ижеп, Jakab=Якаб, Ján=Ян, János=Янош
  Jenő=Йенё, Jób=Йоб, Jozef=Йозеф, József=Йожеф, Jutocsa=Юточа, Kalán=Калан
  Kálmán=Кальман, Károly=Карой, Ketel=Кетель, Kocsárd=Кочард, Konrád=Конрад
  Kornél=Корнель, Kristóf=Криштоф, Krisztián=Кристиан, Lajos=Лайош, László=Ласло
  Lázár=Лазар, Lél=Лель, Lénárd=Ленард, Leó=Лео, Levente=Левенте, Lipót=Липот
  Lodomér=Лодомер, Loránd=Лоранд, Lőrinc=Лёринц, Lukács=Лукач, Manó=Мано, Marcell=Марцелл
  Márk=Марк, Márton=Мартон, Martyrius=Мартириус, Máté=Мате, Mátyás=Матьяш
  Menyhért=Меньхерт, Merkúr=Меркур, Mihály=Михай, Miklós=Миклош, Mikó=Мико, Miksa=Микша
  Milán=Милан, Mizse=Миже, Mojs=Мойш, Mór=Мор, Móric=Мориц, Mózes=Мозеш, Nándor=Нандор
  Nehémiás=Нехемиаш, Ödön=Эдён, Olivér=Оливер, Ond=Онд, Opos=Опош, Orbán=Орбан, Örs=Эрш
  Osvát=Ошват, Oszkár=Оскар, Ottó=Отто, Özséb=Эжеб, Pál=Пал, Péter=Петер, Pósa=Поша
  Prokuj=Прокуй, Rezső=Режё, Richárd=Рихард, Róbert=Роберт, Salamon=Шаламон, Samu=Шаму
  Sámuel=Шамуэль, Sándor=Шандор, Saul=Саул, Sebestyén=Шебештьен, Szabolcs=Саболч
  Szilárd=Силард, Taksony=Такшонь, Tamás=Тамаш, Tekus=Текуш, Tétény=Тетень, Tibor=Тибор
  Tivadar=Тивадар, Tódor=Тодор, Ugrin=Угрин, Vata=Вата, Vazul=Вазул, Vid=Вид
  Viktor=Виктор, Vilmos=Вильмош, Vince=Винце, Zalán=Залан, Zolta=Золта, Zoltán=Золтан
  Zombor=Зомбор, Zsigmond=Жигмонд, Zsolt=Жольт, Zsombor=Жомбор

  Adél=Адель, Adelhaid=Адельгейда, Adrienn=Адриенн, Ágnes=Агнеш, Ágota=Агота
  Agrippina=Агриппина, Alojzia=Алойзия, Amália=Амалия, Anett=Анетт, Anikó=Анико
  Anna=Анна, Annamária=Аннамария, Antónia=Антония, Apollónia=Аполлония, Aranka=Аранка
  Auguszta=Аугуста, Beáta=Беата, Bella=Белла, Bernadett=Бернадетт, Berta=Берта
  Blanka=Бланка, Boglárka=Богларка, Borbála=Борбала, Cecília=Цецилия, Csilla=Чилла
  Diána=Диана, Dóra=Дора, Dorina=Дорина, Dorottya=Доротья, Edina=Эдина, Edit=Эдит
  Eleonóra=Элеонора, Elza=Эльза, Emese=Эмеше, Emília=Эмилия, Emma=Эмма, Enikő=Энике
  Erzsébet=Эржебет, Erzsi=Эржи, Eszter=Эстер, Etelka=Этелька, Eufémia=Эуфемия
  Eufrozina=Эуфрозина, Eugénia=Эугения, Éva=Эва, Fanni=Фанни, Fenenna=Фененна
  Flóra=Флора, Franciska=Франциска, Fruzsina=Фружина, Gabriella=Габриэлла
  Gertrúd=Гертруд, Gitta=Гитта, Gizella=Гизелла, Gréta=Грета, Gyöngyi=Дьёндьи
  Györgyi=Дьёрдьи, Hedvig=Хедвиг, Hermin=Хермин, Ibolya=Ибойя, Ida=Ида, Ildikó=Ильдико
  Ilka=Илка, Ilma=Илма, Ilona=Илона, Ilonka=Илонка, Irén=Ирен, Izabella=Изабелла
  Janka=Янка, Jolán=Йолан, Jozefa=Йозефа, Judit=Юдит, Júlia=Юлия, Julianna=Юлианна
  Jusztina=Юстина, Karolina=Каролина, Kata=Ката, Katalin=Каталин, Kinga=Кинга
  Kitti=Китти, Klára=Клара, Konstancia=Констанция, Kornélia=Корнелия, Krisztina=Кристина
  Kunigunda=Кунигунда, Laura=Лаура, Léna=Лена, Lenke=Ленке, Lili=Лили, Lilien=Лилиен
  Lilla=Лилла, Lívia=Ливия, Luca=Луца, Lujza=Луйза, Magda=Магда, Magdolna=Магдольна
  Margit=Маргит, Maria=Мария, Mária=Мария, Mariska=Маришка, Márta=Марта, Matild=Матильд
  Melinda=Мелинда, Mónika=Моника, Nikolett=Николетт, Noémi=Ноэми, Nóra=Нора, Odola=Одола
  Olga=Ольга, Orsolya=Оршойя, Paula=Паула, Paulina=Паулина, Piroska=Пирошка, Réka=Рэка
  Róza=Роза, Rozália=Розалия, Rózsa=Роза, Rózsi=Рози, Sára=Шара, Sári=Шари
  Sarolt=Шарольт, Sarolta=Шарольта, Stefánia=Стефания, Szeréna=Серена, Szidónia=Сидония
  Szilvia=Сильвия, Teréz=Терез, Terézia=Терезия, Tímea=Тимеа, Tünde=Тюнде
  Valéria=Валерия, Vera=Вера, Veronika=Вероника, Viktória=Виктория, Vilma=Вильма
  Virág=Вираг, Zita=Зита, Zoé=Зоэ, Zsófia=Жофия, Zsuzsa=Жужа, Zsuzsanna=Жужанна
`);

export const surnames = dictionary(`
  Abonyi=Абони, Almásy=Алмаши, Andrássy=Андраши, Angyal=Андял, Apponyi=Аппони
  Asztalos=Асталош, Balassa=Балашша, Balla=Балла, Balog=Балог, Balogh=Балог, Bánffy=Банфи
  Barabás=Барабаш, Bartha=Барта, Batthyány=Баттяни, Beniczky=Беницкий/Беницкая
  Beöthy=Бёти, Bethlen=Бетлен, Bíró=Биро, Bognár=Богнар, Bornemisza=Борнемисса
  Boros=Борош, Bródy=Броди, Buday=Будаи, Csáky=Чаки, Császár=Часар, Csizmadia=Чизмадия
  Deák=Деак, Dessewffy=Дежёфи, Erdélyi=Эрдейи, Erdődy=Эрдёди, Fábián=Фабиан
  Faragó=Фараго, Fáy=Фаи, Fazekas=Фазекаш, Fehér=Фехер, Fekete=Фекете, Ferenczi=Ференци
  Ferenczy=Ференци, Festetics=Фештетич, Fodor=Фодор, Gaál=Гал, Gál=Гал, Garai=Гараи
  Gerő=Герё, Gulyás=Гуяш, Győrffy=Дьёрфи, Győry=Дьёри, Hajdu=Хайду, Halász=Халас
  Havas=Хаваш, Hegedűs=Хегедюш, Horváth=Хорват, Hunyady=Хуньяди, Huszár=Хусар
  Jankovich=Янкович, Jeszenszky=Есенский/Есенская, Juhász=Юхас, Kállay=Каллаи
  Kalmár=Кальмар, Kanizsai=Канижаи, Kardos=Кардош, Károlyi=Каройи, Katona=Катона
  Kelemen=Келемен, Kemény=Кемень, Kertész=Кертес, Király=Кирай, Kiss=Киш, Kocsis=Кочиш
  Kornis=Корниш, Kovács=Ковач, Kováts=Ковач, Kozma=Козма, Kun=Кун, Lakatos=Лакатош
  Láng=Ланг, Lányi=Ланьи, Lengyel=Лендьел, Lónyay=Лоняи, Magyar=Мадьяр, Major=Майор
  Márkus=Маркуш, Mészáros=Месарош, Mikes=Микеш, Molnár=Молнар, Nagy=Надь, Nemes=Немеш
  Német=Немет, Németh=Немет, Némethy=Немети, Novák=Новак, Oláh=Олах, Pálffy=Палфи
  Pap=Пап, Papp=Папп, Pásztor=Пастор, Pejácsevich=Пеячевич, Perczel=Перцель
  Perényi=Перени, Pintér=Пинтер, Podmaniczky=Подманицкий/Подманицкая, Pogány=Погани
  Pongrácz=Понграц, Rácz=Рац, Radó=Радо, Révész=Ревес, Rozgonyi=Розгони, Sipos=Шипош
  Somogyi=Шомодьи, Szabó=Сабо, Szalay=Салаи, Szántó=Санто, Szapáry=Сапари, Szász=Сас
  Széchenyi=Сечени, Széchényi=Сечени, Székely=Секей, Szilágyi=Силадьи, Szirmay=Сирмаи
  Szűcs=Сюч, Takács=Такач, Teleki=Телеки, Tisza=Тиса, Török=Тёрёк, Tóth=Тот, Vágó=Ваго
  Vajda=Вайда, Várady=Варади, Varga=Варга, Vass=Вашш, Vay=Ваи, Vécsey=Вечеи, Veres=Вереш
  Veress=Вереш, Vincze=Винце, Weisz=Вайс, Wenckheim=Венкхайм
`);

export const places = dictionary(`
  Esztergom=Эстергома, Fehérvár=Фехервара, Veszprém=Веспрема, Bihar=Бихара, Zala=Залы
  Somogy=Шомодя, Nyitra=Нитры, Sopron=Шопрона, Pécs=Печа, Győr=Дьёра, Csanád=Чанада
  Vác=Ваца, Kalocsa=Калочи, Kéza=Кезы, Szepes=Сепеша, Pozsony=Пожоня
`);

export const titles = dictionary(`Hussar=Гусар`);
