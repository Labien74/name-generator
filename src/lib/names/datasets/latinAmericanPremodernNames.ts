import type { Gender, ToponymicByname } from "../types";

/**
 * Latin America before 1800: the two bands the region did not have.
 *
 * Four of the region's seven cells were empty and two of them stay empty,
 * which is a measurement and not a gap in effort. The anchor — citizenship
 * (P27) or the modern country of the place of birth (P19/P17) — finds 23
 * records for Mexico and 4 for Peru before 1300, against 104 and 38 in
 * 1300-1550 and 796 and 602 in 1550-1800.
 *
 * THE EARLY BAND IS TAKEN HERE ALTHOUGH NORTH AMERICA'S IS NOT, and the
 * reason is specific: the Aztec and Inca nobility were written down by the
 * Spanish. Moctezuma, Cuauhtemoc, Nezahualcoyotl, Atahualpa and Huascar are
 * documented people with documented names, where the Mississippian and
 * Anasazi centuries are not documented at all.
 *
 * CULTURES ARE POLITIES, NEVER MODERN COUNTRIES. Neither Mexico nor Peru
 * existed in 1500, so a name tagged `MX` would state something false about
 * the fund it belongs to. The same shape as `byzantium` inside eastern Europe
 * and `khanates`/`steppe` inside the Central Asian band.
 */

/**
 * The Nahua and Quechua name stocks of 1300-1550.
 *
 * THESE ARE ATTESTED INDIVIDUALS AND NOT A GENERATED FUND, and the difference
 * matters enough to be written here rather than only in the README. Read it
 * literally: every name below was carried, so far as the record goes, by ONE
 * person. Moctezuma, Nezahualcoyotl, Atahualpa and Mama Ocllo are those
 * people. The generator hands them back in new combinations, which is worth
 * knowing before the name reaches a table.
 *
 * Hand-written from historiography, and the count is what says it had to be.
 * The band's own cohort returns 26 distinct given-name objects for Mexico and
 * 10 for Peru, and almost all of them are Spanish — Juan on 11 records,
 * Francisco on 5, then Alonso, Antonio, Diego, Pedro, Cristóbal, Martín. The
 * Nahuatl and Quechua names are not missing from Wikidata; they are recorded
 * as something else. Moctezuma arrives as a FAMILY-NAME object (P734, two
 * people), Cusi and Huallpa likewise, and everything else sits inside the
 * label where no count can reach it. So the count here is the floor and not
 * the fund, exactly as it was for the Algonquian and Iroquoian lists of
 * v0.17.0.
 *
 * Romanised, because the whole fund of this project is Latin-alphabet — see
 * latinOnly.test.ts. Nahuatl and Quechua have no other written tradition to
 * depart from here: these are the Spanish-era spellings the sources use.
 *
 * THE PUREPECHA ARE NOT IN `aztec`, although the count returns one. Tarascan
 * is not a Nahuan language and Tzintzuntzan was never in the Triple Alliance;
 * filing Tangaxoan under the Nahua would repeat the mistake that putting
 * Sacagawea among the Algonquians would have been. A culture is not made for
 * two people.
 */
export const latinAmericanPreColumbianNames: Record<
  Exclude<Gender, "neutral">,
  Record<string, string[]>
> = {
  male: {
    aztec: [
      // The tlatoque of Tenochtitlan, in order, from the founding of the
      // dynasty to the fall of the city.
      "Acamapichtli", "Huitzilihuitl", "Chimalpopoca", "Itzcoatl",
      "Motecuhzoma", "Axayacatl", "Tizoc", "Ahuitzotl", "Cuitlahuac",
      "Cuauhtemoc",
      // Texcoco, the second city of the Alliance, and its line of
      // poet-rulers.
      "Quinatzin", "Techotlalatzin", "Ixtlilxochitl", "Nezahualcoyotl",
      "Nezahualpilli", "Cacamatzin", "Coanacochtzin",
      // Tlacopan, the third, and Tlatelolco, the twin city on the same island.
      "Totoquihuaztli", "Tetlepanquetzal", "Cuacuauhpitzahuac", "Tlacateotl",
      "Quauhtlatoa", "Moquihuix", "Itzcuauhtzin",
      // Azcapotzalco, the Tepanec power the Alliance was formed to break.
      "Tezozomoc", "Maxtla",
      // The cihuacoatl — the office beside the speaker — and the war captains
      // the chronicles name.
      "Tlacaelel", "Tlilpotonqui", "Tlacotzin", "Temilotzin", "Tzilacatzin",
      "Ecatzin", "Tlacahuepan", "Petlauhtzin",
      // The poets of the song collections, who are rulers of smaller altepetl
      // as often as not.
      "Tlaltecatzin", "Aquiauhtzin", "Tecayehuatzin", "Xayacamachan",
      "Cuacuauhtzin", "Ayocuan",
      // Tlaxcala and Huexotzinco, which never joined the Alliance and allied
      // with Cortés instead, and Chalco, which held out for a century.
      "Xicotencatl", "Maxixcatzin", "Citlalpopoca", "Temiloteuctli",
      "Tlahuicole", "Toteoci", "Cuateotl", "Xihuitltemoc",
      // The Nahua lords and chroniclers of the first colonial generation, who
      // were born inside this band and wrote its history down.
      "Motelchiuh", "Xochiquentzin", "Huanitzin", "Tehuetzquiti",
      "Chimalpahin",
    ],
    inca: [
      // The Sapa Incas, from the founder of the Cusco dynasty to the last of
      // Vilcabamba.
      "Manco Capac", "Sinchi Roca", "Lloque Yupanqui", "Mayta Capac",
      "Capac Yupanqui", "Inca Roca", "Yahuar Huacac", "Viracocha Inca",
      "Pachacuti", "Tupac Yupanqui", "Huayna Capac", "Huascar", "Atahualpa",
      "Tupac Huallpa", "Manco Inca", "Sayri Tupac", "Titu Cusi", "Tupac Amaru",
      // The princes of the panacas who did not reign: the heir who died of
      // the smallpox that arrived before the Spanish did, the brother
      // Pachacuti set aside, the one Pizarro crowned in Cusco.
      "Ninan Cuyochi", "Inca Urco", "Capac Huari", "Amaru Tupac",
      "Paullu Inca", "Titu Atauchi", "Illa Tupac",
      // The generals of the dynastic war and of the resistance. Cahuide held
      // Sacsayhuamán and jumped from it; Ruminahui took Quito and burned it.
      "Chalcuchima", "Quizquiz", "Ruminahui", "Cahuide", "Apu Mayta",
      "Cusi Yupanqui", "Auqui Toma", "Challco Yupanqui", "Quilaco",
      // The lords of the nations Tawantinsuyu absorbed, who are in the record
      // because they fought it or served it: Chimor on the north coast, the
      // Huanca of the Mantaro, the Chanka who nearly took Cusco, the Lupaca
      // and Colla of Titicaca.
      "Minchacaman", "Guacrapaucar", "Anco Allo", "Tomay Huaraca",
      "Asto Huaraca", "Hanco Huallu", "Cari", "Zapana",
    ],
  },
  female: {
    // Eighteen names and eighteen, against fifty-two and forty-one for the
    // men, and that is the record rather than curation. The band's own cohort
    // counts twelve women for Mexico and eight for Peru, and every one of
    // their given-name objects is Spanish — Francisca, Luisa, Leonor, Maria,
    // Isabel. Not one indigenous woman's name survives the count, so these
    // come from the chronicles: the queens, the rulers in their own right and
    // the interpreter.
    aztec: [
      // Malinalli is the interpreter the sources also call Marina and
      // Malintzin; Tecuichpoch is Moctezuma's daughter, who outlived three
      // Spanish husbands.
      "Malinalli", "Tecuichpoch", "Papantzin",
      // Women who ruled: Tlapalizquixochtzin was tlatoani of Ecatepec and
      // Atotoztli governed Tenochtitlan between her father and her son. The
      // titles of this band are open to women for exactly this reason.
      "Tlapalizquixochtzin", "Atotoztli", "Ilancueitl",
      // The queens and royal mothers the dynastic lists name.
      "Chalchiuhnenetzin", "Matlalxochitl", "Azcalxochitzin", "Miahuaxihuitl",
      "Xochicueyetl", "Tezcatlan Miyahuatzin", "Huacaltzintli",
      "Quiauhxochitl", "Xiloxochtzin", "Miyahuaxochtli", "Tiacapantzin",
      // The one woman in the song collections with a name attached.
      "Macuilxochitzin",
    ],
    inca: [
      // Mama is part of the name as the chronicles write it, not a title the
      // engine should be adding: Mama Ocllo and Mama Huaco are the founding
      // sisters of the Cusco dynasty.
      "Mama Ocllo", "Mama Huaco", "Mama Cora", "Mama Anahuarque",
      "Mama Runtu", "Mama Micay", "Mama Chiquia", "Mama Tancaray",
      // The coyas and princesses of the last two generations, who are in the
      // record because the conquest put them there: Quispe Sisa was baptised
      // Inés and Chimpu Ocllo was Garcilaso's mother.
      "Chimpu Ocllo", "Cusi Rimay", "Rahua Ocllo", "Quispe Sisa",
      "Tocto Ocllo", "Curi Ocllo", "Cura Ocllo", "Chuqui Huipa", "Asarpay",
      "Ipa Huaco",
    ],
  },
};

/**
 * The altepetl of the Nahua world and the provinces of Tawantinsuyu.
 *
 * A Nahua or Quechua name has no second element of its own, and the engine
 * always joins two. The project's toponymic mechanism — the one that gives
 * Guy of Lusignan and Metacomet of the Wampanoag — carries the city or the
 * province instead, which is how the sources themselves identify these
 * people: Nezahualcoyotl of Texcoco, Huascar of Cusco.
 *
 * The particle is "of" and not "of the", because these are places and not
 * peoples. That is the one difference from the North American band.
 *
 * THE SAME REMAINDER AS THAT BAND, AND IT IS ACCEPTED RATHER THAN SOLVED. The
 * place is drawn at random, so a real ruler can be joined to a city that was
 * his enemy: "Xicotencatl of Tenochtitlan" is the Tlaxcalan commander placed
 * in the capital he spent his life fighting. The fix is a culture per
 * altepetl, thirty of them with one or two names each; the mechanism needs
 * nothing new. Recorded in ROADMAP rather than done.
 */
const ALTEPETL = [
  "Tenochtitlan", "Texcoco", "Tlacopan", "Tlatelolco", "Azcapotzalco",
  "Culhuacan", "Coyoacan", "Xochimilco", "Chalco", "Huexotzinco", "Tlaxcala",
  "Cholula", "Tepeaca", "Ecatepec", "Iztapalapa", "Coatlichan", "Huexotla",
  "Otumba", "Teotihuacan", "Xaltocan", "Cuauhtitlan", "Tultitlan",
  "Tlalmanalco", "Amecameca", "Zumpango", "Mixquic", "Tenayuca", "Chiconauhtla",
];

const TAWANTINSUYU = [
  "Cusco", "Quito", "Tumipampa", "Cajamarca", "Huanuco", "Vilcashuaman",
  "Vilcabamba", "Hatun Colla", "Chucuito", "Pachacamac", "Chincha",
  "Chan Chan", "Ollantaytambo", "Pisac", "Huamanga", "Jauja", "Tiwanaku",
  "Cochabamba", "Charcas", "Chachapoyas", "Tarma", "Lambayeque", "Tumbes",
  "Chinchaysuyu", "Collasuyu", "Antisuyu", "Cuntisuyu",
];

export const latinAmericanPreColumbianBynames: Record<string, ToponymicByname[]> = {
  aztec: [{ kind: "toponymic", particle: "of", places: ALTEPETL }],
  inca: [{ kind: "toponymic", particle: "of", places: TAWANTINSUYU }],
};

/**
 * The colonial band, 1550-1800: the Spanish Indies and Portuguese Brazil.
 *
 * TWO FUNDS AND NOT THREE, and that is the measurement rather than the shape
 * the plan expected. `new_spain` beside `peru` would have been a split with
 * nothing on either side of it: of the given names the Mexican and Peruvian
 * cohorts hold, 81 are shared and those carry 85% of the Mexican weight and
 * 88% of the Peruvian, while exactly three words lean three to one either way
 * (José Antonio and Bernardo toward Mexico, Gaspar toward Peru). The fund is
 * one Castilian fund from Santa Fe to Buenos Aires, so it gets one culture.
 *
 * Brazil is where the boundary actually is. Shared names carry 47% of the
 * Brazilian weight against 66% of the Mexican, and the words that matter most
 * never meet at all: João is not Juan, and Joaquim and Domingos have no
 * Spanish counterpart in the count. Splitting there prevents "João González",
 * which is the same class of error as the "Jean-Baptiste Campbell" the
 * Canadian split was made to prevent.
 *
 * THE SLUG IS A POLITY AND NOT A COUNTRY, as in the band above: `MX` would
 * claim a fund for a state that did not exist. `spanish_america` covers
 * seventeen modern countries and 4 680 records; `brazil` covers 885.
 *
 * SECOND ELEMENT: A HEREDITARY SURNAME, AND THE SHARE ALONE IS NOT THE
 * ARGUMENT. The cohorts carrying a family-name object (P734) run 47% in Peru,
 * 42% in Mexico and Colombia, 37% in Argentina, 30% in Chile, 23% in Brazil
 * and 22% in Venezuela — well under the 83% and 78% that settled the North
 * American colonists. What settles it here is two other things. The pool
 * REPEATS: Ortiz on 15 different people of the Mexican cohort, López on 11,
 * Gonçalves on 7 Brazilians, which is inheritance and not a description of a
 * man. And the alternative fails on its own terms: a Spanish byname rule
 * would have to be the -ez patronymic, yet most of the counted pool is
 * toponymic or a house — de Lavalle, de Goyeneche, Villaseñor, de Santa Cruz,
 * Castelo Branco — words that were never built from a father. The low share
 * is Wikidata keeping Iberian compound surnames inside the label rather than
 * as an object, which is a floor on the count and not a fact about the names.
 *
 * WHAT WAS CLEANED BY HAND. The record of both funds holds British, Irish,
 * French, German and Dutch officers and settlers, and Wikidata labels their
 * given name in English: John, James, Jean, Ludwig, Johan. Those are dropped,
 * and it is the opposite call from the American cell of v0.18.0 on purpose —
 * Carlos there is an American name on thousands of people, while John here is
 * one Irish-born admiral, and pairing it with González writes a name that
 * never existed. Their SURNAMES stay, because the families did: O'Higgins,
 * Lynch, Brown, Thompson, Bouchard and the Dutch names of Pernambuco are
 * Latin American surnames, and "Bernardo O'Higgins" is the right answer
 * rather than the wrong one. Also dropped: orthographic doubles the count
 * returns twice (Maria beside María, Andres beside Andrés), the halves of
 * compound names the count splits ("María" standing alone in the men's list,
 * "Félix" in the women's), and labels that are not names — "e Silva", a bare
 * "de", and Bolívar's full baptismal string.
 */
export const latinAmericanColonialNames: Record<
  Exclude<Gender, "neutral">,
  Record<string, string[]>
> = {
  male: {
    // The Spanish Indies. The weight of José is the band itself — 118 of the
    // Mexican records and 100 of the Peruvian — and so are the compounds the
    // count puts near the top: José María, Juan José, José Antonio,
    // Francisco Javier, Juan Nepomuceno, Pedro Nolasco.
    spanish_america: [
      "José", "Juan", "Manuel", "Francisco", "Pedro", "Antonio",
      "José María", "Mariano", "Miguel", "José Antonio", "Ignacio", "Diego",
      "Joaquín", "Juan José", "Agustín", "Luis", "Domingo", "Fernando",
      "Nicolás", "Andrés", "Santiago", "Ramón", "Tomás", "Vicente",
      "Carlos", "Bernardo", "Martín", "Felipe", "Gregorio", "Alonso",
      "Juan Antonio", "Francisco Javier", "Pablo", "Cristóbal",
      "Juan Manuel", "Justo", "Mateo", "Esteban", "Gabriel", "Julián",
      "Rafael", "José Ignacio", "Blas", "Gaspar", "Juan Nepomuceno",
      "Marcos", "Ángel", "Juan de Dios", "Lucas", "Eugenio", "Feliciano",
      "Jacinto", "Matías", "Pedro Nolasco", "Sebastián", "Ambrosio",
      "Eusebio", "Francisco de Paula", "Gonzalo", "Guillermo", "Lorenzo",
      "Melchor", "Alejo", "Baltasar", "Benito", "Fermín", "Jorge",
      "Bernardino", "Buenaventura", "Cipriano", "Eduardo", "Enrique",
      "Estanislao", "Francisco José", "José Manuel", "Juan Pablo",
      "Leonardo", "Pedro José", "Saturnino", "Bruno", "Elías", "Eustaquio",
      "Ildefonso", "Isidoro", "Javier", "José Luis", "Manuel José",
      "Narciso", "Pascual", "Prudencio", "Anastasio", "Anselmo",
      "Bonifacio", "Camilo", "Casimiro", "Hipólito", "José Domingo",
      "José Francisco", "José Miguel", "José Nicolás", "Juan de la Cruz",
      "Juan Ignacio", "Lino", "Manuel Antonio", "Marcelino", "Simón",
      "Toribio", "Valentín", "Victorino", "Alejandro", "Álvaro",
      "Apolinario", "Basilio", "Calixto", "Ciriaco", "Cirilo", "Cornelio",
      "Cosme", "Dionisio", "Florencio", "Francisco María", "Gervasio",
      "José Eusebio", "José Santiago", "Juan Francisco", "Leandro", "León",
      "Luciano", "Paulino", "Santos", "Tadeo", "Ventura", "Víctor",
      "Abraham", "Anacleto", "Bernabé", "Braulio", "Cándido", "Casiano",
      "Cecilio", "Clemente", "Emeterio", "Evaristo", "Facundo", "Faustino",
      "Felipe Antonio", "Francisco Xavier", "Gabino", "Hilario", "Isidro",
      "Jaime", "Jesús", "José Agustín", "José Bernardo",
      "José de los Santos", "José Eugenio", "José Joaquín", "José Mariano",
      "José Rafael", "José Ramón", "Juan Ángel", "Juan Crisóstomo", "Judas",
      "Laureano", "Liborio", "Lucio", "Luis José", "Martiniano", "Máximo",
      "Pantaleón", "Pedro Andrés", "Pedro Antonio", "Pío", "Remigio",
      "Ricardo", "Roberto", "Rudecindo", "Rufino", "Ruperto", "Servando",
      "Sinforoso", "Xavier", "Aarón", "Albino", "Alfonso", "Ángel Vicente",
      "Antonio José", "Antonio María", "Asensio", "Atanasio", "Baldomero",
      "Bautista", "Benedicto", "Benjamín", "Carlos José", "Carlos María",
      "Celestino", "Celso", "César", "Charles",
    ],
    // Portuguese America. João, Joaquim, Domingos, Bento and Lourenço are
    // what makes this a second fund rather than a tail; the Tupi-Portuguese
    // and Dutch-Brazilian strands ride inside it, as the Palatines ride
    // inside british_america.
    brazil: [
      "José", "Francisco", "Antônio", "Manuel", "João", "Joaquim", "Luís",
      "Domingos", "Bento", "Pedro", "Antonio", "Miguel", "Vicente",
      "Inácio", "Tomás", "Bartolomeu", "Salvador", "Agostinho", "André",
      "Carlos", "Lourenço", "Marcos", "Alexandre", "Bernardo", "Diogo",
      "Feliciano", "José Maria", "Paulo", "Caetano", "Cláudio", "Felipe",
      "Filipe", "Jacinto", "Januário", "Jerônimo", "João José", "Luiz",
      "Matias", "Rodrigo", "Romualdo", "Sebastião", "Amador", "Ângelo",
      "Cândido", "Cristóvão", "Custódio", "Duarte", "Estêvão", "Felisberto",
      "Fernão", "Francisco de Paula", "Gabriel", "Gonçalo", "Gregório",
      "Henrique", "João Francisco", "José Antônio", "Manuel Joaquim",
      "Martim", "Nuno", "Rafael", "Raimundo", "Tomé", "Tristão", "Afonso",
      "Aleixo", "Amaro", "Anacleto", "Antero", "Antonino", "Antônio Carlos",
      "António José", "Antônio Pedro", "Azevedo", "Baltasar", "Baptista",
      "Basílio", "Belarmino", "Bonifácio", "Carlos Antonio",
      "Carlos Frederico", "Cassiano", "Cipriano", "Clemente", "Damião",
      "Dionísio", "Emiliano", "Eusébio", "Evaristo", "Faustino", "Felicio",
      "Felipe Antônio", "Florêncio", "Francisco José", "Francisco Manuel",
      "Franco", "Fredericksen", "Frederico", "Gaspar", "Gervásio",
      "Guilherme", "Gustavo", "Hilário", "Hipólito", "Honorato",
      "Ildefonso", "Isaias", "Israel", "Jerônimo José", "João de Deus",
      "João Gualberto", "Jorge", "José Fernando", "José Francisco",
      "José Jerônimo", "José Luis", "José Mariano", "José Patrício",
      "José Tomás", "Juliano", "Laureano", "Leandro", "Lucas",
      "Lucas Antônio", "Lúcio", "Luís Paulo", "Manuel de Jesús",
      "Manuel José", "Marcelino", "Marcos Antônio",
    ],
  },
  female: {
    // Thinner than the men by an order of magnitude, and counted rather than
    // padded: 77 records against 769 in Mexico, 25 against 598 in Peru, 74
    // against 808 in Brazil. María, Juana, Josefa and Manuela carry the top
    // of every one of them.
    spanish_america: [
      "Juana", "Josefa", "Manuela", "Ana", "Francisca", "Luisa", "Isabel",
      "Mariana", "Micaela", "Rosa", "Antonia", "Gertrudis", "Martina",
      "Rafaela", "Beatriz", "Candelaria", "Encarnación", "Eulalia",
      "Gregoria", "Paula", "Andrea", "Dolores", "Inés", "Javiera", "Lucía",
      "María Josefa", "Mercedes", "Petrona", "Ramona", "Tomasa", "Águeda",
      "Ana María", "Ángela", "Benita", "Bernardina", "Borja", "Brígida",
      "Camila", "Carmen", "Casilda", "Catalina", "Cecilia", "Concepción",
      "Consuelo", "Damasa", "Dionisia", "Dominga", "Elena", "Faustina",
      "Flora", "Francisca de Paula", "Genoveva", "Guadalupe", "Hipolita",
      "Ignacia", "Jacoba", "Jerónima", "Joaquina", "Josefa de los Dolores",
      "Juana María", "Leocadia", "Leona", "Leonor", "Magdalena", "Marcela",
      "Margarita", "María Ana", "María Catalina", "María de Jesús",
      "María de la Concepción", "María de la Encarnación",
      "María de la Soledad", "María de las Nieves", "María Francisca",
      "María Guadalupe", "María Mercedes", "María Trinidad", "Mariquita",
      "Matea", "Matilde",
    ],
    // Twenty-one names, and that is the record: the Brazilian cohort writes
    // 25 distinct women's names and four of those are the same word spelled
    // twice. Written down as a gap with its numbers in ROADMAP.
    brazil: [
      "Ana", "Bárbara", "Francisca", "Joana", "Margarida", "Ângela",
      "Beatriz", "Benedita", "Bernarda", "Clara", "Damiana", "Delfina",
      "Domitila", "Esperança", "Felipa", "Luzia", "Mariana", "Rosa",
      "Suzana", "Teresa", "Úrsula",
    ],
  },
};

/**
 * The hereditary family names of the two colonial funds, counted on the same
 * cohorts as the given names.
 *
 * The particle is part of the name and stays, the same call New France got in
 * v0.17.0: a family was known by it, and "de Goyeneche" without the particle
 * is not the name. Compound houses stay whole for the same reason —
 * Castelo Branco, Cavalcanti de Albuquerque, Calderón de la Barca.
 *
 * The two pools are disjoint, and that is enforced rather than hoped for: a
 * word both counts hold goes to the side carrying more of it, so Ortiz stays
 * Spanish (15 people against 1) and Castro Brazilian. The GIVEN-name pools
 * are deliberately NOT disjoint — José, Francisco, Miguel and Ana top both
 * counts, and striking one of them off either side would be invention.
 *
 * Moctezuma is in the Spanish pool and belongs there: the Counts of
 * Moctezuma were a colonial house descended from the tlatoani, and the word
 * reaches this band as a surname. It arrives as one in the earlier band too —
 * which is exactly why that band takes a byname instead.
 */
export const latinAmericanColonialSurnames: Record<string, string[]> = {
  spanish_america: [
      "González", "López", "García", "Rodríguez", "Martínez", "Ortiz",
      "Álvarez", "Fernández", "Pérez", "Ruiz", "Herrera", "Aguilar",
      "Arias", "Bravo", "de la Carrera", "González Balcarce", "Rojas",
      "Torres", "Vergara", "Aldama", "Alvarado", "Chávez", "Correa",
      "de la Quintana", "Díaz", "Figueroa", "Gómez", "León", "Medina",
      "Ramírez", "Ramos", "Salas", "Salazar", "Sánchez", "Silva", "Vargas",
      "Vidal", "Villaseñor", "Ariztía-Sojo", "Astete", "Bolívar",
      "Bustamante", "Canaveris", "Carreño", "de Luzuriaga", "Errázuriz",
      "Larraín", "Molina", "Mosquera", "Navarro", "Otero", "Palacios",
      "Palacios de Aguirre", "Paredes", "Romero", "Santiago Concha",
      "Valenzuela", "Warnes", "Aguirre", "Aldao", "Allende", "Beltrán",
      "Bermúdez", "Briceño", "Caicedo", "Castellanos", "de Alloza",
      "de Goyeneche", "de Lavalle", "Delgado", "Escalada", "Espinosa",
      "Flores", "Garmendia", "Hidalgo", "Lozano", "Martínez de Vergara",
      "Miller", "Montúfar", "Morales", "Morán", "Moreno", "Moscoso",
      "Necochea", "Núñez", "Obregón", "Ovalle", "Plaza", "Puch", "Sáenz",
      "Suárez", "Zapata", "Abreu", "Acevedo", "Acuña", "Agüero", "Aldunate",
      "Amador", "Andrade", "Anzoátegui", "Argüello", "Arizpe", "Arroyo",
      "Arzac", "Avendaño", "Azcárate", "Azúa", "Barrenetxea", "Bastidas",
      "Bautista", "Bello", "Benavides", "Benítez", "Bermejo",
      "Bermúdez de Castro", "Betancourt", "Bezanilla", "Bocanegra", "Borja",
      "Bouchard", "Brown", "Cabero", "Cabral", "Cabrera",
      "Calderón de la Barca", "Calvo", "Camacho", "Camejo", "Campos",
      "Carrasco", "Carrera", "Carvajal", "Castelli", "Castilla",
      "Cervantes", "Céspedes", "Correa de Saa", "Couto", "Dávila",
      "de la Bárcena", "de la Cerda", "de Larrea", "De Pombo",
      "de Santa Cruz", "de Zamudio", "del Castillo", "del Río",
      "Díaz Vélez", "Díez", "Domínguez", "Dorrego", "Echevarría", "Egaña",
      "Escobedo", "Esquivias", "Ezcurra", "Gallo", "Gálvez", "Garay",
      "García del Postigo", "Gual", "Güemes", "Guerra de la Daga", "Guido",
      "Guzmán", "Heredia", "Hernández", "Infante", "Iriarte", "Iturbide",
      "Jufré", "Latorre", "Lynch", "Madariaga", "Maradona", "Mariátegui",
      "Marín", "Maza", "Medrano", "Mendoza", "Merino", "Michelena", "Mier",
      "Moctezuma", "Molinos", "Monagas", "Monteagudo", "Montt", "Mora",
      "Muñiz", "Mutis", "Navarrete", "Noriega", "O'Brien", "O'Higgins",
      "Obando", "Olazábal", "Ortega", "Pacheco", "Padilla", "Pando",
      "París", "Paz", "Pedemonte", "Pérez de Tudela", "Pezet", "Pico",
      "Prado", "Quintana", "Quirós", "Ricaurte", "Riquelme", "Rivadavia",
      "Robles Arnao", "Rojo", "Rosales", "Sales", "Salvadores", "Sandoval",
      "Santos",
  ],
  brazil: [
      "Gonçalves", "Fernandes", "Pereira", "Castro", "Ferreira", "Lima",
      "Sousa", "Alves", "Araújo", "Bueno", "Costa", "Coutinho", "da Silva",
      "de Andrade", "de Castro", "de Sousa", "de Souza", "Dias",
      "Mascarenhas", "Pinto", "Pinto Coelho", "Rodrigues", "Viana",
      "Albuquerque", "Almeida", "Álvares", "Azevedo", "Barros", "Bastos",
      "Carvalho", "Castelo Branco", "Coelho", "Cunha", "da Cunha",
      "de Araújo", "de Carvalho", "dos Reis", "Fleury", "França", "Galvão",
      "Jardim", "Machado", "Martins", "Melo", "Menezes", "Moreira", "Pires",
      "Portugal", "Sarmento", "Silveira", "Vasconcelos", "Vieira", "Abbott",
      "Abranches", "Aguiar", "Alvarenga", "Andrea", "Antiqueira", "Aranha",
      "Araripe", "Baptista", "Barata", "Barbosa", "Barroso", "Beckman",
      "Benevides", "Bezerra", "Blauw", "Boas", "Borges", "Braga", "Brandt",
      "Bulcão", "Burlamaqui", "Canabarro", "Cardoso", "Carneiro",
      "Cerqueira", "Chagas", "Chamberlain", "Cidade", "Correia", "da Costa",
      "da Nóbrega", "da Rocha", "de Aguilar", "de Alencar", "de Almeida",
      "de Assis", "de Camargo", "de Faro", "de Oliveira", "de Pádua",
      "de Vasconcelos", "do Prado", "Doux", "Fabritius", "Faria", "Feitosa",
      "Fialho", "Figueiredo", "Freitas", "Gama", "Godinho", "Gomes",
      "Gordilho", "Gurgel", "Gusmão", "Holanda", "Jansen", "Labatut",
      "Leal", "Leão", "Lecor", "Lopes", "Maciel", "Magalhães", "Manso",
      "Maranhão", "Marmontel", "Mendes", "Mendonça", "Monjardim",
      "Monteiro", "Monteiro de Barros", "Mota", "Natividade", "Negreiros",
      "Nogueira", "Noronha", "Oliveira", "Pacca", "Pais", "Pantoja",
      "Paraupaba", "Pavao", "Pereira Coutinho", "Pessoa", "Pimentel",
      "Pinheiro", "Pinta", "Preto", "Purificação", "Rangel", "Ravasco",
      "Rego", "Ribeiro", "Riedel", "Rodovalho", "Roseira",
  ],
};
