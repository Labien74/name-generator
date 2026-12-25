/**
 * Ближний Восток и Северная Африка, 600–1800, по странам: Wikidata (CC0),
 * 25 декабря 2026. Запросы, размер когорт и решения — в README импорта.
 *
 * До v0.52.0 здесь были две культуры на весь регион: `mena`, где перс, магрибец
 * и мекканец лежали в одном списке, и `ottoman`. Общий список остался строкой
 * «Arab & Persian lands before 1800», страны получили свои.
 *
 * - **Слаги, а не коды стран.** Код `EG` держит клетки с 1800 года, и правило
 *   женской нисбы, повешенное на него, задело бы современные фамилии.
 * - **`hejaz` — строка Саудовской Аравии**, `seljuk` — Турция 1100–1300.
 * - **Арабский костяк общий.** Мужской — самые частые имена века у всех стран,
 *   женский — почти весь список: в Египте своих 2, 5, 1 и 2 имени по полосам, в
 *   Палестине 0, 0, 1 и 0. Имена эти записаны в общем фонде региона.
 * - **Клетка есть, если своих мужских имён записано не меньше десяти.** Пустые
 *   с цифрами — в README.
 * - **Копты, марониты и евреи не добавлены**: это отдельные культуры со своими
 *   вторыми элементами, а не строчка в арабском списке.
 */
import data from "../data-import/middle-east-premodern-names.json";

export type MiddleEastBand = "600_1100" | "1100_1300" | "1300_1550" | "1550_1800";
type ByCulture = Record<string, string[]>;
type ByGender = Record<"male" | "female", ByCulture>;
type ByBand<T> = Record<MiddleEastBand, T>;

/** Составное имя держит подчёркивание: `Abd_al-Malik`. */
const words = (text: string) =>
  text
    .trim()
    .split(/\s+/)
    .map((word) => word.replaceAll("_", " "));

/** Только подсчёт: имя записано в этой стране, в этом веке и у этого пола. */
export const middleEastCounted: ByBand<{
  male: ByCulture;
  female: ByCulture;
  seconds: ByCulture;
}> = data;

/** Добор: записано в той же стране, но веком раньше или позже. */
export const MIDDLE_EAST_FROM_NEIGHBOUR: ByBand<ByGender> = {
  "600_1100": {
    male: {
      egypt: words("Yahya Umar Uthman"),
      syria: words("Ismail Mansur Yaqub Hibat_Allah"),
      iran: words("Mansur"),
      morocco: words(`
        Abd_al-Rahman Said Hasan Sulayman Uthman Salih Yaqub Abd_al-Mumin
      `),
      tunisia: words("Umar"),
      algeria: words("Ibrahim Yahya Umar Musa Uthman"),
      palestine: words("Isa Yaqub"),
      yemen: words("Muhammad Said Ayyub"),
    },
    female: {
      egypt: words("Fatima Rabia Zaynab"),
      syria: words("Aisha Amina Asiya Fatima Khadija Latifa Maryam Safiya"),
      iraq: words("Zumurrud"),
      tunisia: words("Aisha"),
      hejaz: words("Maryam"),
    },
  },
  "1100_1300": {
    male: {
      egypt: words("Abd_al-Aziz Mubarak Ishaq Yaqub Dawud Qasim Said Qalawun"),
      syria: words("Sulayman Abd_al-Wahid Abd_al-Karim Husayn Said"),
      iraq: words(`
        Umar Mansur Abd_al-Aziz Salih Uthman Abdallah Ishaq Dawud Abd_al-Wahid
        Hibat_Allah Yunus
      `),
      iran: words("Ibrahim Shahriyar Rustam Bahram"),
      morocco: words(`
        Musa Abd_al-Aziz Isa Abdallah Qasim Abd_al-Malik Ziri Tamim Faris
        Maymun Ghazi
      `),
      algeria: words(`
        Yusuf Abd_al-Rahman Hasan Sulayman Isa Abdallah Yaqub Hamza Husayn
        Said Hammad Badis Ziri Buluggin
      `),
      palestine: words(`
        Ahmad Ali Yahya Abd_al-Rahman Musa Abdallah Qasim Said Baha_al-Din
        Shams_al-Din
      `),
      yemen: words(`
        Ahmad Ibrahim Abd_al-Rahman Umar Musa Ismail Hasan Abd_al-Aziz
        Sulayman Salih Uthman Idris Abdallah Yaqub Abd_al-Karim Husayn
      `),
      hejaz: words(`
        Yusuf Yahya Abd_al-Rahman Umar Musa Ismail Mansur Hasan Abd_al-Aziz
        Sulayman Mahmud Isa Salih Uthman Abdallah Ishaq Dawud Qasim Hamza
        Husayn Said Hashim
      `),
      seljuk: words("Ertugrul Hasan Celaleddin Savci Turgut"),
    },
    female: {
      iraq: words("Sarah Hafsa Khadija Layla Safiya Zubaidah Faridah"),
      iran: words(`
        Khadija Maryam Terken Gawhar Jahan Mahinbanu Pari Parikhan Roshanak
        Shahrbanu Shirin Razieh Rabia Ayesha
      `),
      morocco: words("Kanzah Fannu Zahra"),
      yemen: words("Arwa Layla Maymunah"),
      hejaz: words(`
        Aisha Amina Asma Fatima Hafsa Hamidah Jamila Khadija Khawlah Layla
        Safiya Sakina Zaynab Faridah Durrah Ramla
      `),
      seljuk: words("Hafsa Hundi Aise Amine Raziyye"),
    },
  },
  "1300_1550": {
    male: {
      egypt: words(`
        Yahya Ismail Hasan Abdallah Musa Salih Said Uthman Isa Sulayman Nasir
      `),
      syria: words(`
        Hasan Mahmud Abd_al-Aziz Abdallah Husayn Salih Said Qasim Isa Hamza
        Salim Abd_al-Latif Sulayman Hibat_Allah
      `),
      iraq: words(`
        Abd_al-Rahman Umar Ismail Hasan Abdallah Musa Husayn Said Qasim Uthman
        Isa Hamza Abd_al-Latif Sulayman Dawud Mubarak Jalal_al-Din Zakariya
        Abd_al-Hamid
      `),
      iran: words("Shahrukh Iskandar"),
      morocco: words(`
        Umar Ismail Hasan Salih Said Abd_al-Rahim Sulayman Abu_al-Qasim Zaydan
        Idris
      `),
      tunisia: words("Ali Ibrahim Umar Mahmud Mansur Husayn Said"),
      algeria: words("Yahya Umar Ismail Qasim Yaghmurasan"),
      palestine: words("Ibrahim Yusuf Yahya Umar Hasan Musa Husayn Isa Ala_al-Din"),
      lebanon: words("Ahmad Umar Abdallah Fakhr_al-Din Haydar Mulhim Bashir"),
      yemen: words("Yusuf Salih Said Isa"),
      hejaz: words("Ibrahim Abdallah Uthman Isa Abd_al-Wahhab Abd_al-Latif Sulayman"),
      ottoman: words("Ramazan"),
    },
    female: {
      egypt: words("Amina Fatima Rabia Zaynab"),
      syria: words("Amina Asiya Latifa Maryam Safiya Sakina Zaynab"),
      iraq: words("Fatima Rabia Zahida"),
      iran: words("Zaynab Shahrbanu Dilaram Zinat Razieh Zubayda"),
      morocco: words("Aisha Fatima Halimah Zaynab"),
      tunisia: words("Aisha Aziza"),
      lebanon: words("Zaynab"),
      yemen: words("Zaynab"),
      hejaz: words("Fatima Maryam"),
    },
  },
  "1550_1800": {
    male: {
      egypt: words(`
        Abd_al-Qadir Mahmud Qasim Abd_al-Wahhab Khalil Salim Mansur
        Abd_al-Rauf Jamal_al-Din
      `),
      syria: words("Yusuf Yahya Abd_al-Wahhab Musa Abd_al-Karim Mansur Nasrallah"),
      iraq: words("Yusuf Yahya Abd_al-Karim"),
      morocco: words("Ibrahim Yahya Isa Uthman Musa Abd_al-Haqq"),
      tunisia: words("Yahya"),
      algeria: words(`
        Yusuf Abd_al-Rahman Husayn Abdallah Isa Khalil Uthman Salim Musa
        Abd_al-Aziz
      `),
      palestine: words("Abd_al-Rahman Khalil Shihab_al-Din"),
      lebanon: words("Ali Ibrahim Ismail Mansur Yunus Baha_al-Din"),
      yemen: words(`
        Ismail Sulayman Abd_al-Latif Salim Musa Abd_al-Karim Abd_al-Malik
      `),
      hejaz: words("Ismail Umar Khalil Barakat Fahd"),
      ottoman: words(`
        Zekeriya Lutfi Hayreddin Haydar Isa Idris Ferhad Dursun Yunus Zulfikar
        Piri Rustem Sinan Semseddin
      `),
    },
    female: {
      egypt: words("Amna"),
      syria: words("Aisha Asma Fatima Khadija"),
      iran: words("Gohar Pari Parikhan Halima Mahinbanu Roshanak Jahan Khayr"),
      morocco: words("Sahaba Zahra Masuda"),
      lebanon: words("Amna"),
    },
  },
};

/** Добор из общего списка региона (`mena-historical-names.json`), поимённый. */
export const MIDDLE_EAST_FROM_FUND: ByBand<ByGender> = {
  "600_1100": {
    male: {
      egypt: words("Tahir"),
      morocco: words("Rashid Qasim Yala Maymun"),
      tunisia: words(`
        Muizz Aghlab Buluggin Ziri Uqba Abd_al-Wahhab Muadh Khalaf Aflah
      `),
      algeria: words("Ghazwan Khalaf"),
      palestine: words("Rawh Dirar Ayub Nafi Zuhayr Jarir"),
      yemen: words("Shurahbil Hamdan Yala Aswad Hajjaj Numan"),
      hejaz: words("Rafi Wahb Suhayl"),
    },
    female: {
      iran: words(`
        Khadija Zaynab Maryam Azarmidokht Banafsha Dilaram Gulnar Jahan
        Mahinbanu Pari Parikhan Roshanak Yasamin Rabia Asma Ghazala Aisha
        Zinat Karima Sakina
      `),
      morocco: words("Khunathah"),
      algeria: words("Kanzah"),
      palestine: words("Hujaymah"),
      yemen: words("Hujaymah Umm_Hakim"),
      hejaz: words("Umm_Haram Umm_Waraqa Thuwaybah Hammanah"),
    },
  },
  "1100_1300": {
    male: {
      egypt: words("Abd_al-Latif Kamil Adil Afdal Mufaddal"),
      morocco: words("Rashid"),
      algeria: words("Mamun Tashfin Rashid"),
      palestine: words("Safi_al-Din Hibat_Allah Nasir"),
      yemen: words("Muzaffar"),
      hejaz: words("Abd_al-Latif Rajih"),
    },
    female: {
      egypt: words("Shams"),
      iraq: words("Shams"),
      iran: words(`
        Zaynab Banafsha Dilaram Gulnar Yasamin Zahida Ghazala Zinat Asma
        Karima Shams
      `),
      algeria: words("Kanzah Shams"),
      palestine: words("Shams"),
      yemen: words("Shams"),
      seljuk: words("Aziza Terken Selcan Seferiye Kulthum"),
    },
  },
  "1300_1550": {
    male: {
      egypt: words("Badr_al-Din Imad_al-Din Muzaffar Qurqmas"),
      syria: words("Budaq"),
      iraq: words("Imad_al-Din Nizam_al-Din Fahd Mahdi Muhanna Shihab_al-Din"),
      iran: words("Qasim Nasrallah Ghiyath_al-Din"),
      tunisia: words("Zakariya Abd_al-Malik Abu_Abdallah Masud Faris Tahir"),
      algeria: words("Abu_Tashufin Maymun Faris Abd_al-Malik Masud"),
      palestine: words("Kamal_al-Din Badr_al-Din Taqi_al-Din Nasir"),
      lebanon: words("Zayn_al-Din Jamal_al-Din"),
      yemen: words("Sharaf_al-Din Abbas Tahir Jamal_al-Din Shams_al-Din"),
      hejaz: words("Shihab_al-Din Taqi_al-Din"),
    },
    female: {
      egypt: words("Shams"),
      iran: words("Gulnar Banafsha Yasamin Ghazala Terken Shams Sakina"),
      morocco: words("Kanzah"),
      tunisia: words("Shams"),
      algeria: words("Kanzah Shams"),
      palestine: words("Shams"),
      lebanon: words("Shams"),
      yemen: words("Arwa Shams"),
      hejaz: words("Shams"),
    },
  },
  "1550_1800": {
    male: {
      egypt: words("Nur_al-Din Abd_al-Baqi Badr Nasir"),
      iraq: words("Mahdi Jafar Hadi"),
      morocco: words("Abd_al-Majid Rashid Masud"),
      algeria: words("Khidr Rajab Murad Nasir"),
      palestine: words("Hashim Nur_al-Din Abdul_Ghani Nasir Fathallah"),
      lebanon: words("Zayn_al-Din"),
      yemen: words("Zayd Sharaf_al-Din Abd_al-Hadi Hadi Hashim Abbas"),
      hejaz: words("Masud Hashim Nasir"),
      oman: words("Rashid Sinan"),
    },
    female: {
      iraq: words("Adila Shams"),
      iran: words("Yasamin Gulnar Sakina Banafsha"),
      morocco: words("Kanzah"),
      tunisia: words("Shams"),
      algeria: words("Kanzah Shams"),
      palestine: words("Shams Amna"),
      lebanon: words("Shams"),
      yemen: words("Arwa Shams"),
      hejaz: words("Shams Umm_Kulthum"),
    },
  },
};

/** Арабский костяк века: им дополнены все арабские страны. */
export const ARAB_MEN: ByBand<string[]> = {
  "600_1100": words(`
    Muhammad Ahmad Ali Ibrahim Yahya Abd_al-Rahman Umar Musa Said Ismail Hasan
    Malik Jafar Ishaq Sulayman Yusuf Khalid Zayd Husayn Uthman Abdallah
    Abd_al-Aziz Salih Isa Ubayd_Allah Abd_al-Malik Nasr Hisham Harun Mansur Yaqub
    Sahl Yunus
  `),
  "1100_1300": words(`
    Muhammad Ahmad Ali Ibrahim Yusuf Yahya Abd_al-Rahman Umar Musa Ismail Mansur
    Hasan Abd_al-Aziz Abd_al-Salam Sulayman Mahmud Isa Salih Uthman Idris Mubarak
    Abdallah Ishaq Yaqub Dawud Abd_al-Wahid Abd_al-Karim Qasim Hamza Husayn Said
  `),
  "1300_1550": words(`
    Muhammad Ahmad Ali Ibrahim Yusuf Abd_al-Rahman Yahya Umar Ismail Hasan Mahmud
    Mansur Khalil Abd_al-Aziz Abdallah Musa Husayn Salih Said Abd_al-Rahim Qasim
    Uthman Isa Hamza Salim Abd_al-Wahhab Abd_al-Latif Abu_Bakr Sulayman Dawud
  `),
  "1550_1800": words(`
    Muhammad Ahmad Ali Ibrahim Yusuf Abd_al-Rahman Ismail Yahya Mustafa Umar
    Abd_al-Qadir Said Husayn Hasan Abdallah Mahmud Qasim Sulayman Abd_al-Wahhab
    Isa Khalil Salih Abd_al-Latif Uthman Salim Musa Hamid Abd_al-Karim Mansur
    Ramadan
  `),
};

const ARAB_WOMEN_EARLY = words(`
  Aisha Amina Arwa Asma Asiya Azza Buthaina Fatima Hafsa Hamidah Hind Jamila Khadija
  Khawlah Kulthum Latifa Layla Lubaba Lubna Maryam Maymunah Nusaybah Rabia Ramla
  Safiya Sakina Sawda Umama Zaynab Zubaidah
`);
const ARAB_WOMEN_LATE = words(`
  Aisha Amina Asma Asiya Aziza Fatima Hafsa Halimah Hamidah Jamila Karima Khadija
  Khawlah Latifa Layla Lubna Maryam Maymunah Rabia Safiya Sakina Zahida Zaynab
  Zubaidah Faridah Afifah Qamar Durrah Kulthum Ramla
`);
export const ARAB_WOMEN: ByBand<string[]> = {
  "600_1100": ARAB_WOMEN_EARLY,
  "1100_1300": ARAB_WOMEN_LATE,
  "1300_1550": ARAB_WOMEN_LATE,
  "1550_1800": ARAB_WOMEN_LATE,
};

/**
 * Написано руками, не подсчёт: женщины, известные по хроникам, которых выгрузка
 * не отдала, — Шухда из Багдада, Ситт аш-Шам, царица Алам из Забида, Махпери, — и
 * частое `Zahra`.
 */
export const MIDDLE_EAST_WOMEN_BY_HAND: ByBand<ByCulture> = {
  "600_1100": {
    egypt: words("Qatr_al-Nada"),
    iraq: words("Mahbuba"),
    tunisia: words("Umm_al-Ulu Jalajil"),
  },
  "1100_1300": {
    syria: words("Zumurrud Sitt_al-Sham Sitt_al-Wuzara Amat_al-Latif"),
    iraq: words("Shuhda Tajanni"),
    iran: words("Ismat Mahsati"),
    yemen: words("Alam"),
    seljuk: words(`
      Mahperi Ismat Hunat Hadice Chichek Shirin Sacide Burla Nilufer Zeyneb
      Safiyye Rukiyye
    `),
  },
  "1300_1550": {
    egypt: words("Zahra"),
    syria: words("Sitt_al-Arab Dunya Zahra"),
    iraq: words("Zahra"),
    iran: words("Shad-e-Mulk Shirin Alamshah"),
    tunisia: words("Atf Zahra"),
    algeria: words("Zahra"),
    palestine: words("Zahra"),
    lebanon: words("Zahra"),
    yemen: words("Zahra"),
    hejaz: words("Umm_al-Husayn Umm_Hani Kamaliyya Zahra"),
  },
  "1550_1800": {
    egypt: words("Ayn_al-Hayat Zahra"),
    syria: words("Zahra"),
    iraq: words("Zahra"),
    iran: words("Shirin Zahra Kolsum"),
    tunisia: words("Uthmana Mannana Zahra"),
    algeria: words("Zahra"),
    palestine: words("Zahra"),
    lebanon: words("Zahra"),
    yemen: words("Zahra"),
    hejaz: words("Zahra"),
    oman: words("Zahra"),
  },
};

/** Нисбы, записанные в той же стране веком раньше или позже; без артикля. */
export const MIDDLE_EAST_NISBAS_FROM_NEIGHBOUR: ByBand<ByCulture> = {
  "600_1100": {
    egypt: words("Fayyumi Dimyati Aswani"),
    syria: words("Harrani Raqqi Tanukhi Rahbi"),
    iraq: words("Tikriti"),
    iran: words("Urmawi"),
    morocco: words("Sabti Hawwari Fihri"),
    tunisia: words("Mahdawi"),
    algeria: words("Tilimsani Buni Warglani Hawwari Zawawi"),
    yemen: words("Himyari"),
  },
  "1100_1300": {
    egypt: words("Misri Iskandarani Mahalli Kinani"),
    syria: words("Hamawi Himsi Hanbali Maarri"),
    iraq: words("Anbari Asadi"),
    iran: words("Natanzi Yazdi"),
    morocco: words("Lamtuni Tazi Sijilmasi"),
    algeria: words("Qusantini"),
    palestine: words("Ghazzi Ramli Khalili Qaysarani Amili Tabarani Shafii"),
    yemen: words("Sanani Hamdani Adani"),
    hejaz: words(`
      Madani Hashimi Hasani Husayni Ansari Kinani Fakihi Zamzami Hudhali Thaqafi
      Zuhri Sulami
    `),
    seljuk: words(`
      Aksarayi Sivasi Tokadi Amasi Erzincani Karamani Bitlisi Karahisari
      Germiyanoglu Ahi Marasi
    `),
  },
  "1300_1550": {
    egypt: words("Dimyati Fayyumi"),
    syria: words("Salihi Mizzi"),
    iraq: words("Basri Mawsili Irbili Najafi Hiti Kufi Alusi Tikriti"),
    morocco: words("Marrakushi Sabti Dukkali Andalusi"),
    tunisia: words("Tunisi Mahdawi Hawwari Riyahi"),
    algeria: words("Zawawi Hawwari Jazairi Maqqari Buni"),
    palestine: words("Mardawi Alai"),
    lebanon: words("Shihabi Maysi"),
    yemen: words("Yafii Yamani Himyari"),
    hejaz: words("Madani Tabari Murshidi Husayni Yafii"),
  },
  "1550_1800": {
    egypt: words("Misri Manufi"),
    syria: words("Dimashqi Tarabulusi"),
    iraq: words("Hilli"),
    iran: words("Yazdi Kermani Hamadani"),
    morocco: words("Jazuli"),
    algeria: words("Tilimsani Qusantini"),
    palestine: words("Maqdisi Khalili"),
    lebanon: words("Lahham Karaki Nabati Biqai"),
    yemen: words("Ahdal"),
    hejaz: words("Fakihi"),
  },
};

/** Нисбы, написанные руками: города, племена и дома своей страны; без артикля. */
export const MIDDLE_EAST_NISBAS_BY_HAND: ByBand<ByCulture> = {
  "600_1100": {
    egypt: words("Tinnisi Khawlani Lakhmi Hadrami Shatibi Fustati Saidi"),
    syria: words("Hamawi Ghassani Tadmuri Umawi"),
    iraq: words("Harbi"),
    iran: words("Nahawandi"),
    morocco: words(`
      Miknasi Sanhaji Masmudi Ghumari Tanji Maghrawi Barghawati Zanati Sijilmasi
      Aghmati Ifrani Azdi
    `),
    tunisia: words(`
      Sfaqusi Susi Tunisi Qafsi Tamimi Ibyani Kutami Sanhaji Maafiri Labidi
    `),
    algeria: words(`
      Tahirti Masili Wahrani Tubni Biskri Zanati Sanhaji Maghrawi Kutami Mzabi
      Ifrani Nafusi Tamimi
    `),
    palestine: words(`
      Ramli Asqalani Kinani Lakhmi Judhami Amili Nabulsi Khalili Filastini Azdi
      Kalbi Akkawi
    `),
    yemen: words(`
      Kindi Hadrami Janadi Zabidi Khawlani Murhibi Awlaqi Madhhiji Muradi
      Hashidi Bakili Sadi
    `),
    hejaz: words(`
      Qurashi Asadi Aslami Sadi Ghifari Awsi Khazraji Adawi Umawi Taifi Muzani
      Juhani
    `),
  },
  "1100_1300": {
    egypt: words("Busiri Damanhuri Qalyubi Qusi"),
    syria: words("Ghanawi Shafii Manbiji Nabulsi"),
    iraq: words("Harbi Samarrai"),
    morocco: words(`
      Sanhaji Miknasi Tanji Aghmati Badisi Ghumari Zanati Masmudi Slawi Ishbili
    `),
    algeria: words(`
      Bijai Jazairi Masili Milyani Wahrani Biskri Zanati Tadallisi Milli
    `),
    palestine: words(`
      Nabulsi Safadi Asqalani Akkawi Jammaili Kinani Lakhmi Judhami Hanbali
      Ansari Yafi Kurdi
    `),
    yemen: words(`
      Hadrami Zabidi Jibli Janadi Sadi Rasuli Ansi Kindi Khawlani Madhhiji Nahdi
      Hashidi
    `),
    hejaz: words("Qurashi Taifi Khazraji Awsi Shaybi Juhani Harbi Maghribi"),
    seljuk: words(`
      Malatyali Harputi Ankaravi Erzurumi Ahlati Mevlevi Kirsehri Kastamonulu
      Tusi Tabrizi Horasani Danismendli Artuklu Saltuklu Mengucekli Antalyali
      Sinobi Dulkadirli
    `),
  },
  "1300_1550": {
    egypt: words("Nawaji Zahiri Iskandarani"),
    syria: words("Tadifi Baalbaki"),
    iraq: words("Karbalai Samarrai Asadi Musawi"),
    morocco: words("Miknasi Tanji Slawi Waryaghli Sanhaji Badisi Hahi"),
    tunisia: words(`
      Sfaqusi Susi Qabisi Qafsi Rassa Ubbi Zarkashi Tarabulusi Waghlisi Andalusi
      Sanhaji Tijani Hintati Tamimi
    `),
    algeria: words("Mijaji Bijai Wahrani Milyani Akhdari Biskri Zayyani Uqbani"),
    palestine: words("Nabulsi Safadi Karaki Kinani Hanbali Ansari Alimi Akkawi Hanafi"),
    lebanon: words(`
      Baalbaki Tarabulusi Sidawi Bayruti Suri Jizzini Tanukhi Buhturi Yunini
      Mani Arslani Jubai Shaybani Kinani
    `),
    yemen: words(`
      Rasuli Zabidi Hadrami Sanani Taizzi Adani Aydarusi Hamdani Shami Makki
      Tahiri Amri
    `),
    hejaz: words(`
      Hasani Samhudi Qurashi Khazraji Ansari Nuwayri Shaybi Taifi Zuhayri Hijazi
    `),
  },
  "1550_1800": {
    egypt: words("Qalyubi Azhari Tantawi Safti Iskandarani Fayyumi"),
    syria: words("Bakri Ustuwani"),
    iraq: words(`
      Hairi Alusi Samarrai Karbalai Musawi Qazwini Barzanji Rawi Hadithi
    `),
    iran: words("Kermanshahi"),
    morocco: words(`
      Sharqi Slawi Marrakushi Miknasi Tanji Titwani Susi Ayyashi Rashidi
    `),
    tunisia: words(`
      Husayni Wartatani Mahdawi Sfaqusi Susi Qabisi Qafsi Bizarti Ghariani
      Hanafi Muradi Mahjub Tawati Warghi Andalusi Tarabulusi Kafi
    `),
    algeria: words(`
      Wahrani Bijai Milyani Biskri Zawawi Mascari Akhdari Aurasi Anadoli Hanafi
      Thamini
    `),
    palestine: words(`
      Nabulsi Safadi Akkawi Husayni Khalidi Alami Tahiri Nashashibi Lutfi Ansari
    `),
    lebanon: words(`
      Tarabulusi Baalbaki Sidawi Bayruti Mani Harfushi Jumblati Arslani Tanukhi
      Suri Jubai Hamadi Tibnini Yunini
    `),
    yemen: words(`
      Shawkani Hadrami Zabidi Sanani Aydarusi Qasimi Khawlani Hamdani Taizzi
      Adani Amri Jurmuzi Saqqaf Hakami Yafii Hashidi
    `),
    hejaz: words("Tamimi Taifi Hijazi Ansari Hasani Attar Harbi Utaybi"),
    oman: words(`
      Yarubi Nabhani Umani Nizwani Rustaqi Suhari Hinawi Ghafiri Kharusi Harthi
      Azdi Samaili Izkawi Bahlawi Kindi Maskari Riyami Adawi Hajri Mahri Suri
    `),
  },
};

/**
 * Анатолийские греки под сельджуками, 1100–1300. Длина обоих списков держит их
 * долю в клетке Турции ниже `COMMUNITY_SHARE`; имена и дома — из византийской
 * ячейки того же века.
 */
export const GREEKS_UNDER_SELJUKS = {
  male: words(`
    Ioannes Theodoros Konstantinos Manuel Georgios Michael Alexios Andronikos
    Demetrios Leon Basileios Nikolaos
  `),
  female: words("Maria Theodora Eirene Anna Sophia Eudokia Helena Anastasia"),
  houses: words(`
    Komnenos Gabras Doukas Laskaris Vatatzes Mavrozomes
    Komnene Gabraina Doukaina Laskarina Vatatzaina Mavrozomissa
  `),
};

const NOT_ARAB = new Set(["iran", "seljuk", "ottoman"]);
const BANDS = Object.keys(middleEastCounted) as MiddleEastBand[];
const perBand = <T>(build: (band: MiddleEastBand) => T): ByBand<T> =>
  Object.fromEntries(BANDS.map((band) => [band, build(band)])) as ByBand<T>;

/** Имена культур полосы: подсчёт, затем доборы; каждое имя один раз. */
const namesOf = (band: MiddleEastBand, gender: "male" | "female"): ByCulture =>
  Object.fromEntries(
    Object.keys(middleEastCounted[band].male).map((culture) => [
      culture,
      [
        ...new Set([
          ...(middleEastCounted[band][gender][culture] ?? []),
          ...(MIDDLE_EAST_FROM_NEIGHBOUR[band][gender][culture] ?? []),
          ...(MIDDLE_EAST_FROM_FUND[band][gender][culture] ?? []),
          ...(gender === "female" ? (MIDDLE_EAST_WOMEN_BY_HAND[band][culture] ?? []) : []),
          ...(NOT_ARAB.has(culture) ? [] : (gender === "male" ? ARAB_MEN : ARAB_WOMEN)[band]),
        ]),
      ],
    ])
  );

export const middleEastPremodern: ByBand<ByGender> = perBand((band) => ({
  male: namesOf(band, "male"),
  female: namesOf(band, "female"),
}));

/**
 * Артикль стоит, как в подписях: у арабских стран всегда, у Ирана до 1100 года.
 * Позже персы пишут `Tabrizi`, сельджуки — `Konevi`, и по родам такая нисба не
 * меняется.
 */
const articled = (band: MiddleEastBand, culture: string) =>
  culture !== "seljuk" && (culture !== "iran" || band === "600_1100");

export const middleEastPeriodSurnames: ByBand<ByCulture> = perBand((band) =>
  Object.fromEntries(
    Object.entries(middleEastCounted[band].seconds).map(([culture, counted]) => [
      culture,
      [
        ...counted,
        ...[
          ...(MIDDLE_EAST_NISBAS_FROM_NEIGHBOUR[band][culture] ?? []),
          ...(MIDDLE_EAST_NISBAS_BY_HAND[band][culture] ?? []),
        ].map((nisba) => (articled(band, culture) ? `al-${nisba}` : nisba)),
      ],
    ])
  )
);
