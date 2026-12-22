import type { Title } from "../types";

/**
 * Общие фэнтезийные титулы и эпитеты: то, что подходит любому регистру. Слова
 * одного регистра лежат в [fantasyRegisterBynames.ts](./fantasyRegisterBynames.ts).
 *
 * ### Откуда слова
 *
 * Начальный набор взят из little-namegenerator (michael-aloys, MIT): 27
 * титулов и 42 эпитета, почти всё про магию. Остальное написано по типам,
 * снятым с двух источников:
 *
 * - титулы — роли, которые мастер называет за столом: магия, служба, двор,
 *   вера, дорога, ремесло;
 * - эпитеты — прозвища настоящих правителей («the Unready», «the Lame»,
 *   «the Lawgiver»; английский список монархов по прозвищам) и типы
 *   прозвищ поселенцев Исландии по Peterson: нрав, внешность, судьба, дело.
 *
 * ### Что снято
 *
 * `Goddess`, `Angel` и `Fairy` из женского списка: это существа, а не звания.
 * Пока женских титулов было семь, такой выпадал почти в половине случаев.
 *
 * ### Пол
 *
 * По слову, а не по истории, как в реалистичной части: `Priestess` женское,
 * `Captain` любое. Третьему набору достаются только бесполые.
 */
const m = (text: string): Title => ({ text, gender: "male" });
const f = (text: string): Title => ({ text, gender: "female" });
const any = (text: string): Title => ({ text });

export const fantasyTitles: Title[] = [
  m("Lord"), m("Baron"), m("Knight"), m("Squire"), m("Wizard"), m("Warlock"),
  m("Sorcerer"), m("Enchanter"), m("Conjurer"), m("Magus"), m("Prior"),
  m("Friar"), m("Huntsman"), m("Prince"), m("Count"),
  f("Lady"), f("Baroness"), f("Dame"), f("Maiden"), f("Witch"), f("Sibyl"),
  f("Sorceress"), f("Enchantress"), f("Wise Woman"), f("Priestess"),
  f("Prioress"), f("Huntress"), f("Princess"), f("Countess"), f("Midwife"),
  // Магия и знание: подходит любому.
  any("Alchemist"), any("Mage"), any("Magician"), any("Archmage"),
  any("Battlemage"), any("Illusionist"), any("Necromancer"),
  any("Pyromancer"), any("Summoner"), any("Theurgist"), any("Diviner"),
  any("Spellwright"), any("Runecaster"), any("Sage"), any("Scholar"),
  any("Seer"), any("Oracle"), any("Astrologer"), any("Archivist"),
  any("Scribe"), any("Chronicler"), any("Cartographer"), any("Apprentice"),
  any("Tutor"),
  // Меч и служба: подходит любому.
  any("Captain"), any("Commander"), any("Marshal"), any("Sergeant"),
  any("Champion"), any("Guardian"), any("Warden"), any("Sentinel"),
  any("Ranger"), any("Scout"), any("Archer"), any("Lancer"),
  any("Swordmaster"), any("Duelist"), any("Gladiator"), any("Mercenary"),
  any("Sellsword"), any("Bodyguard"), any("Watchman"), any("Gatekeeper"),
  any("Jailer"), any("Executioner"), any("Veteran"), any("Recruit"),
  // Двор и закон: подходит любому.
  any("Regent"), any("Steward"), any("Chamberlain"), any("Chancellor"),
  any("Seneschal"), any("Castellan"), any("Herald"), any("Envoy"),
  any("Ambassador"), any("Magistrate"), any("Judge"), any("Bailiff"),
  any("Treasurer"), any("Spymaster"), any("Courtier"), any("Heir"),
  // Вера: подходит любому.
  any("Acolyte"), any("Cleric"), any("Paladin"), any("Templar"),
  any("Inquisitor"), any("Prophet"), any("Pilgrim"), any("Hermit"),
  any("Exorcist"), any("Druid"), any("Healer"), any("Shaman"),
  // Дорога и дно: подходит любому.
  any("Bard"), any("Minstrel"), any("Jester"), any("Trickster"),
  any("Gambler"), any("Smuggler"), any("Thief"), any("Assassin"), any("Spy"),
  any("Pirate"), any("Corsair"), any("Outlaw"), any("Bandit"),
  any("Vagabond"), any("Exile"), any("Bounty Hunter"),
  any("Treasure Hunter"), any("Beast Tamer"),
  // Ремесло: подходит любому.
  any("Apothecary"), any("Herbalist"), any("Blacksmith"), any("Armorer"),
  any("Merchant"), any("Innkeeper"), any("Navigator"), any("Boatman"),
  any("Falconer"), any("Stablemaster"), any("Gravedigger"),
  any("Guildmaster"),
];

export const fantasyEpithets: string[] = [
  // Начальный набор.
  "the Almighty", "the Adept", "the Bold", "the Brave", "the Black",
  "the Clever", "the Chosen", "the Cursed", "the Dark", "the Diplomatic",
  "the Fair", "the Foresightful", "the Gray", "the Green", "the Holy",
  "the Lucky", "the Magical", "the Mighty", "the Magnanimous", "the Mad",
  "the Mild", "the Magnificent", "the Merciful", "the Noble", "the Old",
  "the Obscure", "the Rich", "the Provident", "the Pure", "the Powerful",
  "the Peaceful", "the Sinister", "the Strong", "the Tall", "the Vicious",
  "the Violent", "the White", "the Wicked", "the Wise", "the Wild",
  "the Well-Versed", "the Young",
  // Нрав.
  "the Cruel", "the Just", "the Gentle", "the Proud", "the Humble",
  "the Stubborn", "the Restless", "the Fearless", "the Cheerful", "the Grim",
  "the Stern", "the Silent", "the Courteous", "the Crafty", "the Rash",
  "the Patient", "the Generous", "the Idle", "the Jealous", "the Honest",
  "the Quarrelsome", "the Eloquent", "the Learned", "the Solemn",
  // Облик.
  "the Red", "the Pale", "the Lame", "the Hairy", "the Handsome",
  "the Short", "the Stout", "the Scarred", "the One-Eyed", "the Barefoot",
  "the Bald", "the Crooked", "the Freckled", "the Long-Legged",
  "the Left-Handed", "the Silver-Tongued",
  // Судьба и дело.
  "the Unlucky", "the Unready", "the Exiled", "the Landless", "the Lost",
  "the Forgotten", "the Forsaken", "the Betrayed", "the Twice-Born",
  "the Undying", "the Unbroken", "the Unburnt", "the Oathbreaker",
  "the Conqueror", "the Builder", "the Lawgiver", "the Wanderer",
  "the Far-Traveled", "the Usurper", "the Deathless", "the Bewitched",
  "the Nameless", "the Hunted", "the Last",
];
