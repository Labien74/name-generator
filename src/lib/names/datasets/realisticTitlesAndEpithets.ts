import type { NameEra, Title } from "../types";

// Hand-picked, not from an external dataset — real-world titles of each era
// and the historical "byname" convention (Peter the Great, Richard the
// Lionheart, Ivan the Terrible) rather than fantasy-style epithets.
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

const m = (text: string): Title => ({ text, gender: "male" });
const f = (text: string): Title => ({ text, gender: "female" });
const any = (text: string): Title => ({ text });

export const realisticTitlesByEra: Record<NameEra, Title[]> = {
  early_medieval: [
    m("Ealdorman"), m("Thegn"), m("Jarl"), m("Abbot"), m("Bishop"),
    m("Reeve"), m("Chieftain"), m("Huscarl"), m("Skald"), m("King"),
    m("Priest"), m("Atheling"),
    f("Lady"), f("Abbess"), f("Queen"), f("Prioress"), f("Seeress"),
    f("Peaceweaver"),
    any("Steward"), any("Healer"), any("Elder"), any("Wanderer"),
  ],
  high_medieval: [
    m("Lord"), m("Sir"), m("Knight"), m("Prior"), m("Canon"), m("Deacon"),
    m("Marshal"), m("Seneschal"), m("Burgess"), m("Provost"), m("Chaplain"),
    m("Castellan"), m("Count"), m("Baron"),
    f("Lady"), f("Dame"), f("Prioress"), f("Abbess"), f("Countess"),
    f("Baroness"), f("Anchoress"), f("Damsel"),
    any("Steward"), any("Scribe"), any("Pilgrim"), any("Almoner"),
  ],
  late_medieval: [
    m("Master"), m("Sir"), m("Friar"), m("Abbot"), m("Bishop"),
    m("Alderman"), m("Sheriff"), m("Bailiff"), m("Squire"), m("Herald"),
    m("Chancellor"), m("Constable"), m("Burgher"),
    f("Mistress"), f("Dame"), f("Abbess"), f("Prioress"), f("Goodwife"),
    f("Lady"), f("Widow"),
    any("Apothecary"), any("Chronicler"), any("Steward"), any("Merchant"),
  ],
  early_modern: [
    m("Master"), m("Goodman"), m("Parson"), m("Squire"), m("Burgomaster"),
    m("Alderman"), m("Magistrate"), m("Sir"),
    f("Mistress"), f("Goodwife"), f("Dame"), f("Madam"), f("Widow"),
    f("Governess"),
    any("Reverend"), any("Doctor"), any("Captain"), any("Schoolmaster"),
    any("Surveyor"), any("Notary"), any("Physician"), any("Printer"),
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

export const realisticEpithets: string[] = [
  "the Great",
  "the Bold",
  "the Wise",
  "the Fair",
  "the Lionheart",
  "the Terrible",
  "the Younger",
  "the Elder",
  "the Conqueror",
  "the Good",
  "the Just",
  "the Unready",
];
