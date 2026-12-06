import type { Gender } from "../types";

/**
 * Serbia and Albania in the two modern cells, counted off Wikidata (CC0).
 *
 * The region's other countries take these cells from the CC0 popularity
 * import and from hand-written period lists, and neither covered these two:
 * the import was extracted for eleven countries and these were not among
 * them, and the 20th-century cell was written by hand country by country.
 *
 * Counting given names off notable people is the method this file's README
 * rejects in general and accepts for recent cohorts, because a birth-year
 * cohort removes the skew by era that breaks it, and in a recent cohort the
 * people counted are footballers and singers rather than officials and
 * monks — their names are the ordinary names of their countries. The Middle
 * East closed both of its modern cells this way. The eye check is the same
 * one that settled it there:
 *
 *   Serbia, born 1900-1970:  Zoran, Dragan, Milan, Dušan, Slobodan, Goran
 *   Serbia, born 1975-2010:  Marko, Nikola, Nemanja, Stefan, Luka, Uroš
 *   Albania, born 1900-1970: Agim, Arben, Fatmir, Skënder, Gëzim, Ylli
 *   Albania, born 1975-2010: Ervin, Erjon, Alban, Klodian, Arlind, Ardit
 *
 * Those are the lists the national statistics print, and the Albanian pair
 * carries the shift the country actually went through — the ideological
 * coinages of the Hoxha years (Gëzim "joy", Ylli "star", Drita "light",
 * Shpresa "hope") giving way to the European names of the 1990s.
 *
 * Why the count is used for Albania's 21st-century cell as well as its 20th,
 * when every other country in the region takes that cell from the import
 * alone: the import holds ten Albanian names per sex, all of them 2019
 * newborns, and they are Noel, Joel, Luis and Amelia. That is a true record
 * of what Albanians name babies now, and it is no use at all to someone who
 * asks the generator for an Albanian. The count supplies the adults. The
 * import is kept alongside it rather than replaced, for the same reason the
 * Tajik cell keeps its Soviet surnames: the 21st-century cell is everyone
 * alive now, and the newborns are in it too.
 */
export const balkanModernNames: Record<
  "20th_century" | "21st_century",
  Record<Exclude<Gender, "neutral">, Record<string, string[]>>
> = {
  "20th_century": {
  male: {
    RS: [
      "Zoran", "Dragan", "Milan", "Dušan", "Aleksandar", "Slobodan",
      "Goran", "Vladimir", "Miodrag", "Dejan", "Miroslav", "Ivan",
      "Predrag", "Petar", "Nikola", "Branko", "Nebojša", "Đorđe", "Milorad",
      "Jovan", "Branislav", "Miloš", "Nenad", "Stevan", "Božidar", "Marko",
      "Srđan", "Saša", "Vojislav", "Mirko", "Željko", "Radomir", "Vladan",
      "Tomislav", "Mladen", "Žarko", "Igor", "Slavko", "Ljubiša",
      "Dragoljub", "Milenko", "Zdravko", "Rade", "Borislav", "Milovan",
      "Bogdan", "Boris", "Duško", "Bojan", "Rajko", "Velimir", "Radoslav",
      "Dragoslav", "Ferenc", "Radovan", "Ratko", "Pavle", "Ilija",
      "Dragutin", "Svetozar",
      "Ljubomir",
    ],
    AL: [
      "Agim", "Arben", "Fatmir", "Skënder", "Ali", "Fatos", "Vasil",
      "Alfred", "Gëzim", "Edmond", "Ylli", "Bujar", "Dhimitër", "Luan",
      "Petrit", "Muhamet", "Spiro", "Artan", "Petro", "Robert", "Kujtim",
      "Pirro", "Artur", "Qemal", "Nexhat", "Rexhep", "Enver", "Shyqyri",
      "Arjan", "Genc", "Bashkim", "Bajram", "Gjergj", "Ilir", "Besnik",
      "Naim", "Haxhi", "Mark", "Abdullah", "Vladimir", "Dashnor", "Anton",
      "Andrea", "Adrian", "Shpëtim", "Adem", "Avni", "Ardian", "Teodor",
      "Gazmend", "Kastriot", "Hasan", "Azem", "Hysni", "Sokol", "Tonin",
      "Pjetër", "Ahmet", "Ramiz", "Ferdinand",
      "Sulejman",
    ],
  },
  female: {
    RS: [
      "Gordana", "Ljiljana", "Jelena", "Mirjana", "Vesna", "Olga",
      "Biljana", "Branka", "Vera", "Maja", "Svetlana", "Mira", "Radmila",
      "Marija", "Ivana", "Marina", "Olivera", "Nada", "Milena", "Zorica",
      "Ana", "Jasmina", "Milica", "Aleksandra", "Suzana", "Sonja",
      "Ljubica", "Danica", "Katarina", "Slavica", "Jasna", "Lidija",
      "Tamara", "Dubravka", "Dobrila", "Tatjana", "Sanja", "Dragana",
      "Tanja", "Milka",
      "Snežana", "Nataša",
    ],
    AL: [
      "Anila", "Valentina", "Elvira", "Vera", "Drita", "Marie", "Shpresa",
      "Pavlina", "Lindita", "Luljeta", "Enkelejda", "Mirela", "Antoneta",
      "Liljana", "Aida", "Diana", "Irma", "Margarita", "Arta", "Mimoza",
      "Eglantina", "Suzana", "Edi", "Liza", "Jolanda", "Zamira", "Anita",
      "Adriana", "Merita", "Violeta", "Kristina", "Tefta", "Albina",
      "Adelina", "Mira", "Liri", "Brunilda", "Valbona", "Vjollca", "Laura",
      "Afërdita", "Fitnete", "Teuta",
    ],
  },
  },
  "21st_century": {
  male: {
    RS: [
      "Marko", "Nikola", "Aleksandar", "Miloš", "Milan", "Nemanja",
      "Stefan", "Ivan", "Vladimir", "Dušan", "Đorđe", "Filip", "Nenad",
      "Bojan", "Dejan", "Igor", "Luka", "Saša", "Goran", "Uroš", "Petar",
      "Dragan", "Lazar", "Zoran", "Darko", "Predrag", "Jovan", "Srđan",
      "Aleksa", "Ognjen", "Slobodan", "Miroslav", "Boris", "Strahinja",
      "Branko", "Branislav", "Andrija", "Danilo", "Veljko", "Mladen",
      "Nebojša", "Vuk", "Bogdan", "Pavle", "Stevan", "Miljan", "Mirko",
      "Vladan", "Vukašin", "Viktor", "Miodrag", "Matija", "Ilija", "Vanja",
      "David", "Andrej", "Danijel", "Željko", "Mykhailo", "Damir",
    ],
    AL: [
      "Ervin", "Erjon", "Alban", "Jurgen", "Daniel", "Klodian", "Julian",
      "Mario", "Elvis", "Andi", "Arlind", "Bruno", "Armando", "Florian",
      "Erald", "Albi", "Kristi", "Denis", "Ermal", "Ardit", "Elton", "Aldo",
      "Altin", "Arbër", "Albert", "Bekim", "Dorian", "Adrian", "Arjan",
      "Sokol", "Taulant", "Edmond", "Endri", "Donald", "Alfred", "Drilon",
      "Fabio", "Mërgim", "Kristian", "Besmir", "Saimir", "Erion", "Amir",
      "Rigels", "Emiljano", "Fatmir", "Marsel", "Ermir", "Artan", "Redi",
      "Fatjon", "Enea", "Arsen", "Ergys", "Alessio", "Klevis", "Renato",
      "Samir", "Elis", "Kushtrim",
    ],
  },
  female: {
    RS: [
      "Ana", "Jelena", "Ivana", "Marija", "Jovana", "Milica", "Tamara",
      "Aleksandra", "Maja", "Katarina", "Bojana", "Sanja", "Sara", "Nina",
      "Teodora", "Tijana", "Kristina", "Marina", "Milena", "Mina", "Anja",
      "Sonja", "Iva", "Tanja", "Dragana", "Nevena", "Jana", "Biljana",
      "Ksenija", "Andrea", "Irena", "Mirjana", "Tatjana", "Danica",
      "Yelena", "Sandra", "Anđela", "Alexandra", "Isidora", "Dunja",
      "Nataša", "Snežana",
    ],
    AL: [
      "Sara", "Rovena", "Klea", "Dea", "Matilda", "Elisa", "Aurora", "Alma",
      "Alketa", "Anxhela", "Elsa", "Besa", "Greta", "Ornela", "Iris",
      "Adela", "Albana", "Joana", "Olta", "Kristina", "Edona", "Nora",
      "Diana", "Adelina", "Venera", "Arta", "Suela", "Natalia", "Viola",
      "Angela", "Arbana", "Merita", "Lea", "Majlinda", "Lori", "Rudina",
      "Izabel", "Anisa", "Lindita", "Paola",
      "Egla", "Lisa",
    ],
  },
  },
};
