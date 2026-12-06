import type { Gender } from "../types";

/**
 * The American given names and surnames of the region, counted off Wikidata.
 *
 * Canada arrived in v0.16.0 counted, and the American half had never been:
 * the CC0 import gives the United States twenty names per gender — the
 * thinnest cell of that dataset — and the rest was the top of the SSA decade
 * tabulations. 83/91 names in the 20th-century cell against Canada's 169/169,
 * 80/80 in the 21st. Pool size is the only weight this generator has, so the
 * region read two thirds Canadian in a continent where the United States is
 * eight times the population. ROADMAP said to fill the American side rather
 * than trim the Canadian one; this file is that fill.
 *
 * Method is the one the rest of the project uses — the cohort count, not a
 * popular-names table:
 *
 *   { ?p wdt:P27 wd:Q30 } UNION { ?p wdt:P19/wdt:P17 wd:Q30 }
 *   ?p wdt:P21 <gender> ; wdt:P569 ?dob ; wdt:P735 ?given .
 *   FILTER(YEAR(?dob) >= <from> && YEAR(?dob) < <to>)
 *
 * Three cohorts, one per cell: 1800–1900, 1900–1970, 1970–2010. The birth
 * year is what keeps Jim and Bob in the century that produced them and Tyler
 * and Brandon in the next one; a single undated count would mix them.
 *
 * Each list is the 300 most frequent names of its cohort that the cell did
 * not already hold, in rank order, with a floor of 10 records. In five of the
 * six lists the cap of 300 binds first and the least frequent name kept still
 * has 21 to 73 bearers. The exception is the 19th-century female cohort,
 * which is a tenth the size of the male one — 8,531 Williams against 1,495
 * Marys — and runs dry at 280 names above that floor; there the floor is 5,
 * which is the same thinness the project already accepts for Serbian and
 * Canadian women of that century. The cells end up at 420/400, 400/422 and
 * 363/370 names.
 *
 * What was taken out, and why a rule could not:
 *
 * - **Initials.** "J.", "W.", "A." are how a wire service wrote a man whose
 *   first name it did not print. Dropped by shape.
 * - **Two-word given names.** Mary Ellen, Mary Ann and Jo Ann are real
 *   American names of these cohorts, and they are left out all the same: the
 *   second element this generator adds is a surname, and every test in the
 *   project reads a two-word output as given name plus surname.
 * - **Spelling variants folded.** José beside Jose and Renée beside Renee are
 *   one name counted twice; the more frequent spelling stays. Same treatment
 *   the Byzantine pool gets, for the same reason.
 * - **Six surnames by hand**: Smith, Davis, Harris, Jones, Freeman and the
 *   nickname Red. The flag that found them — a word that is a family name at
 *   least three times as often as a given one — caught sixty names, and most
 *   of them are genuine American given names: Lewis on 369 people, Kelly on
 *   188, Taylor on 172, Clark on 169, Nelson on 168, Murray, Allen, Cole,
 *   Grant, Hamilton, Marshall, Washington. **Surnames as given names are an
 *   American pattern, not a counting error**, so the threshold is a size and
 *   the eye does the dividing — the same finding this project already has for
 *   the Canadian and Japanese pools.
 * - **Ryan out of the female lists.** Twenty-five women against 437 bearers
 *   of the surname: that is the counted leak, not a name American girls get.
 *
 * What was deliberately kept:
 *
 * - **Short forms.** Jim, Bob, Mike, Jack, Kate, Liz, Debbie, Ed, Al. They
 *   are how these people were known and written, and the Canadian pool keeps
 *   its own for the same reason.
 * - **The whole immigrant fund.** Carlos, José, Luis, Juan, Manuel, Antonio,
 *   Jorge, Miguel, Javier, Alejandro, Hans, Otto, Emil, Olga, Carmen — and
 *   Jamal, Malik, Jermaine, Tyrone, Lamar, Darnell, Shaquille. No neighbour
 *   filter is applied here, and that is a decision rather than an omission:
 *   the filter exists for a border that moved under people who were never of
 *   the country (Vojvodina in the Serbian count), and an American named
 *   Carlos is an American. Filtering him out by his name's share in Mexico
 *   would make the fund of the United States a fund of England.
 */
export const unitedStatesNames: Record<
  "1800_1900" | "20th_century" | "21st_century",
  Record<Exclude<Gender, "neutral">, string[]>
> = {
  // Born 1800–1899: the counted cohort of the century the cell covers.
  "1800_1900": {
    male: [
      "Levi", "Archibald", "Wesley", "Matthew", "Cyrus", "Lloyd",
      "Jeremiah", "Joshua", "Calvin", "Morris", "Amos", "Nicholas",
      "Lyman", "Solomon", "Josiah", "Gordon", "Everett", "Austin",
      "Hamilton", "Claude", "Wilson", "Dwight", "Adolph", "Bert", "Mike",
      "Christopher", "Percy", "Wilbur", "Simon", "Marshall", "Reuben",
      "Jay", "Billy", "Clyde", "Leslie", "Kenneth", "Horatio", "Dan",
      "Elias", "Clifford", "Clark", "Vincent", "Clinton", "Hans",
      "Roger", "Joel", "Eddie", "Newton", "Douglas", "Marcus", "Will",
      "Jerome", "Adam", "Timothy", "Julian", "Gustav", "Silas", "Elisha",
      "Alvin", "Ferdinand", "Ezra", "Elijah", "Jackson", "Asa", "Lucius",
      "Scott", "Dudley", "Lester", "Chauncey", "Abram", "Perry",
      "Johnny", "Otis", "Byron", "Jefferson", "Arnold", "Addison",
      "Owen", "Marion", "Ernst", "Allan", "Lorenzo", "Ole", "Jimmy",
      "Felix", "Clement", "Curtis", "Dick", "Leroy", "Hermann",
      "Ephraim", "Hugo", "Dennis", "Floyd", "Anton", "Israel", "Wilhelm",
      "Grant", "Seth", "Conrad", "Sylvester", "Roland", "Bruce", "Art",
      "Carroll", "Pete", "Stuart", "Ellis", "Pat", "Malcolm", "Eli",
      "Gus", "Randolph", "Lemuel", "Taylor", "Spencer", "Orlando",
      "Lincoln", "Sherman", "Fritz", "Dave", "Caleb", "Ward", "Aloysius",
      "Myron", "Morgan", "Clay", "Ambrose", "Ebenezer", "Melvin",
      "Reginald", "Glenn", "Doc", "Franz", "Miles", "Preston", "Vernon",
      "Laurence", "Erastus", "Hubert", "Ross", "Duncan", "Elliott",
      "Burton", "Seymour", "Alex", "Enoch", "José", "Cecil", "Ivan",
      "Gustave", "Gerald", "Friedrich", "Ellsworth", "Larry", "Don",
      "Monroe", "Jean", "Roscoe", "Pierre", "Noah", "Roswell", "Parker",
      "Mason", "Leopold", "Foster", "Emanuel", "Emerson", "Mortimer",
      "Sumner", "Josef", "Clayton", "Murray", "Erwin", "Antonio",
      "Sanford", "Melville", "Augustine", "Earle", "Lucien", "Hal",
      "Winfield", "Virgil", "Webster", "Gene", "Heinrich", "Marvin",
      "Phil", "Morton", "Orville", "Alan", "Royal", "Barney", "Jerry",
      "Sydney", "Thaddeus", "Walker", "Judson", "Manuel", "Jake", "Lou",
      "Ulysses", "Johnson", "Miller", "Willie", "Lafayette", "Carlos",
      "Porter", "Bradley", "Clifton", "Emmett", "Tommy", "Abner",
      "Grover", "Ted", "Elbert", "Lew", "Ludwig", "Thompson", "Gustavus",
      "Archie", "Jules", "Gideon", "Walt", "Leander", "Truman", "Waldo",
      "Gabriel", "Montgomery", "Georg", "Anderson", "Rudolf", "Emery",
      "Gardner", "Edmond", "Warner", "Fletcher", "King", "Leland",
      "Simeon", "Eben", "Dana", "Noble", "Abel", "Forrest", "Dean",
      "Milo", "Luke", "Jasper", "Evan", "Valentine", "Brown", "Lynn",
      "Aleksandr", "Wilfred", "Ernie", "Percival", "Merritt", "Tracy",
      "Crawford", "Andy", "Bobby", "Wendell", "Buck", "Johann",
      "Stewart", "Mitchell", "Junius", "Elbridge", "Francisco", "Dexter",
      "Winthrop", "Juan", "Orrin", "Jonas", "Adolphus", "Wayne",
      "Adelbert", "Bertram", "Alanson", "Neil", "Harlan", "Boyd",
      "Hobart", "Adolf", "Alden", "Watson", "Hall", "Dewey", "Justin",
      "Williams", "Philo", "Alpheus", "Adrian", "Johannes", "Maxwell",
      "Bryan", "Rollin", "Henri", "Merrill",
      "Carl", "Stanley", "Christian", "Rudolph", "Emory", "Anson", "Eric",
    ],
    female: [
      "Minnie", "Miriam", "Vera", "Winifred", "Estelle", "Constance",
      "Georgia", "Sophie", "Isabella", "Mae", "Dora", "Helena", "Viola",
      "Lizzie", "Myrtle", "Genevieve", "Christine", "Eunice", "Lois",
      "Kathleen", "Stella", "Antoinette", "Lucille", "Pearl", "Abigail",
      "Anita", "Theresa", "Myra", "Nina", "Daisy", "Kathryn", "Adeline",
      "Effie", "Lucile", "Catharine", "Abby", "Lena", "Emilie", "Janet",
      "Rosa", "Doris", "Beulah", "Olga", "Lee", "Inez", "Claire",
      "Betty", "Nora", "Violet", "Sallie", "Barbara", "Lily", "Carolyn",
      "Jeannette", "Hilda", "Lucretia", "Eugenia", "Victoria", "Etta",
      "Abbie", "Leonora", "Alberta", "Juliet", "Sadie", "Mollie",
      "Lillie", "Helene", "Rosalie", "Isabelle", "Lucia", "Mattie",
      "Hattie", "Nettie", "Fay", "Olivia", "Vivian", "Sally", "Ruby",
      "Elsa", "Leila", "Corinne", "Lilian", "Clare", "Phoebe", "Cecilia",
      "Eloise", "Almira", "Dorothea", "Minerva", "Lavinia", "Jeanne",
      "Elinor", "Cynthia", "Phyllis", "Peggy", "Cordelia", "Lucinda",
      "Delia", "Priscilla", "Madeleine", "Evangeline", "Eugenie",
      "Luella", "Natalie", "Nell", "Clarissa", "Maggie", "Elise",
      "Norma", "Juliette", "Hope", "Annette", "Letitia", "Madeline",
      "Mamie", "Irma", "Susie", "Naomi", "Julie", "Addie", "Mathilde",
      "Celia", "Emeline", "Mina", "Estella", "Elvira", "Della", "Minna",
      "Lulu", "Bess", "Susanna", "Ernestine", "Muriel", "Rhoda",
      "Sophronia", "Paula", "Linda", "Geraldine", "Theodora", "Lottie",
      "Hester", "Kitty", "Judith", "Teresa", "Jeanette", "Juanita",
      "Georgiana", "Sylvia", "Shirley", "Edwina", "Harriette", "Leona",
      "Lucie", "Leah", "Wilhelmina", "Sybil", "Jenny", "Phebe", "Regina",
      "Carlotta", "June", "Roberta", "Angela", "Marcia", "Lola",
      "Margery", "Arabella", "Selma", "Lou", "Angeline", "Frieda",
      "Margarete", "Marietta", "Josie", "Madge", "Rita", "Joanna",
      "Katie", "Carol", "Thelma", "Nan", "Marianne", "Meta", "Lida",
      "Henriette", "Margaretta", "Jessica", "Sue", "Aline", "Cecil",
      "Lila", "Rena", "Winona", "Ina", "Georgina", "Therese", "Aileen",
      "Mayme", "Mariana", "Rowena", "Camille", "Greta", "Adella",
      "Johanna", "Willie", "Lorraine", "Bella", "Angelina", "Allie",
      "Harriett", "Margarita", "Loretta", "Alida", "Rosamond", "Luise",
      "Celeste", "Hallie", "Lula", "Taylor", "Leslie", "Lora", "Bonnie",
      "Ora", "Susannah", "Dixie", "Nannie", "Antonia", "Melissa",
      "Mabelle", "Zoe", "Millicent", "Carmen", "Octavia", "Rosetta",
      "Tracy", "Rosina", "Eileen", "Electa", "Camilla", "Aurelia",
      "Hulda", "Lewis", "Lilla", "Adelia", "Deborah", "George", "Neva",
      "Dolly", "Gray", "Penelope", "Enid", "Verna", "Fern", "Libbie",
      "Fidelia", "Lina", "Billie", "Joy", "Veronica", "Almeda", "Faith",
      "Vida", "Malvina", "Hettie", "Alexandra", "Patty", "Ophelia",
      "Ione", "Lenore", "Berta", "Molly", "Mona", "Janette", "Louella",
      "Lela", "Audrey", "Ivy", "Alden", "Adah", "Wilhelmine", "Willa",
      "Elmina", "Susanne", "Permelia", "Consuelo", "Iva", "Rosalind",
      "Carolina", "Hanna", "Bridget", "Hildegarde", "Stephanie", "Mercy",
      "Bell", "Rosemary", "Mercedes", "Mariah", "Hortense", "Adrienne",
      "Adaline",
      "Julia", "Bernice", "Euphemia",
    ],
  },
  // Born 1900–1969.
  "20th_century": {
    male: [
      "Mark", "Jim", "Bill", "Bob", "Mike", "Tom", "Steve", "Don",
      "Scott", "Alan", "Dave", "Jeff", "Lee", "Andrew", "Dan", "Kevin",
      "Ron", "Ray", "Brian", "Philip", "Ken", "Chris", "Dick", "Tony",
      "Christopher", "Frederick", "Patrick", "Tim", "Martin", "Jay",
      "Jeffrey", "Greg", "Rick", "Keith", "Gene", "Sam", "Gordon",
      "Allen", "Doug", "Chuck", "Ted", "Jonathan", "Edwin", "Barry",
      "Craig", "Jon", "Alexander", "Theodore", "Eddie", "Timothy",
      "Gregory", "Victor", "Russell", "Phil", "Ben", "Randy", "Charlie",
      "Leo", "Dean", "Benjamin", "Vincent", "Matthew", "Joel", "Todd",
      "Pete", "Andy", "Marc", "Allan", "Leon", "Tommy", "Pat", "Jerome",
      "Lewis", "Lloyd", "Hugh", "Karl", "Nicholas", "Maurice", "Alex",
      "Arnold", "Max", "Harvey", "Milton", "Matt", "Danny", "Neil",
      "Nick", "Stuart", "Rob", "Brad", "Art", "Franklin", "Herman",
      "Adam", "Irving", "Sidney", "Jesse", "Alvin", "Lou", "Hal",
      "Oliver", "Guy", "Curtis", "Edgar", "Stan", "Aaron", "Clyde",
      "Phillip", "Lester", "Morris", "Marshall", "Kurt", "Rich", "Kent",
      "Calvin", "Rodney", "Jason", "Sean", "Glen", "Ross", "Oscar",
      "Malcolm", "Jacob", "Claude", "Gilbert", "José", "Edmund", "Bryan",
      "Nathan", "Kenny", "Julius", "Herb", "Ernie", "Marty", "Randall",
      "Wesley", "Wallace", "Hans", "Jan", "Ira", "Clark", "Rod",
      "Nelson", "Perry", "Lynn", "Willard", "Duane", "Buddy", "Roland",
      "Laurence", "Julian", "Cecil", "Will", "Dwight", "Byron", "Neal",
      "Everett", "Luis", "Cliff", "Hank", "Russ", "Bud", "Walt",
      "Ronnie", "Horace", "Murray", "Darrell", "Abraham", "Gerard",
      "Rudy", "Ivan", "Geoffrey", "Juan", "Vince", "Seymour", "Les",
      "Erik", "Brent", "Sheldon", "Ian", "Bert", "Otto", "Mickey",
      "Mitchell", "Mario", "Rex", "Grant", "Wally", "Antonio", "Joshua",
      "Morton", "Robin", "Homer", "Irwin", "Frederic", "Owen", "Stewart",
      "Hubert", "Conrad", "Emil", "Bradley", "Kirk", "Carroll", "Darryl",
      "Bernie", "Vic", "Myron", "Kelly", "Wilbur", "Lance", "Curt",
      "Clayton", "Dana", "Ricky", "Reginald", "Shawn", "Evan", "Manuel",
      "Sonny", "Joey", "Wilson", "Adrian", "Troy", "Burton", "Elliott",
      "Jake", "Marcus", "Elliot", "Derek", "Fritz", "Luther", "Gerry",
      "Isaac", "Brett", "Gil", "Len", "Felix", "Boris", "Norm", "Clay",
      "Nathaniel", "Simon", "Kim", "Austin", "Ned", "Justin", "Jorge",
      "Lowell", "Archie", "Roberto", "Jackie", "Loren", "Forrest",
      "August", "Jeremy", "Mitch", "Harrison", "Ellis", "Angelo", "Noel",
      "Ward", "Jamie", "Barney", "Rafael", "Jean", "Leland", "Emanuel",
      "Spencer", "Benny", "Willis", "Preston", "Lionel", "Chip",
      "Randolph", "Jackson", "Cornelius", "Sid", "Seth", "Gus", "Kyle",
      "Andre", "Van", "Jules", "Tracy", "Freddie", "Chet", "Pedro",
      "Clinton", "Aleksandr", "Butch", "Sherman", "Winston", "Darren",
      "Morgan", "Lincoln", "Carlton", "Mack", "Salvatore", "Emmett",
      "Reed",
      "Carl", "Steven", "Eric", "Stanley", "Terry", "Mel", "Christian",
      "Reggie", "Gregg",
    ],
    female: [
      "Anne", "Ellen", "Laura", "Jennifer", "Deborah", "Julie", "Lynn",
      "Sarah", "Amy", "Katherine", "Christine", "Sally", "Maria", "Sue",
      "Kathryn", "Rebecca", "Jeanne", "Wendy", "Robin", "Michelle",
      "Lee", "Kathy", "Charlotte", "Gail", "Diana", "Jill", "Esther",
      "Kim", "Sylvia", "Beth", "Paula", "Andrea", "Stephanie", "Laurie",
      "Victoria", "Jacqueline", "Sheila", "Anita", "Rachel", "Sara",
      "Debra", "Nina", "Kay", "Denise", "Emily", "Marcia", "Kate", "Pat",
      "Miriam", "Cindy", "Jan", "Claire", "Caroline", "Valerie",
      "Joanne", "Melissa", "Angela", "Roberta", "Cathy", "Gertrude",
      "Lori", "Lucy", "Beatrice", "Kelly", "Maureen", "Debbie", "Tina",
      "Yvonne", "Marian", "Heather", "Eva", "Teresa", "Joy", "Lynne",
      "Audrey", "Constance", "Carole", "Dawn", "Michele", "Claudia",
      "Mae", "Natalie", "Elisabeth", "Betsy", "Carmen", "Annette",
      "Kimberly", "Jessica", "Naomi", "Dana", "Theresa", "Marguerite",
      "Christina", "Vicki", "Lauren", "Jackie", "Tracy", "Monica",
      "Carla", "Liz", "Colleen", "Alexandra", "Vera", "Alison", "Clara",
      "Patty", "Sandy", "Pam", "Heidi", "Molly", "Penny", "Muriel",
      "Adele", "Amanda", "Agnes", "Maggie", "Gina", "Terri", "Joanna",
      "Jenny", "Holly", "Carrie", "Isabel", "Katharine", "Regina",
      "Priscilla", "May", "Olga", "Gretchen", "Allison", "Emma", "Mimi",
      "Georgia", "Melanie", "Marianne", "Alma", "Mabel", "Gwen",
      "Loretta", "Tamara", "Polly", "Iris", "Kristin", "Nora",
      "Madeline", "Nicole", "Shelley", "Ella", "Marsha", "Toni", "Ida",
      "Lydia", "Adrienne", "Helene", "Jeanette", "Katie", "Renee",
      "Elena", "Cecilia", "Estelle", "Jessie", "Melinda", "Camille",
      "Chris", "Gayle", "Alicia", "Veronica", "Wilma", "Tammy", "Hannah",
      "Sherry", "Margo", "Dianne", "Leah", "Hilda", "Vanessa",
      "Madeleine", "Eve", "April", "Patti", "Stella", "Irma", "Meg",
      "Blanche", "Meredith", "Megan", "Fran", "Hope", "Rosalind",
      "Dorothea", "Jeannette", "Erika", "Erica", "Gwendolyn", "Leigh",
      "Sonia", "Margot", "Cornelia", "Eunice", "Lou", "Pearl", "Lynda",
      "Elsie", "Charlene", "Elinor", "Myra", "Kitty", "Jamie", "Bertha",
      "Viola", "Winifred", "Francine", "Clare", "Elise", "Shannon",
      "Mona", "Becky", "Marta", "Susanne", "Stacey", "Kristen", "Ada",
      "Yvette", "Antoinette", "Jody", "Lily", "Ursula", "Rosa", "Olivia",
      "Fay", "Ingrid", "Dee", "Joann", "Penelope", "Eugenia", "Erin",
      "Faith", "Felicia", "Amelia", "Rhonda", "Nan", "Olive", "Stacy",
      "Laurel", "Ramona", "Ernestine", "Rosalie", "Leila", "Celeste",
      "Ana", "Tara", "Lyn", "Teri", "Celia", "Flora", "Billie", "Inez",
      "Helena", "Susie", "Patsy", "Eloise", "Jayne", "Johanna", "Deb",
      "Margie", "Corinne", "Karin", "Marla", "Rae", "Tracey", "Marina",
      "Nell", "Nellie", "Leona", "Daisy", "Lila", "Sheryl", "Phoebe",
      "Nadine", "Dale", "Adelaide", "Lena", "Lenore", "Rhoda",
      "Henrietta", "Dora", "Lucinda", "Sybil", "Brooke", "Bette",
      "Selma", "Jennie", "Kristine", "Crystal", "Bernadette", "Sophie",
      "Alberta", "Mia", "Lorna", "Antonia",
      "Lisa", "Suzanne", "Julia", "Terry", "Bernice", "Faye",
    ],
  },
  // Born 1970–2009.
  "21st_century": {
    male: [
      "Chris", "Jason", "Matt", "Mike", "Brian", "Kevin", "Brandon",
      "Justin", "Josh", "Scott", "Adam", "Mark", "Nick", "Joe", "Paul",
      "Alex", "Kyle", "Jeff", "Tyler", "Sean", "Jordan", "Patrick",
      "Ben", "Jeremy", "Steve", "Dan", "Tim", "Jake", "Marcus", "Peter",
      "Tony", "Stephen", "Greg", "Jon", "Sam", "Travis", "Austin",
      "Chad", "Will", "Bryan", "Todd", "Keith", "Derek", "Zach", "Jay",
      "Tom", "Jesse", "George", "Rob", "Jared", "Brad", "Ian", "Nate",
      "Andy", "Corey", "Danny", "Edward", "Dave", "Shane", "Lee",
      "Craig", "Carlos", "Timothy", "Brett", "Jeffrey", "Max", "Bobby",
      "Erik", "Blake", "Shawn", "Jim", "Frank", "Seth", "Antonio",
      "Taylor", "Andre", "Derrick", "Joel", "Trevor", "Tommy", "Cody",
      "Marc", "Casey", "Jimmy", "Jalen", "Billy", "Troy", "Zachary",
      "Charlie", "Gregory", "Alan", "Bill", "Joey", "Larry", "Kenny",
      "Kenneth", "Chase", "Gary", "Johnny", "Spencer", "Ray", "Colin",
      "Luis", "Allen", "Cory", "Cole", "Devin", "Jamie", "Philip",
      "Curtis", "Doug", "Brent", "Dennis", "Dustin", "Vincent", "Eddie",
      "Rick", "Xavier", "Garrett", "Randy", "Victor", "Ronald", "Willie",
      "Ron", "Phil", "Ricky", "Grant", "Malik", "Phillip", "Louis",
      "Ross", "Bryce", "Brendan", "Wayne", "Maurice", "Rodney", "Darius",
      "Martin", "Jerry", "Jerome", "Trey", "Bradley", "Ken", "Donald",
      "Lawrence", "Lance", "Darren", "Pat", "Mario", "Jermaine",
      "Tanner", "Omar", "Zack", "José", "Raymond", "Tyrone", "Jamal",
      "Wesley", "Russell", "Fred", "Micah", "Pete", "Bob", "Lamar",
      "Walter", "Eugene", "Juan", "Bruce", "Nathaniel", "Rich",
      "Malcolm", "Douglas", "Calvin", "Miles", "Glenn", "Dominic",
      "Kris", "Gabe", "Alec", "Damon", "Roger", "Albert", "Dwayne",
      "Neil", "Earl", "Dean", "Roy", "Shaun", "Mitchell", "Mitch",
      "Clay", "Wes", "Arthur", "Ricardo", "Karl", "Darnell", "Miguel",
      "Kurt", "Ted", "Leon", "Don", "Devon", "Gavin", "Ronnie", "Parker",
      "Gerald", "Darrell", "Chuck", "Barry", "Marvin", "Trent",
      "Emmanuel", "Clint", "Dominique", "Jorge", "Brock", "Alejandro",
      "Byron", "Riley", "Francis", "Graham", "Clayton", "Howard",
      "Rafael", "Tristan", "Brady", "Morgan", "Dante", "Bernard",
      "Terrance", "Marco", "Kelly", "Javier", "Donovan", "Leonard",
      "Antoine", "Diego", "Shaquille", "Tyson", "Simon", "Myles",
      "Darryl", "Lamont", "Carson", "Edwin", "Beau", "Preston", "Melvin",
      "Harrison", "Harry", "Nolan", "Harold", "Damien", "Cooper",
      "Marshall", "Marlon", "Quinn", "Collin", "Dallas", "Julius",
      "Orlando", "Demetrius", "Quincy", "Daryl", "Lorenzo", "Stefan",
      "Rod", "Kendall", "Geoff", "Kirk", "Ivan", "Rashad", "Roberto",
      "Cam", "Dexter", "Zac", "Kelvin", "Courtney", "Randall", "Tre",
      "Toby", "Dwight", "Warren", "Dane", "Ali", "Duane", "Vince",
      "Damian", "Kent", "Geoffrey", "Amir", "Jaylen", "Frederick",
      "Manuel", "Leo", "Bryant", "Roderick", "Fernando", "Jamar",
      "Maxwell",
      "Eric", "Steven", "Christian", "Drew", "Isaiah", "Reggie", "Carl",
      "Terry", "Terrence", "Terrell", "Cedric",
    ],
    female: [
      "Jessica", "Nicole", "Lauren", "Michelle", "Rachel", "Ashley",
      "Amanda", "Amy", "Marie", "Rebecca", "Stephanie", "Megan",
      "Danielle", "Erin", "Melissa", "Katie", "Laura", "Heather",
      "Kelly", "Alexandra", "Kate", "Brittany", "Ann", "Christina",
      "Taylor", "Katherine", "Sara", "Julie", "Angela", "Tiffany",
      "Anne", "Brooke", "Andrea", "Amber", "Courtney", "Kimberly",
      "Christine", "Vanessa", "Shannon", "Caroline", "Kristen", "Molly",
      "Jamie", "Erica", "Catherine", "Lynn", "Rose", "Chelsea",
      "Lindsay", "Jenna", "Morgan", "Sydney", "Kristin", "Jill", "Karen",
      "Alyssa", "Alison", "Kim", "Jenny", "Tara", "Jasmine", "Erika",
      "Beth", "Paige", "Jordan", "Monica", "Kayla", "Kathryn", "Jane",
      "Maggie", "Caitlin", "Lindsey", "Alicia", "Dana", "Nikki", "Annie",
      "Carrie", "Holly", "Whitney", "Crystal", "Liz", "Melanie",
      "Kathleen", "Nina", "Kelsey", "Haley", "Heidi", "Brianna",
      "Natasha", "Alex", "Joy", "Renee", "Ellen", "Abby", "Wendy",
      "Leslie", "Gina", "Jacqueline", "April", "Diana", "Lee", "Alice",
      "Maya", "Veronica", "Gabrielle", "Jackie", "Jillian", "Kristina",
      "Tina", "Sophie", "Michele", "Monique", "Dawn", "Jen", "Meredith",
      "Ana", "Eva", "Meghan", "Cindy", "Bianca", "Valerie", "Robin",
      "Carmen", "Jade", "Sandra", "Sabrina", "Bridget", "Tracy", "Leigh",
      "Nancy", "Deborah", "Katrina", "Camille", "Elena", "Naomi",
      "Denise", "Tamara", "Stacy", "Sharon", "Jean", "Lori", "Stacey",
      "Natalia", "Kara", "Madeline", "Joanna", "Cara", "Colleen",
      "Carolyn", "Hayley", "Lydia", "Angel", "Allie", "Kirsten", "Ali",
      "Carly", "Kylie", "Casey", "Becky", "Sierra", "Nadia", "Claudia",
      "Louise", "Carol", "Ruth", "Summer", "Pamela", "Marisa", "Kaitlyn",
      "Diane", "Mandy", "Adrienne", "Cassandra", "Hope", "Paula",
      "Dominique", "Rachael", "Bethany", "Carla", "Elise", "Adriana",
      "Michaela", "Jessie", "Elisabeth", "Jaime", "Ariel", "Shelby",
      "Frances", "Lara", "Lexi", "Mariah", "Brandi", "Mackenzie",
      "Kendra", "Nichole", "Helen", "Krista", "Teresa", "Isabel",
      "Kristi", "Elaine", "Yvonne", "Cynthia", "Francesca", "Bonnie",
      "Martha", "Angie", "Ruby", "Gabriela", "Tessa", "Kendall", "Sam",
      "Hillary", "Cristina", "Candace", "Mercedes", "Cassidy", "Autumn",
      "Cheryl", "Candice", "Tammy", "Miranda", "Maddie", "Hilary",
      "Theresa", "Esther", "Janet", "Aimee", "Simone", "Christy",
      "Jaclyn", "Melinda", "Kennedy", "Katy", "Felicia", "Raquel",
      "Alana", "Robyn", "Mallory", "Clare", "Deanna", "Kelli", "Maureen",
      "Ally", "Janelle", "Virginia", "Irene", "Vivian", "Alexandria",
      "Bailey", "Serena", "Kristine", "Rebekah", "Laurel", "Faith",
      "Kat", "Priscilla", "Destiny", "Desiree", "Georgia", "Brenda",
      "Briana", "Lola", "Lynne", "Isabelle", "Eliza", "Kelley", "Sonia",
      "Justine", "Jenn", "Kiara", "Lacey", "Sue", "Tia", "Krystal",
      "Nia", "Kaitlin", "Daniela", "Madeleine", "Jana", "Tricia",
      "Eileen", "Daisy", "Anastasia", "Miriam", "Angelina", "Yvette",
      "Lana", "Cassie", "Eleanor", "Tess", "Elle", "Mara", "Corinne",
      "Juliana", "Debbie", "Marina", "Liza", "Kathy", "Anita",
      "Lisa", "Julia", "Marissa", "Suzanne", "Sasha", "Brittney", "Noelle",
      "Tori", "Kerry",
    ],
  },
};

/**
 * American surnames, counted on the same records: the 320 most frequent
 * family-name objects of the 1800–2010 cohort that the import did not
 * already carry, which takes the American pool from 100 words to 420. The
 * import's hundred are the US census top hundred, so the count adds the
 * second rank of frequency rather than more of the same — Cohen, Crawford,
 * Fitzgerald, Larson, McCoy, Patterson, Reynolds.
 *
 * Shared by both modern cells, as the Canadian pool is: a surname does not
 * turn over between two adjacent cohorts the way a given name does.
 */
export const unitedStatesSurnames: string[] = [
  "Cohen", "Alexander", "Gordon", "Stone", "Hamilton", "Ford", "Kennedy",
  "Coleman", "Marshall", "Jordan", "Stevens", "Graham", "Murray",
  "Harrison", "Porter", "Crawford", "Rose", "Ryan", "Freeman", "Cole",
  "Shaw", "Reynolds", "Mason", "Andrews", "Patterson", "Hayes",
  "Wallace", "Holmes", "Palmer", "Hart", "West", "Wells", "Armstrong",
  "O'Brien", "Hunter", "Burns", "Gibson", "Black", "Gardner", "Greene",
  "Grant", "Rice", "McDonald", "Ellis", "Washington", "Burke", "Bradley",
  "Wolf", "Griffin", "Jacobs", "Curtis", "Meyer", "Hoffman", "Warren",
  "Tucker", "Knight", "Carpenter", "Robertson", "Lane", "Henry",
  "Richards", "Fuller", "Lawrence", "Woods", "Spencer", "Wheeler",
  "Schwartz", "Bryant", "Day", "Dunn", "Mills", "Baldwin", "Walsh",
  "Gilbert", "Simpson", "Berry", "Clarke", "Dixon", "Carroll", "Boyd",
  "Morrison", "Carr", "Johnston", "Wagner", "Hansen", "Arnold", "Austin",
  "Pierce", "Nichols", "Montgomery", "Harper", "Peters", "Ferguson",
  "Cunningham", "Davidson", "Elliott", "Webb", "Newman", "Perkins",
  "Kelley", "Duncan", "Chapman", "Douglas", "Mann", "Lynch", "Pratt",
  "McCarthy", "Chase", "Snyder", "Reid", "Bishop", "Holland", "Hawkins",
  "Barrett", "Schmidt", "Matthews", "Sherman", "Carlson", "Hopkins",
  "Bates", "Owens", "Steele", "Schneider", "Weber", "Stephens", "Dean",
  "Harvey", "Page", "Friedman", "Riley", "Caldwell", "Becker", "Payne",
  "Hudson", "Abbott", "O'Connor", "Willis", "Banks", "Beck", "Norton",
  "Hicks", "Franklin", "Little", "Leonard", "Katz", "Quinn", "George",
  "Hale", "Ray", "May", "Benson", "Jensen", "Robbins", "Warner",
  "Oliver", "Burton", "Jennings", "Fletcher", "Blair", "Fitzgerald",
  "Garrett", "Watkins", "Tyler", "French", "Larson", "Hanson", "McCoy",
  "Barnett", "Hubbard", "Hammond", "Keller", "Weaver", "Chandler",
  "Fischer", "Blake", "Fowler", "Powers", "Morton", "Graves", "Levy",
  "Potter", "Weiss", "McLaughlin", "Berger", "Higgins", "Barber",
  "Bartlett", "Simon", "Williamson", "Parsons", "Welch", "Shapiro",
  "Barry", "Craig", "Stanley", "Pearson", "McCormick", "Gould",
  "Goodman", "Townsend", "Kaplan", "Ball", "Howe", "Stevenson",
  "Webster", "Mack", "Dawson", "Morse", "Bush", "Frank", "Bowman",
  "Holt", "Howell", "Gross", "Briggs", "Cobb", "Crane", "O'Neill",
  "Gallagher", "Barker", "Kramer", "Harrington", "Gregory", "Goldberg",
  "Manning", "Mayer", "Field", "Hardy", "Newton", "Sims", "Fleming",
  "Miles", "Moss", "Lyons", "Carey", "Roth", "Cross", "Stern", "Cameron",
  "Lawson", "Wade", "Brady", "Flynn", "Watts", "Lloyd", "Paul",
  "Whitney", "Lucas", "Doyle", "Maxwell", "Stein", "Cannon", "Moran",
  "Nash", "Thornton", "Rosen", "Bernstein", "Goldstein", "Curry", "Gill",
  "Rosenberg", "Todd", "Chambers", "Horton", "Phelps", "Bacon", "Rowe",
  "Love", "Norris", "Walton", "García", "Cooke", "Cummings", "Schultz",
  "Haynes", "Sutton", "Terry", "Frazier", "Eaton", "Lowe", "Wolfe",
  "Savage", "Rhodes", "Goodwin", "Brewer", "Barton", "Bowen", "Marsh",
  "Randall", "Drake", "Kane", "Merrill", "Anthony", "Chen", "Brennan",
  "Adler", "Peck", "Dennis", "Lang", "Snow", "Bryan", "Saunders",
  "Buchanan", "Kerr", "Buck", "Kent", "McBride", "Sweeney", "Lambert",
  "Bruce", "Zimmerman", "Ramsey", "Lamb", "Griffith", "Crosby", "Reeves",
  "Hodges", "Browne", "Gibbs", "Conley",
];

/**
 * The same for the 19th-century cell, counted on the 1800–1900 cohort alone.
 * 220 words on top of the 150 the counted cell shipped with. A modern pool
 * would put Nguyen and Rodriguez on an 1840s farmer; this one is the
 * frequency of the century itself — Thayer, Merrill, Phelps, Parsons.
 */
export const unitedStatesSurnames19thCentury: string[] = [
  "Hubbard", "Freeman", "Lane", "Ryan", "West", "Austin", "Field",
  "Parsons", "Townsend", "Tucker", "Thayer", "Lawrence", "Phelps",
  "Kelley", "Hoffman", "Powell", "Sherman", "Webb", "Morton", "Merrill",
  "Bishop", "Davidson", "Walsh", "Black", "Carr", "Peters", "McDonald",
  "Elliott", "Woods", "Hammond", "Berry", "Cobb", "Simpson", "Dunn",
  "Duncan", "Dodge", "Crane", "Coleman", "Gould", "Rose", "Ferguson",
  "Briggs", "Myers", "Eaton", "Henry", "Huntington", "McCormick", "Hoyt",
  "Cooke", "Meyer", "Kimball", "Emerson", "Caldwell", "Barry", "Tyler",
  "Page", "Woodward", "Steele", "Kellogg", "Griffin", "Dixon", "Graves",
  "Fletcher", "Fitzgerald", "Webster", "Dean", "Lindauer", "Boyd",
  "Peck", "Cunningham", "Crosby", "Ball", "Buck", "Dyer", "Barker",
  "Mann", "Blake", "Leonard", "Powers", "Chandler", "Douglas", "Fowler",
  "Bryan", "Bruce", "Hyde", "Ames", "Jacobs", "Snyder", "Stephens",
  "Post", "Blair", "Babcock", "Reid", "Barrett", "Higgins", "Little",
  "Carroll", "Lynch", "Harvey", "Bryant", "Wagner", "Welch", "Harding",
  "Raymond", "Craig", "O'Neill", "Barber", "Lincoln", "Stevenson",
  "Gates", "Booth", "Howell", "McCarthy", "Aldrich", "Swift", "Newton",
  "Stearns", "Bigelow", "O'Connor", "May", "Watkins", "Montgomery",
  "Woodruff", "Dickinson", "Williamson", "Snow", "Ray", "Davenport",
  "Gill", "Matthews", "Loomis", "Wilcox", "Bowen", "Cummings", "Holland",
  "Schmidt", "Cheney", "Hatch", "Gleason", "Gregory", "McLean",
  "Seymour", "Cross", "Browne", "Knapp", "Sanders", "Avery", "Manning",
  "Harper", "Peabody", "Hull", "Savage", "Owen", "Stanley",
  "Chamberlain", "Skinner", "Sargent", "Marsh", "Beach", "Bliss", "Nash",
  "Benson", "Forbes", "Buchanan", "Haskell", "Becker", "Stuart",
  "Pearson", "Weaver", "Sheldon", "Bush", "Bowman", "Knox", "Cannon",
  "Payne", "Lord", "Franklin", "Hanson", "Barton", "Ewing", "Robbins",
  "Roosevelt", "Thomson", "Washburn", "Baird", "Goodwin", "Dawson",
  "Preston", "Willis", "Brady", "Kerr", "Oliver", "Foote", "Baxter",
  "Todd", "Hansen", "Goodrich", "Noble", "Winslow", "Lloyd", "Coolidge",
  "Coffin", "Jennings", "Frost", "Sprague", "Noyes", "Lyman", "Quinn",
  "Mayer", "Osborn", "Garrett", "Cohen", "Hayden", "Wade", "Shepard",
  "Keith", "Hutchinson", "Terry", "McLaughlin", "Lowe",
];
