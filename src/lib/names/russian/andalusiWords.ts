import { dictionary } from "./compose";

/**
 * Арабы и евреи средневековых Испании и Португалии по-русски.
 *
 * - арабские имена — как в русских книгах по истории: Юсуф, Абд ар-Рахман;
 *   артикль сливается с согласной: `al-Rundi` — «ар-Рунди»;
 * - еврейские, где есть библейское имя, — по Библии: Моисей, Соломон.
 */
export const given = dictionary(`
  Abbas=Аббас, Abd al-Majid=Абд аль-Маджид, Abd al-Malik=Абд аль-Малик
  Abd al-Munim=Абд аль-Муним, Abd al-Rahman=Абд ар-Рахман, Abdallah=Абдаллах, Ahmad=Ахмад
  Aisha=Аиша, Ali=Али, Amina=Амина, Asima=Асима, Buthaina=Бутайна, Faraj=Фарадж
  Fatima=Фатима, Ghalib=Галиб, Hafs=Хафс, Hafsa=Хафса, Hasan=Хасан, Hazim=Хазим
  Hisham=Хишам, Ibrahim=Ибрахим, Idris=Идрис, Ismail=Исмаил, Jamila=Джамиля
  Khadija=Хадиджа, Lubb=Лубб, Lubna=Лубна, Maryam=Марьям, Muhammad=Мухаммад, Muhja=Мухджа
  Mundhir=Мундир, Musa=Муса, Mutarrif=Мутарриф, Nasr=Наср, Nazhun=Назхун, Qasim=Касим
  Rashid=Рашид, Said=Саид, Salih=Салих, Sara=Сара, Subh=Субх, Sulayman=Сулейман, Umar=Умар
  Umm al-Kiram=Умм аль-Кирам, Umm al-Sad=Умм ас-Сад, Wallada=Валлада, Yahya=Яхья
  Yusuf=Юсуф, Zayd=Зейд, Zaynab=Зейнаб

  Abraham=Авраам, Baruch=Барух, Benvenida=Бенвенида, Gracia=Грасия, Hasdai=Хасдай
  Isaac=Исаак, Joseph=Иосиф, Judah=Иуда, Meir=Меир, Moses=Моисей, Qasmuna=Касмуна
  Samuel=Самуил, Solomon=Соломон, Todros=Тодрос, Zerachiah=Зерахия
`);

/** Арабская нисба говорит, откуда человек, и меняется по роду. */
export const surnames = dictionary(`
  al-Baji=аль-Баджи, al-Bajiyya=аль-Баджия, al-Batalyawsi=аль-Батальяуси
  al-Batalyawsiyya=аль-Батальяусия, al-Bayyasi=аль-Байяси, al-Bayyasiyya=аль-Байясия
  al-Dani=ад-Дани, al-Daniyya=ад-Дания, al-Gharnati=аль-Гарнати, al-Gharnatiyya=аль-Гарнатия
  al-Ishbili=аль-Ишбили, al-Ishbiliyya=аль-Ишбилия, al-Jayyani=аль-Джайяни
  al-Jayyaniyya=аль-Джайяния, al-Mirtuli=аль-Миртули, al-Mirtuliyya=аль-Миртулия
  al-Mursi=аль-Мурси, al-Mursiyya=аль-Мурсия, al-Qurtubi=аль-Куртуби
  al-Qurtubiyya=аль-Куртубия, al-Riquti=ар-Рикути, al-Riqutiyya=ар-Рикутия
  al-Rundi=ар-Рунди, al-Rundiyya=ар-Рундия, al-Saraqusti=ас-Саракусти
  al-Saraqustiyya=ас-Саракустия, al-Shantamari=аш-Шантамари, al-Shantamariyya=аш-Шантамария
  al-Shantarini=аш-Шантарини, al-Shantariniyya=аш-Шантариния, al-Sharishi=аш-Шариши
  al-Sharishiyya=аш-Шаришия, al-Shatibi=аш-Шатиби, al-Shatibiyya=аш-Шатибия
  al-Turtushi=ат-Туртуши, al-Turtushiyya=ат-Туртушия, al-Tutili=ат-Тутили
  al-Tutiliyya=ат-Тутилия, al-Zahrawi=аз-Захрави, al-Zahrawiyya=аз-Захравия

  Abulafia=Абулафия, Gikatilla=Гикатилья, Halevi=Галеви, Kimhi=Кимхи, ibn Ezra=ибн Эзра
  ibn Gabirol=ибн Габироль, ibn Naghrillah=ибн Нагрила, ibn Shaprut=ибн Шапрут
  ibn Tibbon=ибн Тиббон
`);

/** Титулы этих народов и те общие, которые здесь значат не то, что в других странах. */
export const titles = dictionary(`
  Amir=Эмир, Amira=Принцесса, Hajib=Хаджиб, Vizier=Визирь, Governor=Наместник/Наместница
  Qaid=Каид, Qadi=Кади, Faqih=Факих, Imam=Имам, Shaykh=Шейх, Shaykha=Шейха, Katib=Писарь
  Sayyida=Госпожа, Hurra=Благородная, Scholar=Учёный, Poet=Поэт/Поэтесса, Astronomer=Астроном

  Nagid=Нагид, Nasi=Наси, Rabbi=Рабби, Dayan=Даян, Hazzan=Кантор
  Translator=Переводчик/Переводчица, Treasurer=Казначей
`);
