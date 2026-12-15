import type { CompoundByname } from "../types";

/**
 * Фэнтезийное прозвище-словосложение: `Iron-Hand`, `Storm-Walker`.
 *
 * Почему механизм, а не список. Готовых эпитетов в фэнтезийном наборе 42, и
 * он растёт ровно на столько, сколько в него впишут. Основа и вершина дают
 * произведение: двадцать четыре на двадцать — 480 прозвищ на сорок четыре
 * написанных слова. Тот же приём, которым патронимы делают бинамы из имён
 * (`realisticBynames`), и та же арифметика, по которой фаза 1 выбирала 212
 * фамилий.
 *
 * Канон за: у нордов The Elder Scrolls `Deep-Raed`, `Hearth-Healer`,
 * `Long-Leg`, `Red-tooth`, `Swift-Sailer`, `Gray-Wave` — 143 прозвища из 848
 * (замер в `docs/FANTASY-NAMING.md`). У босмеров тем же способом собраны
 * фамилии: `Willowwood`, `Greenwood`, `Blackthorn`.
 *
 * **Дефис здесь не украшение, а различитель.** Фэнтезийные фамилии в этом
 * проекте сами составные и слитные — `Barkhelm`, `Grumbeck`, `Nessithar`.
 * Если прозвище писать слитно, `Gorwulf Barkhelm Ironhand` читается как две
 * фамилии подряд. Дефис сразу говорит, что второе — прозвище. Скандинавская
 * половина пишется наоборот, слитно, и причина там тоже внешняя: английская
 * историография пишет `Bloodaxe` и `Forkbeard` без дефиса.
 *
 * **Чего механизм не обещает.** Произведение даёт и несуразные пары:
 * `Moon-Tooth` осмыслен, `Star-Brow` сомнителен. Отбирать их по смыслу
 * значило бы вернуться к списку, то есть к сумме вместо произведения.
 * Поэтому отобраны не пары, а слова: в основах нет абстракций вроде `Oath`
 * или `Doom`, которые с частями тела не сочетаются вовсе, а вершины взяты
 * такие, что любая из них к любой основе хотя бы произносима. За столом
 * мастер всё равно жмёт «ещё раз», а не женится на первом же варианте.
 */

/** Вещество, стихия, цвет, свойство — то, что отвечает на «какой». */
export const fantasyCompoundStems: string[] = [
  "Iron", "Stone", "Storm", "Frost", "Ash", "Ember",
  "Silver", "Gold", "Bone", "Blood", "Moon", "Star",
  "Thorn", "Shadow", "Bright", "Grim", "Pale", "Swift",
  "Deep", "Cold", "Red", "Black", "Grey", "Wild",
];

/** Часть тела, предмет или деятель — то, что отвечает на «что» и «кто». */
export const fantasyCompoundHeads: string[] = [
  "Hand", "Heart", "Brow", "Tooth", "Eye", "Fist",
  "Blade", "Shield", "Axe", "Helm", "Mane", "Wing",
  "Walker", "Singer", "Warden", "Seeker", "Hunter", "Breaker",
  "Watcher", "Bearer",
];

export const fantasyCompoundByname: CompoundByname = {
  kind: "compound",
  stems: fantasyCompoundStems,
  heads: fantasyCompoundHeads,
  joiner: "-",
};
