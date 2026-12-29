import type { NameEra, RealisticPeriod, Title } from "../types";
import { indiaNeighbourTitles } from "./indiaNeighboursTitles";
import { arabiaTitles } from "./arabiaTitles";
import { frenchCanadianTitles19th, nordicTitles } from "./nordicTitles";

// Hand-picked, not from an external dataset — real-world titles of each era.
// The optional nicknames live next door, in realisticNicknames.ts.
//
// Split by era because one flat list produced anachronisms: the generator was
// handing out "Detective" and "Professor" to people born in 1400.
//
// Each title now carries a gender where the word has one. Before that the
// pool was drawn blind and produced "Mistress John", "Goodwife Robert" and
// "Sir Matilda" — and worse, women had almost nothing to draw from, since the
// only feminine titles in the whole file were Mistress and Goodwife. Every
// era below now has a feminine set of its own.
//
// Titles with no gender fit anybody, which is most of the modern list.
//
// Two kinds of entry live here on purpose.
//
// Ranks and offices — Ealdorman, Sir, Alderman, Captain — are what someone
// was called to their face.
//
// Trades and callings — Merchant, Schoolmaster, Apothecary, Governess — are
// what they did. Strictly, a 15th-century Londoner said Master Giles, not
// "Apothecary Giles". These were taken out for exactly that reason and put
// back, because the reason was wrong for this tool: a game master naming
// somebody on the spot needs a word that says who the person is, and for a
// commoner the trade IS who they are. There is no rank to reach for.
//
// Physician is the one that stays out. Not for being a trade, but because
// it reads as a modern scientific word at a table and lands wrong — which
// is the test that matters here, not what a dictionary says about its
// first attestation.
//
// The same list carries the fantasy settings later, where the question of
// what a Londoner actually said does not arise at all.
//
// Gender follows the WORD, never what history made uncommon: Mistress has
// no masculine reading, Captain is the same for anybody. See the note on
// Reverend, Doctor and Captain below.

const m = (text: string): Title => ({ text, gender: "male" });
const f = (text: string): Title => ({ text, gender: "female" });
const any = (text: string): Title => ({ text });

// Binds a title to the cultures whose word it is. Jarl is a Norse rank and
// Ealdorman an Anglo-Saxon one; Goodman, Parson and Sheriff are the English
// parish and shire. Handed to anybody of the era they produce "Jarl Æthelred"
// and "Parson Diego" — the same mistake as pairing a given name with another
// culture's surname. The test is the word, not the office: every culture had
// a priest, but only England called him Parson.
const only = (title: Title, ...cultures: string[]): Title => ({ ...title, cultures });

const ANGLO_SAXON = "anglo_saxon";
// The two cultures the Middle Eastern and North African cells are tagged with:
// the Arabic and Persian fund, and the Ottoman one from 1300 on.
const MENA = "mena";
const OTTOMAN = "ottoman";
// The two cultures the Central Asian cells are tagged with: the khanates and
// the Kazakh and Kyrgyz steppe.
const CENTRAL_ASIA = "central_asia";
const STEPPE = "steppe";
// The five cultures of the North American 1550-1800 band: the three colonial
// funds and the two indigenous language families.
const BRITISH_AMERICA = "british_america";
const BRITISH_NORTH_AMERICA = "british_north_america";
const NEW_FRANCE = "new_france";
const ALGONQUIAN = "algonquian";
const IROQUOIAN = "iroquoian";
// The four cultures of the two Latin American pre-modern bands: the Nahua and
// Quechua polities before the conquest, then the Spanish Indies and
// Portuguese Brazil. Two colonial funds and not three — the Mexico/Peru split
// the plan expected has nothing on either side of it, measured; see
// latinAmericanPremodernNames.ts.
const AZTEC = "aztec";
const INCA = "inca";
const SPANISH_AMERICA = "spanish_america";
const BRAZIL = "brazil";

// The Scandinavian things — assemblies with a lawspeaker who recited the law
// from memory — run from the Viking age to the 13th-century law codes, and
// the office lives on as the Swedish and Norwegian lawman. Jarl survives in
// Norway and Sweden until the 1260s: Skule and Birger were the last.

export const realisticTitlesByEra: Record<NameEra, Title[]> = {
  early_medieval: [
    only(m("Ealdorman"), ANGLO_SAXON), only(m("Thegn"), ANGLO_SAXON),
    only(m("Atheling"), ANGLO_SAXON), only(m("Earl"), ANGLO_SAXON),
    m("Abbot"), m("Bishop"), m("Reeve"), m("Chieftain"), m("King"),
    m("Priest"),
    // Mother is how an abbess was addressed, the counterpart of Father.
    // Peaceweaver is a poet's word for a woman married off to settle a feud
    // between kindreds — nobody was called it, and it tells you more about a
    // character in one word than any rank in this list.
    f("Lady"), f("Abbess"), f("Queen"), f("Prioress"), f("Seeress"),
    f("Mother"), f("Widow"), f("Peaceweaver"),
    any("Steward"), any("Elder"), any("Healer"), any("Wanderer"),
  ],
  high_medieval: [
    m("Lord"), m("Sir"), m("Knight"), m("Prior"), m("Canon"), m("Deacon"),
    m("Marshal"), m("Seneschal"), m("Burgess"), m("Provost"), m("Chaplain"),
    m("Castellan"), m("Count"), m("Baron"),
    f("Lady"), f("Dame"), f("Prioress"), f("Abbess"), f("Countess"),
    f("Baroness"), f("Anchoress"), f("Damsel"),
    any("Steward"), any("Almoner"), any("Clerk"), any("Scribe"),
    any("Pilgrim"),
  ],
  late_medieval: [
    m("Master"), m("Sir"), m("Friar"), m("Abbot"), m("Bishop"),
    only(m("Alderman"), "england"), only(m("Sheriff"), "england"),
    only(m("Squire"), "england"), m("Bailiff"), m("Herald"),
    m("Chancellor"), m("Constable"), m("Burgher"), m("Mayor"), m("Warden"),
    f("Mistress"), f("Dame"), f("Abbess"), f("Prioress"),
    only(f("Goodwife"), "england"), f("Lady"), f("Widow"),
    any("Steward"), any("Clerk"), any("Apothecary"), any("Chronicler"),
    any("Merchant"), any("Mason"), any("Vintner"),
    // The szlachta, the gentry of Poland and Lithuania. From the Union on it
    // is the gentry of the Ukrainian lands too, so the later lists add UA.
    only(m("Szlachcic"), "poland", "LT"), only(f("Szlachcianka"), "poland", "LT"),
  ],
  early_modern: [
    // Mister spreads through exactly this period, from a contraction of
    // Master. Justice is the one attested at a bench — Shakespeare has
    // Justice Shallow — where Magistrate is a job description.
    m("Master"), only(m("Mister"), "GB"), only(m("Goodman"), "GB"),
    only(m("Parson"), "GB"), only(m("Vicar"), "GB"), only(m("Squire"), "GB"),
    only(m("Burgomaster"), "DE", "NL", "DK", "SE", "NO"), only(m("Alderman"), "GB"),
    only(m("Justice"), "GB"), m("Sir"), only(m("Sheriff"), "GB"),
    m("Constable"), m("Colonel"), m("Deacon"),
    m("Magistrate"), m("Schoolmaster"),
    // Goody is the everyday contraction of Goodwife, the form the Salem
    // records are full of.
    // Gammer is the counterpart of Gaffer, what an older countrywoman was
    // called; Mother did the same for a midwife or a woman of standing in a
    // parish.
    // Schoolmistress and Governess are feminine words, so they are marked —
    // the same reason Mistress is, and nothing to do with who was allowed to
    // teach. Tutor is the one that fits anybody.
    f("Mistress"), only(f("Goodwife"), "GB"), only(f("Goody"), "GB"),
    f("Dame"), f("Madam"), f("Widow"), only(f("Gammer"), "GB"), f("Mother"),
    f("Schoolmistress"),
    f("Governess"),
    // Open to anybody, deliberately. These were briefly made masculine on
    // the grounds that a commission, a pulpit and a medical degree were
    // closed to women — which is true of the ordinary case and beside the
    // point for this tool. A generator for a game master is there to hand
    // over characters worth playing, and the women who held these offices
    // are exactly the ones worth playing: Ching Shih commanded a pirate
    // fleet of hundreds of junks, Grace O'Malley a fleet off Connacht, Anne
    // Bonny and Mary Read sailed as they pleased, and Dorothea Erxleben took
    // a medical doctorate in 1754.
    //
    // The rule this file follows is about the words, not about who history
    // let through the door: a title is gendered here when the word itself
    // is — Mistress, Goodwife, Dame have no masculine reading, and that is
    // what stopped "Mistress John". An office whose name is the same for
    // anybody stays open to anybody.
    any("Reverend"), any("Doctor"), any("Captain"), any("Tutor"),
    any("Printer"), any("Notary"), any("Surveyor"), any("Merchant"),
    any("Apothecary"),
    only(m("Szlachcic"), "PL", "LT", "UA"),
    only(f("Szlachcianka"), "PL", "LT", "UA"),
  ],
  // The modern list needs almost no gendering: these are professional titles
  // that have applied to anybody for a century.
  modern: [
    any("Dr."), any("Professor"), any("Captain"), any("Judge"),
    any("Detective"), any("Officer"), any("Reverend"), any("Chief"),
    any("Coach"), any("Ambassador"), any("Inspector"), any("Sergeant"),
    any("Director"), any("Senator"), any("Councillor"), any("Curator"),
  ],
};

/**
 * Титулы общины, живущей внутри чужой ячейки: список культуры заменяет список
 * периода целиком. `title.cultures` здесь не хватает — он привязывает титул к
 * культуре, но открытые `King` и `Knight` достаются всем.
 */
const ANDALUSI_TITLES: Title[] = [
  any("Qadi"), any("Vizier"), any("Katib"), any("Scholar"), any("Poet"),
  any("Astronomer"), any("Merchant"), any("Governor"),
  m("Amir"), m("Hajib"), m("Qaid"), m("Faqih"), m("Shaykh"), m("Imam"),
  f("Amira"), f("Sayyida"), f("Shaykha"), f("Hurra"),
];
const SEPHARDI_TITLES: Title[] = [
  any("Scholar"), any("Poet"), any("Astronomer"), any("Merchant"),
  any("Translator"), any("Scribe"), any("Treasurer"), any("Vizier"),
  m("Rabbi"), m("Dayan"), m("Nagid"), m("Nasi"), m("Hazzan"),
];
export const realisticTitlesByCulture: Record<string, Title[]> = {
  andalusi: ANDALUSI_TITLES,
  andalusi_pt: ANDALUSI_TITLES,
  sephardi: SEPHARDI_TITLES,
  sephardi_pt: SEPHARDI_TITLES,
};

/**
 * Титулы культуры в отдельном веке: заменяют список периода целиком, как
 * realisticTitlesByCulture, но меняются от полосы к полосе. Куропалат и
 * протоспафарий ушли с реформой Алексея Комнина, севаст и деспот с ней пришли;
 * царя у сербов не было до 1346 года.
 *
 * Слова местные, латиницей; занятия без пола — общие английские, как в соседних
 * списках. У албанских форма определённая: к имени говорят `Zonja Donika`.
 */
const EASTERN_TRADES = [any("Merchant"), any("Scribe"), any("Healer"), any("Pilgrim")];
const LATE_TRADES = [any("Merchant"), any("Scribe"), any("Chronicler"), any("Mason")];

/** Византия двух ранних полос: ею отвечают и Восточная Европа, и Анатолия. */
const BYZANTIUM_EARLY: Title[] = [
  m("Basileus"), m("Kouropalates"), m("Magistros"), m("Patrikios"),
  m("Protospatharios"), m("Spatharios"), m("Strategos"), m("Domestikos"),
  m("Droungarios"), m("Logothetes"), m("Chartoularios"), m("Hegoumenos"),
  f("Basilissa"), f("Augousta"), f("Zoste"), f("Patrikia"),
  f("Protospatharissa"), f("Strategissa"), f("Diakonissa"), f("Hegoumene"),
  ...EASTERN_TRADES,
];
const BYZANTIUM_HIGH: Title[] = [
  m("Basileus"), m("Despotes"), m("Sebastokrator"), m("Kaisar"),
  m("Protosebastos"), m("Sebastos"), m("Doux"), m("Protostrator"),
  m("Protovestiarios"), m("Logothetes"), m("Archon"), m("Hegoumenos"),
  f("Basilissa"), f("Despoina"), f("Sebastokratorissa"), f("Kaisarissa"),
  f("Protosebaste"), f("Sebaste"), f("Doukissa"), f("Hegoumene"),
  ...EASTERN_TRADES,
];

/**
 * Ближний Восток по странам. Слова написаны руками, подсчёта за ними нет: списки
 * `mena_*` ниже одни на весь регион и раздавали `Lalla` иракцам, а `Caliph` —
 * персам. Египту, Сирии, Ираку и Палестине до 1550 года они подходят как есть.
 */
const MAGHREB_EARLY: Title[] = [
  any("Qadi"), any("Katib"), any("Scholar"), any("Poet"), any("Merchant"), any("Governor"),
  m("Amir"), m("Qaid"), m("Shaykh"), m("Imam"), m("Faqih"), m("Murabit"), m("Hajib"),
  f("Amira"), f("Sayyida"), f("Shaykha"), f("Hurra"), f("Murabita"), f("Lalla"),
];
const MAGHREB_LATE: Title[] = [
  any("Qadi"), any("Katib"), any("Scholar"), any("Merchant"), any("Governor"), any("Astronomer"),
  m("Sultan"), m("Mawlay"), m("Sidi"), m("Sharif"), m("Qaid"), m("Murabit"), m("Shaykh"),
  m("Hajji"),
  f("Sultana"), f("Lalla"), f("Sharifa"), f("Hurra"), f("Sayyida"), f("Shaykha"), f("Hajja"),
];
/** Алжир и Тунис под османами: янычарские и корсарские чины. */
const REGENCY: Title[] = [
  any("Qadi"), any("Mufti"), any("Katib"), any("Scholar"), any("Merchant"), any("Dragoman"),
  any("Reis"),
  m("Dey"), m("Bey"), m("Pasha"), m("Agha"), m("Qaid"), m("Sidi"), m("Shaykh"), m("Hajji"),
  f("Lalla"), f("Hanim"), f("Sharifa"), f("Sayyida"), f("Shaykha"), f("Hajja"),
];
/** Египет, Сирия, Ирак, Палестина и Ливан под османами. */
const MASHRIQ_LATE: Title[] = [
  any("Qadi"), any("Mufti"), any("Katib"), any("Scholar"), any("Merchant"), any("Dragoman"),
  any("Governor"), any("Astronomer"), any("Steward"),
  m("Amir"), m("Pasha"), m("Bey"), m("Agha"), m("Shaykh"), m("Sharif"), m("Hajji"),
  f("Amira"), f("Sitt"), f("Sayyida"), f("Sharifa"), f("Shaykha"), f("Hajja"),
];
/** Йемен, Хиджаз и Оман: имамы, шерифы и племенные шейхи. */
const ARABIA: Title[] = [
  any("Qadi"), any("Mufti"), any("Faqih"), any("Scholar"), any("Poet"), any("Merchant"),
  any("Governor"), any("Guide"),
  m("Imam"), m("Sharif"), m("Sayyid"), m("Amir"), m("Shaykh"), m("Sultan"), m("Hajji"),
  f("Sharifa"), f("Sayyida"), f("Amira"), f("Shaykha"), f("Hurra"), f("Hajja"),
];
const IRAN_EARLY: Title[] = [
  any("Dabir"), any("Vizier"), any("Scholar"), any("Poet"), any("Astronomer"), any("Merchant"),
  any("Treasurer"),
  m("Marzban"), m("Dihqan"), m("Spahbed"), m("Ustandar"), m("Amir"), m("Mobad"), m("Shaykh"),
  f("Banu"), f("Shahbanu"), f("Khatun"), f("Bibi"), f("Sayyida"), f("Kadbanu"),
];
const IRAN_HIGH: Title[] = [
  any("Qazi"), any("Vizier"), any("Dabir"), any("Scholar"), any("Poet"), any("Astronomer"),
  any("Merchant"),
  m("Sultan"), m("Atabeg"), m("Amir"), m("Khwaja"), m("Malik"), m("Pir"), m("Shaykh"), m("Dihqan"),
  f("Khatun"), f("Malika"), f("Banu"), f("Bibi"), f("Sayyida"), f("Kadbanu"),
];
const IRAN_LATE: Title[] = [
  any("Qazi"), any("Vizier"), any("Munshi"), any("Scholar"), any("Poet"), any("Merchant"),
  any("Astronomer"),
  m("Sultan"), m("Khan"), m("Mirza"), m("Khwaja"), m("Amir"), m("Beg"), m("Pir"), m("Mawlana"),
  f("Begum"), f("Khatun"), f("Khanum"), f("Bibi"), f("Aghacha"), f("Banu"),
];
const IRAN_SAFAVID: Title[] = [
  any("Qazi"), any("Vizier"), any("Munshi"), any("Scholar"), any("Poet"), any("Merchant"),
  any("Astronomer"),
  m("Shah"), m("Khan"), m("Mirza"), m("Mullah"), m("Akhund"), m("Beg"), m("Aqa"), m("Hajji"),
  m("Qurchi"),
  f("Begum"), f("Khanum"), f("Khatun"), f("Bibi"), f("Shahbanu"), f("Hajiyeh"),
];
const SELJUK: Title[] = [
  any("Kadi"), any("Vizier"), any("Scholar"), any("Poet"), any("Merchant"), any("Dragoman"),
  m("Sultan"), m("Atabeg"), m("Melik"), m("Emir"), m("Bey"), m("Subashi"), m("Pervane"), m("Ahi"),
  m("Dede"),
  f("Hatun"), f("Melike"), f("Sultana"), f("Baci"), f("Kadin"), f("Bibi"),
];
const OTTOMAN_EARLY: Title[] = [
  any("Kadi"), any("Mufti"), any("Katip"), any("Scholar"), any("Merchant"), any("Dragoman"),
  any("Treasurer"),
  m("Sultan"), m("Bey"), m("Beylerbey"), m("Pasha"), m("Celebi"), m("Hoca"), m("Sipahi"), m("Agha"),
  m("Dede"),
  f("Hatun"), f("Sultana"), f("Haseki"), f("Baci"), f("Hanim"), f("Kadin"),
];
const OTTOMAN_LATE: Title[] = [
  any("Kadi"), any("Mufti"), any("Katip"), any("Efendi"), any("Reis"), any("Scholar"),
  any("Merchant"), any("Dragoman"), any("Admiral"),
  m("Sultan"), m("Pasha"), m("Bey"), m("Agha"), m("Celebi"), m("Hoca"), m("Sipahi"),
  f("Hanim"), f("Hatun"), f("Sultana"), f("Valide"), f("Haseki"), f("Kalfa"),
];

export const realisticTitlesByPeriodCulture: Partial<
  Record<RealisticPeriod, Record<string, Title[]>>
> = {
  // Бразилия XIX века до v0.64.1 брала испанский список соседей: «Alcalde João».
  // Coronel во внутренних землях полком не командовал — он владел округой.
  latin_america_1800_1900: {
    BR: [
      any("General"), any("Coronel"), any("Comandante"), any("Capitão"),
      any("Alferes"), any("Juiz"), any("Desembargador"), any("Bacharel"),
      any("Doutor"), any("Engenheiro"), any("Boticário"), any("Tropeiro"),
      any("Lavrador"), any("Feitor"),
      m("Dom"), f("Dona"), m("Barão"), f("Baronesa"), m("Padre"),
      m("Vigário"), m("Fazendeiro"), f("Fazendeira"), m("Mestre"), f("Mestra"),
      f("Madre"), f("Sinhá"), f("Parteira"), f("Viúva"),
    ],
  },
  eastern_europe_600_1100: {
    byzantium: BYZANTIUM_EARLY,
    serbia: [
      m("Knez"), m("Župan"), m("Arhont"), m("Vojvoda"), m("Kralj"),
      m("Vladika"), m("Iguman"),
      f("Kneginja"), f("Županica"), f("Kraljica"), f("Gospa"), f("Igumanija"),
      f("Monahinja"),
      ...EASTERN_TRADES,
    ],
  },
  eastern_europe_1100_1300: {
    byzantium: BYZANTIUM_HIGH,
    serbia: [
      m("Župan"), m("Kralj"), m("Knez"), m("Vojvoda"), m("Kaznac"),
      m("Tepčija"), m("Stavilac"), m("Vlastelin"), m("Arhiepiskop"),
      m("Iguman"),
      f("Kraljica"), f("Kneginja"), f("Županica"), f("Gospa"),
      f("Vlastelinka"), f("Igumanija"), f("Monahinja"),
      ...EASTERN_TRADES,
    ],
  },
  eastern_europe_1300_1550: {
    byzantium: [
      m("Despotes"), m("Sebastokrator"), m("Kaisar"), m("Protostrator"),
      m("Stratopedarches"), m("Protovestiarios"), m("Mesazon"), m("Kephale"),
      m("Archon"), m("Hegoumenos"),
      f("Despoina"), f("Basilissa"), f("Kaisarissa"), f("Protostratorissa"),
      f("Protovestiarissa"), f("Archontissa"), f("Hegoumene"),
      ...LATE_TRADES,
    ],
    serbia: [
      m("Car"), m("Despot"), m("Kesar"), m("Sevastokrator"), m("Knez"),
      m("Vojvoda"), m("Čelnik"), m("Logotet"), m("Kefalija"), m("Protovestijar"),
      m("Vlastelin"), m("Patrijarh"), m("Iguman"),
      f("Carica"), f("Despotica"), f("Kesarica"), f("Sevastokratorica"),
      f("Kneginja"), f("Vojvotkinja"), f("Vlastelinka"), f("Gospa"),
      f("Igumanija"),
      ...LATE_TRADES,
    ],
    albania: [
      m("Princi"), m("Zoti"), m("Konti"), m("Despoti"), m("Vojvoda"),
      m("Kapedani"), m("Prijësi"), m("Fisniku"), m("Peshkopi"), m("Abati"),
      f("Princesha"), f("Zonja"), f("Kontesha"), f("Despotesha"), f("Fisnikja"),
      f("Abacesha"), f("Murgesha"),
      ...LATE_TRADES,
    ],
  },
  northern_europe_600_1100: nordicTitles["600_1100"],
  northern_europe_1100_1300: nordicTitles["1100_1300"],
  northern_europe_1300_1550: nordicTitles["1300_1550"],
  northern_europe_1550_1800: nordicTitles["1550_1800"],
  north_america_1800_1900: { canada_fr: frenchCanadianTitles19th },
  mena_600_1100: {
    morocco: MAGHREB_EARLY,
    tunisia: MAGHREB_EARLY,
    algeria: MAGHREB_EARLY,
    iran: IRAN_EARLY,
    anatolia_greek: BYZANTIUM_EARLY,
  },
  mena_1100_1300: {
    morocco: MAGHREB_EARLY,
    algeria: MAGHREB_EARLY,
    yemen: ARABIA,
    hejaz: ARABIA,
    iran: IRAN_HIGH,
    seljuk: SELJUK,
    anatolia_greek: BYZANTIUM_HIGH,
  },
  mena_1300_1550: {
    morocco: MAGHREB_LATE,
    tunisia: MAGHREB_LATE,
    algeria: MAGHREB_LATE,
    yemen: ARABIA,
    hejaz: ARABIA,
    iran: IRAN_LATE,
    ottoman: OTTOMAN_EARLY,
  },
  mena_1550_1800: {
    egypt: MASHRIQ_LATE,
    syria: MASHRIQ_LATE,
    iraq: MASHRIQ_LATE,
    palestine: MASHRIQ_LATE,
    lebanon: MASHRIQ_LATE,
    morocco: MAGHREB_LATE,
    tunisia: REGENCY,
    algeria: REGENCY,
    yemen: ARABIA,
    hejaz: ARABIA,
    oman: ARABIA,
    iran: IRAN_SAFAVID,
    ottoman: OTTOMAN_LATE,
  },
  mena_1800_1900: arabiaTitles["1800_1900"],
  mena_20th_century: arabiaTitles["20th_century"],
  mena_21st_century: arabiaTitles["21st_century"],
  india_600_1100: indiaNeighbourTitles["600_1100"],
  india_1100_1300: indiaNeighbourTitles["1100_1300"],
  india_1300_1550: indiaNeighbourTitles["1300_1550"],
  india_1550_1800: indiaNeighbourTitles["1550_1800"],
  india_1800_1900: indiaNeighbourTitles["1800_1900"],
  india_20th_century: indiaNeighbourTitles["20th_century"],
  india_21st_century: indiaNeighbourTitles["21st_century"],
  china_1550_1800: indiaNeighbourTitles["1550_1800"],
  china_1800_1900: indiaNeighbourTitles["1800_1900"],
  china_20th_century: indiaNeighbourTitles["20th_century"],
  china_21st_century: indiaNeighbourTitles["21st_century"],
};

/**
 * Titles belonging to one period, used instead of its era list.
 *
 * The era lists above are a European clock. "late_medieval" means Sir, Friar
 * and Goodwife, which is right for 1400 in England and wrong for 1400 in
 * China, where it produced "Sir Anshi WANG". A region whose offices have
 * their own words brings its own list here; a period with no entry keeps the
 * era default, which is still every European and American cell.
 *
 * Keyed by period rather than by region and era, because the two modern
 * Chinese cells do not want the same list: "Comrade" is the one word that
 * says 20th-century China and says nothing true about the 21st.
 *
 * Gender follows the same rule as the era lists: the WORD, not what history
 * made rare. Eunuch is masculine because the word cannot mean anybody else;
 * Magistrate, Scholar and General are open, exactly as Captain and Doctor
 * are above — Ming and Qing China kept women out of the examinations, and a
 * generator for a game master is there to hand over Hua Mulan and the
 * magistrate's widow who ran his district, not to re-impose the bar.
 */
export const realisticTitlesByPeriod: Partial<Record<RealisticPeriod, Title[]>> = {
  // Tang and Song. Scholar, Magistrate and Censor are the offices the
  // examinations fed; Alchemist and Hermit are Daoist and worth more at a
  // table than another rank. Eunuch is masculine because the word cannot
  // mean anybody else — the one entry here where the language decides.
  china_600_1100: [
    any("Scholar"), any("Magistrate"), any("Prefect"), any("Governor"),
    any("General"), any("Censor"), any("Envoy"), any("Chancellor"),
    any("Alchemist"), any("Hermit"), any("Poet"), any("Scribe"),
    m("Eunuch"), m("Monk"), m("Abbot"),
    f("Nun"), f("Abbess"), f("Lady"), f("Madam"), f("Consort"), f("Dowager"),
  ],
  // Song and Yuan. Academician belongs to the Hanlin, and Commissioner to
  // the circuit offices that ran Song provinces.
  china_1100_1300: [
    any("Scholar"), any("Magistrate"), any("Academician"), any("Commissioner"),
    any("Prefect"), any("General"), any("Censor"), any("Envoy"),
    any("Merchant"), any("Herbalist"), any("Astrologer"), any("Scribe"),
    m("Eunuch"), m("Monk"), m("Abbot"),
    f("Nun"), f("Abbess"), f("Lady"), f("Madam"), f("Consort"), f("Dowager"),
  ],
  // Ming. Mandarin is the word an English-speaking table reaches for, and
  // Licentiate is the holder of the first examination degree — the village
  // schoolmaster who never got further.
  china_1300_1550: [
    any("Mandarin"), any("Magistrate"), any("Scholar"), any("Censor"),
    any("Prefect"), any("Commissioner"), any("General"), any("Licentiate"),
    any("Governor"), any("Merchant"), any("Steward"), any("Scribe"),
    m("Eunuch"), m("Monk"), m("Abbot"),
    f("Nun"), f("Abbess"), f("Lady"), f("Madam"), f("Dowager"), f("Matron"),
  ],
  // Late Ming and Qing. Viceroy and Bannerman are Qing; Interpreter is the
  // treaty-port and tribute-mission trade, and a useful thing for a party to
  // need.
  china_1550_1800: [
    any("Mandarin"), any("Magistrate"), any("Viceroy"), any("Censor"),
    any("Prefect"), any("Commissioner"), any("Scholar"), any("General"),
    any("Merchant"), any("Interpreter"), any("Steward"), any("Scribe"),
    m("Eunuch"), m("Monk"), m("Abbot"), m("Bannerman"),
    f("Nun"), f("Abbess"), f("Lady"), f("Madam"), f("Dowager"), f("Matron"),
  ],
  // The 20th century, which is why this table is keyed by period and not by
  // region and era: Comrade and Cadre say 20th-century China and say nothing
  // true about the 21st. Warlord is the 1916-1928 republic, where a general
  // with his own province was the ordinary case.
  china_20th_century: [
    any("Comrade"), any("Teacher"), any("Director"), any("Secretary"),
    any("Engineer"), any("Professor"), any("Captain"), any("Commissar"),
    any("Cadre"), any("Foreman"), any("Warlord"), any("Dr."),
    m("Chairman"), f("Chairwoman"), f("Madam"),
  ],
  china_21st_century: [
    // Teacher is the everyday respectful address in China, not a job
    // description, and it is the one entry here that a European list has no
    // equivalent for.
    any("Teacher"), any("Professor"), any("Dr."), any("Director"),
    any("Manager"), any("Engineer"), any("Judge"), any("Inspector"),
    any("Officer"), any("Captain"), any("Coach"), any("Secretary"),
    m("Chairman"), f("Chairwoman"),
  ],

  // Japan, for the same reason as China: the era lists would hand a Heian
  // courtier Ealdorman, Thegn and Peaceweaver. Six cells, six lists, because
  // what someone was called changed with who was in charge — the court, then
  // the shogunate, then the provincial houses, then the Tokugawa peace.
  //
  // The words are the English ones a table already knows (Regent, Magistrate,
  // Steward) plus the handful of Japanese ones that carry more than their
  // translation would: Shōgun, Daimyō, Samurai, Rōnin, Sensei.
  //
  // Gender follows the word, as everywhere in this file. Nun and Abbess have
  // no masculine reading; Samurai, Magistrate and Scholar are open, and Tomoe
  // Gozen at Awazu and Nakano Takeko at Aizu are the reason a generator for a
  // game master should not close them.
  japan_600_1100: [
    // Nara and Heian. Regent is the sesshō and kampaku who ran the court for
    // a child or an adult emperor; Diviner is the onmyōji of the Bureau of
    // Divination, who read the calendar and the sky for a living.
    any("Regent"), any("Chamberlain"), any("Councillor"), any("Governor"),
    any("Envoy"), any("Diviner"), any("Poet"), any("Scribe"),
    any("Archivist"), any("Steward"),
    m("Monk"), m("Abbot"), m("Priest"),
    f("Nun"), f("Abbess"), f("Priestess"), f("Lady"), f("Consort"),
    f("Dowager"),
  ],
  japan_1100_1300: [
    // Kamakura. The shogunate governs through a Constable in each province
    // and a Steward on each estate, and its men are its Vassals — the
    // gokenin, sworn to the house rather than to the court.
    any("Shōgun"), any("Regent"), any("Constable"), any("Steward"),
    any("Vassal"), any("Magistrate"), any("Envoy"), any("Archer"),
    any("Warrior"), any("Scribe"),
    m("Monk"), m("Abbot"), m("Priest"),
    f("Nun"), f("Abbess"), f("Lady"), f("Consort"), f("Dowager"),
    f("Priestess"),
  ],
  japan_1300_1550: [
    // Muromachi and Sengoku. Daimyō is the provincial lord the century is
    // named for, and Rōnin the retainer whose lord is dead or dispossessed —
    // one word that hands over a whole character.
    any("Daimyō"), any("Samurai"), any("Rōnin"), any("Retainer"),
    any("Steward"), any("Constable"), any("Envoy"), any("Merchant"),
    any("Swordsmith"), any("Scribe"),
    m("Monk"), m("Abbot"), m("Priest"),
    f("Nun"), f("Abbess"), f("Lady"), f("Dowager"), f("Matron"),
    f("Priestess"),
  ],
  japan_1550_1800: [
    // Azuchi-Momoyama and Edo. Interpreter is the Nagasaki trade, the one
    // office through which the whole outside world reached the country, and a
    // useful thing for a party to need.
    any("Shōgun"), any("Daimyō"), any("Samurai"), any("Rōnin"),
    any("Magistrate"), any("Steward"), any("Scholar"), any("Merchant"),
    any("Interpreter"), any("Swordmaster"), any("Scribe"),
    m("Monk"), m("Abbot"), m("Priest"),
    f("Nun"), f("Abbess"), f("Lady"), f("Dowager"), f("Matron"),
    f("Widow"),
  ],
  japan_20th_century: [
    // Sensei is the everyday respectful address, not a job description —
    // the entry a European list has no equivalent for, as Teacher is on the
    // Chinese lists. Chairman and Chairwoman are the only gendered words
    // here, and only because the English is.
    any("Sensei"), any("Professor"), any("Dr."), any("Director"),
    any("Engineer"), any("Captain"), any("Inspector"), any("Officer"),
    any("Chief"), any("Minister"), any("Secretary"), any("Coach"),
    m("Chairman"), f("Chairwoman"), f("Madam"),
  ],
  japan_21st_century: [
    any("Sensei"), any("Professor"), any("Dr."), any("Director"),
    any("Manager"), any("Engineer"), any("Judge"), any("Inspector"),
    any("Officer"), any("Captain"), any("Coach"), any("Secretary"),
    m("Chairman"), f("Chairwoman"),
  ],

  // India, six cells. The mechanism is the Chinese one and the reason is the
  // same: the era lists are a European clock, and "Sir Rajendra Chola" is
  // exactly the output it produces unasked.
  //
  // The Indian words that carry more than their translation stay in the
  // language: Raja and Rani, Guru and Acharya, Diwan, Zamindar, Subedar,
  // Munshi, Begum, Nawab. The rest are the English words a table already
  // knows.
  //
  // Gender follows the word, as everywhere in this file. Raja, Maharaja,
  // Sultan and Nawab have feminine counterparts in the language itself — Rani,
  // Maharani, Sultana, Begum — so each is restricted; Governor, Commander,
  // Scholar and Poet are open, and Rudrama Devi ruling Warangal in her own
  // name and Ahilyabai Holkar running Indore for thirty years are the reason a
  // generator for a game master should not close them.
  india_600_1100: [
    // The Pallava, Chola, Rashtrakuta and Pala centuries: a court, a temple
    // and a monastery. Acharya is the teacher who heads a school of thought,
    // the word Shankara and Ramanuja are known by.
    any("Guru"), any("Acharya"), any("Governor"), any("Minister"),
    any("Envoy"), any("Commander"), any("Scribe"), any("Poet"),
    any("Astronomer"), any("Merchant"), any("Steward"),
    m("Raja"), m("Pandit"), m("Monk"), m("Abbot"), m("Priest"),
    f("Rani"), f("Pandita"), f("Nun"), f("Abbess"), f("Priestess"),
    f("Lady"),
  ],
  india_1100_1300: [
    // The Delhi sultanate beside the southern kingdoms, which is why this list
    // holds a Qazi and a Shaikh next to a Raja. Thakur is the landholding
    // noble of the north, the rank a Rajput house actually carried.
    any("Guru"), any("Acharya"), any("Qazi"), any("Minister"),
    any("Envoy"), any("Commander"), any("Scribe"), any("Poet"),
    any("Merchant"), any("Astrologer"),
    m("Raja"), m("Thakur"), m("Sultan"), m("Shaikh"), m("Pandit"),
    m("Monk"), m("Abbot"), m("Priest"),
    f("Rani"), f("Sultana"), f("Pandita"), f("Nun"), f("Abbess"),
    f("Lady"), f("Dowager"),
  ],
  india_1300_1550: [
    // The sultanates and Vijayanagara. Diwan is the chief minister of a
    // revenue administration, the office that ran a state whoever reigned.
    any("Guru"), any("Acharya"), any("Diwan"), any("Qazi"),
    any("Amir"), any("Commander"), any("Steward"), any("Merchant"),
    any("Scribe"), any("Poet"), any("Scholar"),
    m("Raja"), m("Sultan"), m("Thakur"), m("Pandit"), m("Monk"),
    m("Abbot"),
    f("Rani"), f("Sultana"), f("Begum"), f("Pandita"), f("Nun"),
    f("Lady"), f("Dowager"),
  ],
  india_1550_1800: [
    // Mughal and Maratha. Subedar is the provincial governor, Zamindar the
    // revenue-holder, Munshi the secretary who wrote in Persian for both — the
    // three offices a party is most likely to have to deal with.
    any("Diwan"), any("Subedar"), any("Zamindar"), any("Munshi"),
    any("Sardar"), any("Qazi"), any("Guru"), any("Swami"),
    any("Scholar"), any("Commander"), any("Merchant"), any("Poet"),
    any("Scribe"), any("Astrologer"),
    m("Maharaja"), m("Raja"), m("Nawab"), m("Nizam"), m("Monk"),
    f("Maharani"), f("Rani"), f("Begum"), f("Nun"), f("Lady"),
    f("Dowager"),
  ],
  india_20th_century: [
    // Pandit as an address rather than a rank — the one Nehru was known by —
    // and Babu, the everyday respectful word for a clerk or a gentleman, which
    // is this row's equivalent of Sensei. Subedar stays: the rank the Indian
    // Army kept.
    any("Pandit"), any("Babu"), any("Professor"), any("Dr."),
    any("Advocate"), any("Director"), any("Engineer"), any("Inspector"),
    any("Officer"), any("Captain"), any("Minister"), any("Secretary"),
    any("Subedar"), any("Headmaster"),
    m("Sahib"), m("Chairman"), f("Memsahib"), f("Chairwoman"),
    f("Madam"),
  ],

  // The Middle East and North Africa, six cells. The mechanism is the Chinese,
  // Indian and Central Asian one: the era lists are a European clock, and
  // "Sir Ahmad al-Baghdadi" is what they produce unasked.
  //
  // The words that carry more than their translation stay in the language:
  // Qadi, Katib, Hafiz, Mufti, Atabeg, Mamluk, Dey, Pasha, Efendi, Hoca,
  // Ustaz. Gender follows the word, as everywhere in this file — Sultan and
  // Sultana, Amir and Amira, Shaykh and Shaykha, Hajji and Hajja are pairs in
  // the language itself, while Qadi, Vizier, Katib and Scholar are not, so
  // those go to anybody. Rabia al-Adawiyya and Shajar al-Durr are exactly the
  // characters a game master comes here for.
  //
  // One approximation, the same one Central Asia and Japan make: the engine
  // puts the title in front, and Pasha, Efendi, Bey and Agha followed the name
  // in life — Mehmed Pasha, not Pasha Mehmed. They are kept because they are
  // the words a table knows.
  mena_600_1100: [
    any("Vizier"), any("Qadi"), any("Katib"), any("Hafiz"), any("Scholar"),
    any("Poet"), any("Astronomer"), any("Merchant"), any("Governor"),
    any("Translator"), any("Treasurer"), any("Envoy"),
    m("Caliph"), m("Amir"), m("Imam"), m("Shaykh"), m("Mawla"), m("Muezzin"),
    f("Amira"), f("Sayyida"), f("Shaykha"), f("Hurra"), f("Qayna"),
  ],
  // The Seljuks, the Fatimids and the Ayyubids. Atabeg is the Turkish
  // guardian-regent the Seljuks put over a province, and Dai the Fatimid
  // missionary — two offices with no European word.
  mena_1100_1300: [
    any("Qadi"), any("Vizier"), any("Mufti"), any("Faqih"), any("Muhtasib"),
    any("Katib"), any("Scholar"), any("Astronomer"), any("Merchant"),
    any("Dragoman"), any("Governor"), any("Steward"),
    m("Sultan"), m("Atabeg"), m("Amir"), m("Dai"), m("Shaykh"), m("Imam"),
    f("Sultana"), f("Khatun"), f("Sayyida"), f("Shaykha"), f("Sitt"),
  ],
  // The Mamluk sultanate and the Maghreb, beside the early Ottomans. A Mamluk
  // was a soldier-slave who could end up sultan, which is why the word is
  // worth more at a table than "Soldier"; Kadi and Celebi belong to the
  // Ottoman names only.
  mena_1300_1550: [
    any("Qadi"), any("Mufti"), any("Faqih"), any("Muhtasib"), any("Katib"),
    any("Scholar"), any("Merchant"), any("Dragoman"), any("Governor"),
    any("Astronomer"), any("Treasurer"),
    m("Sultan"), m("Amir"), m("Mamluk"), m("Shaykh"), m("Sharif"), m("Hajji"),
    f("Sultana"), f("Khatun"), f("Sayyida"), f("Shaykha"), f("Hajja"),
    only(any("Kadi"), OTTOMAN), only(m("Bey"), OTTOMAN), only(m("Celebi"), OTTOMAN),
    only(m("Beylerbey"), OTTOMAN), only(m("Hoca"), OTTOMAN),
  ],
  // The Ottoman, Safavid and Maghrebi span. Dey is the elected ruler of
  // Algiers and Tunis, Mirza a Persian prince or secretary, Mullah a Safavid
  // cleric, Efendi the Ottoman word for anybody lettered.
  mena_1550_1800: [
    any("Qadi"), any("Mufti"), any("Katib"), any("Scholar"), any("Merchant"),
    any("Dragoman"), any("Governor"), any("Treasurer"), any("Astronomer"),
    any("Admiral"), any("Steward"),
    m("Sultan"), m("Amir"), m("Shaykh"), m("Sharif"), m("Hajji"),
    f("Sultana"), f("Sayyida"), f("Shaykha"), f("Hajja"), f("Lalla"),
    only(any("Dey"), MENA), only(m("Mirza"), MENA), only(m("Mullah"), MENA),
    only(m("Khan"), MENA),
    only(any("Efendi"), OTTOMAN), only(any("Reis"), OTTOMAN), only(m("Pasha"), OTTOMAN),
    only(m("Bey"), OTTOMAN), only(m("Agha"), OTTOMAN), only(m("Hoca"), OTTOMAN),
    only(f("Hanim"), OTTOMAN), only(f("Valide"), OTTOMAN),
  ],
  // The 20th century, which is why this table is keyed by period: Pasha and
  // Bey were abolished in Egypt in 1952 and in Turkey in 1934, and Comrade
  // says Baathist Syria and Iraq and says nothing about the 21st century.
  //
  // Ustaz and Engineer are the two that a European list has no equivalent
  // for: both are everyday respectful address rather than a job — the Arabic
  // "ya basha" and "ya bashmuhandis" — and they are what you call a man whose
  // rank you do not know.
  mena_20th_century: [
    any("Ustaz"), any("Engineer"), any("Doctor"), any("Professor"),
    any("Comrade"), any("Officer"), any("Captain"), any("Colonel"),
    any("Director"), any("Inspector"), any("Teacher"), any("Mukhtar"),
    any("Judge"), any("Journalist"),
    m("Hajji"), m("Shaykh"), m("Pasha"), m("Bey"), m("Imam"),
    f("Hajja"), f("Sitt"), f("Hanim"), f("Madame"),
  ],
  mena_21st_century: [
    any("Ustaz"), any("Engineer"), any("Doctor"), any("Professor"),
    any("Officer"), any("Captain"), any("Coach"), any("Director"),
    any("Manager"), any("Judge"), any("Teacher"), any("Mukhtar"),
    any("Inspector"), any("Journalist"), any("Pharmacist"),
    m("Hajji"), m("Shaykh"), m("Imam"),
    f("Hajja"), f("Sitt"), f("Madame"),
  ],

  // Central Asia, six cells. The mechanism is the Chinese and Indian one: the
  // era lists are a European clock, and "Sir Ismail al-Bukhari" is what they
  // produce unasked.
  //
  // The words that carry more than their translation stay in the language:
  // Dihqan, Tegin, Atabeg, Mirza, Beg, Qushbegi, Atalyq, Batyr. Gender follows
  // the word, as everywhere in this file — Khan and Khanum, Beg and Begum,
  // Amir and Amira are pairs in the language itself; Vizier, Qadi, Batyr and
  // Biy are not. Imam is left out on purpose: Imam Quli is a given name here,
  // and a title list must not make a given name look like a title.
  central_asia_600_1100: [
    // The Arab conquest, the Samanid and Ghaznavid courts, the Sogdian
    // princes and the Turkic khaganate. Dihqan is the landed gentry the
    // Samanids governed through; Ikhshid and Afshin are the Sogdian and
    // Ushrusanan rulers' own titles; Tarkhan a Turkic rank of the free.
    any("Dihqan"), any("Vizier"), any("Qadi"), any("Faqih"), any("Hajib"),
    any("Ikhshid"), any("Afshin"), any("Tarkhan"), any("Scholar"),
    any("Poet"), any("Astronomer"), any("Scribe"), any("Envoy"),
    any("Merchant"), any("Commander"),
    m("Amir"), m("Shaykh"), m("Tegin"), m("Khagan"),
    f("Khatun"), f("Bibi"),
  ],
  central_asia_1100_1300: [
    // Karakhanids, Khwarazmshahs and the first Mongol century. Atabeg is the
    // guardian-regent of a Turkic prince; Darughachi and Bitikchi are the
    // Mongol governor and scribe who ran the conquered towns.
    any("Vizier"), any("Qadi"), any("Mufti"), any("Hajib"), any("Sadr"),
    any("Darughachi"), any("Bitikchi"), any("Noyan"), any("Scholar"),
    any("Poet"), any("Astronomer"), any("Merchant"), any("Envoy"),
    any("Commander"),
    m("Sultan"), m("Khan"), m("Amir"), m("Atabeg"), m("Shaykh"),
    f("Khatun"), f("Bibi"),
  ],
  central_asia_1300_1550: [
    // The Chagatai khans and the Timurids. Mirza is the Timurid prince, Beg
    // the commander; Khanum, Begum and Agha are the women of the same court —
    // Saray Mulk Khanum, Tuman Agha. Bakhshi is the court scribe.
    any("Vizier"), any("Sadr"), any("Qadi"), any("Mufti"), any("Darugha"),
    any("Bakhshi"), any("Scholar"), any("Poet"), any("Calligrapher"),
    any("Astronomer"), any("Merchant"), any("Commander"),
    m("Khan"), m("Sultan"), m("Mirza"), m("Beg"), m("Amir"), m("Shaykh"),
    m("Khwaja"),
    f("Khanum"), f("Begum"), f("Agha"), f("Bibi"),
  ],
  central_asia_1550_1800: [
    // Two worlds in one cell, and the titles are bound to them the way Jarl
    // is bound to the Norse. The khanates of Bukhara, Khiva and Kokand run on
    // a Qushbegi (chief minister), an Atalyq (regent) and a Divanbegi; the
    // Kazakh and Kyrgyz steppe on the Batyr, the Zhyrau (the bard-counsellor)
    // and the Manap. Khan, Sultan, Biy, the Qadi and the Khoja are both
    // worlds' words. Otin is the woman who taught girls to read — Jahon Otin.
    m("Khan"), f("Khanum"), m("Sultan"), any("Biy"), any("Qadi"),
    any("Mufti"), any("Akhund"), any("Merchant"), any("Scholar"),
    any("Poet"), any("Commander"), m("Khoja"), m("Mullah"), f("Bibi"),
    only(m("Mirza"), "central_asia"), only(m("Beg"), "central_asia"),
    only(f("Begum"), "central_asia"), only(any("Qushbegi"), "central_asia"),
    only(any("Atalyq"), "central_asia"), only(any("Divanbegi"), "central_asia"),
    only(m("Ishan"), "central_asia"), only(f("Otin"), "central_asia"),
    only(any("Calligrapher"), "central_asia"),
    only(any("Batyr"), "steppe"), only(any("Zhyrau"), "steppe"),
    only(any("Manap"), "steppe"), only(any("Tore"), "steppe"),
  ],
  // Western Europe, 20th century. The cell used to take the generic modern
  // list — Dr., Professor, Captain, Judge — which is not wrong and is not this
  // century either: between 1900 and 1970 a European was addressed in his own
  // language, and the words are the point of a list like this one. The
  // cultures are ISO country codes, as in the 19th-century row, so `only`
  // binds a word to the countries whose word it is.
  //
  // `Don` was measured out and not reasoned out: it is a British and Dutch
  // given name in these very pools (short for Donald), so it breaks the Imam
  // Quli rule. Señor and Doña carry Spain instead.
  western_europe_20th_century: [
    any("Doctor"), any("Professor"), any("Engineer"), any("Director"),
    any("Inspector"), any("Journalist"), any("Architect"), any("Notary"),
    any("Chemist"), any("Conductor"), any("Headmaster"), any("Postmaster"),
    any("Stationmaster"), any("Foreman"), any("Clerk"), any("Bookkeeper"),
    any("Councillor"), any("Mayor"), any("Magistrate"), any("Prefect"),
    any("Captain"), any("Lieutenant"), any("Colonel"), any("Major"),
    any("Sergeant"), any("Constable"), any("Chaplain"), any("Reverend"),
    any("Curate"), any("Canon"), any("Pharmacist"),
    f("Matron"), f("Sister"), f("Midwife"), f("Schoolmistress"),
    // German-speaking: the doctorate is part of the address, and Fräulein is
    // the word the century actually used.
    only(m("Herr Doktor"), "DE", "AT", "CH"),
    only(f("Frau Doktor"), "DE", "AT", "CH"),
    only(m("Herr"), "DE", "AT", "CH"), only(f("Frau"), "DE", "AT", "CH"),
    only(f("Fräulein"), "DE", "AT", "CH"),
    only(m("Pfarrer"), "DE", "AT", "CH"),
    only(m("Burgomaster"), "DE", "AT", "NL", "BE"),
    // French-speaking: Maître is how a lawyer or a notary is addressed, and
    // Monsieur l'abbé the parish priest.
    only(m("Monsieur"), "FR", "BE", "LU", "CH"),
    only(f("Madame"), "FR", "BE", "LU", "CH"),
    only(f("Mademoiselle"), "FR", "BE", "LU", "CH"),
    only(any("Maître"), "FR", "BE", "LU", "CH"),
    only(m("Monsieur l'abbé"), "FR", "BE", "LU"),
    only(m("Curé"), "FR", "BE"), only(m("Gendarme"), "FR", "BE", "LU"),
    // Italian: Cavaliere and Commendatore are the orders of merit a
    // mid-century Italian was actually called by.
    only(m("Signor"), "IT", "CH"), only(f("Signora"), "IT", "CH"),
    only(f("Signorina"), "IT", "CH"),
    only(m("Cavaliere"), "IT"), only(m("Commendatore"), "IT"),
    only(m("Padre"), "IT", "ES", "PT"),
    only(m("Señor"), "ES"), only(f("Señora"), "ES"), only(f("Doña"), "ES"),
    only(m("Senhor"), "PT"), only(f("Dona"), "PT"), only(m("Dom"), "PT"),
    only(m("Mijnheer"), "NL", "BE"), only(f("Mevrouw"), "NL", "BE"),
    only(m("Sir"), "GB"), only(f("Dame"), "GB"),
    only(any("Alderman"), "GB", "IE"), only(any("Brigadier"), "GB"),
    only(any("Squadron Leader"), "GB"), only(any("Garda"), "IE"),
    only(m("Vicar"), "GB", "IE"),
  ],

  central_asia_20th_century: [
    // Soviet Central Asia. Akyn is the improvising poet the Soviet state made
    // a public figure — Zhambyl. Aga and Apa are the everyday respect owed to
    // an older man and an older woman, this row's Sensei; Aksakal, "white
    // beard", is the village elder. Brigadier is the head of a kolkhoz
    // brigade, the rank a party most likely has to deal with.
    any("Comrade"), any("Academician"), any("Professor"), any("Dr."),
    any("Director"), any("Engineer"), any("Agronomist"), any("Brigadier"),
    any("Secretary"), any("Minister"), any("Inspector"), any("Officer"),
    any("Captain"),
    m("Aga"), m("Aksakal"), m("Chairman"),
    f("Apa"), f("Chairwoman"),
    // Since v1.0.2 the cell knows its republics, so a word goes to the ones
    // whose word it is, as in the 21st century.
    only(any("Akyn"), "KZ", "KG"), only(any("Manaschy"), "KG"),
    only(any("Bakhshi"), "TM", "UZ"), only(any("Ustoz"), "UZ", "TJ"),
  ],

  // Central Asia, 21st century. The cell took the generic modern list until
  // v0.21.0, which is the same gap the Chinese and African cells had: the
  // offices of a post-Soviet republic have their own words, and some of them
  // are the Soviet ones that outlived the Union.
  //
  // Akim is the Kazakh mayor or governor and Hakim its Uzbek and Tajik
  // counterpart; Aksakal, "white beard", is still the village elder; Aga and
  // Apa are the respect owed to an older man and woman, this row's Sensei.
  // Akyn is the improvising poet, Manaschy the reciter of the Manas, Bakhshi
  // the Turkmen bard — all three are living professions, not antiquarian
  // words. Domullo and Ustoz are the religious and the secular teacher.
  //
  // The cultures are the five ISO codes the cell tags its names with, so
  // `only` binds a word to the republics whose word it is: "Manaschy Serdar"
  // is as wrong as "Alhaji Inkosi".
  central_asia_21st_century: [
    any("Doctor"), any("Professor"), any("Director"), any("Engineer"),
    any("Coach"), any("Officer"), any("Inspector"), any("Deputy"),
    any("Teacher"), any("Journalist"), any("Captain"), any("Manager"),
    any("Agronomist"), any("Prosecutor"), any("Advocate"), any("Pharmacist"),
    any("Academician"), any("Minister"), any("Secretary"),
    m("Imam"), m("Mullah"), m("Hoji"),
    f("Nurse"), f("Chairwoman"), m("Chairman"),
    only(m("Aksakal"), "KZ", "KG", "UZ", "TJ", "TM"),
    only(m("Aga"), "KZ", "KG", "TM"), only(f("Apa"), "KZ", "KG", "TM"),
    only(any("Akim"), "KZ"), only(any("Akyn"), "KZ", "KG"),
    only(any("Manaschy"), "KG"), only(any("Bakhshi"), "TM", "UZ"),
    only(any("Hakim"), "UZ", "TJ"), only(m("Domullo"), "TJ", "UZ"),
    only(any("Ustoz"), "UZ", "TJ"), only(m("Qori"), "UZ"),
  ],

  // The 19th century: ten cells, one per region, and every one of them has its
  // own list for the same reason China's 20th century does. This is the
  // century of the railway clerk, the stationmaster and the telegraphist —
  // offices that did not exist in 1790 and were ordinary by 1870 — and of the
  // officer corps, which is why the ranks repeat across the row.
  //
  // The cultures here are ISO country codes, because that is what the counted
  // cells tag a name with. So `only` binds a word to the countries whose word
  // it is: Junker is Prussian, Pan is Polish, Khedive is Egyptian.
  western_europe_1800_1900: [
    any("Professor"), any("Doctor"), any("Engineer"), any("Notary"),
    any("Apothecary"), any("Clerk"), any("Inspector"), any("Surveyor"),
    any("Stationmaster"), any("Telegraphist"), any("Foreman"),
    any("Journalist"), any("Photographer"), any("Merchant"), any("Captain"),
    any("Lieutenant"), any("Colonel"), any("Sergeant"), any("Chaplain"),
    m("Baron"), f("Baroness"), m("Count"), f("Countess"),
    m("Schoolmaster"), f("Schoolmistress"),
    f("Governess"), f("Midwife"), f("Matron"), f("Widow"),
    only(m("Squire"), "GB", "IE"), only(m("Vicar"), "GB"),
    only(m("Curate"), "GB", "IE"), only(m("Junker"), "DE"),
    only(any("Burgomaster"), "DE", "NL", "BE", "AT", "LU"),
    only(m("Abbé"), "FR", "BE"), only(m("Don"), "ES", "IT"),
    only(m("Dom"), "PT"), only(f("Dona"), "PT"), only(f("Doña"), "ES"), only(any("Maestro"), "IT", "ES"),
  ],
  eastern_europe_1800_1900: [
    any("Professor"), any("Doctor"), any("Engineer"), any("Agronomist"),
    any("Notary"), any("Apothecary"), any("Clerk"), any("Inspector"),
    any("Surveyor"), any("Stationmaster"), any("Telegraphist"),
    any("Merchant"), any("Captain"), any("Lieutenant"), any("Colonel"),
    any("Sergeant"), any("Steward"),
    m("Count"), f("Countess"), m("Baron"), f("Baroness"),
    m("Schoolmaster"), f("Schoolmistress"),
    f("Governess"), f("Midwife"), f("Matron"), f("Widow"),
    // Barin is what a serf called the man who owned the estate, and the word
    // outlived serfdom by a generation. Ispravnik is the district police
    // chief — the official a party in 1860s Russia actually has to deal
    // with. Batyushka is the parish priest, address rather than rank.
    only(m("Barin"), "RU"), only(f("Barynya"), "RU"),
    only(any("Ispravnik"), "RU"), only(m("Batyushka"), "RU", "UA", "BG"),
    only(m("Pan"), "PL"), only(f("Pani"), "PL"),
    only(m("Szlachcic"), "PL", "LT", "UA"),
    only(f("Szlachcianka"), "PL", "LT", "UA"),
    only(any("Starosta"), "PL", "CZ", "SK", "UA", "SI", "HR"),
    only(m("Ataman"), "UA", "RU"), only(any("Hussar"), "HU"),
    only(m("Boyar"), "RO"), only(any("Voivode"), "RO"),
  ],
  northern_europe_1800_1900: [
    any("Professor"), any("Doctor"), any("Engineer"), any("Apothecary"),
    any("Clerk"), any("Inspector"), any("Surveyor"), any("Stationmaster"),
    any("Telegraphist"), any("Foreman"), any("Merchant"), any("Captain"),
    any("Skipper"), any("Lieutenant"), any("Sergeant"), any("Crofter"),
    m("Pastor"), m("Schoolmaster"), f("Schoolmistress"),
    f("Governess"), f("Midwife"), f("Matron"), f("Widow"),
    // Lensmann is the Norwegian rural police office, Sheriff the Icelandic
    // sýslumaður, and the lay preacher is the Haugean and Laestadian revival
    // that ran the religious life of the north outside the state church.
    only(any("Lensmann"), "NO"), only(any("Sheriff"), "IS"),
    only(any("Bailiff"), "DK", "SE"),
    only(any("Lay Preacher"), "NO", "SE", "FI"),
    only(any("Sexton"), "DK", "SE", "FI"),
  ],
  north_america_1550_1800: [
    // Five funds in one cell, and every word here is bound to one of them —
    // the only list in this file with no open title at all. That is not
    // tidiness: an open word would put "Goodwife Weetamoo" and "Marshal
    // Tecumseh" in the output, which is the same mistake as "Parson Diego".
    //
    // British America: the New England parish and town meeting, and the
    // colonial militia. Goodman and Goodwife are what a householder below
    // gentry rank was called, and Goody is the contraction the Salem records
    // are full of; Mister and Mistress were still rank and not courtesy.
    only(m("Goodman"), BRITISH_AMERICA), only(f("Goodwife"), BRITISH_AMERICA),
    only(f("Goody"), BRITISH_AMERICA),
    only(m("Mister"), BRITISH_AMERICA, BRITISH_NORTH_AMERICA),
    only(f("Mistress"), BRITISH_AMERICA, BRITISH_NORTH_AMERICA),
    only(any("Reverend"), BRITISH_AMERICA, BRITISH_NORTH_AMERICA),
    only(any("Deacon"), BRITISH_AMERICA, BRITISH_NORTH_AMERICA),
    only(any("Elder"), BRITISH_AMERICA, BRITISH_NORTH_AMERICA),
    only(m("Parson"), BRITISH_AMERICA, BRITISH_NORTH_AMERICA),
    only(any("Selectman"), BRITISH_AMERICA),
    only(any("Constable"), BRITISH_AMERICA, BRITISH_NORTH_AMERICA),
    only(any("Sheriff"), BRITISH_AMERICA, BRITISH_NORTH_AMERICA),
    only(any("Magistrate"), BRITISH_AMERICA, BRITISH_NORTH_AMERICA),
    only(any("Justice"), BRITISH_AMERICA, BRITISH_NORTH_AMERICA),
    only(any("Governor"), BRITISH_AMERICA, BRITISH_NORTH_AMERICA),
    only(any("Captain"), BRITISH_AMERICA, BRITISH_NORTH_AMERICA),
    only(any("Colonel"), BRITISH_AMERICA, BRITISH_NORTH_AMERICA),
    only(any("Major"), BRITISH_AMERICA, BRITISH_NORTH_AMERICA),
    only(any("Ensign"), BRITISH_AMERICA, BRITISH_NORTH_AMERICA),
    only(any("Surveyor"), BRITISH_AMERICA, BRITISH_NORTH_AMERICA),
    only(any("Apothecary"), BRITISH_AMERICA, BRITISH_NORTH_AMERICA),
    only(any("Blacksmith"), BRITISH_AMERICA, BRITISH_NORTH_AMERICA),
    only(any("Cooper"), BRITISH_AMERICA, BRITISH_NORTH_AMERICA),
    only(any("Miller"), BRITISH_AMERICA, BRITISH_NORTH_AMERICA),
    only(any("Innkeeper"), BRITISH_AMERICA, BRITISH_NORTH_AMERICA),
    only(any("Trader"), BRITISH_AMERICA, BRITISH_NORTH_AMERICA),
    only(m("Schoolmaster"), BRITISH_AMERICA, BRITISH_NORTH_AMERICA),
    only(f("Schoolmistress"), BRITISH_AMERICA, BRITISH_NORTH_AMERICA),
    only(f("Widow"), BRITISH_AMERICA, BRITISH_NORTH_AMERICA),
    only(f("Midwife"), BRITISH_AMERICA, BRITISH_NORTH_AMERICA),
    // British North America shares the offices of the colonies and drops the
    // New England town (Goodman, Goody, Selectman). Its own are the loyalist,
    // the factor of a Hudson's Bay post, the trapper and the fishing admiral:
    // the first skipper into a Newfoundland harbour judged it all summer.
    only(any("Loyalist"), BRITISH_NORTH_AMERICA), only(any("Factor"), BRITISH_NORTH_AMERICA),
    only(any("Trapper"), BRITISH_NORTH_AMERICA), only(m("Fishing Admiral"), BRITISH_NORTH_AMERICA),
    // New France: the seigneury, the Church and the fur trade, in the words
    // the colony used. Sieur goes in front of a name, Seigneur names the
    // holder of the land; Habitant is the censitaire who farmed it, and the
    // coureur des bois is the one who left without a licence.
    only(m("Sieur"), NEW_FRANCE), only(m("Seigneur"), NEW_FRANCE),
    only(f("Dame"), NEW_FRANCE), only(f("Madame"), NEW_FRANCE),
    only(m("Curé"), NEW_FRANCE), only(m("Abbé"), NEW_FRANCE),
    only(f("Mère"), NEW_FRANCE), only(f("Soeur"), NEW_FRANCE),
    only(any("Intendant"), NEW_FRANCE), only(any("Notaire"), NEW_FRANCE),
    only(any("Chirurgien"), NEW_FRANCE), only(any("Capitaine"), NEW_FRANCE),
    only(any("Habitant"), NEW_FRANCE), only(any("Voyageur"), NEW_FRANCE),
    only(any("Coureur des bois"), NEW_FRANCE), only(any("Marchand"), NEW_FRANCE),
    only(any("Interprète"), NEW_FRANCE), only(any("Meunier"), NEW_FRANCE),
    only(any("Forgeron"), NEW_FRANCE), only(f("Veuve"), NEW_FRANCE),
    only(f("Sage-femme"), NEW_FRANCE),
    // The Algonquian-speaking nations. Sachem and sagamore are the words the
    // colonies borrowed and used in writing; sakima, ogimaa and okimaw are
    // the same office in Lenape, Ojibwe and Cree. Weroance and weroansqua are
    // the Powhatan pair, and the feminine one is a real office: Cockacoeske
    // held it for thirty years.
    only(any("Sachem"), ALGONQUIAN, IROQUOIAN), only(any("Sagamore"), ALGONQUIAN),
    only(any("Sakima"), ALGONQUIAN), only(any("Ogimaa"), ALGONQUIAN),
    only(any("Okimaw"), ALGONQUIAN), only(any("Pniese"), ALGONQUIAN),
    only(m("Weroance"), ALGONQUIAN), only(f("Weroansqua"), ALGONQUIAN),
    // The Iroquoian-speaking nations. Hoyaneh is the League title a clan
    // mother confers and can withdraw; a Pine Tree Chief is raised for merit
    // and holds no inherited seat. Beloved Woman is the Cherokee Ghigau,
    // which is what Nanyehi was.
    only(any("Hoyaneh"), IROQUOIAN), only(any("Faithkeeper"), IROQUOIAN),
    only(any("Pine Tree Chief"), IROQUOIAN), only(any("War Chief"), IROQUOIAN),
    only(f("Clan Mother"), IROQUOIAN), only(any("Uku"), IROQUOIAN),
    only(f("Beloved Woman"), IROQUOIAN),
  ],
  // The two Latin American pre-modern bands. Like the North American colonial
  // list, every word in both is bound to a culture and none is open: an open
  // word here produces "Fray Moctezuma" and "Tlatoani Esteban", which is the
  // same mistake as "Parson Diego".
  //
  // Bound by culture, never by gender beyond what the word itself carries:
  // Tlatoani goes to women too, and the record agrees — Tlapalizquixochtzin
  // ruled Ecatepec and Atotoztli ruled Tenochtitlan. Cihuacoatl is literally
  // "woman-snake" and was always held by a man; it stays open to both, by the
  // project's rule that the language decides and not what history made rare.
  latin_america_1300_1550: [
    // The Nahua altepetl: the offices of Tenochtitlan, Texcoco and Tlacopan.
    // Tlatoani is the speaker a city raised, Huey Tlatoani the one the Triple
    // Alliance answered to; Tlacochcalcatl and Tlacateccatl are the two war
    // commands, Calpixqui the tribute steward, Pochtecatl the long-distance
    // merchant of the guild, Tlamatini the sage and Tlacuilo the painter of
    // books. Cuauhpilli and Ocelopilli are the eagle and jaguar ranks a
    // commoner could be raised to by capture.
    only(any("Tlatoani"), AZTEC), only(any("Huey Tlatoani"), AZTEC),
    only(any("Cihuacoatl"), AZTEC), only(any("Tlacochcalcatl"), AZTEC),
    only(any("Tlacateccatl"), AZTEC), only(any("Tecuhtli"), AZTEC),
    only(any("Pilli"), AZTEC), only(any("Cuauhpilli"), AZTEC),
    only(any("Ocelopilli"), AZTEC), only(any("Tequihua"), AZTEC),
    only(any("Calpixqui"), AZTEC), only(any("Pochtecatl"), AZTEC),
    only(any("Tlamacazqui"), AZTEC), only(any("Teopixqui"), AZTEC),
    only(any("Tlamatini"), AZTEC), only(any("Tlacuilo"), AZTEC),
    only(any("Ticitl"), AZTEC), only(any("Petlacalcatl"), AZTEC),
    only(any("Tetiachcauh"), AZTEC),
    only(f("Cihuapilli"), AZTEC), only(f("Cihuatecuhtli"), AZTEC),
    // Tawantinsuyu. Curaca is the lord of a kin group and Hatun Curaca the
    // lord of a province; Villac Umu is the high priest of the sun and
    // Tarpuntay the sacrificing priest; Tucuyricuc is the inspector whose
    // name means "he who sees all", Quipucamayoc the keeper of the knotted
    // cords, Amauta the teacher of the nobles' sons, Chasqui the relay
    // runner. Coya is the Sapa Inca's queen, Mamacuna the mistress of the
    // chosen women and Aclla one of them, Ñusta a princess of the panaca.
    //
    // Apu, Sinchi and Auqui are deliberately absent although they are real
    // offices: each is the first word of a name in the pool — Apu Mayta,
    // Sinchi Roca, Auqui Toma — and the generator would hand back "Apu Apu
    // Mayta".
    only(any("Sapa Inca"), INCA), only(any("Curaca"), INCA),
    only(any("Hatun Curaca"), INCA), only(any("Villac Umu"), INCA),
    only(any("Tarpuntay"), INCA), only(any("Tucuyricuc"), INCA),
    only(any("Quipucamayoc"), INCA), only(any("Amauta"), INCA),
    only(any("Chasqui"), INCA), only(any("Apupanaca"), INCA),
    only(any("Camayoc"), INCA),
    only(f("Coya"), INCA), only(f("Mamacuna"), INCA), only(f("Aclla"), INCA),
    only(f("Ñusta"), INCA),
  ],
  latin_america_1550_1800: [
    // The Spanish Indies: the audiencia, the cabildo, the encomienda and the
    // Church, in the words the viceroyalties used. Alcalde Mayor is the
    // district office of New Spain and Corregidor its Peruvian counterpart,
    // but both words were written on both sides of the ocean and the fund is
    // one, so neither is split off. Cacique and Curaca are the Spanish
    // borrowings for the indigenous lord the Crown governed through — the one
    // word that carries the earlier band into this one.
    only(any("Virrey"), SPANISH_AMERICA), only(any("Oidor"), SPANISH_AMERICA),
    only(any("Corregidor"), SPANISH_AMERICA),
    only(any("Alcalde"), SPANISH_AMERICA),
    only(any("Alcalde Mayor"), SPANISH_AMERICA),
    only(any("Regidor"), SPANISH_AMERICA), only(any("Alguacil"), SPANISH_AMERICA),
    only(any("Escribano"), SPANISH_AMERICA),
    only(any("Encomendero"), SPANISH_AMERICA),
    only(any("Hacendado"), SPANISH_AMERICA),
    only(any("Adelantado"), SPANISH_AMERICA),
    only(any("Visitador"), SPANISH_AMERICA),
    only(any("Capitán"), SPANISH_AMERICA), only(any("Alférez"), SPANISH_AMERICA),
    only(any("Cacique"), SPANISH_AMERICA), only(any("Curaca"), SPANISH_AMERICA),
    only(any("Licenciado"), SPANISH_AMERICA),
    only(any("Bachiller"), SPANISH_AMERICA),
    only(any("Mayordomo"), SPANISH_AMERICA),
    only(any("Mercader"), SPANISH_AMERICA), only(any("Arriero"), SPANISH_AMERICA),
    only(any("Minero"), SPANISH_AMERICA), only(any("Boticario"), SPANISH_AMERICA),
    only(any("Platero"), SPANISH_AMERICA),
    only(m("Don"), SPANISH_AMERICA), only(f("Doña"), SPANISH_AMERICA),
    only(m("Fray"), SPANISH_AMERICA), only(m("Cura"), SPANISH_AMERICA),
    only(m("Maestro"), SPANISH_AMERICA), only(f("Maestra"), SPANISH_AMERICA),
    only(f("Sor"), SPANISH_AMERICA), only(f("Beata"), SPANISH_AMERICA),
    only(f("Partera"), SPANISH_AMERICA), only(f("Viuda"), SPANISH_AMERICA),
    // Portuguese America: the captaincy, the sugar mill and the bandeira.
    // Donatário holds a captaincy by royal grant, Senhor de engenho the mill
    // and the land around it; a Bandeirante went inland for slaves and gold
    // and a Sertanista stayed there. Padre is the one word both funds spell
    // the same way, so it is bound to both rather than duplicated.
    only(m("Padre"), SPANISH_AMERICA, BRAZIL),
    only(m("Obispo"), SPANISH_AMERICA), only(m("Bispo"), BRAZIL),
    only(any("Governador"), BRAZIL), only(any("Capitão-mor"), BRAZIL),
    only(any("Donatário"), BRAZIL), only(any("Senhor de engenho"), BRAZIL),
    only(any("Bandeirante"), BRAZIL), only(any("Sertanista"), BRAZIL),
    only(any("Desembargador"), BRAZIL), only(any("Ouvidor"), BRAZIL),
    only(any("Provedor"), BRAZIL), only(any("Almotacé"), BRAZIL),
    only(any("Meirinho"), BRAZIL), only(any("Juiz"), BRAZIL),
    only(m("Vigário"), BRAZIL), only(m("Cônego"), BRAZIL),
    only(any("Bacharel"), BRAZIL), only(any("Feitor"), BRAZIL),
    only(any("Lavrador"), BRAZIL), only(any("Tropeiro"), BRAZIL),
    only(any("Almocreve"), BRAZIL), only(any("Alferes"), BRAZIL),
    only(m("Dom"), BRAZIL), only(f("Dona"), BRAZIL),
    only(m("Frei"), BRAZIL), only(m("Mestre"), BRAZIL),
    only(f("Sóror"), BRAZIL), only(f("Madre"), BRAZIL),
    only(f("Sinhá"), BRAZIL), only(f("Parteira"), BRAZIL),
    only(f("Viúva"), BRAZIL),
  ],
  north_america_1800_1900: [
    // The frontier and the eastern city in one cell, which is what the
    // century was. Sheriff, Marshal and Judge are open to anybody, as every
    // title in this file is: the rule is the word, never what history made
    // rare. Schoolmarm is the one feminine-only entry, because the word is.
    any("Sheriff"), any("Marshal"), any("Deputy"), any("Judge"),
    any("Doctor"), any("Professor"), any("Engineer"), any("Captain"),
    any("Colonel"), any("Sergeant"), any("Corporal"), any("Quartermaster"),
    any("Scout"), any("Trapper"), any("Prospector"), any("Homesteader"),
    any("Foreman"), any("Teamster"), any("Blacksmith"), any("Gunsmith"),
    any("Telegraph Operator"), any("Stationmaster"), any("Clerk"),
    any("Surveyor"), any("Reporter"), any("Preacher"), any("Deacon"),
    any("Barkeep"),
    m("Schoolmaster"), f("Schoolmarm"),
    f("Madam"), f("Widow"), f("Midwife"), f("Governess"), f("Matron"),
  ],
  latin_america_1800_1900: [
    // The independence wars and the estate that outlived them. The words are
    // the ones the century used in Spanish. Brazil speaks Portuguese and has a
    // list of its own in realisticTitlesByPeriodCulture.
    any("General"), any("Coronel"), any("Comandante"), any("Teniente"),
    any("Sargento"), any("Alcalde"), any("Juez"), any("Doctor"),
    any("Ingeniero"), any("Escribano"), any("Boticario"), any("Capataz"),
    any("Arriero"), any("Merchant"), any("Surveyor"),
    m("Don"), f("Doña"), m("Padre"), m("Cura"),
    m("Maestro"), f("Maestra"), m("Patrón"), f("Patrona"),
    f("Partera"), f("Curandera"), f("Viuda"), f("Matron"),
    only(any("Gaucho"), "AR", "UY", "PY"), only(any("Vaquero"), "MX"),
    only(m("Hacendado"), "MX", "PE", "CL", "VE", "CO"),
  ],
  central_asia_1800_1900: [
    // The khanates of Bukhara, Khiva and Kokand on one side and the Kazakh
    // and Kyrgyz steppe on the other, bound to the same two culture slugs the
    // 1550–1800 cell uses — this is the one 19th-century cell that is not
    // counted per country, so it has no country codes to bind to. The Russian
    // conquest arrives inside this century and brings the Pristav, the
    // district officer, to both.
    m("Khan"), f("Khanum"), any("Biy"), any("Qadi"), any("Mufti"),
    any("Akhund"), any("Merchant"), any("Scholar"), any("Poet"),
    any("Commander"), any("Interpreter"), m("Khoja"), m("Mullah"),
    m("Hajji"), f("Hajja"), f("Bibi"),
    only(m("Mirza"), CENTRAL_ASIA), only(m("Beg"), CENTRAL_ASIA),
    only(f("Begum"), CENTRAL_ASIA), only(any("Qushbegi"), CENTRAL_ASIA),
    only(any("Divanbegi"), CENTRAL_ASIA), only(m("Ishan"), CENTRAL_ASIA),
    only(f("Otin"), CENTRAL_ASIA),
    only(any("Batyr"), STEPPE), only(any("Akyn"), STEPPE),
    only(any("Manap"), STEPPE), only(any("Tore"), STEPPE),
    only(any("Pristav"), CENTRAL_ASIA, STEPPE),
  ],
  mena_1800_1900: [
    // The Tanzimat, the Khedivate and Qajar Iran. Mudir and Mutasarrif are
    // the Ottoman provincial offices the reforms created; Khedive is Egypt
    // alone. Dragoman is the interpreter every consulate ran on, and the
    // reason a party gets anywhere at all.
    any("Qadi"), any("Mufti"), any("Katib"), any("Scholar"), any("Merchant"),
    any("Dragoman"), any("Governor"), any("Treasurer"), any("Engineer"),
    any("Officer"), any("Colonel"), any("Inspector"), any("Mudir"),
    any("Teacher"), any("Astronomer"),
    m("Amir"), m("Shaykh"), m("Sharif"), m("Hajji"), m("Imam"),
    f("Sayyida"), f("Shaykha"), f("Hajja"), f("Lalla"), f("Sitt"),
    only(m("Khedive"), "EG"), only(any("Mutasarrif"), "TR", "SY", "LB", "IQ", "PS"),
    only(m("Mirza"), "IR"), only(m("Mullah"), "IR", "IQ"), only(m("Khan"), "IR"),
    only(any("Dey"), "DZ", "LY"), only(m("Bey"), "TN", "TR", "EG"),
    only(any("Efendi"), "TR", "EG", "SY", "LB", "PS", "IL", "IQ"),
    only(m("Pasha"), "TR", "EG", "SY", "IQ", "LB"),
    only(m("Agha"), "TR", "IQ", "SY"), only(f("Hanim"), "TR"),
    only(m("Sultan"), "TR", "MA"),
  ],
  india_1800_1900: [
    // The Company and then the Raj. Sahib and Memsahib are what the century
    // actually said; Munshi is the clerk and language teacher, Daroga the
    // police officer, and Subedar, Havildar and Sepoy the Indian ranks of the
    // Company army — the three a campaign is most likely to need.
    any("Munshi"), any("Daroga"), any("Pandit"), any("Vakil"),
    any("Zamindar"), any("Scholar"), any("Merchant"), any("Doctor"),
    any("Engineer"), any("Teacher"), any("Clerk"), any("Surveyor"),
    any("Subedar"), any("Havildar"), any("Sepoy"), any("Jemadar"),
    m("Raja"), f("Rani"), m("Nawab"), f("Begum"), m("Thakur"),
    m("Maulvi"), m("Guru"), m("Swami"), m("Mahant"), m("Sahib"),
    f("Memsahib"), f("Devi"), f("Bai"), f("Amma"), f("Widow"),
  ],
  japan_1800_1900: [
    // Bakumatsu on one side of 1868 and Meiji on the other, in one cell,
    // because a person born in 1840 lived in both. Shishi is the young
    // activist of the restoration years; Shōya the village headman the
    // shogunate ran the countryside through; and the Professor, the Engineer
    // and the Officer are the Meiji state, forty years later in the same
    // lifetime.
    any("Samurai"), any("Rōnin"), any("Daimyō"), any("Hatamoto"),
    any("Magistrate"), any("Shōya"), any("Shishi"), any("Swordmaster"),
    any("Scholar"), any("Merchant"), any("Interpreter"), any("Sensei"),
    any("Professor"), any("Engineer"), any("Officer"), any("Captain"),
    m("Monk"), m("Abbot"), m("Priest"),
    f("Nun"), f("Abbess"), f("Lady"), f("Geisha"), f("Okami"),
    f("Dowager"), f("Widow"),
  ],
  china_1800_1900: [
    // Late Qing. Juren and Xiucai are the examination degrees below the
    // Jinshi — the schoolmaster who got no further and the gentleman who
    // never sat again; Taotai is the circuit intendant a treaty-port party
    // deals with, and the Comprador is the Chinese agent of a foreign firm,
    // the one office this century invented.
    any("Mandarin"), any("Magistrate"), any("Taotai"), any("Viceroy"),
    any("Censor"), any("Prefect"), any("Jinshi"), any("Juren"),
    any("Xiucai"), any("Scholar"), any("General"), any("Merchant"),
    any("Comprador"), any("Interpreter"), any("Steward"), any("Scribe"),
    any("Herbalist"),
    m("Eunuch"), m("Monk"), m("Abbot"), m("Bannerman"),
    f("Nun"), f("Abbess"), f("Lady"), f("Madam"), f("Dowager"), f("Matron"),
    f("Amah"),
  ],

  // Sub-Saharan Africa, three cells. More of these are bound to a culture than
  // anywhere else in this file, and that is not caution: the region holds a
  // Muslim Sahel, a Christian south, Yoruba and Akan kingship and an Ethiopian
  // court that borrowed from none of them. "Alhaji Inkosi" is the same mistake
  // as "Fray Moctezuma" — Alhaji is what northern Nigeria calls a man back
  // from the hajj, and Inkosi is Zulu for a chief.
  //
  // The everyday respectful forms go in without hesitation, the same way Ustaz
  // did for Arabic and Sensei for Japanese: Mzee, Mwalimu and Weyzero are what
  // a person is actually called, and an English list has no word for any of
  // them.
  //
  // Nine words were counted out rather than chosen out, and the rule is the
  // one Imam Quli set in Central Asia: a title list must not make a given name
  // look like a title. Nana, Serigne, Thierno, Papa, Abba, Mama and Almamy are
  // all given names in the counted pools; Nkosi is a South African surname, so
  // the Zulu word for the office stands here instead — Inkosi; and Smith and
  // Clerk are surnames in this region as much as anywhere else.
  subsaharan_africa_1800_1900: [
    // The century of the caravan routes, the missions and the last independent
    // kingdoms. Catechist and Interpreter are the two offices a mission or a
    // trading party ran on; Griot is the Mande bard and genealogist, and the
    // reason anybody knows who anyone's grandfather was.
    //
    // This is the one cell of the region where the generic titles had to be
    // bound too, and South Africa is why: it carries an Afrikaans fund, and
    // "Diviner Johannes Botha" is as wrong as "Veldkornet Kwame Mensah". So
    // the words the mission and the trading post gave every coast stay open to
    // all five countries, and the ones that belong to an African court or an
    // Afrikaner commando name their own.
    any("Catechist"), any("Interpreter"), any("Scribe"), any("Trader"),
    any("Teacher"), any("Storekeeper"),
    m("Pastor"), m("Reverend"), m("Father"), m("Blacksmith"), m("Hunter"),
    f("Mother"), f("Midwife"), f("Sister"),
    only(any("Chief"), "NG", "GH", "SN", "ET"),
    only(any("Elder"), "NG", "GH", "SN", "ET"),
    only(any("Headman"), "NG", "GH", "SN", "ET"),
    only(any("Herbalist"), "NG", "GH", "SN", "ET"),
    only(any("Diviner"), "NG", "GH", "SN", "ET"),
    only(any("Drummer"), "NG", "GH", "SN", "ET"),
    only(m("Caravan Leader"), "NG", "GH", "SN", "ET"),
    only(m("Askari"), "NG", "GH", "SN", "ET"),
    only(m("Warrior"), "NG", "GH", "SN", "ET"),
    only(f("Trader-Woman"), "NG", "GH", "SN", "ET"),
    only(m("Oba"), "NG"), only(m("Emir"), "NG"), only(m("Alhaji"), "NG"),
    only(m("Mallam"), "NG"), only(f("Iyalode"), "NG"),
    only(any("Linguist"), "GH"), only(f("Queen Mother"), "GH"),
    only(m("Ras"), "ET"), only(m("Dejazmach"), "ET"), only(m("Abuna"), "ET"),
    only(f("Weyzero"), "ET"),
    only(any("Marabout"), "SN"), only(any("Griot"), "SN"),
    // The Boer republics and the Cape, in the offices a GM can use: the field
    // cornet and the commandant of a commando, the magistrate of a district,
    // the minister of the Dutch Reformed church and his form of address.
    only(m("Veldkornet"), "ZA"), only(m("Kommandant"), "ZA"),
    only(m("Landdrost"), "ZA"), only(m("Dominee"), "ZA"),
    only(m("Predikant"), "ZA"), only(f("Mevrou"), "ZA"),
  ],
  subsaharan_africa_20th_century: [
    // Colonial service on one side of independence and the new state on the
    // other, in one cell, because a person born in 1930 lived in both. Askari
    // is the colonial soldier; Comrade and Honourable are what replaced Bwana.
    any("Teacher"), any("Headmaster"), any("Pastor"), any("Reverend"),
    any("Doctor"), any("Nurse"), any("Bookkeeper"), any("Catechist"),
    any("Chief"), any("Paramount Chief"), any("Elder"), any("Councillor"),
    any("Comrade"), any("Honourable"), any("Officer"), any("Sergeant"),
    any("Askari"), any("Engineer"), any("Magistrate"), any("Journalist"),
    m("Father"), m("Brother"), m("Imam"),
    f("Sister"), f("Madam"), f("Matron"),
    only(m("Oba"), "NG"), only(m("Alaafin"), "NG"), only(m("Emir"), "NG"),
    only(m("Alhaji"), "NG"), only(f("Alhaja"), "NG"), only(m("Mallam"), "NG"),
    only(m("Inkosi"), "ZA"), only(f("Nkosazana"), "ZA"),
    only(f("Queen Mother"), "GH"), only(any("Linguist"), "GH"),
    only(m("Ras"), "ET"), only(m("Abuna"), "ET"), only(f("Weyzero"), "ET"),
    only(m("Mzee"), "KE"), only(any("Mwalimu"), "KE"),
  ],
  subsaharan_africa_21st_century: [
    any("Doctor"), any("Professor"), any("Pastor"), any("Reverend"),
    any("Teacher"), any("Coach"), any("Officer"), any("Inspector"),
    any("Councillor"), any("Honourable"), any("Director"), any("Manager"),
    any("Engineer"), any("Journalist"), any("Captain"), any("Elder"),
    any("Chief"), any("Nurse"), any("Pharmacist"), any("Advocate"),
    m("Imam"), m("Brother"),
    f("Sister"), f("Madam"),
    only(m("Oba"), "NG"), only(m("Alhaji"), "NG"), only(f("Alhaja"), "NG"),
    only(m("Mallam"), "NG"),
    only(m("Inkosi"), "ZA"), only(f("Nkosazana"), "ZA"),
    only(f("Queen Mother"), "GH"),
    only(m("Ras"), "ET"), only(m("Abuna"), "ET"), only(f("Weyzero"), "ET"),
    only(m("Mzee"), "KE"), only(any("Mwalimu"), "KE"),
  ],
};
