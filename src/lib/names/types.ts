export type Gender = "male" | "female" | "neutral";

/**
 * What the screen can ask for, which is not the same thing as what the data
 * holds. `Gender` describes a pool — a name is filed as masculine, feminine
 * or epicene — while a request can also decline to choose at all, the way the
 * region and century filters can. "Any" lifts the filter; it is not a fourth
 * pool, and nothing is ever filed under it.
 */
export type GenderRequest = Gender | "any";

export type Setting = "fantasy" | "realistic";

/**
 * Фонетический регистр фэнтезийного имени — ось, по которой делится
 * фэнтезийная часть. Делится она **не по вселенным**: мастеру за столом
 * нужно не «имя из Forgotten Realms», а «имя гнома», и регистр переносится
 * на любую вселенную, включая самодельную. См. ROADMAP, «Фэнтези не делится
 * по вселенным».
 *
 * Шесть выдуманных регистров размечены данными, два человеческих — нет: за
 * ними в фазе 5 стоят реалистичные пулы (норвежская ячейка 600–1100 и её
 * южные соседи), а не отдельный выдуманный фонд. Поэтому карты данных
 * частичные, и пустой массив под `human_north` не приглашение его наполнить.
 */
export type FantasyCulture =
  /** Плавные согласные, много гласных, `-iel` / `-wen` / `-eth`. */
  | "elvish"
  /** Твёрдые смычные, стечения согласных, короткий корень на согласный. */
  | "dwarvish"
  /** Гортанные, `gr-` / `-uk` / `-zg`, один-два слога. */
  | "orcish"
  /** Английская деревенская идиллия: топонимы и названия ремёсел. */
  | "halfling"
  /** Шипящие и удвоенные свистящие, `-ax` / `-ith`. */
  | "draconic"
  /** Латинизированное: `-eus` / `-oth` / `-arius`. */
  | "infernal"
  | "human_north"
  | "human_south";

/**
 * Что может попросить экран, и это не то же самое, что лежит в данных — как
 * у `GenderRequest`. «Любой» снимает фильтр и достаётся весь фонд,
 * импортированные слова без регистра включая; под регистром их нет.
 */
export type FantasyCultureRequest = FantasyCulture | "any";

export interface SyllablePool {
  prefixes: string[];
  suffixes: string[];
}

export type SyllableDataset = Record<Gender, SyllablePool>;

export type RealisticPeriod =
  | "western_europe_600_1100"
  | "eastern_europe_600_1100"
  | "northern_europe_600_1100"
  | "western_europe_1100_1300"
  | "eastern_europe_1100_1300"
  | "northern_europe_1100_1300"
  | "western_europe_1300_1550"
  | "eastern_europe_1300_1550"
  | "northern_europe_1300_1550"
  | "western_europe_1550_1800"
  | "western_europe_1800_1900"
  | "eastern_europe_1550_1800"
  | "eastern_europe_1800_1900"
  | "northern_europe_1550_1800"
  | "northern_europe_1800_1900"
  | "western_europe_20th_century"
  | "eastern_europe_20th_century"
  | "northern_europe_20th_century"
  | "north_america_1550_1800"
  | "north_america_1800_1900"
  | "north_america_20th_century"
  | "latin_america_1300_1550"
  | "latin_america_1550_1800"
  | "latin_america_1800_1900"
  | "latin_america_20th_century"
  | "western_europe_21st_century"
  | "eastern_europe_21st_century"
  | "northern_europe_21st_century"
  | "north_america_21st_century"
  | "latin_america_21st_century"
  | "central_asia_21st_century"
  | "mena_600_1100"
  | "mena_1100_1300"
  | "mena_1300_1550"
  | "mena_1550_1800"
  | "mena_1800_1900"
  | "mena_20th_century"
  | "mena_21st_century"
  | "central_asia_600_1100"
  | "central_asia_1100_1300"
  | "central_asia_1300_1550"
  | "central_asia_1550_1800"
  | "central_asia_1800_1900"
  | "central_asia_20th_century"
  | "india_21st_century"
  | "india_600_1100"
  | "india_1100_1300"
  | "india_1300_1550"
  | "india_1550_1800"
  | "india_1800_1900"
  | "india_20th_century"
  | "japan_21st_century"
  | "japan_600_1100"
  | "japan_1100_1300"
  | "japan_1300_1550"
  | "japan_1550_1800"
  | "japan_1800_1900"
  | "japan_20th_century"
  | "china_21st_century"
  | "china_600_1100"
  | "china_1100_1300"
  | "china_1300_1550"
  | "china_1550_1800"
  | "china_1800_1900"
  | "china_20th_century"
  | "subsaharan_africa_1800_1900"
  | "subsaharan_africa_20th_century"
  | "subsaharan_africa_21st_century";

/**
 * A given name together with the culture it was drawn from, so a surname can
 * be picked from the same culture instead of from the whole region.
 *
 * `culture` is an ISO 3166-1 alpha-2 country code for imported data and a
 * slug ("england", "france") for the hand-written historical periods. It is
 * optional: some names genuinely have no single culture (pan-Hispanic given
 * names, the unverified `neutral` pools), and those fall back to the
 * region-wide surname pool.
 */
export interface CulturedName {
  name: string;
  culture?: string;
}

/**
 * Откуда имя: ячейка и культура личного имени или раса у фэнтези. Ключи, а не
 * готовый текст: они лежат в сохранённых именах, и язык экрана может смениться.
 */
export type NameOrigin =
  | { period: RealisticPeriod; culture?: string }
  | { race: FantasyCultureRequest };

/** Слово целиком или пара, из которой его собрал движок: «Thor» + «gard». */
export type NamePiece = string | readonly [string, string];

/**
 * Из чего собрано имя. Латинская строка остаётся главной, а части нужны, чтобы
 * записать то же имя другим письмом: написание зависит от культуры, прозвище
 * — от пола, а порядок частей у языков свой. Готовую строку назад не разобрать.
 */
export interface NameParts {
  /** Пол, из чьего набора взято имя: запрос «любой» к этому моменту решён. */
  gender: Gender;
  title?: string;
  given: NamePiece;
  /** Фамилия или то, что стоит вместо неё, — какое, говорит `rule`. */
  second: NamePiece;
  /**
   * Правило, собравшее второй элемент; нет — фамилия. Парой приходят
   * «частица, место», «частица, прозвище», «основа, вершина» и «отец,
   * отчество»; отчество из готовых форм — одним словом.
   */
  rule?: BynameRule["kind"];
  nickname?: NamePiece;
  /**
   * Ячейка и культура личного имени, если оно посчитано, а не выдумано. У
   * людей фэнтези в `origin` одна раса, и культуру больше взять неоткуда.
   * Фамилия без фильтра страны может быть соседской: её культуру искать в
   * пуле той же ячейки.
   */
  cell?: { period: RealisticPeriod; culture?: string };
}

export interface GeneratedName {
  name: string;
  origin: NameOrigin;
  parts: NameParts;
}

export type RealisticDataset = Record<RealisticPeriod, Record<Gender, CulturedName[]>>;

export type RealisticRegion =
  | "western_europe"
  | "eastern_europe"
  | "northern_europe"
  | "north_america"
  | "latin_america"
  | "central_asia"
  /**
   * The Middle East and North Africa: the Arabic, Persian, Ottoman Turkish and
   * modern Hebrew funds, from Morocco to Iran. Iran is here and not in
   * `central_asia`, which is the five post-Soviet republics.
   */
  | "mena"
  /**
   * Africa south of the Sahara: the Bantu, West African, Sahelian and
   * Ethiopian funds, counted per country. Named for the part of the continent
   * it holds rather than for the continent, because the other part is in
   * `mena` and stays there — Morocco, Algeria, Tunisia, Libya, Egypt and
   * Sudan were counted with the Arabic fund and share it.
   *
   * Three cells, not seven: the pre-modern bands are a measurement, not a
   * gap. See ROADMAP and africanNames.ts.
   */
  | "subsaharan_africa"
  | "india"
  | "japan"
  | "china";

export type RealisticCentury =
  | "600_1100"
  | "1100_1300"
  | "1300_1550"
  | "1550_1800"
  /**
   * The 19th century, by birth rather than by reign: people born 1800–1899.
   * It was missing — the grid jumped from 1550–1800 straight to the 20th
   * century, whose cells start at births in 1900, so a hundred years had no
   * cell in any region. See data-import/README.md.
   */
  | "1800_1900"
  | "20th_century"
  | "21st_century";

/**
 * Which name formula and which titles a period uses.
 *
 * The names are a European clock, because the periods it was written for are
 * European. What an era actually decides is two things: which default title
 * list a period draws from, and nothing else. Whether a period has hereditary
 * surnames is decided by realisticBynames, not here — no Chinese period
 * appears there, because China had hereditary surnames two millennia before
 * Europe did, so "early_medieval" on a Chinese cell means its titles belong
 * to the earliest bucket and says nothing about surnames.
 *
 * - `early_medieval` — no hereditary surnames yet. The second element of a
 *   name is a byname: a patronymic, a place, or a descriptive epithet.
 * - `late_medieval` — hereditary surnames exist, titles are period ones.
 * - `modern` — surnames and present-day professional titles.
 */
export type NameEra =
  | "early_medieval"
  | "high_medieval"
  | "late_medieval"
  | "early_modern"
  | "modern";

export interface RealisticPeriodMeta {
  region: RealisticRegion;
  century: RealisticCentury;
  era: NameEra;
  /**
   * Upper-cases the family name: "Bai LI", "Zedong MAO", "Taro YAMADA".
   *
   * Set for the regions whose own languages put the family name first, where
   * a reader used to "given surname" cannot tell which half of "Bai Li" is
   * which. The order itself stays given-name first — most people reading
   * this generator are used to that and read it fastest — so the marking is
   * what carries the information instead, as it does in a passport or a
   * bibliography.
   *
   * Only ever applied to a real surname. A period whose second element is a
   * byname ("of Hamtun", "the Red") must not set this: shouting a byname
   * would state something false about it.
   */
  markFamilyName?: boolean;
}

/**
 * How a byname is built for one culture in a period that has no hereditary
 * surnames. A culture usually offers several rules and one is drawn per name.
 */
export interface PatronymicByname {
  kind: "patronymic";
  /**
   * How the name of the father is turned into a patronymic, per gender of the
   * bearer: either wrapped in a particle ("mac Niall") or suffixed
   * ("Haraldsson"). No morphology is applied to the name of the father — see
   * data-import/README.md for that approximation.
   */
  male: { prefix?: string; suffix?: string };
  female: { prefix?: string; suffix?: string };
  /**
   * Explicit patronymic per name of the father, for languages where the form
   * is irregular and plain concatenation produces a non-word. Spanish is the
   * clear case: Rodrigo gives Rodríguez and Gonzalo gives González, never
   * Rodrigoez or Gonzaloez. When this is present the byname is drawn from it
   * and `prefix`/`suffix` are ignored.
   *
   * Use this where the form is the same for sons and daughters, as in Spanish
   * and Serbian.
   */
  forms?: Record<string, string>;
  /**
   * The same, for languages where the patronymic differs by gender. Russian
   * needs it: Fyodor gives Fyodorov for a son and Fyodorova for a daughter,
   * and the stem is irregular besides — Andrei gives Andreyev, not Andreiov.
   */
  formsByGender?: {
    male: Record<string, string>;
    female: Record<string, string>;
  };
}

export interface ToponymicByname {
  kind: "toponymic";
  particle: string;
  places: string[];
}

export interface DescriptiveByname {
  kind: "descriptive";
  particle: string;
  epithets: string[];
}

/**
 * A byname built by compounding rather than drawn from a list: a stem and a
 * head joined into one word. `Bloodaxe`, `Forkbeard`, `Iron-Hand`.
 *
 * It exists for the same reason the patronymic rule does — a product instead
 * of a sum. Twenty-four stems and twenty heads are forty-four written words
 * and 480 bynames, where a list of 480 would have to be typed out.
 *
 * `joiner` is "" or "-", and the choice is not cosmetic. English
 * historiography writes the Norse ones solid (`Bluetooth`, `Ironside`), so
 * the realistic side joins with nothing. The fantasy side hyphenates, because
 * its surnames are themselves solid compounds (`Barkhelm`, `Grumbeck`) and a
 * solid byname after one reads as a second surname.
 */
export interface CompoundByname {
  kind: "compound";
  stems: string[];
  heads: string[];
  joiner: string;
}

/**
 * A hereditary family name, drawn from the period surname pool of the same
 * culture. For cells that were patronymic for most people and had family
 * names for a few: Danish and Swedish nobility from the 15th century, the
 * eastern Finnish -inen names, Norwegian farm names. Repeating the other rules
 * in the list sets how rare it is.
 */
export interface SurnameByname {
  kind: "surname";
}

export type BynameRule =
  | PatronymicByname
  | ToponymicByname
  | DescriptiveByname
  | CompoundByname
  | SurnameByname;

/**
 * A title that goes before the name. `gender` restricts who can carry it —
 * Sir and Goodman are masculine, Lady and Goodwife feminine — and is omitted
 * for the ones that fit anybody, which is most of the modern list.
 *
 * `cultures` does the same for culture: Jarl is Norse and Ealdorman
 * Anglo-Saxon, so handing them to any culture of the era is the same mistake
 * as pairing a given name with another culture's surname. Omitted for the
 * titles that fit anybody.
 */
export interface Title {
  text: string;
  gender?: Gender;
  cultures?: string[];
}

export type RealisticBynames = Partial<
  Record<RealisticPeriod, Record<string, BynameRule[]>>
>;
