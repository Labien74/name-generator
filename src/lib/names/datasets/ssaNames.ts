// US given names from the Social Security Administration popular-name
// tabulations (https://www.ssa.gov/oact/babynames/decades/).
//
// Licence: none needed. These are tabulations prepared by SSA employees as
// part of their official duties, so they are a work of the United States
// Government and not subject to copyright in the US under 17 U.S.C. § 105.
// A frequency ranking is also a set of facts rather than creative expression.
//
// Why these are here: the CC0 popular-names-by-country dataset gave the USA
// only twenty names per gender, the thinnest cell in the whole set. SSA
// publishes the same thing per decade, which also lets the 20th-century cell
// use the decades it actually covers instead of a hand-picked impression of
// them.

/** Top names of the 2010s, in rank order. */
export const ssaMale2010s: string[] = [
  "Noah", "Liam", "Jacob", "William", "Mason", "Ethan", "Michael",
  "Alexander", "James", "Elijah", "Benjamin", "Daniel", "Aiden", "Logan",
  "Jayden", "Matthew", "Lucas", "David", "Jackson", "Joseph", "Anthony",
  "Samuel", "Joshua", "Gabriel", "Andrew", "John", "Christopher", "Oliver",
  "Dylan", "Carter", "Isaac", "Luke", "Henry", "Owen", "Ryan", "Nathan",
  "Wyatt", "Caleb", "Sebastian", "Jack", "Christian", "Jonathan", "Julian",
  "Landon", "Levi", "Isaiah", "Hunter", "Aaron", "Thomas", "Charles", "Eli",
  "Jaxon", "Connor", "Jeremiah", "Nicholas", "Grayson", "Cameron",
  "Brayden", "Adrian", "Evan",
];

export const ssaFemale2010s: string[] = [
  "Emma", "Olivia", "Sophia", "Isabella", "Ava", "Mia", "Abigail", "Emily",
  "Charlotte", "Madison", "Elizabeth", "Amelia", "Evelyn", "Ella", "Chloe",
  "Harper", "Avery", "Sofia", "Grace", "Addison", "Victoria", "Lily",
  "Natalie", "Aubrey", "Zoey", "Lillian", "Hannah", "Layla", "Brooklyn",
  "Scarlett", "Zoe", "Camila", "Samantha", "Riley", "Leah", "Aria",
  "Savannah", "Audrey", "Anna", "Allison", "Gabriella", "Hailey", "Claire",
  "Penelope", "Aaliyah", "Sarah", "Nevaeh", "Kaylee", "Stella", "Mila",
  "Nora", "Ellie", "Bella", "Lucy", "Alexa", "Arianna", "Violet", "Ariana",
  "Genesis", "Alexis",
];

/**
 * Top names of the 1920s and the 1940s, merged and de-duplicated. Two decades
 * rather than one so the cell spans the century it claims to rather than
 * sounding like a single cohort.
 */
export const ssaMale20thCentury: string[] = [
  // 1920s
  "Robert", "John", "James", "William", "Charles", "George", "Joseph",
  "Richard", "Edward", "Donald", "Thomas", "Frank", "Harold", "Paul",
  "Raymond", "Walter", "Jack", "Henry", "Kenneth", "Arthur", "Albert",
  "David", "Harry", "Eugene", "Ralph", "Howard", "Carl", "Willie", "Louis",
  "Clarence", "Earl", "Roy", "Fred", "Joe", "Francis", "Lawrence",
  "Herbert", "Leonard", "Ernest", "Alfred", "Anthony", "Stanley", "Norman",
  "Gerald", "Daniel", "Samuel", "Bernard", "Billy", "Melvin", "Marvin",
  // added by the 1940s
  "Michael", "Ronald", "Larry", "Gary", "Jerry", "Dennis", "Roger",
  "Stephen", "Steven", "Douglas", "Terry", "Wayne", "Bruce", "Peter",
  "Jimmy", "Bobby", "Johnny",
];

export const ssaFemale20thCentury: string[] = [
  // 1920s
  "Mary", "Dorothy", "Helen", "Betty", "Margaret", "Ruth", "Virginia",
  "Doris", "Mildred", "Frances", "Elizabeth", "Evelyn", "Anna", "Marie",
  "Alice", "Jean", "Shirley", "Barbara", "Irene", "Marjorie", "Florence",
  "Lois", "Martha", "Rose", "Lillian", "Louise", "Catherine", "Ruby",
  "Eleanor", "Patricia", "Gladys", "Annie", "Josephine", "Thelma", "Edna",
  "Norma", "Pauline", "Lucille", "Edith", "Gloria", "Ethel", "Phyllis",
  "Grace", "Hazel", "June", "Bernice", "Marion", "Dolores", "Rita",
  "Lorraine",
  // added by the 1940s
  "Linda", "Carol", "Sandra", "Nancy", "Sharon", "Judith", "Susan",
  "Carolyn", "Judy", "Karen", "Donna", "Kathleen", "Joyce", "Janet",
  "Diane", "Janice", "Joan", "Brenda", "Marilyn", "Beverly", "Bonnie",
  "Ann", "Pamela", "Jane", "Peggy", "Cheryl", "Elaine", "Cynthia",
  "Connie",
];
