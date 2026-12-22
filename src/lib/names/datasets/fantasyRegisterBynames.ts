import type { CompoundByname, FantasyCulture, Title } from "../types";

/**
 * Титулы и прозвища по регистру — фаза 4 плана «фэнтези».
 *
 * ### Почему отдельные списки, а не поле `cultures` у общих титулов
 *
 * Реалистичная часть вешает `cultures` на слово и отсеивает чужие. Здесь
 * общих титулов больше сотни, и тридцать своих среди них выпадали бы один раз
 * из пяти: регистра не слышно. Поэтому списки лежат рядом, и движок сперва
 * решает монетой, свой титул или общий (`FANTASY_OWN_TITLE_CHANCE`), и только
 * потом тянет слово. Смысл тэга тот же: слово отсюда чужому не достаётся.
 *
 * ### Откуда слова
 *
 * Написаны руками по типам, снятым с открытых источников: ранги «Гоетии»,
 * римские и греческие должности, английский приход, кеннинги скальдов, типы
 * исландских прозвищ. Источник на регистр назван у его строки. Готовые
 * таблицы игровых систем не копировались.
 *
 * ### Сколько
 *
 * На регистр 34–38 титулов, 15 эпитетов и 14 × 14 = 196 сращений из 28 слов.
 * Четырнадцать на четырнадцать — наименьший квадрат, который берёт 143, порог
 * фамилии, и оставляет запас.
 */
export interface FantasyRegisterBynames {
  titles: Title[];
  epithets: string[];
  compound: CompoundByname;
}

/** Доля своих титулов; остальные общие — трактирщик и капитан есть у всех. */
export const FANTASY_OWN_TITLE_CHANCE = 0.5;

const m = (text: string): Title => ({ text, gender: "male" });
const f = (text: string): Title => ({ text, gender: "female" });
const any = (text: string): Title => ({ text });

export const fantasyRegisterBynames: Record<
  Exclude<FantasyCulture, "human_north" | "human_south">,
  FantasyRegisterBynames
> = {
  /**
   * Ремесло, гора и клан. Титулы — северный клан и цех: `Thane`, `Lawspeaker`,
   * `Guildwarden`. Прозвище — камень и металл плюс то, что с ними делают.
   */
  dwarvish: {
    titles: [
      m("Clan Father"), m("Forgefather"), m("Mountain King"), m("Greybeard"),
      m("Longbeard"),
      f("Clan Mother"), f("Forgemother"), f("Mountain Queen"),
      f("Hearthmother"), f("Shieldmaiden"),
      any("Thane"), any("Lawspeaker"), any("Runesmith"), any("Runemaster"),
      any("Loremaster"), any("Forgemaster"), any("Hammermaster"),
      any("Axemaster"), any("Shieldbearer"), any("Gatewarden"),
      any("Tunnelwarden"), any("Deepwarden"), any("Stonewarden"),
      any("Vaultkeeper"), any("Oathkeeper"), any("Grudgekeeper"),
      any("Guildwarden"), any("Brewmaster"), any("Stonemason"),
      any("Gemcutter"), any("Goldsmith"), any("Ironmonger"),
      any("Prospector"), any("Delver"), any("Mine Captain"),
      any("Clan Elder"),
    ],
    epithets: [
      "the Unyielding", "the Deep-Delving", "the Stone-Deaf",
      "the Soot-Faced", "the Iron-Willed", "the Grudgeful",
      "the Thrice-Forged", "the Gold-Hungry", "the Ale-Sodden",
      "the Beard-Proud", "the Tireless", "the Unbending", "the Oath-Bound",
      "the Rune-Marked", "the Anvil-Born",
    ],
    compound: {
      kind: "compound",
      stems: [
        "Anvil", "Hammer", "Iron", "Granite", "Copper", "Steel", "Rune",
        "Gem", "Coal", "Rock", "Tunnel", "Ore", "Bronze", "Slate",
      ],
      heads: [
        "Breaker", "Biter", "Hewer", "Shaper", "Bearer", "Beard", "Fist",
        "Hand", "Brow", "Shoulder", "Splitter", "Warden", "Back", "Finder",
      ],
      joiner: "-",
    },
  },
  /**
   * Свет, лес и память. Титулы описательные (`Starwarden`), потому что
   * исторического двора у эльфов нет. Прозвище — светило или дерево плюс тихое
   * действие.
   */
  elvish: {
    titles: [
      m("Lord of Leaves"), m("Elder Brother"), m("Forest King"),
      m("Dawn Prince"),
      f("Lady of Leaves"), f("Elder Sister"), f("Forest Queen"),
      f("Dawn Princess"),
      any("Lorekeeper"), any("Lorewarden"), any("Starwarden"),
      any("Stargazer"), any("Moonwarden"), any("Dawnwarden"),
      any("Bladesinger"), any("Spellsinger"), any("Songweaver"),
      any("Dreamweaver"), any("Dreamwalker"), any("Leafwarden"),
      any("Grovekeeper"), any("Groveguard"), any("Treespeaker"),
      any("Wayfinder"), any("Pathwarden"), any("Bowmaster"),
      any("Windrider"), any("High Mage"), any("High Counselor"),
      any("Memory Keeper"), any("Harper"), any("Glade Warden"),
      any("Light Bearer"), any("River Warden"),
    ],
    epithets: [
      "the Ageless", "the Evergreen", "the Starlit", "the Moonlit",
      "the Fair-Spoken", "the Sorrowful", "the Serene", "the Graceful",
      "the Far-Sighted", "the Light-Footed", "the Unfading", "the Dreaming",
      "the Sleepless", "the Soft-Voiced", "the Elder",
    ],
    compound: {
      kind: "compound",
      stems: [
        "Star", "Moon", "Dawn", "Dusk", "Silver", "Leaf", "Willow", "River",
        "Mist", "Song", "Wind", "Swan", "Light", "Dream",
      ],
      heads: [
        "Weaver", "Singer", "Dancer", "Whisperer", "Walker", "Gazer",
        "Runner", "Friend", "Listener", "Caller", "Eyes", "Tresses",
        "Keeper", "Strider",
      ],
      joiner: "-",
    },
  },
  /**
   * Сила и увечье, коротко. Титулы описательные английские: степные `Khan` и
   * `Batyr` не взяты нарочно, это должности настоящих народов. Прозвище — часть
   * тела или оружие плюс то, что с ним сделали.
   */
  orcish: {
    titles: [
      m("Warfather"), m("Pit Lord"), m("Horde Lord"), m("Beast Lord"),
      f("Warmother"), f("Pit Queen"), f("Horde Queen"), f("Brood Mother"),
      any("Warchief"), any("Warlord"), any("Warleader"), any("Warcaller"),
      any("Warboss"), any("Chieftain"), any("Overseer"), any("Slaver"),
      any("Raider"), any("Reaver"), any("Berserker"), any("Skullkeeper"),
      any("Bonesetter"), any("Bonereader"), any("Bloodspeaker"),
      any("Spirit Talker"), any("Witch Doctor"), any("Pitfighter"),
      any("Pack Leader"), any("Wolf Rider"), any("Boar Rider"),
      any("Beastmaster"), any("Drummer"), any("Butcher"), any("Headhunter"),
      any("Trophy Keeper"),
    ],
    epithets: [
      "the Savage", "the Brutal", "the Ugly", "the Hungry", "the Loud",
      "the Toothless", "the Noseless", "the Unwashed", "the Merciless",
      "the Bloody", "the Unkillable", "the Foul", "the Furious",
      "the Limping", "the Howling",
    ],
    compound: {
      kind: "compound",
      stems: [
        "Skull", "Bone", "Gut", "Jaw", "Tusk", "Blood", "Neck", "Spine",
        "Wolf", "Boar", "Man", "Ear", "Throat", "Rib",
      ],
      heads: [
        "Splitter", "Crusher", "Ripper", "Eater", "Smasher", "Chewer",
        "Cutter", "Taker", "Gnasher", "Breaker", "Drinker", "Render",
        "Snapper", "Hacker",
      ],
      joiner: "-",
    },
  },
  /**
   * Приход, кухня и сад. Титулы — английская деревня: `Reeve`, `Gaffer`,
   * `Beekeeper`. Прозвище — еда и утварь плюс безобидная слабость.
   */
  halfling: {
    titles: [
      m("Gaffer"), m("Goodman"), m("Uncle"), m("Grandfather"),
      m("Old Master"), m("Alderman"),
      f("Gammer"), f("Goodwife"), f("Auntie"), f("Granny"),
      f("Old Mistress"), f("Dairymaid"),
      any("Mayor"), any("Reeve"), any("Constable"), any("Postmaster"),
      any("Beadle"), any("Miller"), any("Baker"), any("Brewer"), any("Cook"),
      any("Cheesemaker"), any("Beekeeper"), any("Gardener"),
      any("Orchardist"), any("Shepherd"), any("Gooseherd"), any("Tailor"),
      any("Weaver"), any("Thatcher"), any("Tinker"), any("Peddler"),
      any("Fiddler"), any("Ferryman"), any("Schoolmaster"),
      any("Storyteller"), any("Burglar"), any("Pipe Master"),
    ],
    epithets: [
      "the Hungry One", "the Jolly", "the Plump", "the Neighborly",
      "the Nosy", "the Sleepy", "the Late", "the Sensible",
      "the Respectable", "the Tidy", "the Barely Tall", "the Ticklish",
      "the Well-Fed", "the Curly", "the Homesick",
    ],
    compound: {
      kind: "compound",
      stems: [
        "Pie", "Butter", "Honey", "Apple", "Barley", "Kettle", "Cheese",
        "Turnip", "Mushroom", "Biscuit", "Jam", "Ale", "Pudding", "Bacon",
      ],
      heads: [
        "Thief", "Fingers", "Lover", "Belly", "Taster", "Cheeks", "Hoarder",
        "Dropper", "Nose", "Burner", "Sniffer", "Whiskers", "Counter",
        "Pockets",
      ],
      joiner: "-",
    },
  },
  /**
   * Огонь, клад и власть. Титулы — греческие должности (`Exarch`, `Strategos`)
   * рядом с гнездом и кладом. Прозвище не сращение, а кенниг «деятель + чего»:
   * скальды звали вождя `breaker of rings`.
   */
  draconic: {
    titles: [
      m("Archon"), m("Flamefather"), m("Brood King"), m("Sky Lord"),
      f("Archoness"), f("Flamemother"), f("Brood Queen"), f("Sky Lady"),
      any("Exarch"), any("Hierarch"), any("Strategos"), any("Hierophant"),
      any("Ethnarch"), any("Tetrarch"), any("Dynast"), any("Autarch"),
      any("Flamespeaker"), any("Flamewarden"), any("Emberkeeper"),
      any("Hoardkeeper"), any("Hoardwarden"), any("Nestwarden"),
      any("Broodguard"), any("Scalebearer"), any("Wingmaster"),
      any("Stormcaller"), any("Clan Speaker"), any("Oath Speaker"),
      any("Honor Guard"), any("Egg Warden"), any("Ash Priest"),
      any("Talon Master"), any("Sky Marshal"), any("First Claw"),
    ],
    epithets: [
      "the Scaled", "the Radiant", "the Molten", "the Golden", "the Brazen",
      "the Burning", "the Winged", "the Ancient", "the Hoarding",
      "the Clanless", "the Honorbound", "the Ember-Eyed", "the Sharp-Clawed",
      "the Smoldering", "the Thunderous",
    ],
    compound: {
      kind: "compound",
      stems: [
        "Breaker", "Keeper", "Bearer", "Devourer", "Giver", "Slayer",
        "Guardian", "Seeker", "Scourge", "Master", "Herald", "Heir", "Bane",
        "Child",
      ],
      heads: [
        "Flames", "Embers", "Storms", "Crowns", "Rings", "Thrones", "Oaths",
        "Ashes", "Giants", "Mountains", "Hoards", "Kings", "Thunder",
        "Beasts",
      ],
      joiner: " of ",
    },
  },
  /**
   * Ад как канцелярия. Титулы — ранги «Гоетии» (`Duke`, `Marquis`,
   * `President`) и римские должности. Прозвище — деятель и то, чем он торгует.
   */
  infernal: {
    titles: [
      m("Duke"), m("Marquis"), m("Emperor"), m("Infernal Prince"),
      f("Duchess"), f("Marquise"), f("Empress"), f("Infernal Princess"),
      any("President"), any("Earl"), any("Viceroy"), any("Legate"),
      any("Praetor"), any("Consul"), any("Censor"), any("Tribune"),
      any("Prefect"), any("Proconsul"), any("Centurion"), any("Quaestor"),
      any("Pontifex"), any("Advocate"), any("Notary"), any("Broker"),
      any("Tormentor"), any("Tempter"), any("Soulbinder"), any("Soulkeeper"),
      any("Contract Keeper"), any("Pact Maker"), any("Debt Collector"),
      any("Flesh Sculptor"), any("Cult Leader"), any("Fallen Saint"),
    ],
    epithets: [
      "the Damned", "the Horned", "the Fallen", "the Unholy",
      "the Unforgiven", "the Tempting", "the Hoofed", "the Ashen",
      "the Accursed One", "the Insatiable", "the Sulfurous", "the Deceitful",
      "the Thrice-Damned", "the Unrepentant", "the Velvet-Tongued",
    ],
    compound: {
      kind: "compound",
      stems: [
        "Whisperer", "Binder", "Collector", "Shepherd", "Drinker", "Weaver",
        "Merchant", "Reader", "Broker", "Harvester", "Prisoner", "Servant",
        "Voice", "Thief",
      ],
      heads: [
        "Souls", "Lies", "Sins", "Debts", "Sorrows", "Tears", "Secrets",
        "Names", "Nightmares", "Whispers", "Regrets", "Bargains", "Shadows",
        "Plagues",
      ],
      joiner: " of ",
    },
  },
};
