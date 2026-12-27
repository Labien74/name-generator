import type { Gender, RealisticCentury, RealisticPeriod, Title } from "../types";
import { realisticPeriodMeta } from "./realistic";

/**
 * Прозвища реалистичного сеттинга по эпохам.
 *
 * До v1.0.4 список был один, двенадцать слов на все страны и века: «the
 * Conqueror» выпадал и бухгалтеру из 2020-х, а в шестёрке имён повтор был
 * почти в четырёх случаях из пяти.
 *
 * Слова общие для всех стран, поэтому местного в них нет: ни вер, ни народов, ни
 * чинов. `Black` и `White` засвидетельствованы, но не взяты: рядом с именем из
 * Африки или Азии они читаются как цвет кожи. Болезни (`the Mad`, `the Leper`,
 * `the Stammerer`) тоже не взяты.
 *
 * Пол стоит только там, где он в самом слове. Женщина может быть и «the
 * Conqueror», и «the Lionheart»: редкость в истории — не причина запрещать.
 *
 * Русская форма каждого слова лежит в russian/realisticWords.ts; без неё тест
 * `realisticNicknames.test.ts` слово не пропустит.
 */
export type Nickname = Pick<Title, "text" | "gender">;
export type NicknameEra = "medieval" | "earlyModern" | "contemporary";

const GENDER_MARKS: Record<string, Gender> = { m: "male", f: "female" };

/** «Bearded:m, Widow:f» — через двоеточие пол, если он в самом слове. */
const list = (text: string, write: (word: string) => string): Nickname[] =>
  text
    .split(/[,\n]/)
    .map((entry) => entry.trim())
    .filter(Boolean)
    .map((entry) => {
      const [word, mark] = entry.split(":");
      return mark ? { text: write(word), gender: GENDER_MARKS[mark] } : { text: write(word) };
    });

const the = (word: string) => `the ${word}`;
const quoted = (word: string) => `"${word}"`;

export const realisticNicknames: Record<NicknameEra, Nickname[]> = {
  /**
   * 600–1550. Описательные, как у настоящих людей: почти все сверены со списком
   * прозвищ правителей в Википедии (List of monarchs by nickname, 27.12.2026).
   * Носители там бывают и древнее, и позже этих веков: `Merry`, `Pale`,
   * `Invincible`, `Beloved`. Не оттуда `Hermit` (Пётр Пустынник) и
   * `Far-Travelled` (Ингвар Путешественник).
   */
  medieval: list(
    `
    Great, Bold, Wise, Fair, Lionheart, Terrible, Younger, Elder, Conqueror, Good, Just, Unready
    Lame, Landless, Red, Bald, Fat, Short, Tall, Strong, Pale, Stout, Hairy, Curly, Handsome
    Bearded:m, Broad-Shouldered, Barefoot, Old, Young
    Pious, Simple, Quarrelsome, Proud, Brave, Victorious, Silent, Quiet, Cruel, Noble
    Magnanimous, Magnificent, Generous, Fearless, Peaceful, Learned, Courteous, Merry, Prudent
    Valiant, Virtuous, Warlike, Mighty, Grim, Mild, Merciful, Sorrowful, Eloquent, Invincible
    Determined, Strict, Beloved, Rash, Kind-Hearted, Affable, Illustrious, Constant
    Fortunate, Unfortunate, Far-Travelled
    Bear, Lion, Hammer, Navigator, Builder, Lawgiver, Exile, Fowler, Hermit, Warrior
    Avenger, Peacemaker, Liberator
    `,
    the
  ),
  /**
   * 1550–1900. Подобран руками: у простого человека этих веков уже есть
   * фамилия, и прозвище говорит о внешности, нраве или о том, чем он известен.
   */
  earlyModern: list(
    `
    Elder, Younger, Bold, Fair, One-Eyed, Scarred, Left-Handed, Long-Legged, Tall, Lean, Stout
    Bald, Curly, Handsome, Grey-Haired, Moustached:m, Barefoot
    Lucky, Unlucky, Honest, Cautious, Reckless, Daring, Swift, Crafty, Clever, Stubborn, Silent
    Talkative, Loud, Cheerful, Grim, Hot-Headed, Cold-Blooded, Iron-Willed, Tireless, Restless
    Sleepless, Sleepy, Generous, Stingy, Penniless, Rich, Proud, Fearless, Merciless, Gentle
    Patient, Eloquent, Silver-Tongued, Sharp-Eyed, Well-Read, Secretive, Jealous
    Gambler, Vagabond, Runaway, Ragamuffin, Orphan, Foundling, Stranger, Widow:f, Widower:m
    Survivor, Duellist, Storyteller, Dreamer, Trickster, Charmer, Troublemaker, Sharpshooter
    Smuggler, Thief, Spendthrift, Miser, Rebel, Night Owl, Dancer, Fox, Wolf
    `,
    the
  ),
  /**
   * XX–XXI. Игровой список, написанный руками: это клички для стола, а не
   * подсчёт и не чьи-то настоящие прозвища. Примет одного десятилетия здесь
   * нет, потому что список на оба века один.
   */
  contemporary: list(
    `
    Lefty, Ace, Doc, Professor, Boss, Slim, Tiny, Shorty, Stretch, Curly, Scar, Smiley, Grumpy
    Sleepy, Lucky, Rookie, Fixer, Motormouth, Night Owl, Sarge, Gramps:m, Granny:f
    King:m, Queenie:f, Duke:m, Duchess:f, Baron:m, Baroness:f
    Fox, Wolf, Bear, Tiger, Panther, Cat, Mouse, Bull:m, Hawk, Falcon, Raven, Owl, Sparrow, Magpie
    Moth, Spider, Cobra, Shark
    Hammer, Razor, Needle, Nails, Blade, Bullet, Trigger, Fuse, Knuckles, Brick, Steel, Stone
    Button, Compass, Anchor, Boots, Pepper
    Spark, Smoke, Ash, Storm, Thunder, Frost, Ice, Ghost, Shadow, Whisper, Echo
    Joker, Dice, Domino, Jackpot, Zero, Riddle, Cipher, Radio, Turbo, Rocket
    `,
    quoted
  ),
};

const ERA_BY_CENTURY: Record<RealisticCentury, NicknameEra> = {
  "600_1100": "medieval",
  "1100_1300": "medieval",
  "1300_1550": "medieval",
  "1550_1800": "earlyModern",
  "1800_1900": "earlyModern",
  "20th_century": "contemporary",
  "21st_century": "contemporary",
};

export const nicknameEraOf = (period: RealisticPeriod): NicknameEra =>
  ERA_BY_CENTURY[realisticPeriodMeta[period].century];

/** Прозвища, которые может носить человек этого периода и пола. */
export const nicknamesFor = (period: RealisticPeriod, gender: Gender): Nickname[] =>
  realisticNicknames[nicknameEraOf(period)].filter(
    (nickname) => nickname.gender === undefined || nickname.gender === gender
  );
