import type { Gender } from "../types";

/**
 * Some surnames carry grammatical gender and cannot go on just anybody.
 * Without this the generator produced "Jakub Hristova" and "Mikael
 * Pétursdóttir" — a feminine surname on a man.
 *
 * The rules are deliberately scoped to the cultures they belong to rather
 * than applied by suffix across the board. A blanket "ends in -a means
 * feminine" rule would wreck Spanish (Ojeda), Italian (Costa) and Greek
 * (Samaras), where the ending means nothing of the sort.
 *
 * Anything these rules do not recognise is treated as invariant and stays
 * available to every gender, which is the right answer for Nowak, Horvat,
 * Petrović, Shevchenko, Hansen and most of the data.
 */
interface GenderRule {
  female: RegExp;
  male?: RegExp;
  /**
   * Names that carry no gender in a language where almost everything does, so
   * `maleIsDefault` must not claim them. Czech needs it: the occupational
   * names in -í (Krejčí the tailor, Kočí the coachman, Dolejší) are the same
   * for a man and a woman, and treating them as masculine both hid them from
   * women and produced the non-word "Krejčíová".
   */
  invariant?: RegExp;
  /**
   * For languages where essentially every surname is gendered, so anything
   * that is not the feminine form is masculine. Czech and Slovak work this
   * way: Novák and Kučera are as masculine as Novotný, even though they end
   * in nothing distinctive. Listing masculine endings instead left them
   * looking invariant, and women ended up as "Natália Novák".
   */
  maleIsDefault?: boolean;
}

const SOVIET_CENTRAL_ASIA: GenderRule = {
  female: /(ova|eva|owa|ewa|ina)$/i,
  male: /(ov|ev|ow|ew|in)$/i,
};

/**
 * The Arabic nisba, which agrees with its bearer: a man of Damascus is
 * al-Dimashqi, a woman al-Dimashqiyya. The pools store the masculine form,
 * because that is how the labels write it, so without this every woman in a
 * pre-modern Middle Eastern cell carried a man's nisba.
 *
 * What decides whether a nisba inflects is the article, not the region. `al-`
 * is Arabic, and Arabic agrees; a bare Bukhari or Bursali is being written in
 * Persian or Turkish, which do not. The pools divide on that line without a
 * remainder — 100% articled in all four Middle Eastern bands and in Central
 * Asia 600-1100, 0% in the two Ottoman pools and in Central Asia after 1100 —
 * so one rule serves both regions and touches neither of the others.
 *
 * Scoped to nisbas by that same article plus the -i ending. The epithets in
 * the same pools (al-Attar the druggist, al-Sadiq the truthful, al-Kabir the
 * elder) inflect too, each in its own way, and guessing at them would invent
 * words. They stay invariant.
 */
const ARABIC_NISBA: GenderRule = {
  female: /iyya$/i,
  male: /^al-.*i$/i,
};

/**
 * Modern Greek: a woman carries the surname in the genitive, so Papadopoulos
 * has a daughter Papadopoulou, Georgiadis a Georgiadou, Papadakis a Papadaki.
 *
 * Only those three endings are recognised as feminine, because the others are
 * ambiguous. Georgiou and Papanikolaou are genitives already and fit both, and
 * so are the Cypriot Savva, Louka and Elia: calling every -a or -ou feminine
 * would take them from the men who bear them. The remaining masculine names
 * (Samaras, Makris, Zervos) are kept from women and derive nothing.
 *
 * Not to be confused with `byzantium` below, which inflects the older way.
 */
const MODERN_GREEK: GenderRule = {
  female: /(opoulou|[ia]dou|aki)$/i,
  male: /(os|is|as|es)$/i,
};

/**
 * Бенгалия, Непал, Синд: фамилия по родам не меняется, но второе слово женщины
 * бывает чисто женским — Khatun, Devi. У сикхов пара строгая: Singh и Kaur.
 */
const SOUTH_ASIAN: GenderRule = {
  female: /^(Begum|Khatun|Khanam|Banu|Bibi|Akter|Akhter|Sultana|Devi|Dasi)$/,
  male: /^(Mia|Miah)$/,
};
/**
 * Залив и Йемен XIX века: правило нисбы то же, но судья и муфтий — должность, а
 * не нисба, и `al-Qadiyya` вышла бы словом «дело». `al-Meshari` — от имени Мишари.
 */
const ARABIA: GenderRule = {
  female: /iyya$/i,
  male: /^al-(?!(?:Qadi|Mufti|Meshari)$).*i$/i,
};
const SIKH: GenderRule = { female: /^(Kaur|Devi)$/, male: /^Singh$/ };

const RULES: Record<string, GenderRule> = {
  south_asian: SOUTH_ASIAN,
  sikh: SIKH,
  arabia: ARABIA,

  GR: MODERN_GREEK,
  CY: MODERN_GREEK,

  arabic: ARABIC_NISBA,

  // Icelandic patronymics: X-sson for a son, X-sdóttir for a daughter. Still
  // live, which is why Iceland shows up this way in the Wikidata counts.
  // Johnson is a family name there, not a patronymic: nobody's father is a John.
  IS: { female: /dóttir$/i, male: /son$/i, invariant: /^Johnson$/ },

  // East and South Slavic: the feminine adds -a, and the adjectival ones
  // swap -y/-i for -aya/-a.
  RU: { female: /(ova|eva|ina|yna|skaya|tskaya|aya)$/i, male: /(ov|ev|in|yn|sky|skiy|tsky|oy)$/i },
  UA: { female: /(ova|eva|iva|ska|tska|cka)$/i, male: /(ov|ev|iv|sky|skyi|tsky|ski|cki|dzki)$/i },
  BG: { female: /(ova|eva|ska)$/i, male: /(ov|ev|ski)$/i },
  // Soviet Central Asia, under the reserved ISO code of the Soviet Union. The
  // -ov, -ev and -in surnames came with Russian registration in the 1920s and
  // decline as the Russian ones do — Karimov and Karimova, Musin and Musina —
  // while Mirzo and Ali keep one form for everyone. Turkmen Latin writes the
  // same endings with a w: Atayew and Atayewa.
  SU: SOVIET_CENTRAL_ASIA,
  // The 21st-century pools are filed by country rather than under SU, and the
  // registration habit outlived the Union, so each republic takes the same
  // rule. Without it a man drew "Andreyeva" or "Hasanova" straight from the
  // Kyrgyz and Tajik lists.
  KZ: SOVIET_CENTRAL_ASIA,
  KG: SOVIET_CENTRAL_ASIA,
  TJ: SOVIET_CENTRAL_ASIA,
  UZ: SOVIET_CENTRAL_ASIA,
  TM: SOVIET_CENTRAL_ASIA,

  // West Slavic: Czech and Slovak add -ová, Polish swaps -ski for -ska.
  CZ: { female: /(ová|á)$/i, invariant: /í$/i, maleIsDefault: true },
  SK: { female: /(ová|á)$/i, invariant: /í$/i, maleIsDefault: true },
  PL: { female: /(ska|cka|dzka)$/i, male: /(ski|cki|dzki)$/i },

  // The Byzantine houses, where the name agrees with its bearer: Komnenos
  // and Komnene, Doukas and Doukaina, Palaiologos and Palaiologina,
  // Tarchaneiotes and Tarchaneiotissa. Three endings carry the feminine and
  // which one a house takes is not predictable from its masculine form, so
  // the pools list both and this rule only has to tell them apart — there is
  // no entry in FEMININE below, deliberately. See realisticPeriodSurnames.ts.
  //
  // maleIsDefault, as Czech has it: every house name in the pool is one or
  // the other, and the masculine forms share no ending to match on
  // (Phokas, Skleros, Botaneiates, Mouzalon, Raoul).
  byzantium: { female: /(ina|ene|issa)$/i, maleIsDefault: true },

  // Lithuanian marks it on both sides: -as/-is/-us for men, -ienė or the
  // unmarried -aitė/-ytė/-utė/-iūtė for women. The Poles of Lithuania keep
  // their own -ski and -ska.
  LT: {
    female: /(ienė|aitė|ytė|utė|ūtė|ska|cka|dzka)$/i,
    male: /(as|is|us|ys|ski|cki|dzki)$/i,
  },
};

/**
 * The gender a surname is locked to, or undefined when it fits anybody.
 */
export function surnameGender(
  culture: string | undefined,
  surname: string
): Gender | undefined {
  const rule = culture ? RULES[culture] : undefined;
  if (!rule) return undefined;
  if (rule.female.test(surname)) return "female";
  if (rule.invariant?.test(surname)) return undefined;
  if (rule.maleIsDefault) return "male";
  if (rule.male?.test(surname)) return "male";
  return undefined;
}

/** The cultures whose surnames carry gender, for tests and documentation. */
export const genderedSurnameCultures = Object.keys(RULES);

/**
 * Turns a masculine surname into its feminine form.
 *
 * Filtering alone was not enough: the published frequency lists are almost
 * entirely masculine — Russian came out 76 masculine against 3 feminine,
 * Ukrainian 14 against none — so a woman was left with the handful of
 * invariant names and never got a Russian surname at all. Deriving the form
 * is the same trick as the patronymics: one rule multiplies the data instead
 * of adding to it.
 *
 * Lithuanian splits its feminine by marital status (-ienė for a wife, -aitė
 * for a daughter), and until v0.43.0 it was left out, so as not to invent a
 * fact about the character. The price was that a Lithuanian woman of the 19th
 * century could only draw what carries no gender, which is Polish, German and
 * Jewish names: 81% of her surnames. So both forms are derived and the pool
 * holds the two side by side; see FEMININE_ALSO.
 */
const SOVIET_CENTRAL_ASIA_FEMININE: Array<[RegExp, string]> = [
  [/ov$/i, "ova"], [/ev$/i, "eva"], [/ow$/i, "owa"], [/ew$/i, "ewa"], [/in$/i, "ina"],
];

const MODERN_GREEK_FEMININE: Array<[RegExp, string]> = [
  [/opoulos$/i, "opoulou"], [/([ia]d)[ie]s$/i, "$1ou"], [/akis$/i, "aki"],
];

const FEMININE: Record<string, Array<[RegExp, string]>> = {
  GR: MODERN_GREEK_FEMININE,
  CY: MODERN_GREEK_FEMININE,
  // The father already stands in the genitive, and the daughter keeps it as it
  // is: Jóns-son and Jóns-dóttir, but Bjarna-son and Bjarna-dóttir. Only the
  // emigrants' spellings (Eyolfson, Bjornson) dropped a genitive s to restore.
  IS: [[/sson$/i, "sdóttir"], [/([aiu]|ar)son$/i, "$1dóttir"], [/son$/i, "sdóttir"]],
  RU: [
    [/skiy$/i, "skaya"], [/sky$/i, "skaya"], [/tsky$/i, "tskaya"],
    [/ov$/i, "ova"], [/ev$/i, "eva"], [/in$/i, "ina"], [/yn$/i, "yna"],
  ],
  UA: [
    [/dzki$/i, "dzka"], [/cki$/i, "cka"], [/ski$/i, "ska"],
    [/skyi$/i, "ska"], [/sky$/i, "ska"],
    [/ov$/i, "ova"], [/ev$/i, "eva"], [/iv$/i, "iva"],
  ],
  BG: [[/ski$/i, "ska"], [/ov$/i, "ova"], [/ev$/i, "eva"]],
  SU: SOVIET_CENTRAL_ASIA_FEMININE,
  KZ: SOVIET_CENTRAL_ASIA_FEMININE,
  KG: SOVIET_CENTRAL_ASIA_FEMININE,
  TJ: SOVIET_CENTRAL_ASIA_FEMININE,
  UZ: SOVIET_CENTRAL_ASIA_FEMININE,
  TM: SOVIET_CENTRAL_ASIA_FEMININE,
  // One letter of morphology: the Arabic nisba takes -yya on the -i.
  arabic: [[/i$/i, "iyya"]],
  arabia: [[/i$/i, "iyya"]],
  PL: [[/dzki$/i, "dzka"], [/cki$/i, "cka"], [/ski$/i, "ska"]],
  // Czech and Slovak: -ý becomes -á, a final vowel is replaced (Kučera gives
  // Kučerová, Gallo gives Gallová), anything else takes -ová (Novák gives
  // Nováková). The fleeting e of -ek drops in both (Hlaváček, Hlaváčková), the
  // one of -ec in Czech only: Slovak keeps it in Hudecová. The letters asked
  // for before -ec keep it in Švec, Švecová.
  CZ: [
    [/ý$/i, "á"], [/[aoe]$/i, "ová"], [/něk$/, "ňková"], [/ek$/, "ková"],
    [/([aeiouyáéíóúůýě].*)ec$/i, "$1cová"], [/$/, "ová"],
  ],
  SK: [[/ý$/i, "á"], [/[aoe]$/i, "ová"], [/ek$/, "ková"], [/$/, "ová"]],
  // The wife's form.
  LT: [
    [/dzki$/i, "dzka"], [/cki$/i, "cka"], [/ski$/i, "ska"],
    [/(ius|as|is|us|ys)$/i, "ienė"],
  ],
};

/** The second feminine form, where a language has two: the daughter's. */
const FEMININE_ALSO: Record<string, Array<[RegExp, string]>> = {
  LT: [
    [/ius$/i, "iūtė"], [/as$/i, "aitė"], [/(is|ys)$/i, "ytė"], [/us$/i, "utė"],
  ],
};

/** Every feminine form of a masculine surname; empty when there is none. */
export function feminineForms(culture: string, surname: string): string[] {
  if (surnameGender(culture, surname) !== "male") return [];
  return [FEMININE, FEMININE_ALSO].flatMap((rules) => {
    const rule = rules[culture]?.find(([pattern]) => pattern.test(surname));
    return rule ? [surname.replace(...rule)] : [];
  });
}

export function feminineForm(
  culture: string,
  surname: string
): string | undefined {
  return feminineForms(culture, surname)[0];
}

/**
 * The feminine forms missing from a set of pools, keyed the same way, so the
 * caller can merge them in.
 */
export function derivedFeminineSurnames(
  byCulture: Record<string, Record<string, string[]>>
): Record<string, Record<string, string[]>> {
  const out: Record<string, Record<string, string[]>> = {};
  for (const [region, cultures] of Object.entries(byCulture)) {
    for (const [culture, surnames] of Object.entries(cultures)) {
      if (!(culture in FEMININE)) continue;
      const known = new Set(surnames);
      const added = new Set<string>();
      for (const surname of surnames) {
        for (const feminine of feminineForms(culture, surname)) {
          if (!known.has(feminine)) added.add(feminine);
        }
      }
      if (added.size > 0) {
        (out[region] ??= {})[culture] = [...added];
      }
    }
  }
  return out;
}

/**
 * Surname to the gender it is locked to, built once from the pools.
 *
 * Needed because a surname is often drawn from the whole region rather than
 * from the culture of the given name — that is the point of the wide pool —
 * so at the point of use there is nothing to tell us a surname is Russian.
 * Asking every rule instead would be worse: the Lithuanian masculine -as
 * would claim Vargas, Rojas and Samaras. The index records the verdict under
 * the culture the surname actually came from.
 */
export function buildSurnameGenderIndex(
  byCulture: Record<string, Record<string, string[]>>
): Map<string, Gender> {
  const index = new Map<string, Gender>();
  for (const cultures of Object.values(byCulture)) {
    for (const [culture, surnames] of Object.entries(cultures)) {
      if (!(culture in RULES)) continue;
      for (const surname of surnames) {
        const gender = surnameGender(culture, surname);
        if (gender) index.set(surname, gender);
      }
    }
  }
  return index;
}
