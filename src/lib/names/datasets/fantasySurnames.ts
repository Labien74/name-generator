/**
 * Фэнтезийные фамилии, пол не различается (его нет и в исходнике).
 *
 * ### Почему их 212, а не 100 и не 500
 *
 * Фамилия берётся из пула равномерно, поэтому доля выдач, где фамилия
 * повторилась, считается заранее — это задача о днях рождения:
 * `1 - ∏(1 - k/N)` по k от 0 до размера выдачи минус один. Для больших N
 * удобнее приближение `1 - exp(-P/N)`, где P — число пар в выдаче: 45 пар в
 * выдаче из десяти, 15 — в группе из шести.
 *
 * | Фамилий | Повтор в выдаче из 10 | Повтор в группе из 6 |
 * |---|---|---|
 * | 32 (было) | 79% | 39% |
 * | 100 | 37% | 14% |
 * | **212** | **19%** | **6,9%** |
 * | 500 | 8,7% | 3,0% |
 *
 * 32 — это и есть «сломано сейчас»: формула даёт 79%, замер на 20 000 выдач
 * дал 78,7%, то есть выдача из десяти почти всегда содержала двух
 * однофамильцев. Заодно это проверка методики: сходится.
 *
 * Порог, по которому выбрано число, — **группа из шести**, а не выдача из
 * десяти: за столом сидят шесть персонажей, а десять имён в списке мастер
 * просматривает и выбирает. Ниже 10% на шестерых совпадение перестаёт быть
 * правилом и становится случайностью, и для этого хватает 143 фамилий.
 * 212 — ближайший круглый запас сверху (шесть групп по тридцать плюс
 * импортированные 32).
 *
 * Дальше 500 не ушли сознательно: это в 2,4 раза больше писанины ради 3,9
 * процентных пунктов на группе из шести, а фаза 3 всё равно нарежет пул по
 * регистрам — и тогда значение имеет глубина **внутри** регистра, а не общий
 * размер. Платить за глубину до нарезки — платить дважды.
 *
 * ### Почему сгруппировано
 *
 * Фаза 2 раскладывает фэнтези по фонетическим регистрам (ROADMAP, «Ось
 * деления — фонетический регистр»). Группы ниже расставлены по будущим
 * регистрам заранее, чтобы разметка свелась к проставлению тэга, а не к
 * перечитыванию двухсот слов. Тип регистра здесь намеренно не вводится:
 * это фаза 2, и пул пока один.
 */

// Импортировано из little-namegenerator (michael-aloys/little-namegenerator)
// по MIT-варианту его лицензии — оригинальные выдуманные фэнтезийные
// фамилии. Регистра не имеют: это разнородный исходный набор, и в фазе 2 он
// останется «без регистра», то есть достанется запросу «любой».
const imported: string[] = [
  "Alff",
  "Avonson",
  "Amurin",
  "Bogothan",
  "Blisund",
  "Brom",
  "Chalu",
  "Ding",
  "Evri",
  "Gumki",
  "Gong-Gong",
  "Hodoron",
  "Huck",
  "Ingkra",
  "Jim",
  "Kasartha",
  "Levvi",
  "Meltcher",
  "Nosri",
  "Pagund",
  "Questalbrak",
  "Ravigi",
  "Saliman",
  "Tu",
  "Ugmund",
  "Valesi",
  "Van Tahl",
  "Wong",
  "Wrimon",
  "Xathraloni",
  "Yussu",
  "Zalgrebr",
];

// Плавные согласные, много гласных, окончания на -iel / -wen / -eth.
// Будущий `elvish`: валлийский и финский фонотаксис — длинное слово без
// стечений согласных, ударение уходит вперёд.
const flowing: string[] = [
  "Aelorien",
  "Lathariel",
  "Silvareth",
  "Enniwyn",
  "Thaliorin",
  "Mirialen",
  "Caelorith",
  "Ysaliel",
  "Nimrevan",
  "Aerilune",
  "Elvaneth",
  "Sorialen",
  "Laurwen",
  "Niavelle",
  "Ithiriel",
  "Aenwelyn",
  "Marialeth",
  "Velorien",
  "Suliveth",
  "Alwenneth",
  "Faelorin",
  "Olirieth",
  "Rhiavell",
  "Seliorwen",
  "Taliriel",
  "Umbrialen",
  "Vanurieth",
  "Ylivaren",
  "Zephiriel",
  "Ilmareth",
];

// Твёрдые смычные, стечения согласных, короткий корень в два слога.
// Будущий `dwarvish`: строй «Двергатала» из «Старшей Эдды» — слово
// кончается на согласный и читается как удар.
const stops: string[] = [
  "Brakkund",
  "Durnagar",
  "Grumbeck",
  "Holdrak",
  "Kazdurn",
  "Thraggor",
  "Vondrek",
  "Barkhelm",
  "Dergund",
  "Fornbrak",
  "Grimstok",
  "Hadrunn",
  "Korbald",
  "Morgrund",
  "Norbek",
  "Orndrak",
  "Prakkor",
  "Rundgar",
  "Skaldrun",
  "Torvek",
  "Urnbald",
  "Vathgrim",
  "Wurnak",
  "Zarbrund",
  "Bolgrim",
  "Craghelm",
  "Dunmark",
  "Ferrunn",
  "Gothrak",
  "Hrolbund",
];

// Гортанные, начальные `gr-` / `zg-`, концовки на -uk / -zg / -rath,
// один-два слога. Будущий `orcish`: собирается слогами с нуля, источника
// у него нет и быть не может.
const guttural: string[] = [
  "Gragh",
  "Urzuk",
  "Mokgar",
  "Zgurn",
  "Brakh",
  "Dzug",
  "Ghazuk",
  "Hruk",
  "Kragz",
  "Lurgh",
  "Mazguk",
  "Nukrath",
  "Orzug",
  "Pugzh",
  "Razguk",
  "Shurk",
  "Thrugz",
  "Ugrath",
  "Vurkh",
  "Wazug",
  "Yargh",
  "Zhukar",
  "Gorzuk",
  "Krulg",
  "Mugrash",
  "Nagzh",
  "Orkuth",
  "Rhuzg",
  "Skarzh",
  "Tuzgar",
];

// Составные слова из названий растений, рельефа и ремёсел — английская
// деревенская идиллия. Будущий `halfling`: английские топонимы и названия
// ремёсел, то есть единственная группа, которая читается как настоящая
// фамилия, а не как выдуманная.
const rustic: string[] = [
  "Appleby",
  "Barleyfoot",
  "Briarhollow",
  "Chalkwell",
  "Dimbleford",
  "Elmsworth",
  "Fennywick",
  "Gorsebank",
  "Hayridge",
  "Inglebrook",
  "Juniperdale",
  "Kettleby",
  "Larkmeadow",
  "Marshcroft",
  "Nettlebourne",
  "Oatfield",
  "Pennywhistle",
  "Quillhedge",
  "Rushbottom",
  "Sagewater",
  "Thistlewood",
  "Underbarrow",
  "Vetchmoor",
  "Wheatbarrow",
  "Yarrowgate",
  "Bramblewick",
  "Cloverstile",
  "Damsonhill",
  "Harrowmill",
  "Plumtree",
];

// Шипящие и удвоенные свистящие, концовки на -ax / -ith / -vax.
// Будущий `draconic`: тоже с нуля — слово должно тянуться и шипеть.
const sibilant: string[] = [
  "Sarvexith",
  "Vaszirax",
  "Ssarathel",
  "Myrrhazax",
  "Nessithar",
  "Oxarrith",
  "Pyrassen",
  "Qessarith",
  "Rhassovax",
  "Sythrazen",
  "Tessavith",
  "Uzzarith",
  "Vossathar",
  "Xerrasith",
  "Yssathrax",
  "Zarrivith",
  "Azzarith",
  "Besshavar",
  "Cyssaleth",
  "Drassivax",
  "Esszarith",
  "Fassovith",
  "Gyssarax",
  "Hesszarin",
  "Issathrax",
  "Jassovith",
  "Kyssareth",
  "Lossavax",
  "Massirith",
  "Nysszarax",
];

// Латинизированные окончания -eus / -oth / -arius. Будущий `infernal`:
// формы наведены по «Малому ключу Соломона» (public domain), но изменены —
// это однокоренные выдумки, а не список из гримуара.
const latinate: string[] = [
  "Abrameus",
  "Baalimoth",
  "Caelestus",
  "Dameroth",
  "Ereboneus",
  "Furcaleus",
  "Gaspareth",
  "Halphineus",
  "Ipossoth",
  "Jaruneus",
  "Kaimoroth",
  "Leraieus",
  "Malphaeus",
  "Naberoth",
  "Orobaseus",
  "Phenexeus",
  "Quaestoroth",
  "Ronoveus",
  "Sallosoth",
  "Tartareus",
  "Ubelmeus",
  "Valefaroth",
  "Vinearius",
  "Zepareus",
  "Amdusceus",
  "Beleoth",
  "Crocelleus",
  "Decaraneus",
  "Eligoreus",
  "Focaloroth",
];

export const fantasySurnames: string[] = [
  ...imported,
  ...flowing,
  ...stops,
  ...guttural,
  ...rustic,
  ...sibilant,
  ...latinate,
];
