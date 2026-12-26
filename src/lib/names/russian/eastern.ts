import { dictionary, genitive } from "./compose";
import type { RussianLanguage } from "./realistic";
import { romance, type RomanceWords } from "./romance";

/**
 * Женская форма фамилии или отчества. Данные собирают её из мужской по правилу,
 * и по-русски она собирается так же: латинская женская → мужская → её русское
 * написание из словаря → русская женская. Первое правило, чья мужская форма
 * нашлась, и отвечает.
 */
export type FeminineRule = readonly [
  feminine: RegExp,
  masculine: readonly string[],
  russian: readonly (readonly [RegExp, string])[],
];

interface EasternWords extends Omit<RomanceWords, "particles"> {
  feminine?: readonly FeminineRule[];
  /** Православная страна: игумен вместо аббата, батюшка вместо преподобного. */
  orthodox?: boolean;
  /** Титулы, общие для нескольких словарей: спрашиваются после своих. */
  shared?: ReadonlyMap<string, string>;
}

/** «Ковальский» — «Ковальская», «Черный» — «Черная». */
const ADJECTIVE = [/[ыио]й$/, "ая"] as const;
/** «Иванов» — «Иванова», «Пушкин» — «Пушкина». */
const POSSESSIVE = [/([оеё]в|[иы]н)$/, "$1а"] as const;

/** Восточные славяне и болгары: -ов, -ев, -ин и прилагательные. */
export const SLAVIC: readonly FeminineRule[] = [
  [/([oei]v|[iy]n)a$/, ["$1"], [POSSESSIVE, [/ив$/, "ива"]]],
  [/([sc]k|dzk)a$/, ["$1i", "$1y", "$1yi"], [ADJECTIVE]],
  [/([sc]k|dzk)aya$/, ["$1y", "$1iy"], [ADJECTIVE]],
];

/** «Владимирович» — «Владимировна», у поляков и на Украине так же. */
const DAUGHTER = [/([оеа]в)ич$/, "$1на"] as const;
export const EAST_PATRONYMICS: readonly FeminineRule[] = [
  [/([oea])vna$/, ["$1vich"], [DAUGHTER]],
  [/ivna$/, ["ovych", "evych", "iovych", "yovych"], [DAUGHTER]],
  [/avna$/, ["avych"], [DAUGHTER]],
];
const POLISH_ADJECTIVE: FeminineRule = [/([sc]k|dzk)a$/, ["$1i"], [ADJECTIVE]];
export const POLISH: readonly FeminineRule[] = [
  POLISH_ADJECTIVE,
  [/ówna$/, ["owic", "ewic", "owicz", "ewicz"], [DAUGHTER]],
];

/** «Болеславович» — «Болеславова»: у чехов и сербов отчество дочери короче. */
export const SHORT_PATRONYMICS: readonly FeminineRule[] = [
  [/([oe]v)a$/, ["$1ic", "$1ić"], [[/ич$/, "а"]]],
];

/** -ová: конечная гласная уходит, беглая «е» — тоже, если её теряет и латиница. */
const OVA = [/[аоеэяь]?$/, "ова"] as const;
export const CZECH: readonly FeminineRule[] = [
  ...SHORT_PATRONYMICS,
  [/á$/, ["ý"], [ADJECTIVE]],
  [/ňková$/, ["něk"], [[/нек$/, "нькова"]]],
  [/ková$/, ["ek"], [[/аек$/, "айкова"], [/ек$/, "кова"]]],
  [/cová$/, ["ec"], [[/ец$/, "цова"], [/яц$/, "йцова"]]],
  [/ová$/, ["", "a", "o", "e"], [[/дь$/, "дьова"], OVA]],
];

/** Жена — «Казлаускене», дочь — «Казлаускайте». */
export const LITHUANIAN: readonly FeminineRule[] = [
  [/ienė$/, ["ius", "as", "is", "us", "ys"], [[/[юяауи]с$/, "ене"]]],
  [/aitė$/, ["as"], [[/[ая]с$/, "айте"]]],
  [/ytė$/, ["is", "ys"], [[/ис$/, "ите"]]],
  [/iūtė$/, ["ius"], [[/юс$/, "юте"]]],
  [/utė$/, ["us"], [[/([юу])с$/, "$1те"]]],
  POLISH_ADJECTIVE,
];

/** «Пападопулос» — «Пападопулу», «Пападакис» — «Пападаки». */
export const GREEK: readonly FeminineRule[] = [
  [/opoulou$/, ["opoulos"], [[/ос$/, "у"]]],
  [/([ia]d)ou$/, ["$1is", "$1es"], [[/ис$/, "у"]]],
  [/aki$/, ["akis"], [[/с$/, ""]]],
];

/** Титулы, которые на Востоке значат не то, что в Англии. */
const TITLES = dictionary(`
  Sir=Рыцарь, Lord=Господин, Lady=Госпожа, Burgher=Горожанин/Горожанка
`);
const ORTHODOX = dictionary(`
  Abbot=Игумен, Abbess=Игуменья, Prior=Настоятель, Prioress=Настоятельница
  Reverend=Батюшка/Матушка, Chaplain=Духовник
`);
/** Русь и Украина: дружина и вече, а не лорды с мэрами. */
export const RUS_TITLES = dictionary(`
  King=Князь, Queen=Княгиня, Lord=Боярин, Lady=Боярыня, Sir=Боярин, Knight=Витязь
  Mayor=Посадник
`);

/** Частица места у каждого народа своя, а по-русски понятно только «из». */
const PARTICLES = dictionary("of=из, z=из, de=из, din=из");

/**
 * Восточная Европа. Имена, фамилии и места собираются по тем же правилам, что у
 * романских языков; своё здесь — женские формы, отчества и титулы.
 */
export function eastern({ feminine = [], orthodox, shared, ...words }: EasternWords): RussianLanguage {
  const base = romance({ ...words, particles: PARTICLES });

  const surname: RussianLanguage["surname"] = (latin, culture, bearer) => {
    const known = base.surname(latin, culture, bearer);
    if (known) return known;
    for (const [ending, masculine, russian] of feminine) {
      if (!ending.test(latin)) continue;
      for (const form of masculine) {
        const man = base.surname(latin.replace(ending, form), culture, "m");
        const rule = man && russian.find(([pattern]) => pattern.test(man));
        if (rule) return man.replace(rule[0], rule[1]);
      }
    }
  };

  return {
    ...base,
    surname,

    byname: (rule, pair, culture, bearer) => {
      if (rule !== "patronymic") return base.byname(rule, pair, culture, bearer);
      // Венгры и румыны: `Árpád fia`, `fiul lui Mircea` — «сын Арпада», «сын Мирчи».
      const father = base.given(pair[0], culture, "m");
      return father && `${bearer === "f" ? "дочь" : "сын"} ${genitive(father)}`;
    },

    title: (latin, modern) =>
      words.titles.get(latin) ??
      shared?.get(latin) ??
      (orthodox ? ORTHODOX.get(latin) : undefined) ??
      (latin === "Constable" ? (modern ? "Полицейский" : "Пристав") : TITLES.get(latin)),
  };
}
