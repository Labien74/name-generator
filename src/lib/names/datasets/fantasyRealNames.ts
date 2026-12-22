import { dwarvishWrittenNames } from "./fantasyDwarvish";
import { elvishWrittenNames } from "./fantasyElvish";
import { draconicWrittenNames } from "./fantasyDraconic";
import { halflingWrittenNames } from "./fantasyHalfling";
import { infernalWrittenNames } from "./fantasyInfernal";
import { orcishWrittenNames } from "./fantasyOrcish";
import type { FantasyCulture, Gender } from "../types";

// First names from little-namegenerator (michael-aloys/little-namegenerator),
// used here under its MIT-licensed option — original invented fantasy names,
// not derived from any specific copyrighted work. One entry ("Vogon", a
// distinctive Hitchhiker's Guide to the Galaxy reference) was dropped from
// the male list to stay clear of copyrighted IP. Blended in alongside the
// invented syllable-generated names for extra variety. "neutral" has no
// source data and is hand-picked (public-domain mythology/history names).
//
// Это импортированный фонд, и он один в этом файле не остался: фаза 3 пишет
// регистрам свои слова (`fantasyDwarvish`), и они приклеиваются ниже. Шов
// между импортированным и написанным сохранён нарочно — у импортированного
// блока своя лицензия и своя история правок, а у написанного своя
// фонотактика и свой замер объёма.
const imported: Record<Gender, string[]> = {
  male: [
    "Alwin",
    "Aloysius",
    "Argamon",
    "Bratul",
    "Bolomir",
    "Biir",
    "Crosplong",
    "Citimur",
    "Caered",
    "Drosilvanius",
    "Dolomiti",
    "Drung",
    "Epitar",
    "Elvan",
    "Ertor",
    "Fatoor",
    "Frk",
    "Fitomorogor",
    "Gmorg",
    "Gesugur",
    "Gliyron",
    "Hu-Ku-Mar",
    "Hanomei",
    "Hatori",
    "Ikaar",
    "Io",
    "Ipaqutur",
    "Juvun",
    "Jonhol",
    "Jagan",
    "Jo-Shu-Ah",
    "Kkqr",
    "Kolonius",
    "Krataar",
    "Luguto",
    "Lewonis",
    "Larquy",
    "Ma-Hin-Qa",
    "Ming-Cheng",
    "Mogor",
    "Nathan",
    "Nim-Yan",
    "Norg",
    "Plimir",
    "Potohor",
    "Pargori",
    "Quatzalkrak",
    "Quirogor",
    "Quintinivius",
    "Rogok",
    "Rumur",
    "Ratarar",
    "Serpentus",
    "Slag",
    "Sling-Tso",
    "Sebaster",
    "Tutumu-Patava",
    "Tohon",
    "Talesch",
    "Tama-Niru",
    "Ugur",
    "Urmotor",
    "Usalphori",
    "Vlad",
    "Vreeken",
    "Waldur",
    "Wismaron",
    "Wuuto",
    "Xang-Zi-Hon",
    "Xak",
    "Xogrok",
    "Yiot",
    "Yong",
    "Yunus",
    "Zaratus",
    "Zlat",
    "Zohor",
  ],
  female: [
    "Ann",
    "Athala",
    "Arima",
    "Beah",
    "Brimi",
    "Blesa",
    "Closea",
    "Critiha",
    "Cheng-Chi",
    "Drussila",
    "Divina",
    "Dada",
    "Evvi",
    "Elstha",
    "Enga",
    "Fira",
    "Flora",
    "Finasia",
    "Guria",
    "Gelogra",
    "Ganade",
    "Hatdscha",
    "Hithi",
    "Holasa",
    "Insalia",
    "Idda",
    "Ikkanire",
    "Jeng-Cha",
    "Julvegosa",
    "Jowa",
    "Krkga",
    "Kopsozane",
    "Kalissa",
    "Leena",
    "Levelke",
    "Linais",
    "Mai",
    "Madire",
    "Molde",
    "Neziqua",
    "Nelke",
    "Nudsine",
    "Ova",
    "Otgaegh",
    "Ong-Ma",
    "Paxinra",
    "Plynluvia",
    "Polail",
    "Qua-Quae",
    "Quissima",
    "Quofa",
    "Ramta",
    "Romanne",
    "Rawalde",
    "Schwimawa",
    "Soosta",
    "Singa",
    "Tulipa",
    "Tai",
    "Tuzire",
    "Uma",
    "Ullisa",
    "Uosin",
    "Valhala",
    "Vaegh",
    "Vima",
    "Worane",
    "Wgingai",
    "Wapsa",
    "Xang-Chi",
    "Xussima",
    "Xolail",
    "Yumi",
    "Yana",
    "Yosra",
    "Zara",
    "Zalaise",
    "Zumida",
  ],
  neutral: ["Robin", "Quinn", "Rowan", "Ashwyn", "Sage", "Wren", "Briar"],
};

/**
 * Весь курированный фонд: импортированные 155 слов плюс написанные фазой 3.
 *
 * Написанное приклеивается сюда, а не прячется под регистром, по той же
 * причине, по которой 180 размеченных фамилий лежат в плоском
 * `fantasySurnames`: «любой регистр» означает весь фонд. Слово, доступное
 * только под своим регистром, было бы исключением без причины — и запрос
 * «любой» от него беднел бы с каждой фазой.
 */
export const fantasyRealNames: Record<Gender, string[]> = {
  male: [
    ...imported.male,
    ...dwarvishWrittenNames.male,
    ...elvishWrittenNames.male,
    ...halflingWrittenNames.male,
    ...orcishWrittenNames.male,
    ...infernalWrittenNames.male,
    ...draconicWrittenNames.male,
  ],
  female: [
    ...imported.female,
    ...dwarvishWrittenNames.female,
    ...elvishWrittenNames.female,
    ...halflingWrittenNames.female,
    ...orcishWrittenNames.female,
    ...infernalWrittenNames.female,
    ...draconicWrittenNames.female,
  ],
  // Третий набор фаза 3 не пополняет и не вычищает: шесть полуросличьих имён
  // остаются здесь как эпиценные английские, доступные запросу «любой», а
  // полуросличьими их делает регистр ниже, а не эта палитра.
  neutral: imported.neutral,
};

/**
 * Те же имена, разложенные по фонетическим регистрам (фаза 2).
 *
 * ### Это замер, а не разметка на глаз
 *
 * Фонд писался без всякого регистра, поэтому первым делом было посчитано,
 * сколько имён вообще в какой-то регистр ложится. Правила выведены из
 * таблицы фонетики в ROADMAP («Ось деления — фонетический регистр») и
 * применены ко всем 155 именам механически: эльфийское — только плавные
 * согласные (l r n m v s w y h, th) и три слога с лишним; гномье — два слога,
 * стечение со смычным, конец на согласный; орочье — гортанный диграф или
 * задний гласный перед k/g, не больше двух слогов; полуросличье — слово из
 * английских корней; драконье — шипящий плюс `-ax` / `-ith`; инфернальное —
 * три слога с лишним и `-eus` / `-ius` / `-us` / `-oth`.
 *
 * | регистр | male | female | neutral |
 * |---|---|---|---|
 * | elvish | 2 → **30** | 7 → **30** | 0 |
 * | dwarvish | 6 → **30** | 0 → **30** | 0 |
 * | orcish | 7 → **30** | 2 → **30** | 0 |
 * | halfling | 0 → **28** | 0 → **32** | 6 → **0** |
 * | draconic | 0 → **30** | 0 → **30** | 0 |
 * | infernal | 6 → **30** | 0 → **30** | 0 |
 *
 * Слева от стрелок — замер фазы 2, справа — состояние после фазы 3: это уже
 * не разметка импортированного, а написанные слова, и лежат они отдельным
 * файлом на регистр (`fantasyDwarvish.ts` и соседи) вместе с расчётом объёма.
 *
 * По замеру фазы 2 — 36 имён из 155, то есть **меньше четверти фонда имеет регистр**.
 * Не ложится никуда 108; ещё 14 — дефисные (`Hu-Ku-Mar`, `Cheng-Chi`),
 * которые читаются как псевдоазиатские настоящие, а не как регистр, и
 * исключены из счёта до правил.
 *
 * Правила дали 39 попаданий, трое из них убраны, и причина у каждого тут.
 *
 * Трое — глазами: `Nathan` (гномье по стечению `th` — настоящее современное
 * имя), `Yong` (орочье по заднему гласному перед `g` — настоящее китайское) и
 * `Valhala` (эльфийское по плавным — это Вальгалла, место, а не человек, и
 * звучит скорее гномом).
 *
 * `Otgaegh` и `Vaegh` одно время были сняты четвёртым и пятым: правило,
 * выведенное по D&D, требовало от женского орочьего мягкого окончания, а оба
 * кончаются на `-gh`. Выборка The Elder Scrolls — 762 женских орочьих имени —
 * это правило опровергла: там женские кончаются так же грубо, как мужские
 * (`h` 161 раз, `g` 88, `k` 39), а пол кодируется не формой имени, а
 * патронимом `gro-` против `gra-`. Признак остался, но он частотный:
 * гласная на конце у женских 39%, у мужских 6%. Оба слова возвращены;
 * замер и обе выборки — в `docs/FANTASY-NAMING.md`.
 *
 * Остальные 36 проверены по одному и оставлены.
 *
 * ### Чего отсюда не следует
 *
 * Подставить регистру **чужую** решётку нельзя. Замер всех 400 комбинаций
 * каждой решётки показал, что мужская звучит гномом (195 из 400), женская
 * эльфом (136), третья полуросликом (139) — то есть каждая решётка есть
 * ровно в одном поле из двух, а орочьей, драконьей и инфернальной нет вовсе.
 * Поэтому решётку на каждый пол каждого регистра пишет фаза 3, а фаза 2 ни
 * один регистр в селектор не выпускает: 2 имени на пол — это 96% повтора в
 * группе из шести.
 *
 * Своя решётка у регистра — другое дело, и с v0.32.0 у гнома она есть:
 * имя под гномьим берётся из неё в 60% выдач и из списка выше в 40%
 * (`fantasyCultureMechanisms`). У остальных пяти регистров решётки нет, и
 * для них это по-прежнему единственный источник имени.
 */
export const fantasyRealNamesByCulture: Partial<
  Record<FantasyCulture, Partial<Record<Gender, string[]>>>
> = {
  // Второй регистр, прошедший фазу 3 (v0.33.0): два размеченных мужских
  // имени и семь женских плюс написанные 28 и 23, итого по 30 на пол. Решётка
  // у него своя только на мужское поле — женское взято общее, и замер, на
  // котором это стоит, лежит в `fantasyElvish.ts`.
  elvish: {
    male: ["Hanomei", "Wismaron", ...elvishWrittenNames.male],
    female: [
      "Athala",
      "Arima",
      "Holasa",
      "Insalia",
      "Romanne",
      "Ullisa",
      "Worane",
      ...elvishWrittenNames.female,
    ],
  },
  // Единственный регистр, прошедший фазу 3 (v0.32.0): шесть размеченных
  // мужских имён плюс написанные 24 мужских и 30 женских, итого по 30 на
  // пол. Тридцать, а не точный минимум 27, — запас: 27 проходит порог с
  // отрывом 2,3%, 30 с отрывом 10,5%. Расчёт — в `fantasyDwarvish.ts`.
  dwarvish: {
    male: [
      "Bratul",
      "Ertor",
      "Gliyron",
      "Plimir",
      "Talesch",
      "Waldur",
      ...dwarvishWrittenNames.male,
    ],
    female: [...dwarvishWrittenNames.female],
  },
  orcish: {
    male: [
      "Drung",
      "Frk",
      "Gmorg",
      "Krataar",
      "Norg",
      "Rogok",
      "Xogrok",
      ...orcishWrittenNames.male,
    ],
    // Гортанный конец женскому орочьему не противопоказан — см. выше.
    female: ["Otgaegh", "Vaegh", ...orcishWrittenNames.female],
  },
  // Третий регистр, прошедший фазу 3 (v0.34.0). Шесть размеченных имён лежали
  // в третьем наборе, которого селектор пола не спрашивает с v0.26.0, то есть
  // регистру не засчитывались вовсе. Замер по посчитанному английскому фонду
  // приложения кладёт все шесть на **мужскую** сторону: ни одно не кончается
  // произносимой гласной, а этим признаком английский фонд делит пол в
  // отношении 17,9% к 57,4%.
  //
  // Признак даёт шансы, а не доказательство — и собственные данные проекта это
  // показывают: `Robin` лежит и в женских американских списках, а `Robin` с
  // `Rowan` — в третьем ведре `realistic.ts`. Поэтому `Wren` и `Briar`,
  // которые современному английскому уху читаются женскими заметнее прочих,
  // решением владельца лежат в женском поле. Цена проверена: мужских
  // курированных 28, повтор 9,56% против планки 10,08%; третье имя туда уже не
  // перенести — 26 дают 10,17%. Разбор — в `fantasyHalfling.ts`.
  halfling: {
    male: ["Robin", "Rowan", "Ashwyn", "Sage", ...halflingWrittenNames.male],
    female: ["Wren", "Briar", ...halflingWrittenNames.female],
  },
  // Разметка фазы 2 не нашла ни одного, и само её правило оказалось неверным:
  // `-ax` / `-ith` в каноне драконьего нет, там придыхательные стечения и
  // `-ash` / `-esh` (docs/FANTASY-NAMING.md). Все шестьдесят написала фаза 3.
  draconic: {
    male: [...draconicWrittenNames.male],
    female: [...draconicWrittenNames.female],
  },
  infernal: {
    male: [
      "Aloysius",
      "Drosilvanius",
      "Kolonius",
      "Quintinivius",
      "Serpentus",
      "Zaratus",
      ...infernalWrittenNames.male,
    ],
    female: [...infernalWrittenNames.female],
  },
};
