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
//
// Everything here is a form of ADDRESS — what you would call the person to
// their face — not a description of what they did for a living. The two were
// mixed up at first, which produced "Physician Miguel Álvarez" for 1550-1800.
// The word physician is not the anachronism: it is 13th century. Nobody was
// ever addressed by it. A doctor of that time was Doctor or Master, and the
// apothecary down the road was Master Giles, never "Apothecary Giles".
//
// The same mistake had got into every pre-modern era — Healer, Wanderer,
// Scribe, Pilgrim, Apothecary, Chronicler, Merchant, Notary, Surveyor,
// Printer, Schoolmaster — so all four lists were gone through, not just the
// one that was noticed.
//
// An occupation still reaches a name, but through the machinery where it is
// historically right: as a byname (John the Pilgrim) or as a surname that
// froze out of a trade (Smith, Szabó, Kovář).

const m = (text: string): Title => ({ text, gender: "male" });
const f = (text: string): Title => ({ text, gender: "female" });
const any = (text: string): Title => ({ text });

export const realisticTitlesByEra: Record<NameEra, Title[]> = {
  early_medieval: [
    m("Ealdorman"), m("Thegn"), m("Jarl"), m("Abbot"), m("Bishop"),
    m("Reeve"), m("Chieftain"), m("Huscarl"), m("Skald"), m("King"),
    m("Priest"), m("Atheling"), m("Earl"),
    // Mother is how an abbess was addressed, the counterpart of Father.
    f("Lady"), f("Abbess"), f("Queen"), f("Prioress"), f("Seeress"),
    f("Mother"), f("Widow"),
    // Steward is an office, held and addressed by; Elder is a standing.
    // Healer and Wanderer were neither, and Peaceweaver was a poet's word
    // for a woman married off to settle a feud, never something she was
    // called.
    any("Steward"), any("Elder"),
  ],
  high_medieval: [
    m("Lord"), m("Sir"), m("Knight"), m("Prior"), m("Canon"), m("Deacon"),
    m("Marshal"), m("Seneschal"), m("Burgess"), m("Provost"), m("Chaplain"),
    m("Castellan"), m("Count"), m("Baron"),
    f("Lady"), f("Dame"), f("Prioress"), f("Abbess"), f("Countess"),
    f("Baroness"), f("Anchoress"), f("Damsel"),
    // Clerk and Almoner are posts. Scribe was work, and Pilgrim was a
    // journey somebody was on.
    any("Steward"), any("Almoner"), any("Clerk"),
  ],
  late_medieval: [
    m("Master"), m("Sir"), m("Friar"), m("Abbot"), m("Bishop"),
    m("Alderman"), m("Sheriff"), m("Bailiff"), m("Squire"), m("Herald"),
    m("Chancellor"), m("Constable"), m("Burgher"), m("Mayor"), m("Warden"),
    f("Mistress"), f("Dame"), f("Abbess"), f("Prioress"), f("Goodwife"),
    f("Lady"), f("Widow"),
    // Apothecary, Chronicler and Merchant were trades. The man who kept the
    // shop was Master Giles.
    any("Steward"), any("Clerk"),
  ],
  early_modern: [
    // Mister spreads through exactly this period, from a contraction of
    // Master. Justice is the one attested at a bench — Shakespeare has
    // Justice Shallow — where Magistrate is a job description.
    m("Master"), m("Mister"), m("Goodman"), m("Parson"), m("Vicar"),
    m("Squire"), m("Burgomaster"), m("Alderman"), m("Justice"), m("Sir"),
    m("Sheriff"), m("Constable"), m("Colonel"), m("Deacon"),
    // Goody is the everyday contraction of Goodwife, the form the Salem
    // records are full of.
    // Gammer is the counterpart of Gaffer, what an older countrywoman was
    // called; Mother did the same for a midwife or a woman of standing in a
    // parish.
    f("Mistress"), f("Goodwife"), f("Goody"), f("Dame"), f("Madam"),
    f("Widow"), f("Gammer"), f("Mother"),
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
    any("Reverend"), any("Doctor"), any("Captain"),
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
