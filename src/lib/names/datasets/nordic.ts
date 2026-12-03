/**
 * Northern Europe: which countries belong to it, and the Swedish data the
 * CC0 import never had.
 *
 * The import files group Denmark, Finland, Iceland and Norway under western
 * Europe, because the source does. The files stay as imported — they are a
 * record of the source — and the countries are moved at load time instead.
 *
 * Sweden is missing from the import altogether, names and surnames both. The
 * lists below follow Statistics Sweden (SCB) name statistics: the most common
 * names given to newborns in the 2010s, and the most common surnames of the
 * population. Name frequencies are facts, not a creative work.
 *
 * Typed by hand from the published rankings, not machine-imported like the
 * rest of the modern data. Every name is a real, common Swedish name; the
 * exact order and the edges of the top hundred were not checked against
 * scb.se and should be before anyone relies on them as a ranking.
 *
 * The surname list is taken as published, including Ali, Mohamed, Ahmed and
 * Hassan, which are in the Swedish top hundred. That is what a Swede called
 * up at random today is named, and the generator's modern cells model the
 * present, not a heritage postcard.
 */

export const NORDIC_COUNTRIES = ["DK", "FI", "IS", "NO", "SE"] as const;

export const isNordic = (country: string): boolean =>
  (NORDIC_COUNTRIES as readonly string[]).includes(country);

export const swedishMale2010s = [
  "William", "Lucas", "Liam", "Elias", "Hugo", "Oliver", "Noah", "Adam",
  "Alexander", "Oscar", "Leo", "Vincent", "Ludvig", "Axel", "Theo", "Nils",
  "Olle", "Charlie", "Isak", "Alfred", "Melvin", "Arvid", "Viggo", "Elton",
];

export const swedishFemale2010s = [
  "Alice", "Maja", "Elsa", "Astrid", "Wilma", "Freja", "Olivia", "Selma",
  "Alma", "Ella", "Ebba", "Saga", "Vera", "Agnes", "Signe", "Stella",
  "Clara", "Ellie", "Alva", "Elvira", "Molly", "Ines", "Juni", "Lilly",
];

export const swedishSurnames = [
  "Andersson", "Johansson", "Karlsson", "Nilsson", "Eriksson", "Larsson",
  "Olsson", "Persson", "Svensson", "Gustafsson", "Pettersson", "Jonsson",
  "Jansson", "Hansson", "Bengtsson", "Jönsson", "Lindberg", "Jakobsson",
  "Magnusson", "Lindström", "Olofsson", "Lindqvist", "Lindgren", "Berg",
  "Axelsson", "Bergström", "Lundberg", "Lind", "Lundgren", "Lundqvist",
  "Mattsson", "Berglund", "Fredriksson", "Sandberg", "Henriksson",
  "Forsberg", "Sjöberg", "Wallin", "Ali", "Engström", "Mohamed", "Eklund",
  "Danielsson", "Lundin", "Håkansson", "Björk", "Bergman", "Gunnarsson",
  "Holm", "Wikström", "Samuelsson", "Isaksson", "Fransson", "Bergqvist",
  "Nyström", "Holmberg", "Arvidsson", "Löfgren", "Söderberg", "Nyberg",
  "Blomqvist", "Claesson", "Nordström", "Mårtensson", "Lundström", "Ahmed",
  "Viklund", "Björklund", "Eliasson", "Pålsson", "Hassan", "Berggren",
  "Sandström", "Lund", "Nordin", "Ström", "Åberg", "Hermansson", "Ekström",
  "Falk", "Holmgren", "Dahlberg", "Hellström", "Hedlund", "Sundberg",
  "Sjögren", "Ek", "Blom", "Abrahamsson", "Martinsson", "Öberg",
];
