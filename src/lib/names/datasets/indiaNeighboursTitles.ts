import type { NeighbourBand } from "./indiaNeighboursTaiwanNames";
import type { Title } from "../types";

/**
 * Титулы Бенгалии, Непала, Синда с Пенджабом и Тайваня: заменяют список ячейки
 * целиком, см. realisticTitlesByPeriodCulture. Выписаны вручную.
 *
 * Общий индийский список на них не годился: он давал свами мусульманину Дакки
 * и наваба непальцу, а китайский — товарища и кадрового работника тайваньцу.
 */
const any = (text: string): Title => ({ text });
const m = (text: string): Title => ({ text, gender: "male" });
const f = (text: string): Title => ({ text, gender: "female" });

const TRADES = [any("Merchant"), any("Scribe"), any("Healer"), any("Poet"), any("Envoy")];
const MODERN = [
  any("Professor"), any("Dr."), any("Engineer"), any("Advocate"), any("Inspector"),
  any("Officer"), any("Captain"), any("Minister"), any("Director"), any("Secretary"),
  m("Chairman"), f("Chairwoman"),
];
const NOW = [...MODERN, any("Judge"), any("Manager"), any("Coach")];
const RAJ = [
  any("Zamindar"), any("Daroga"), any("Munshi"), any("Merchant"), any("Clerk"),
  any("Teacher"), any("Surveyor"), any("Vakil"), any("Doctor"), any("Subedar"),
];

/** Двор, храм и монастырь: до прихода султанов титулы у соседей общие. */
const SANSKRIT_COURT = [
  ...TRADES, any("Acharya"), any("Minister"), any("Commander"),
  m("Raja"), m("Maharaja"), m("Pandit"), m("Bhikshu"),
  f("Rani"), f("Mahadevi"), f("Bhikshuni"), f("Rajkumari"),
];
const SULTANATE = [
  ...TRADES, any("Qazi"), any("Amir"), any("Hafiz"),
  m("Sultan"), m("Shaikh"), m("Malik"), m("Pir"), m("Maulana"),
  f("Sultana"), f("Begum"), f("Bibi"), f("Malika"),
];
const MUGHAL = [
  ...TRADES, any("Qazi"), any("Diwan"), any("Faujdar"), any("Subedar"), any("Munshi"),
  m("Nawab"), m("Mir"), m("Mirza"), m("Pir"), m("Maulana"),
  f("Begum"), f("Bibi"), f("Nawabzadi"), f("Malika"),
];

const HAN = [
  any("Teacher"), any("Merchant"), any("Interpreter"), any("Clerk"), any("Farmer"),
  any("Fisher"),
];
const TAIWAN_QING = [
  any("Magistrate"), any("Merchant"), any("Interpreter"), any("Scholar"), any("Pioneer"),
  any("Captain"), any("Herbalist"), any("Fisher"),
  m("Xiucai"), m("Monk"), m("Headman"), f("Nun"), f("Lady"), f("Madam"), f("Matron"),
];

export const indiaNeighbourTitles: Record<NeighbourBand, Record<string, Title[]>> = {
  "600_1100": {
    bengal_hindu: [
      ...SANSKRIT_COURT, any("Uparika"), any("Mahattara"), m("Mahasamanta"), m("Siddha"),
    ],
    nepal: [...SANSKRIT_COURT, any("Pratihara"), m("Mahasamanta"), m("Dandanayaka")],
    indus_hindu: [...SANSKRIT_COURT, m("Rai"), m("Rana"), m("Thakur")],
    indus_muslim: [
      ...TRADES, any("Qadi"), any("Hafiz"), m("Amir"), m("Wali"), m("Imam"), m("Sheikh"),
      f("Sayyida"), f("Malika"), f("Sheikha"),
    ],
  },
  "1100_1300": {
    bengal_hindu: [...SANSKRIT_COURT, any("Mahattara"), m("Mahasamanta"), m("Kaviraj")],
    bengal_muslim: SULTANATE,
    nepal: [...SANSKRIT_COURT, any("Pradhan"), any("Mahapatra"), m("Vajracharya")],
    indus_muslim: SULTANATE,
    indus_hindu: [...TRADES, any("Bhagat"), m("Rai"), m("Rana"), m("Pandit"), f("Rani"), f("Mata")],
  },
  "1300_1550": {
    bengal_muslim: [...SULTANATE, any("Wazir"), m("Darvesh")],
    bengal_hindu: [
      ...TRADES, any("Acharya"), any("Majumdar"), any("Goswami"), any("Kirtaniya"),
      m("Raja"), m("Pandit"), m("Kaviraj"), m("Thakur"),
      f("Rani"), f("Mata"), f("Vaishnavi"),
    ],
    nepal: [
      ...TRADES, any("Acharya"), any("Pradhan"), any("Amatya"),
      m("Raja"), m("Pandit"), m("Vajracharya"), m("Dware"),
      f("Rani"), f("Rajkumari"), f("Bhikshuni"),
    ],
    indus_muslim: [...SULTANATE, any("Makhdoom"), any("Arbab"), m("Sardar"), m("Jam")],
    indus_hindu: [
      ...TRADES, any("Bhagat"), any("Diwan"), m("Bhai"), m("Baba"), m("Rai"),
      f("Mata"), f("Bibi"), f("Rani"),
    ],
  },
  "1550_1800": {
    bengal_muslim: [...MUGHAL, any("Zamindar"), m("Fakir")],
    bengal_hindu: [
      ...TRADES, any("Zamindar"), any("Diwan"), any("Munshi"), any("Goswami"), any("Boatman"),
      m("Raja"), m("Maharaja"), m("Pandit"), m("Kaviraj"),
      f("Rani"), f("Maharani"), f("Mata"), f("Vaishnavi"),
    ],
    nepal: [
      ...TRADES, any("Subba"), any("Pradhan"), any("Jotishi"),
      m("Raja"), m("Kaji"), m("Sardar"), m("Mukhtiyar"), m("Chautariya"), m("Pandit"),
      f("Rani"), f("Maharani"), f("Rajkumari"), f("Bhikshuni"),
    ],
    indus_muslim: [...MUGHAL, any("Makhdoom"), any("Hakim"), m("Mian"), m("Sardar")],
    indus_hindu: [
      ...TRADES, any("Diwan"), any("Granthi"), m("Sardar"), m("Bhai"), m("Baba"), m("Misldar"),
      f("Mata"), f("Sardarni"), f("Bibi"), f("Rani"),
    ],
    taiwan: TAIWAN_QING,
  },
  "1800_1900": {
    BD: [
      ...RAJ, any("Hakim"), m("Nawab"), m("Maulvi"), m("Maulana"), m("Pir"), m("Kazi"),
      f("Begum"), f("Bibi"), f("Nawabzadi"),
    ],
    bengal_hindu: [
      ...RAJ, any("Deputy"), m("Babu"), m("Raja"), m("Pandit"), m("Swami"), m("Kaviraj"),
      f("Rani"), f("Mata"), f("Widow"),
    ],
    PK: [
      ...RAJ, any("Hafiz"), m("Nawab"), m("Maulvi"), m("Maulana"), m("Mian"),
      m("Risaldar"), f("Begum"), f("Bibi"), f("Nawabzadi"),
    ],
    NP: [
      any("Subba"), any("Mukhiya"), any("Merchant"), any("Scribe"), any("Teacher"), any("Poet"),
      any("Jotishi"), m("Kaji"), m("Colonel"), m("Subedar"), m("Jemadar"), m("Pandit"),
      m("Bada Kaji"), f("Rani"), f("Maharani"), f("Bada Maharani"), f("Maiya"),
    ],
    TW: [
      ...HAN, any("Doctor"), any("Magistrate"), any("Captain"), any("Scholar"),
      m("Xiucai"), m("Headman"), m("Monk"), f("Nun"), f("Lady"), f("Madam"), f("Widow"),
    ],
  },
  "20th_century": {
    BD: [
      ...MODERN, any("Freedom Fighter"), any("Headmaster"), m("Maulvi"), m("Maulana"),
      m("Haji"), f("Begum"), f("Madam"),
    ],
    bengal_hindu: [
      ...MODERN, any("Freedom Fighter"), any("Headmaster"), m("Babu"), m("Pandit"),
      f("Madam"), f("Didi"),
    ],
    PK: [
      ...MODERN, any("Headmaster"), any("Brigadier"), m("Maulvi"), m("Maulana"), m("Haji"),
      m("Chaudhry"), f("Begum"), f("Madam"),
    ],
    NP: [
      ...MODERN, any("Headmaster"), any("Havildar"), any("Subedar"), m("Pandit"), m("Kaji"),
      f("Madam"), f("Didi"),
    ],
    TW: [
      any("Teacher"), any("Professor"), any("Dr."), any("Engineer"), any("Director"),
      any("Legislator"), any("Mayor"), any("Captain"), any("Manager"), any("Boss"),
      m("Chairman"), f("Chairwoman"), f("Madam"),
    ],
  },
  "21st_century": {
    BD: [...NOW, m("Maulana"), m("Haji"), f("Begum"), f("Madam")],
    bengal_hindu: [...NOW, m("Pandit"), f("Madam")],
    PK: [...NOW, any("Brigadier"), m("Maulana"), m("Haji"), f("Begum"), f("Madam")],
    NP: [...NOW, any("Mountain Guide"), m("Pandit"), f("Madam")],
    TW: [
      any("Teacher"), any("Professor"), any("Dr."), any("Engineer"), any("Director"),
      any("Legislator"), any("Mayor"), any("Judge"), any("Officer"), any("Coach"),
      any("Manager"), m("Chairman"), f("Chairwoman"),
    ],
  },
};
