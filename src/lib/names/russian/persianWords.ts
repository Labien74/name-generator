import { dictionary } from "./compose";

/**
 * Иран новый и средневековый. Чего здесь нет, ищется среди арабских слов.
 *
 * Новые имена — как их пишут по-русски сейчас («Хосейн», «Резаи»), старые — как в книгах
 * по истории («Ануширван», «Йездигерд»).
 *
 * Слова записаны без артикля и женского рода, их добавляют правила в `oriental.ts`.
 */
export const given = dictionary(`
  Abdollah=Абдолла, Abish=Абиш, Abol=Абол, Abolfath=Аболфатх, Abolfazl=Аболфазл
  Abolghasem=Аболгасем, Abolhassan=Аболхасан, Afsaneh=Афсане, Afzal=Афзал, Aghabeyim=Агабейим
  Akbar=Акбар, Alamshah=Аламшах, Ali=Али, Alireza=Алиреза, Alvand=Альванд, Amirhossein=Амирхосейн
  Anahita=Анахита, Anoushiravan=Ануширван, Anushirvan=Ануширван, Aqasi=Агаси, Arash=Араш
  Arghun=Аргун, Arjumand=Арджуманд, Asal=Асаль, Asfar=Асфар, Asghar=Асгар, Ashot=Ашот, Asiyeh=Асие
  Atefeh=Атефе, Atena=Атена, Awhadi=Аухади, Ayesheh=Айеше
  Azadeh=Азаде, Azam=Азам, Azar=Азар, Azita=Азита
  Babak=Бабак, Babawayh=Бабавейх, Badr al-Moluk=Бадр аль-Молук, Badri=Бадри
  Bagdat=Багдат, Bagher=Багер, Bahar=Бахар
  Bahareh=Бахаре, Bahman=Бахман, Barbad=Барбад, Barkiyaruq=Баркиярук, Behrouz=Бехруз
  Behzad=Бехзад, Bijan=Биджан, Bozorgmehr=Бозоргмехр, Buluqhan=Булуган, Elaheh=Элахе, Elham=Эльхам
  Elnaz=Эльназ, Emad=Эмад, Ezzat=Эззат
  Fadlallah=Фадлалла, Fahimeh=Фахиме, Fakhr-Afagh=Фахр-Афаг, Faramarz=Фарамарз
  Faramurz=Фарамурз, Farhad=Фархад, Fariba=Фариба
  Farideh=Фариде, Farkhondeh=Фархонде, Farnaz=Фарназ, Farzad=Фарзад
  Farzaneh=Фарзане, Fathollah=Фатхолла, Fereshteh=Фереште, Firuz=Фируз, Galin=Галин
  Garshasp=Гаршасп, Ghazal=Газаль, Ghazan=Газан, Gholam=Голам, Gholamreza=Голамреза, Golin=Голин
  Gordiya=Гордия, Gövher=Гёвхер, Guity=Гити
  Habiballah=Хабибалла, Hamdallah=Хамдалла, Hamdam=Хамдам, Hamed=Хамед
  Hamidreza=Хамидреза, Hanieh=Хание, Hashem=Хашем, Hayk=Айк, Homa=Хома, Hormuzan=Хормузан
  Hossein=Хосейн, Houshang=Хушанг, Hovhannes=Ованес, Humam=Хумам, Imam=Имам, Iraj=Ирадж, Iran=Иран
  Jafar=Джафар, Jahan Ara=Джахан-Ара, Jaleh=Жале, Javad=Джавад
  Javidhan=Джавидан, Jeyran=Джейран, Kayumarth=Каюмарс, Kazem=Казем, Khadijeh=Хадидже, Kheyr=Хейр
  Khoshak=Хошак, Khurshah=Хуршах, Khurshid=Хуршид, Khwaju=Хаджу, Kimia=Кимия, Kiya=Кия
  Kolsum=Кольсум, Kushyar=Кушьяр, Leyla=Лейла
  Mahin=Махин, Mahnaz=Махназ, Mahsa=Махса, Mahsati=Мехсети
  Mahvash=Махваш, Maliheh=Малихе, Manouchehr=Манучехр, Manuchehr=Манучехр, Manuchihr=Манучихр
  Maral=Марал, Mardanshah=Марданшах, Mardavij=Мардавидж, Marzieh=Марзие, Marzuban=Марзубан
  Massumeh=Масуме, Mastura=Мастура, Mazyar=Мазьяр, Mehran=Мехран, Mehrdad=Мехрдад, Melika=Мелика
  Mihyar=Михьяр, Milad=Милад, Minoo=Мину, Mirza=Мирза, Mitra=Митра, Mobina=Мобина
  Mohammad=Мохаммад, Mohammadhasan=Мохаммадхасан
  Mohammadhossein=Мохаммадхосейн, Mohtaram=Мохтарам, Mojtaba=Моджтаба
  Monir=Монир, Monireh=Монире, Morassa=Морасса, Mumine=Мумине, Mumtaz=Мумтаз, Muqim=Муким, Nader=Надер
  Nasrin=Насрин, Nasrollah=Насролла, Nazanin=Назанин, Negar=Негар, Negin=Негин
  Nilufar=Нилуфар, Nima=Нима, Oljaitu=Олджейту, Omid=Омид, Padishah=Падишах, Parisa=Париса
  Parvaneh=Парване, Parvin=Парвин, Parviz=Парвиз, Peyman=Пейман
  Qabus=Кабус, Qadam=Кадам, Qasem=Касем, Qodsiyeh=Кодсие
  Quli=Кули, Rashha=Рашха, Reyhaneh=Рейхане, Rostam=Ростам, Rouzbeh=Рузбех, Roya=Роя
  Ruzbahan=Рузбахан, Sadaf=Садаф, Sadegh=Садег, Saeid=Саид, Sajjad=Саджад, Saltanat=Салтанат
  Sam=Сам, Samaneh=Самане, Sanaz=Саназ, Sanbal=Санбаль, Sati=Сати, Sedigheh=Седиге, Sepideh=Сепиде
  Seyed=Сейед, Shabnam=Шабнам, Shad-e-Mulk=Шад-и-Мульк, Shaghayegh=Шагайег, Shah=Шах, Shahin=Шахин
  Shahla=Шахла, Shahrashub=Шахрашуб, Shahrukh=Шахрух, Sharwin=Шарвин, Shirin=Ширин, Simin=Симин
  Sina=Сина, Siyavakhsh=Сиявахш, Soleiman=Солейман, Somayyeh=Сомайе, Sorghaghtani=Сорхахтани
  Soudabeh=Судабе, Sousan=Сусан, Sukaynah=Сукейна, Sultanum=Султанум, Sunpadh=Сунпад
  Surkhab=Сурхаб, Suyurghatmish=Суюргатмыш, Taghi=Таги, Tahirih=Тахире, Taleb=Талеб, Tapduk=Тапдук
  Taj al-Moluk=Тадж аль-Молук, Togha=Тога, Touran=Туран, Tuba=Туба, Vahid=Вахид, Valash=Валаш, Vandad=Вандад, Vushmgir=Вушмгир
  Yadegar=Ядегар, Yakhan=Яхан, Yamin=Ямин, Yazdegerd=Йездигерд, Zhila=Жиля, Zibachehr=Зибачехр
  Ziyar=Зияр, Zobeydeh=Зобейде, Zohreh=Зохре, Zubayda=Зубейда
`);

/** Фамилии, которых нет среди имён или которые пишутся иначе. */
export const surnames = dictionary(`
  Abdollahi=Абдоллахи, Abhari=Абхари, Adl=Адль, Afshar=Афшар, Aghaei=Агаи
  Aharoni=Аарони, Akbari=Акбари, Alizadeh=Ализаде, Amini=Амини, Amoli=Амоли
  Arbab=Арбаб, Ardalan=Ардалан, Ardestani=Ардестани, Artimani=Артимани, Asgari=Асгари
  Ashtiani=Аштиани, Aslani=Аслани, Azad=Азад, Azizi=Азизи, Bafqi=Бафки, Bagheri=Багери
  Bahmani=Бахмани, Bahrami=Бахрами, Bakharzi=Бахарзи, Bakhtiar=Бахтияр, Bakhtiari=Бахтиари
  Baqli=Бакли, Bastami=Бастами, Bayat=Баят, Bedjan=Беджан, Behbahani=Бехбахани, Bistami=Бистами
  Damighani=Дамгани, Daneshvari=Данешвари, Davani=Давани, Dehkhoda=Деххода, Dehkordi=Дехкорди
  Derakhshani=Дерахшани, Deylami=Дейлеми, Dowlatabadi=Доулатабади, Ebrahimi=Эбрахими
  Elahi=Элахи, Emami=Эмами, Esfandiari=Эсфандиари, Eskandari=Эскандари, Eslami=Эслами
  Esmaeili=Эсмаили, Estahbanati=Эстахбанати, Etezadi=Этезади, Farahani=Фарахани, Fasawi=Фасави
  Fateh=Фатех, Fendereski=Фендерески, Foroughi=Форуги, Fumani=Фумани, Garmrudi=Гармруди
  Garrusi=Гарруси, Ghaffari=Гаффари, Ghanizadeh=Ганизаде, Gharavi=Гарави, Ghasemi=Гасеми
  Ghazali=Газали, Ghazanfari=Газанфари, Ghaznavi=Газневи, Gholami=Голами, Ghorbani=Горбани
  Golestaneh=Голестане, Gonabadi=Гонабади, Gorji=Горджи, Goudarzi=Гударзи
  Habibi=Хабиби, Haeri=Хаери, Hakimi=Хакими, Hayati=Хаяти, Hedayat=Хедаят, Heidari=Хейдари
  Hekmat=Хекмат, Heydari=Хейдари, Hosseini=Хосейни, Hosseinpoor=Хосейнпур, Iji=Иджи, Ilaqi=Илаки
  Istarabadhi=Астарабади, Jafari=Джафари, Jajarmi=Джаджарми, Jamshidi=Джамшиди, Jandaghi=Джандаги
  Javadi=Джавади, Kalhor=Калхор, Karimi=Карими, Kaveh=Каве, Kazemi=Каземи
  Kazeruni=Казеруни, Kazzazi=Каззази, Kermanshahi=Керманшахи, Khafri=Хафри, Khamenei=Хаменеи
  Khansari=Хансари, Khatami=Хатами, Khayro=Хайро, Khiabani=Хиабани, Khonsari=Хонсари
  Khosravi=Хосрави, Khunaji=Хунаджи, Kiani=Киани, Kulayni=Кулайни, Lali=Лали, Lari=Лари
  Mahmoudi=Махмуди, Maleki=Малеки, Malekzadeh=Малекзаде, Maraghai=Марагаи
  Maraghi=Мараги, Massoudi=Масуди, Maybudi=Мейбуди, Minassian=Минасян, Mirzadeh=Мирзаде
  Moghadam=Могадам, Moghaddam=Могаддам, Mohammadi=Мохаммади, Moradi=Моради, Moshiri=Мошири
  Mostafavi=Мостафави, Motazedi=Мотазеди, Nahavandi=Нахаванди, Nahawandi=Нахаванди, Naini=Наини
  Najmabadi=Наджмабади, Namazi=Намази, Naraqi=Нараки, Nasrabadi=Насрабади, Natanzi=Натанзи
  Navab=Наваб, Nayrizi=Найризи, Nazari=Назари, Nikpey=Никпей, Nishaburi=Нишабури, Norouzi=Норузи
  Pahlavi=Пехлеви, Panahi=Панахи, Qaeni=Каени, Qaini=Каини, Qajar=Каджар
  Qaraguzlu=Карагезлу, Qomi=Куми, Quhi=Кухи, Quhistani=Кухистани, Rad=Рад
  Rafat=Рафат, Rafiee=Рафии, Rahimi=Рахими, Rajabi=Раджаби, Ramezani=Рамезани, Rashti=Рашти
  Rasouli=Расули, Rezaee=Резаи, Rezaei=Резаи, Rostami=Ростами, Rouhani=Рухани, Rumlu=Румлу
  Sadeghi=Садеги, Sadri=Садри, Saffari=Саффари, Sajjadi=Саджади, Salehi=Салехи, Sanati=Санати
  Sarvestani=Сарвестани, Seghatoleslam=Сегатолеслам, Sevruguin=Севрюгин, Shahbazi=Шахбази
  Shamlu=Шамлу, Shamshiri=Шамшири, Shariati=Шариати, Sharifi=Шарифи, Shojaei=Шоджаи
  Shoshani=Шошани, Shushtari=Шуштари, Simnani=Симнани, Sinaki=Синаки, Soheili=Сохейли
  Sohrab=Сохраб, Soleimani=Солеймани, Soltani=Солтани, Tadayyon=Тадайон, Tafreshi=Тафреши
  Taghizadeh=Тагизаде, Taheri=Тахери, Taleqani=Талегани, Taliqani=Таликани, Tavakoli=Таваколи
  Tonekaboni=Тонекабони, Tustari=Тустари, Ustajlu=Устаджлу, Varasteh=Варасте, Vaziri=Вазири
  Yohannan=Йоханан, Yousefi=Юсефи, Zadeh=Заде, Zahedi=Захеди, Zakani=Закани, Zakir=Закир
  Zamani=Замани, Zand=Занд, Zare=Заре, Zarei=Зареи, Zarrabi=Зарраби, zehi=Зехи
`);
