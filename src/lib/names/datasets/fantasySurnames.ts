import type { FantasyCulture } from "../types";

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
 * ### Глубина внутри регистра — не то же самое, что глубина пула
 *
 * Фаза 2 проставила регистры, и тут выяснилось главное про эти 212: под
 * регистром их по **30**, а 30 — это 41,4% однофамильцев в группе из шести
 * по той же формуле. То есть порог «ниже 10% на шестерых» держит только
 * запрос «любой»; каждый отдельный регистр по глубине стоит там же, где
 * стояли прежние 32 на всё фэнтези.
 *
 * Для сравнения: самая тощая реалистичная ячейка, которая уже выложена, —
 * японская 600–1100 с 35 фамилиями, медиана по 47 ячейкам с фамилиями — 385.
 *
 * Отсюда число для фазы 3: **143 фамилии на регистр**, а не 60, как
 * стояло в плане (60 дают 22,7%). И отсюда же то, что в фазе 2 ни один
 * регистр не попал в селектор — см. `offeredFantasyCultures`.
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
// `elvish`: валлийский и финский фонотаксис — длинное слово без
// стечений согласных, ударение уходит вперёд.
const elvish: string[] = [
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
// `dwarvish`: строй «Двергатала» из «Старшей Эдды» — слово
// кончается на согласный и читается как удар.
const dwarvish: string[] = [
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
const orcish: string[] = [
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
// деревенская идиллия. `halfling`: английские топонимы и названия
// ремёсел, то есть единственная группа, которая читается как настоящая
// фамилия, а не как выдуманная.
const halfling: string[] = [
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
// `draconic`: тоже с нуля — слово должно тянуться и шипеть.
const draconic: string[] = [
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

// Латинизированные окончания -eus / -oth / -arius. `infernal`:
// формы наведены по «Малому ключу Соломона» (public domain), но изменены —
// это однокоренные выдумки, а не список из гримуара.
const infernal: string[] = [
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

/**
 * Фамилии по регистрам. `human_north` и `human_south` сюда не входят
 * намеренно: их фонд — реалистичные пулы, и пустая строка здесь выглядела бы
 * приглашением выдумать северных людей заново (фаза 5 этого не делает).
 */
export const fantasySurnamesByCulture: Partial<Record<FantasyCulture, string[]>> & {
  elvish: string[];
  dwarvish: string[];
  orcish: string[];
  halfling: string[];
  draconic: string[];
  infernal: string[];
} = {
  elvish,
  dwarvish,
  orcish,
  halfling,
  draconic,
  infernal,
};

/**
 * Весь фонд одним плоским массивом — то, что достаётся запросу «любой
 * регистр». Порядок и состав те же, что до фазы 2: разметка ничего из него
 * не вынимает, иначе «любой» перестал бы значить «как было».
 */
export const fantasySurnames: string[] = [
  ...imported,
  ...elvish,
  ...dwarvish,
  ...orcish,
  ...halfling,
  ...draconic,
  ...infernal,
];
