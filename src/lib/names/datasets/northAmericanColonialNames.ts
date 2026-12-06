import type { Gender, ToponymicByname } from "../types";

/**
 * North America, 1550-1800: the band the region did not have.
 *
 * Four of the region's seven cells were empty and three of them stay empty,
 * which is a measurement and not a gap in effort. The anchor — citizenship
 * (P27) or the modern country of the place of birth (P19/P17) — finds
 * essentially nobody before 1550 on that land, and four people in 1300-1550
 * for Canada against none for the United States. This band finds 14 366
 * American and 1 873 Canadian records. The same rule by which Albania starts
 * at 1300 and the steppe culture at 1550: a band whose people are not in the
 * records is not invented.
 *
 * FOUR CULTURES, AND THE CELL IS MIXED LIKE eastern_europe_1300_1550.
 *
 * `british_america` and `new_france` are the two colonial funds. They carry
 * hereditary family names, and that is measured rather than assumed: of the
 * 14 366 American records 11 907 carry a family-name object — 83% — and of
 * the Canadian ones 1 469 of 1 873, 78%. What those objects hold is a shared
 * inherited pool, not a byname built from a father: Smith is carried by 167
 * people of the cohort, Williams by 80. So this band takes period surnames,
 * the same call the 19th-century Middle Eastern cell made on the same kind of
 * count, and not the patronymic machinery of the medieval European bands.
 *
 * `algonquian` and `iroquoian` carry a toponymic byname instead, because the
 * names have no second element at all. See INDIGENOUS_PEOPLES below.
 *
 * WHAT IS NOT HERE. The Spanish fund of Florida, New Mexico and California —
 * José, Juan, Francisco, Antonio, Manuel — is counted inside the United
 * States by this anchor and is left out. The criterion of this project is the
 * name fund and not the land mass, which is the same rule that keeps Mexico
 * in `latin_america`; that region's own 1550-1800 band is where those names
 * belong, and took them in v0.19.0 — the frontier is 55 records across
 * Florida, New Mexico, California and Texas, a tail inside `spanish_america`
 * rather than a culture of its own. Keeping them here would have paired Juan
 * with Winthrop.
 *
 * The Dutch of New Netherland and the German Palatines are NOT split off:
 * Johannes (21 records), Johann (17) and Jacobus (13) sit inside
 * `british_america`, which names the polity rather than one language. Fifty
 * records is not a culture, their family names are in the same counted pool,
 * and all of them were there — the same call Albania's three religious funds
 * got.
 */
export const northAmericanColonialNames: Record<
  Exclude<Gender, "neutral">,
  Record<string, string[]>
> = {
  male: {
    // The Thirteen Colonies and British North America. The Puritan given-name
    // stock the count brings back is the whole point of the band: Ebenezer,
    // Elisha, Josiah, Jedediah, Jabez, Ichabod, Peleg.
    british_america: [
      "John", "William", "James", "Thomas", "Samuel", "Joseph", "George",
      "Charles", "Henry", "Robert", "Benjamin", "Daniel", "David", "Richard",
      "Isaac", "Nathaniel", "Peter", "Edward", "Jonathan", "Jacob",
      "Alexander", "Stephen", "Abraham", "Francis", "Andrew", "Joshua",
      "Philip", "Elisha", "Josiah", "Nathan", "Ebenezer", "Jeremiah",
      "Nicholas", "Timothy", "Frederick", "Elijah", "Jesse", "Lewis", "Moses",
      "Walter", "Oliver", "Caleb", "Christopher", "Levi", "Matthew", "Edmund",
      "Archibald", "Aaron", "Paul", "Asa", "Elias", "Israel", "Joel",
      "Ephraim", "Martin", "Silas", "Anthony", "Michael", "Ezra", "Cyrus",
      "Cornelius", "Solomon", "Alfred", "Roger", "Gideon", "Arthur", "Lemuel",
      "Johannes", "Hugh", "Augustus", "Simon", "Rufus", "Reuben", "Amos",
      "Abel", "Jonas", "Adam", "Seth", "Calvin", "Theodore", "Leonard",
      "Simeon", "Johann", "Ralph", "Job", "Jared", "Nehemiah", "Phineas",
      "Lawrence", "Matthias", "Allen", "Mark", "Abner", "Jacobus", "Enoch",
      "Noah", "Hiram", "Hezekiah", "Eliphalet", "Thaddeus", "Luther",
      "Chauncey", "Dudley", "Augustine", "Jabez", "Jedediah", "Albert", "Eli",
      "Gilbert", "Chester", "Ezekiel", "Valentine", "Gamaliel", "Obadiah",
      "Theophilus", "Austin", "Abram", "Horatio", "Horace", "Amasa", "Peleg",
      "Ichabod", "Patrick", "Franklin", "Julius", "Bartholomew", "Edwin",
      "Ambrose", "Jasper", "Zephaniah",
      "Christian", "Abijah",
      "Duncan",
    ],
    // New France: Canada, Acadia and the Illinois Country. The compound names
    // are the record, not a flourish — Jean-Baptiste (46 records),
    // François-Xavier, Louis-Joseph — and so is the weight of Joseph and
    // Marie in front of everything else.
    new_france: [
      "Joseph", "Charles", "Paul", "Pierre", "Louis", "Jean", "Gabriel",
      "Antoine", "François", "Jacques", "Jean-Baptiste", "Alexis", "Nicolas",
      "Augustin", "Étienne", "Michel", "René", "Claude", "Jean-François",
      "François-Xavier", "Amable", "Dominique", "André", "Alexandre", "Henri",
      "Charles-François", "Ignace", "Olivier", "Joseph-François", "Philippe",
      "Jean-Marie", "Séraphin", "Jean-Charles", "Toussaint", "Pierre-Antoine",
      "Norbert", "Paschal", "Louis-Joseph", "Julien", "Denis-Benjamin",
      "Laurent", "Louis-Charles", "Louis-Marie", "Eustache", "Louis-Philippe",
      "Joseph-Marie", "Félix", "Jérôme", "François-Marie", "Jean-Jacques",
      "Bonaventure", "Jean-Antoine", "Timothée", "Denis",
      "Noël",
    ],
    /**
     * The Algonquian-speaking peoples: Wampanoag, Narragansett, Lenape,
     * Shawnee, Powhatan, Abenaki, Mi'kmaq, Ojibwe, Odawa, Cree and their
     * neighbours.
     *
     * These are attested historical figures and not a generated fund, and the
     * difference matters enough to be written here rather than only in the
     * README. Every other pool in this project is a frequency count: John is
     * carried by 1 471 people of this cohort, so drawing it names nobody.
     * Each name below was carried, so far as the record goes, by ONE person.
     * Massasoit, Metacomet, Pontiac and Tecumseh are those people.
     *
     * Hand-written from historiography on top of the count, which found 33
     * people across all these nations and brought back mostly mission-era
     * European names (David Sawyer, Peter Marksman) and English renderings.
     * The count is the floor here, not the fund — the same way the Serbian
     * band of 1100-1300 is written from the attested Nemanjić dynasty.
     */
    algonquian: [
      // Wampanoag and their sachemships, through Plymouth and King Philip's
      // War: Massasoit and his sons Wamsutta and Metacomet.
      "Massasoit", "Wamsutta", "Metacomet", "Corbitant", "Tisquantum",
      "Hobbamock", "Epenow", "Iyanough", "Aspinet", "Quadequina",
      // Narragansett, Mohegan, Pequot and the Massachusett.
      "Canonicus", "Miantonomo", "Canonchet", "Pessicus", "Ninigret",
      "Uncas", "Sassacus", "Wequash", "Oweneco", "Chickatawbut",
      "Cutshamekin",
      // Powhatan paramountcy on the Chesapeake.
      "Powhatan", "Opechancanough", "Nemattanew", "Itoyatin", "Necotowance",
      "Kocoum", "Wahanganoche",
      // Lenape and the Ohio Country.
      "Tamanend", "Teedyuscung", "Netawatwees", "Shingas", "Lappawinsoe",
      "Tantaqué",
      // Shawnee, through Point Pleasant and Tippecanoe.
      "Tecumseh", "Tenskwatawa", "Cornstalk", "Catahecassa", "Pucksinwah",
      "Weyapiersenwah",
      // The Great Lakes and the north: Odawa, Ojibwe, Algonquin, Abenaki,
      // Mi'kmaq, Cree, Meskwaki, Miami.
      "Pontiac", "Tessouat", "Waubojeeg", "Katawabidai", "Okemos",
      "Nescambiouit", "Atecouando", "Membertou", "Ahtahkakoop",
      "Poweshiek", "Wapello", "Michikinikwa", "Pemoussa",
    ],
    /**
     * The Iroquoian-speaking peoples: the Five and then Six Nations of the
     * League, the Wyandot, the Susquehannock and the Cherokee.
     *
     * Same provenance and the same warning as the Algonquian list above:
     * attested individuals, one bearer each. Joseph Brant is here under his
     * Mohawk name, Thayendanegea, because the pool holds first elements and
     * the engine adds the second — "Joseph Brant of the Mohawk" would be
     * three elements, and the European form of his name belongs to the fund
     * that carries European forms.
     */
    iroquoian: [
      // The League: Mohawk, Oneida, Onondaga, Cayuga, Seneca, Tuscarora.
      "Thayendanegea", "Theyanoguin", "Deseronto", "Aharihon", "Kryn",
      "Canassatego", "Teganissorens", "Garakontié", "Otreouti", "Tadodaho",
      "Shikellamy", "Skenandoa", "Tanacharison", "Sayenqueraghta",
      "Cornplanter", "Kyashuta", "Sganyodaiyo", "Sagoyewatha", "Blacksnake",
      // The founders the League tells itself about, and whom the record
      // places before this band rather than in it.
      "Deganawida", "Hiawatha",
      // Wyandot and the St Lawrence Iroquoians Cartier met.
      "Kondiaronk", "Orontony", "Sastaretsi", "Donnacona", "Taignoagny",
      "Domagaya",
      // Cherokee, through the Anglo-Cherokee War and the Chickamauga wars.
      "Attakullakulla", "Oconostota", "Ostenaco", "Moytoy", "Kunagadoga",
      "Tsiyugunsini", "Sequoyah",
    ],
  },
  female: {
    british_america: [
      "Elizabeth", "Mary", "Sarah", "Hannah", "Ann", "Margaret", "Abigail",
      "Anne", "Rebecca", "Lucy", "Martha", "Anna", "Eliza", "Susanna", "Jane",
      "Rachel", "Catherine", "Harriet", "Esther", "Frances", "Sally",
      "Louisa", "Nancy", "Lydia", "Susan", "Ruth", "Charlotte", "Deborah",
      "Sophia", "Eleanor", "Caroline", "Amelia", "Susannah", "Dorothy",
      "Catharine", "Grace", "Mercy", "Alice", "Ellen", "Betsy", "Cornelia",
      "Sybil", "Clarissa", "Lucretia", "Eunice", "Marie", "Emily", "Laura",
      "Katherine", "Betsey", "Keziah", "Judith", "Isabella", "Tabitha",
      "Elisabeth", "Peggy", "Sylvia", "Phebe", "Phoebe", "Mildred", "Polly",
      "Priscilla", "Amy", "Margaretta", "Henrietta", "Beulah", "Geertje",
      "Asenath", "Rhoda", "Rebekah", "Matilda", "Almira", "Mollie", "Alida",
      "Dorcas", "Christina", "Lois", "Molly", "Lavinia", "Christiana",
      "Barbara", "Thankful", "Bethiah", "Charity", "Nelly", "Olive",
      "Juliana", "Abby", "Agnes", "Patience", "Patty", "Joanna", "Jerusha",
      "Fanny", "Theodosia", "Betty", "Prudence", "Virginia", "Winifred",
      "Marianne", "Joice", "Zipporah", "Helena", "Hendrietta", "Floride",
      "Hepzibah", "Hester", "Hilletje", "Irene", "Isabela",
      "Julia", "Bathsheba", "Angelica",
      "Maria",
    ],
    new_france: [
      "Anne", "Catherine", "Charlotte", "Marie", "Thérèse", "Françoise",
      "Jeanne", "Marie-Louise", "Anne-Marie", "Sophie", "Marguerite",
      "Louise", "Marie-Anne", "Geneviève", "Agathe", "Rosalie",
      "Marie-Madeleine", "Marie-Françoise", "Élisabeth", "Hélène",
      "Madeleine", "Adrienne", "Véronique", "Julie", "Josephte",
      "Jeanne-Françoise", "Isabelle", "Marie-Catherine", "Marie-Charlotte",
      "Marie-Claire", "Barbe", "Angélique", "Amélie", "Vénérande",    ],
    // Nine and six names, and that is the record rather than curation: the
    // women of these nations who reached a written page are the sachems and
    // the clan mothers whom the colonies had to negotiate with.
    algonquian: [
      "Weetamoo", "Awashonks", "Cockacoeske", "Quaiapen", "Matoaka",
      "Pocahontas", "Nonhelema", "Ozhaguscodaywayquay", "Nahnebahwequa",
    ],
    iroquoian: [
      "Tekakwitha", "Konwatsi'tsiaienni", "Degonwadonti", "Nanyehi",
      "Jigonhsasee", "Aliquippa",
    ],
  },
};

/**
 * The hereditary family names of the two colonial funds, counted on the same
 * cohort as the given names and split by the language of the word.
 *
 * Split by hand and not by a share rule, for the reason measured on the
 * modern Canadian pool (canadianNames.ts): a ratio against France sends
 * Quebec names to the English side, because they are rare in France and
 * common in New England. Here the question barely arises — Legardeur, Le
 * Moyne, de Lotbinière and Céloron de Blainville are not ambiguous words.
 *
 * The particle is part of the name and stays: a seigneurial family was known
 * by it, and "de Lotbinière" without the particle is not the name.
 */
export const northAmericanColonialSurnames: Record<string, string[]> = {
  british_america: [
      "Smith", "Williams", "Brown", "Jones", "Allen", "Johnson", "Adams",
      "White", "Moore", "Davis", "Lee", "Morris", "Clark", "Thompson", "Hall",
      "Baker", "Lewis", "Taylor", "Jackson", "Wilson", "Mason", "Miller",
      "King", "Huntington", "Parker", "Green", "Edwards", "Washington",
      "Hamilton", "Livingston", "Robinson", "Wright", "Porter", "Harris",
      "Hubbard", "Walker", "Baldwin", "Randolph", "Wood", "Campbell",
      "Butler", "Scott", "Wolf", "Ward", "Stone", "Sprague", "Phelps",
      "Russell", "Foster", "Hill", "Young", "Leavitt", "Mitchell", "Ely",
      "Carter", "Perkins", "Spencer", "Anderson", "Rogers", "Lawrence",
      "Avery", "Bradford", "Hart", "Greene", "Cooper", "Gardner", "Patterson",
      "Townsend", "Harrison", "Johnston", "Stevens", "Armstrong", "Hopkins",
      "Hale", "Dana", "Ross", "Coffin", "Parsons", "Gray", "Alexander",
      "Rice", "Skinner", "Holmes", "Marshall", "Knowlton", "Knapp", "Drake",
      "Bates", "Franklin", "Cook", "Shaw", "Perry", "Bell", "Clarke",
      "Freeman", "Carroll", "Biddle", "Richards", "Roberts", "Robertson",
      "Turner", "Davenport", "Howard", "Fisher", "Morgan", "Bartlett",
      "Prescott", "Austin", "Gardiner", "Cooke", "Morton", "Warren",
      "Stewart", "Murray", "Nelson", "Peale", "Day", "Gibson", "Lincoln",
      "Todd", "Savage", "Dwight", "Reed", "Dickinson", "Bailey", "Willard",
      "Peck", "Read", "West", "Goddard", "Phillips", "Henry", "Brooks",
      "Sherman", "Bryan", "Thayer", "Abbot", "Stockton", "Hyde", "Pendleton",
      "Coolidge", "Steele", "Peters", "Pickering", "Pierce", "Caldwell",
      "Carr", "Hunter", "Mather", "Appleton",
      "Henderson", "Hunt", "Strong", "Bond", "Moulton", "Putnam",
      "Thomas", "Dickson", "McLean", "Cutler", "Sargent", "Stuart",
    ],
  new_france: [
      "Martin", "Boucher", "Hertel", "Panet", "Perrault", "Legardeur",
      "Viger", "Le Moyne", "Roy", "Bédard", "Amiot", "Taschereau", "Papineau",
      "de Rouville", "Baby", "Rousseau", "Levasseur", "Turgeon", "Caron",
      "Aubert", "Gaultier", "Tarieu", "Blanchet", "de La Vérendrye",
      "Boucher de Boucherville", "Margane", "de Granville", "Pelletier",
      "Gauthier", "Chartier", "Cherrier", "Gagnon", "Beaubien",
      "Céloron de Blainville", "Franchère", "Fournier", "Faribault", "Drolet",
      "Quesnel", "Taché", "Dorion", "Couillard", "Juchereau", "Langlois",
      "Bernier", "Laterrière", "Coulon", "Baillairgé", "de Tonnancour",
      "de Sales", "Malhiot", "Marcoux", "Archambault", "Painchaud", "Masson",
      "d'Ailleboust", "Demers", "de Lotbinière", "de Lanaudière", "Morin",
      "Robineau", "de Grandpré", "Miville", "Menard", "Bouc", "Bouchette",
      "Massue", "Bourdages", "Bourdon", "Bissot", "Mariauchau", "Paquet",
      "Paré", "Maillou", "Pascaud", "de Gaspé", "Bertrand", "Berthelot",
      "Legendre", "Berthelet", "Le Ber", "Peuvret", "Larocque", "Plante",
      "Lambert", "Lacroix", "Poirier", "Bruneau", "Poulin", "Jolliet",
      "de Villiers", "Juchereau Duchesnay", "Dufour", "Lagueux", "Méthot",
    ],
};

/**
 * The second element for the two indigenous cultures: a toponymic byname,
 * "of the" plus the people.
 *
 * These names have no second element of their own. Massasoit is Massasoit,
 * and the engine always joins two. The project already has the mechanism —
 * ToponymicByname, which gives Guy of Lusignan and Erik of Jämtland — and
 * putting the nations in `places` gives "Metacomet of the Wampanoag", which
 * is how the sources name him.
 *
 * THE REMAINDER, AND IT IS ACCEPTED RATHER THAN SOLVED. The people is drawn
 * at random from the list, so a real leader can be joined to the wrong nation
 * of his own language family: "Tecumseh of the Cree". The cultures are by
 * language family because that is the decision recorded in ROADMAP, and the
 * engine binds a byname to a culture, not to a name. The fix, if it ever
 * matters, is a culture per nation with a one-entry list each — the mechanism
 * needs nothing new, only eight or ten cultures instead of two. Same shape as
 * the remainder recorded for "Walter ibn Sulayman" in the Levantine cell.
 */
const ALGONQUIAN_PEOPLES = [
  "Wampanoag", "Narragansett", "Mohegan", "Pequot", "Massachusett", "Nipmuc",
  "Lenape", "Shawnee", "Powhatan", "Patawomeck", "Abenaki", "Mi'kmaq",
  "Algonquin", "Ojibwe", "Odawa", "Potawatomi", "Cree", "Meskwaki", "Sauk",
  "Kickapoo", "Miami", "Illinois", "Penobscot", "Maliseet",
];

const IROQUOIAN_PEOPLES = [
  "Mohawk", "Oneida", "Onondaga", "Cayuga", "Seneca", "Tuscarora",
  "Cherokee", "Wyandot", "Susquehannock", "Erie", "Petun",
];

export const northAmericanIndigenousBynames: Record<string, ToponymicByname[]> = {
  algonquian: [{ kind: "toponymic", particle: "of the", places: ALGONQUIAN_PEOPLES }],
  iroquoian: [{ kind: "toponymic", particle: "of the", places: IROQUOIAN_PEOPLES }],
};
