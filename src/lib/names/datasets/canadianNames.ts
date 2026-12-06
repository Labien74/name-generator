import type { Gender } from "../types";

/**
 * Canada, counted off Wikidata (CC0), in the three cells the region already
 * had: the 19th century, the 20th and the 21st.
 *
 * Why counted and not imported: the CC0 popularity import has no Canada at
 * all. It files one country under this region — `US` — and so do the surname
 * import and the 19th-century count. The whole of Canada's fund therefore
 * comes from the method the Middle East closed its modern cells with and
 * Serbia and Albania reused: a birth-year cohort removes the skew by era that
 * makes counting notable people useless for given names, and a recent cohort
 * counts hockey players and singers rather than officials.
 *
 * Anchor: citizenship (P27) or the modern country of the place of birth
 * (P19/P17), the same pair the 19th-century column used. Cohorts: born
 * 1800-1899, 1900-1970, 1975-2010 for the three cells; 1880-1995 for the
 * shared modern surname pool.
 *
 * TWO CULTURES AND NOT ONE, AND IT IS A MEASUREMENT.
 *
 * English and French Canada are two funds in one country, and the engine pairs
 * a given name with a surname of its own culture. Under a single `CA` culture
 * roughly four names in ten would have crossed the two funds — 23% of the
 * counted 20th-century given names are French against 30% of the surnames —
 * and half of those crossings read as something that did not happen:
 * Jean-Baptiste Campbell, Pierre Smith. The same call Israel got inside the
 * Middle East, where Hebrew is a fund of its own and not an admixture to
 * Arabic, and the same call `steppe` and `khanates` got inside Central Asia's
 * 1550-1800 band.
 *
 * The other direction does happen and stays possible: an English given name
 * on a French surname is ordinary in Canada (Patrick Roy, Mike Bouchard), and
 * SAME_CULTURE_SURNAME_CHANCE of 0.7 leaves three draws in ten to the
 * region-wide pool, which holds both funds and the United States.
 *
 * HOW A NAME WAS FILED. Given names: by share, against France on one side and
 * the United Kingdom plus the United States on the other, inside the same
 * cohort. At or above 3x toward France the name is French, at or below a third
 * it is English, and in between it goes into both lists — Catherine, Sophie,
 * Simon, Charles. Surnames: by hand, by the language of the word, because the
 * share rule fails on them for a measured reason — Quebec surnames are rare in
 * France and common in New England, so Gagnon, Côté, Ouellet and Lemieux all
 * came out "English". See the README for both measurements.
 *
 * NO NEIGHBOUR FILTER, and that is a decision. The 19th-century Serbian cell
 * filters its own output against Hungary because the anchor drags Vojvodina
 * into it. Here the same filter at the same threshold removes Jean (12.4x),
 * Jules (13.2x), Auguste (12.7x), Émile (11.8x) and Françoise (9.0x) — that
 * is, the French fund of the country itself, not a neighbour's spill. It is
 * the Albanian case: Canada *is* the British and the French fund. On surnames
 * the filter removes nothing at all, which is the second half of the answer.
 */
export const canadianNames: Record<
  "1800_1900" | "20th_century" | "21st_century",
  Record<Exclude<Gender, "neutral">, Record<string, string[]>>
> = {
  "1800_1900": {
    male: {
      canada_en: [
        "John", "William", "James", "George", "Joseph", "Charles", "Thomas",
        "Robert", "Henry", "Alexander", "Arthur", "Edward", "Frederick",
        "David", "Alfred", "Albert", "Frank", "Samuel", "Francis", "Ernest",
        "Harry", "Walter", "Richard", "Herbert", "Peter", "Daniel", "Hugh",
        "Donald", "Andrew", "Harold", "Archibald", "Fred", "Gordon", "Benjamin",
        "Michael", "Edwin", "Jack", "Duncan", "Patrick", "Angus", "Norman",
        "Edmund", "Allan", "Howard", "Lewis", "Douglas", "Isaac", "Stephen",
        "Jacob", "Edgar", "Clarence", "Wilfrid", "Reginald", "Percy", "Kenneth",
        "Adam", "Philip", "Oscar", "Malcolm", "Roy", "Horace", "Gilbert",
        "Ralph", "Matthew", "Lawrence", "Martin", "Wesley", "Oliver", "Bill",
        "Augustus", "Franklin", "Colin", "Leonard", "Leslie", "Wallace", "Tom",
        "Hamilton", "Bernard", "Simon", "Wilfred", "Stewart", "Cecil", "Joe",
        "Ross", "Vincent", "Nelson", "Harvey", "Stuart", "Gerald", "Murray",
        "Billy", "Sydney", "Theodore", "Christopher", "Nicholas", "Hubert",
        "Moses", "Cyril", "Newton", "Russell", "Frederic", "Abraham", "Leo",
        "Sidney", "Nathaniel", "Neil",
        "Stanley", "Eric",
      ],
      canada_fr: [
        "Joseph", "Charles", "Robert", "Louis", "Alfred", "Albert", "Ernest",
        "Pierre", "Daniel", "Georges", "Alphonse", "François", "Paul", "Jean",
        "Jean-Baptiste", "Henri", "Édouard", "Patrick", "Antoine", "Maurice",
        "Victor", "Edmond", "François-Xavier", "Eugène", "Alexandre", "Wilfrid",
        "Napoléon", "Hector", "Émile", "Jules", "Oscar", "Gilbert", "Philippe",
        "Léon", "Martin", "Adolphe", "Auguste", "Louis-Philippe", "Bernard",
        "Ferdinand", "Gustave", "Elzéar", "Simon", "Alexis", "Octave",
        "Vincent", "Narcisse", "Raymond", "Adélard", "Cyrille", "Ludger",
        "René", "Honoré", "Hubert", "André", "Michel", "Frédéric", "Lorne",
        "Armand", "Guillaume", "Olivier", "Jacques", "Augustin",
      ],
    },
    female: {
      canada_en: [
        "Mary", "Elizabeth", "Margaret", "Alice", "Annie", "Helen", "Frances",
        "Florence", "Edith", "Agnes", "Emma", "Mabel", "Anna", "Jane", "Sarah",
        "Beatrice", "Caroline", "Jessie", "Ethel", "Laura", "Anne", "Emily",
        "Clara", "Grace", "Henrietta", "Martha", "Isabella", "Kate", "Kathleen",
        "Maria", "Charlotte", "Blanche", "Catherine", "Eliza", "Ann", "May",
        "Amelia", "Rose", "Harriet", "Bertha", "Muriel", "Helena", "Lillian",
        "Eva", "Ellen", "Lydia", "Dorothy", "Katherine", "Marion", "Isabel",
        "Elsie", "Susan", "Ida", "Maude", "Jean", "Georgina", "Edna",
        "Constance", "Janet", "Sophia", "Sara", "Ella", "Hazel", "Matilda",
        "Lucy", "Gladys", "Gertrude", "Ada", "Ruth", "Rebecca", "Olive",
        "Nellie", "Maud", "Esther", "Alma", "Amy", "Louisa", "Hannah",
        "Mildred", "Catharine", "Minnie", "Lois", "Lily", "Cecilia",
        "Josephine", "Jennie", "Augusta", "Irene", "Victoria", "Dora", "Cora",
        "Abigail", "Effie", "Bessie", "Hilda", "Hulda", "Barbara", "Christine",
        "Adelaide", "Flora", "Evelyn", "Susie", "Estelle", "Stella", "Sophie",
        "Carrie", "Olivia", "Eleanor", "Christina", "Doris", "Phoebe",
        "Gwendolyn", "Betty", "Agatha", "Rachel", "Phyllis", "Roberta",
        "Rosanna", "Eileen", "Donalda", "Pearl",
        "Julia",
      ],
      canada_fr: [
        "Marie", "Alice", "Annie", "Louise", "Emma", "Anna", "Jane", "Caroline",
        "Anne", "Jeanne", "Maria", "Charlotte", "Blanche", "Catherine", "Rose",
        "Pauline", "Marie-Louise", "Constance", "Marguerite", "Madeleine",
        "Henriette", "Hélène", "Berthe", "Esther", "Marie-Anne", "Germaine",
        "Émilie", "Lily", "Juliette", "Augusta", "Victoria", "Yvonne",
        "Joséphine", "Christine", "Adelaide", "Flora", "Jeannette", "Éva",
        "Laure", "Estelle", "Sophie", "Malvina", "Marcelle", "Albertine",
        "Adrienne", "Betty", "Rachel", "Philomène",
      ],
    },
  },
  "20th_century": {
    male: {
      canada_en: [
        "John", "Robert", "David", "Paul", "William", "James", "Richard",
        "Peter", "George", "Michael", "Charles", "Bill", "Joseph", "Bob", "Jim",
        "Donald", "Daniel", "Frank", "Jack", "Mike", "Gordon", "Brian", "Mark",
        "Don", "Dave", "Bruce", "Thomas", "Edward", "Steve", "Douglas", "Ron",
        "Roger", "Arthur", "Raymond", "Tom", "Doug", "Bernard", "Gary", "Ken",
        "Joe", "Patrick", "Andrew", "Harry", "Martin", "Albert", "Henry",
        "Walter", "Alan", "Ian", "Stephen", "Rick", "Kenneth", "Alexander",
        "Ronald", "Larry", "Kevin", "Harold", "Chris", "Wayne", "Allan", "Fred",
        "Norman", "Keith", "Frederick", "Dan", "Greg", "Gerald", "Tony",
        "Barry", "Ed", "Scott", "Francis", "Ray", "Murray", "Roy", "Ted",
        "Christopher", "Ross", "Anthony", "Howard", "Alfred", "Jeff", "Mario",
        "Victor", "Rob", "Philip", "Ralph", "Hugh", "Ernest", "Neil",
        "Lawrence", "Alex", "Al", "Pat", "Glen", "Lorne", "Gerry", "Lloyd",
        "Dennis", "Tim", "Randy", "Leonard", "Normand", "Colin", "Andy",
        "Craig", "Leo", "Art", "Earl", "Vincent", "Brad", "Norm", "Russell",
        "Glenn", "Grant",
        "Terry", "Carl", "Stanley", "Steven", "Eric",
      ],
      canada_fr: [
        "Robert", "Paul", "Pierre", "Michel", "Jean", "Jacques", "Claude",
        "Charles", "André", "Joseph", "Daniel", "Guy", "Louis", "François",
        "Gilles", "Roger", "Marc", "Raymond", "Denis", "Bernard", "Yves",
        "Marcel", "Patrick", "Albert", "Alain", "Maurice", "René", "Serge",
        "Gérard", "Luc", "Francis", "Jean-Pierre", "Alfred", "Mario", "Victor",
        "Roland", "Ernest", "Jean-Paul", "Stéphane", "Yvon", "Benoît",
        "Georges", "Philippe", "Fernand", "Henri", "Sylvain", "Éric",
        "Jean-Claude", "Lucien", "Gilbert", "Vincent", "Jean-François", "Bruno",
        "Gaston",
        "Christian", "Eric",
      ],
    },
    female: {
      canada_en: [
        "Louise", "Anne", "Mary", "Elizabeth", "Margaret", "Barbara", "Susan",
        "Diane", "Catherine", "Karen", "Linda", "Patricia", "Nancy", "Ann",
        "Jane", "Joan", "Denise", "Jean", "Helen", "Christine", "Michelle",
        "Carol", "Jennifer", "Dorothy", "Julie", "Janet", "Judith", "Ruth",
        "Kathleen", "Wendy", "Sandra", "Sharon", "Anna", "Carole", "Heather",
        "Martha", "Caroline", "Lynn", "Alice", "Lorraine", "Sarah", "Shirley",
        "Sophie", "Joanne", "Sheila", "Brenda", "Pauline", "Marion", "Frances",
        "Kim", "Deborah", "Jacqueline", "Annie", "Betty", "Diana", "Sylvia",
        "Cathy", "Judy", "Maureen", "Maria", "Alison", "Marjorie", "Laura",
        "Eva", "Donna", "Jeanne", "Joyce", "Ellen", "Marilyn", "Rose", "Janice",
        "Sue", "Phyllis", "Cynthia", "Irene", "Evelyn", "Charlotte", "Eleanor",
        "Doris", "Dominique", "Katherine", "Elaine", "Carolyn", "Rachel",
        "Yvonne", "Isabel", "Angela", "Gail", "Kathy", "Sonia", "Lori",
        "Colleen", "Lois", "Rita", "Kate", "Edith", "Pat", "Cheryl", "Andrea",
        "Rebecca", "Joy", "Lynne", "Audrey",
        "Lisa", "Suzanne",
      ],
      canada_fr: [
        "Louise", "Anne", "Marie", "Monique", "Catherine", "Hélène", "Sylvie",
        "Nicole", "Patricia", "Claire", "Lise", "Denise", "Christine",
        "Michelle", "Isabelle", "Lucie", "Danielle", "Julie", "Francine",
        "Madeleine", "Chantal", "Michèle", "Nathalie", "Anna", "Andrée",
        "Carole", "France", "Caroline", "Alice", "Josée", "Sophie", "Pauline",
        "Marion", "Françoise", "Micheline", "Geneviève", "Jocelyne", "Manon",
        "Johanne", "Renée", "Jacqueline", "Annie", "Cathy", "Martine", "Maria",
        "Eva", "Christiane", "Céline", "Jeanne", "Colette", "Rose", "Thérèse",
        "Marguerite", "Brigitte", "Charlotte", "Marie-Claude", "Anne-Marie",
        "Dominique", "Yvonne", "Isabel", "Ginette", "Sonia", "Yvette", "Edith",
        "Huguette", "Claudette",
        "Suzanne",
      ],
    },
  },
  "21st_century": {
    male: {
      canada_en: [
        "David", "Michael", "Ryan", "Andrew", "Chris", "Daniel", "Matt", "Mike",
        "Jason", "Adam", "Mark", "Kevin", "Matthew", "Jonathan", "Jordan",
        "Tyler", "Scott", "James", "John", "Justin", "Kyle", "Jeff", "Simon",
        "Paul", "Alex", "Patrick", "Steve", "Oliver", "Josh", "Aaron", "Robert",
        "Christopher", "Sean", "Anthony", "Peter", "Nathan", "Nick", "Thomas",
        "Jeremy", "Brett", "Brandon", "Ben", "Marc", "William", "Brad",
        "Richard", "Dan", "Derek", "Vincent", "Rob", "Alexander", "Ian", "Evan",
        "Jesse", "Dylan", "Jamie", "Trevor", "Gabriel", "Brian", "Jacob",
        "Luke", "Charles", "Cameron", "Martin", "Benjamin", "Samuel", "Dave",
        "Joshua", "Brendan", "Jake", "Greg", "Jon", "Nicholas", "Colin",
        "Stephen", "Tim", "Joel", "Travis", "Joseph", "Connor", "Shawn",
        "Taylor", "Shane", "Craig", "Francis", "Cody", "Jay", "Dominic",
        "Riley", "Sam", "Liam", "Dustin", "Danny", "Bryan", "Noah", "Joe",
        "Chad", "Stefan", "Lucas", "Curtis", "Brent", "Jared", "Kris", "Max",
        "Cory", "Tyson", "Corey", "Louis", "Tom", "Zachary", "Jack", "Erik",
        "George", "Karl", "Spencer", "Andy", "Tristan", "Gregory",
        "Steven", "Drew", "Eric", "Christian",
      ],
      canada_fr: [
        "David", "Daniel", "Kevin", "Jonathan", "Jordan", "Simon", "Paul",
        "Patrick", "Alexandre", "Mathieu", "Philippe", "Anthony", "Nathan",
        "Nicolas", "Thomas", "Olivier", "Jean-François", "Marc", "William",
        "Vincent", "Maxime", "François", "Dylan", "Gabriel", "Sébastien",
        "Charles", "Martin", "Benjamin", "Guillaume", "Samuel", "Éric",
        "Pierre", "Frédéric", "Marc-André", "Antoine", "Francis", "Julien",
        "Jean-Philippe", "Pascal", "Bryan", "Noah", "Stefan", "Lucas", "Louis",
        "Tom", "Hugo", "Karl", "Alexis", "Tristan", "Félix", "Gregory",
        "Eric", "Christian",
      ],
    },
    female: {
      canada_en: [
        "Sarah", "Jessica", "Catherine", "Jennifer", "Emily", "Julie",
        "Michelle", "Amanda", "Alexandra", "Sophie", "Stephanie", "Emma",
        "Rachel", "Caroline", "Nicole", "Lauren", "Megan", "Anne", "Ashley",
        "Sara", "Danielle", "Annie", "Natalie", "Rebecca", "Laura", "Olivia",
        "Christine", "Melissa", "Samantha", "Andrea", "Heather", "Kelly", "Amy",
        "Erin", "Kate", "Katie", "Elizabeth", "Victoria", "Anna", "Vanessa",
        "Melanie", "Gabrielle", "Brittany", "Hannah", "Kim", "Charlotte",
        "Karen", "Shannon", "Lindsay", "Jade", "Jenna", "Tara", "Maude",
        "Christina", "Brooke", "Kayla", "Leah", "Taylor", "Kristen", "Angela",
        "Sabrina", "Claire", "Grace", "Jasmine", "Ann", "Katherine", "Patricia",
        "Dominique", "Tamara", "Alison", "Kathryn", "Chloe", "Jacqueline",
        "Madison", "Erika", "Maya", "Natasha", "Louise", "Courtney", "Mary",
        "Erica", "Maggie", "Carly", "Kathleen", "Alicia", "Allison", "Gillian",
        "Roxanne", "Alyssa", "Dawn", "Maria", "Amber", "Alice", "Nikki",
        "Cynthia", "Sydney", "Rose", "Kaitlyn", "Nadine", "Jane", "Nadia",
        "Bianca", "Jenny",
        "Lisa", "Julia",
      ],
      canada_fr: [
        "Sarah", "Catherine", "Jennifer", "Julie", "Alexandra", "Marie",
        "Sophie", "Isabelle", "Stephanie", "Emma", "Geneviève", "Caroline",
        "Anne", "Sara", "Annie", "Laura", "Olivia", "Christine", "Stéphanie",
        "Anna", "Valérie", "Vanessa", "Melanie", "Gabrielle", "Laurence", "Kim",
        "Charlotte", "Karen", "Jade", "Karine", "Mélanie", "Myriam", "Maude",
        "Émilie", "Anne-Marie", "Audrey", "Véronique", "Camille", "Sabrina",
        "Claire", "Nathalie", "Marie-Hélène", "Cindy", "Justine", "Ariane",
        "Patricia", "Dominique", "Tamara", "Pascale", "Emilie", "Marie-Ève",
        "Jacqueline", "Amélie", "Maya", "Louise", "Marie-Pier", "Genevieve",
        "Alicia", "Roxanne", "Alice", "Cynthia", "Hélène", "Nadine", "Chloé",
        "Nadia", "Virginie",
        "Lisa", "Julia",
      ],
    },
  },
};

/**
 * The modern surname pool, one list per fund, shared by the 20th- and
 * 21st-century cells.
 *
 * Shared for the reason the Middle Eastern pool is shared: a surname does not
 * turn over between two adjacent cohorts the way a given name does. Counted on
 * people born 1880-1995 — 24 693 distinct family names over 68 776 people, the
 * richest count in the project after Germany — and capped per fund rather than
 * per cell, because the counted list is anglophone-heavy and one shared cap
 * would have left the French pool far thinner than the fund is.
 *
 * Ten names sit in both lists (Martin, Landry, Richard, Bernard, Raymond,
 * Robert, Talbot, Blanchard, Lambert, Bertrand): they are carried by both
 * funds in Canada, and a surname in two pools simply comes up in both.
 */
export const canadianSurnames: Record<string, string[]> = {
  canada_en: [
    "Smith", "Brown", "Campbell", "Martin", "Johnson", "Wilson", "Taylor",
    "Jones", "Anderson", "MacDonald", "Williams", "Young", "Miller",
    "Scott", "Thompson", "Reid", "Stewart", "Fraser", "Mitchell", "Ross",
    "Murray", "White", "Clark", "Robinson", "Wright", "Harris", "Bell",
    "Murphy", "Landry", "Moore", "Robertson", "Johnston", "Adams", "Walker",
    "Lee", "Jackson", "Cameron", "Clarke", "Hamilton", "Davis", "Kennedy",
    "Graham", "Kelly", "Watson", "Evans", "Allen", "Gordon", "Richard",
    "Armstrong", "Lewis", "Baker", "McDonald", "Hall", "King", "Wood",
    "Macdonald", "Hill", "Gibson", "Harvey", "Carter", "Phillips",
    "Russell", "Roberts", "Grant", "Green", "Ferguson", "Hughes", "McLean",
    "Richardson", "Morrison", "Marshall", "Collins", "Turner", "Hunter",
    "Ward", "Cook", "Black", "Bennett", "Gray", "Simpson", "Shaw", "Morgan",
    "Davidson", "Bernard", "Cohen", "Cooper", "Thomson", "Edwards",
    "Sullivan", "James", "Foster", "Lambert", "Rogers", "Elliott",
    "Raymond", "Bertrand", "Douglas", "McLeod", "Howard", "MacLeod",
    "Parker", "MacKay", "Ryan", "Morris", "McKay", "Mackenzie", "Fisher",
    "Alexander", "Walsh", "O'Brien",
  ],
  canada_fr: [
    "Roy", "Tremblay", "Gagnon", "Martin", "Côté", "Bouchard", "Gauthier",
    "Pelletier", "Morin", "Bélanger", "Fortin", "Bergeron", "Leblanc",
    "Ouellet", "Boucher", "Landry", "Lemieux", "Beaulieu", "Fournier",
    "Caron", "Girard", "Lavoie", "Lapointe", "Cloutier", "Richard",
    "Bernier", "Gagné", "Lévesque", "Dubé", "Parent", "Poulin",
    "Desjardins", "Leclerc", "Poirier", "Michaud", "Proulx", "Fortier",
    "Demers", "Rousseau", "Nadeau", "Martel", "Thibault", "Hébert",
    "Lefebvre", "Charbonneau", "Dionne", "Bernard", "Langlois", "Bédard",
    "Gosselin", "Dupuis", "Blais", "Lambert", "Lacroix", "Raymond",
    "Bertrand", "Villeneuve", "Giroux", "Couture", "Grenier", "Goulet",
    "Bérubé", "Fontaine", "Roberge", "Lessard", "Thériault", "Dion",
    "Paradis", "Mercier", "Gingras", "Picard", "Dubois", "Boudreau",
    "Robert", "Guay",
  ],
};

/**
 * The 19th-century surname pool, counted on the same cohort as that cell's
 * given names (born 1800-1899) rather than taken from the modern pool.
 *
 * Every other 19th-century cell in the project has a period pool of its own
 * for exactly this reason, and Canada's two centuries differ: the record of
 * the 1800s is British-heavy — Macdonald, Fraser, Cameron, Chisholm — and
 * holds names the modern count does not reach at all (Taschereau, Casgrain,
 * Papineau).
 */
export const canadianSurnames19thCentury: Record<string, string[]> = {
  canada_en: [
    "Smith", "Campbell", "Brown", "Ross", "Macdonald", "Wilson", "Taylor",
    "Fraser", "Martin", "Scott", "McDonald", "Cameron", "Jones",
    "Robertson", "Anderson", "Johnson", "Young", "Wood", "White",
    "Mitchell", "Thompson", "Stewart", "Kennedy", "Armstrong", "Bell",
    "Clark", "Miller", "Hall", "Robinson", "Williams", "Hamilton", "Clarke",
    "Grant", "Baker", "MacDonald", "Murray", "Morrison", "Murphy", "McLean",
    "Foster", "McLeod", "Black", "Johnston", "Graham", "Reid", "Wright",
    "Walker", "Ferguson", "Richardson", "Gordon", "Lewis", "Mackenzie",
    "Allen", "Moore", "O'Brien", "Thomson", "Harris", "McKay", "Watson",
    "Jackson", "Ryan", "Rogers", "Douglas", "Davis", "Simpson", "Davidson",
    "McKenzie", "Sutherland", "Edwards", "Hill", "Forbes", "Elliott",
    "Shaw", "Hughes", "Turner", "Patterson", "Kerr", "MacKay", "Abbott",
    "King", "Morris", "Gibson", "Munro", "Crawford", "Adams", "Harrison",
    "Marshall", "Harvey", "Chisholm", "McMillan", "Wallace", "Archibald",
    "Richard", "Dawson", "Bruce", "Alexander", "Evans", "Sullivan",
    "Parker", "Russell", "Kelly", "Boyd", "Green", "Lawson", "Phillips",
    "Cook", "Roberts", "Atkinson", "Fisher", "Walsh",
  ],
  canada_fr: [
    "Martin", "Roy", "Gagnon", "Morin", "Caron", "Pelletier", "Tremblay",
    "Côté", "Boucher", "Gauthier", "Bernier", "Leblanc", "Richard",
    "Fortier", "Fortin", "Landry", "Blanchard", "Bélanger", "Taschereau",
    "Fournier", "Bérubé", "Bertrand", "Prévost", "Casgrain", "Pouliot",
    "Parent", "Desjardins", "Hébert", "Raymond", "Perrault", "Dupuis",
    "Léger", "Doucet", "Bernard", "Charbonneau", "Beaulieu", "Talbot",
    "Papineau", "Bouchard", "Lapointe", "Labelle", "Langlois", "Rioux",
    "Hamel", "Gagné", "Dugas", "Lavoie", "Ouellet", "Paradis", "Dubé",
    "Demers", "Dufresne", "Turgeon", "Archambault", "Lemieux", "Turcotte",
    "Audet", "Paquet", "Dorion", "Poirier",
  ],
};
