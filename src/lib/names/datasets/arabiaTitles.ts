import type { Title } from "../types";

/**
 * Титулы Аравии, Иордании и Судана, XIX–XXI: заменяют список ячейки целиком, см.
 * realisticTitlesByPeriodCulture. Выписаны вручную, подсчёта за ними нет.
 *
 * Общий список региона раздавал `Lalla` оманкам, `Pasha` и `Hanim` катарцам и
 * `Comrade` саудовцам.
 */
const any = (text: string): Title => ({ text });
const m = (text: string): Title => ({ text, gender: "male" });
const f = (text: string): Title => ({ text, gender: "female" });

const OLD = [any("Merchant"), any("Healer"), any("Poet"), any("Guide"), any("Teacher")];
const DESERT = [
  ...OLD, m("Shaykh"), m("Amir"), m("Hajji"), m("Qadi"), m("Mutawwa"), m("Falconer"),
  f("Shaykha"), f("Hajja"), f("Midwife"),
];
/** Побережье: шкиперы и ловцы жемчуга. */
const COAST = [...DESERT, m("Nakhoda"), m("Pearl Diver"), m("Shipwright")];

const WORK = [
  any("Engineer"), any("Doctor"), any("Professor"), any("Director"), any("Teacher"),
  any("Journalist"), any("Ambassador"), any("Minister"),
  m("Ustaz"), f("Ustaza"), m("Hajji"), f("Hajja"), m("Shaykh"), m("Officer"), m("Captain"),
];
const NOW = [
  ...WORK, any("Manager"), any("Judge"), any("Coach"), any("Pharmacist"), any("Inspector"),
  any("Pilot"),
];
const RULERS = [f("Shaykha")];
const KINGDOM = [m("Prince"), f("Princess")];
const SULTANATE = [m("Sayyid"), f("Sayyida"), m("Wali")];
const HASHEMITE = [m("Sharif"), f("Sharifa"), m("Pasha"), m("Bey"), m("Mukhtar"), f("Sitt")];
const NILE = [m("Omda"), m("Nazir"), m("Faki"), f("Sitt")];

export const arabiaTitles: Record<
  "1800_1900" | "20th_century" | "21st_century",
  Record<string, Title[]>
> = {
  "1800_1900": {
    SA: [...DESERT, m("Sharif"), f("Sharifa"), m("Imam"), m("Mufti"), m("Mutawwif")],
    YE: [
      ...OLD, m("Imam"), m("Sayyid"), m("Sharif"), m("Sultan"), m("Shaykh"), m("Qadi"),
      m("Naqib"), m("Aqil"), m("Hajji"),
      f("Sharifa"), f("Sayyida"), f("Shaykha"), f("Hajja"), f("Midwife"),
    ],
    OM: [...COAST, ...SULTANATE, m("Imam")],
    AE: COAST,
    QA: COAST,
    BH: [...COAST, m("Mullah"), f("Mullaya")],
    KW: [...COAST, m("Mullah"), f("Mullaya")],
    JO: [
      ...OLD, m("Shaykh"), m("Mukhtar"), m("Qadi"), m("Efendi"), m("Bey"), m("Mutasarrif"),
      m("Qaimaqam"), m("Hajji"), m("Khuri"), f("Shaykha"), f("Sitt"), f("Hajja"), f("Midwife"),
    ],
    SD: [
      ...OLD, ...NILE, m("Mek"), m("Emir"), m("Shaykh"), m("Qadi"), m("Hajji"), m("Bimbashi"),
      f("Shaykha"), f("Midwife"),
    ],
  },
  "20th_century": {
    SA: [...WORK, ...KINGDOM, m("Qadi"), m("Mutawwif")],
    YE: [...WORK, m("Qadi"), m("Sayyid"), m("Aqil"), f("Sayyida"), f("Sharifa")],
    OM: [...WORK, ...SULTANATE, m("Nakhoda")],
    AE: [...WORK, ...RULERS, m("Nakhoda")],
    QA: [...WORK, ...RULERS, m("Nakhoda")],
    BH: [...WORK, ...RULERS, m("Nakhoda"), m("Mullah"), f("Mullaya")],
    KW: [...WORK, ...RULERS, m("Nakhoda"), m("Mullah"), f("Mullaya")],
    JO: [...WORK, ...HASHEMITE],
    SD: [...WORK, ...NILE],
  },
  "21st_century": {
    SA: [...NOW, ...KINGDOM],
    YE: [...NOW, m("Qadi"), m("Aqil")],
    OM: [...NOW, ...SULTANATE],
    AE: [...NOW, ...RULERS],
    QA: [...NOW, ...RULERS],
    BH: [...NOW, ...RULERS],
    KW: [...NOW, ...RULERS],
    JO: [...NOW, ...HASHEMITE],
    SD: [...NOW, ...NILE],
  },
};
