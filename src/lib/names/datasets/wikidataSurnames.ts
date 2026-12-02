import type { RealisticRegion } from "../types";

/**
 * Family names counted from Wikidata (CC0), by how many notable people with
 * a given citizenship carry each one.
 *
 * Why this works where a "famous people" list would not: a celebrity appears
 * once, so counting washes them out, while an ordinary surname appears in the
 * hundreds. The German result reproduces the published frequency ranking
 * almost exactly - Müller, Schmidt, Schneider, Fischer - which is the check
 * that the method measures what it claims to.
 *
 * Query: people with citizenship X, born 1880-1995, grouped by family name
 * (P734), top 70, English labels, Latin script only. The method is NOT used
 * for given names: those really are skewed by era, sex and class, and
 * counting does not fix that.
 *
 * Sample sizes differ enormously and that matters when reading these. Germany
 * counts in the hundreds per name, so the order is meaningful. Kyrgyzstan and
 * Tajikistan count in single digits, so treat those two as a list of real
 * surnames rather than a ranking - they are here because those countries had
 * no surnames at all and their given names fell back to the whole region.
 */
export const wikidataSurnames: Partial<
  Record<RealisticRegion, Record<string, string[]>>
> = {
  western_europe: {
    DE: [
      "Müller", "Schmidt", "Fischer", "Schneider", "Weber", "Becker",
      "Meyer", "Wagner", "Hoffmann", "Richter", "Koch", "Schulz", "Bauer",
      "Wolf", "Schröder", "Zimmermann", "Schäfer", "Neumann", "Schwarz",
      "Lehmann", "Hartmann", "Werner", "Lange", "Braun", "Hofmann",
      "Krüger", "Krause", "Herrmann", "Vogel", "Schmitt", "Köhler",
      "Schulze", "Roth", "Fuchs", "Mayer", "Hahn", "Wolff", "Schubert",
      "Berger", "Peters", "Albrecht", "Kaiser", "Schmitz", "Schmid",
      "Keller", "Günther", "König", "Friedrich", "Beck", "Walter", "Jung",
      "Simon", "Huber", "Baumann", "Franke", "Lorenz", "Lang", "Meier",
      "Ludwig", "Maier",
    ],
    GR: [
      "Papadopoulos", "Ioannidis", "Papaioannou", "Nicolaides",
      "Papadimitriou", "Xanthopoulos", "Papanikolaou", "Georgiadis",
      "Oikonomopoulos", "Papakonstantinou", "Athanasiadis", "Mylonas",
      "Karagiannis", "Papayiannis", "Triantafyllidis", "Christodoulou",
      "Diamantopoulos", "Papadopoulou", "Chatzis", "Fotiadis", "Papadakis",
      "Panagiotopoulos", "Konstantinidis", "Antoniou", "Papathanasiou",
      "Stefanou", "Kyriakidis", "Argyropoulos", "Antonopoulos",
      "Anastasiadis", "Kanellopoulos", "Petridis", "Iordanidis",
      "Konstantopoulos", "Angelopoulos", "Theodoridis", "Dimopoulos",
      "Daskalakis", "Chatzinicolaou", "Dimitriadis", "Cariddi", "Makris",
      "Vasileiou", "Georgiou", "Papazoglou", "Zervos", "Goumas",
      "Koulouris", "Papageorgiou", "Eliades", "Panagopoulos", "Marinakis",
      "Giannopoulos", "Triantafyllou", "Alexiou", "Oikonomou",
      "Antoniadis", "Pappas", "Papandréou", "Giannakopoulos",
    ],
    MT: [
      "Vella", "Borg", "Camilleri", "Farrugia", "Azzopardi", "Zammit",
      "Galea", "Pace", "Grech", "Calleja", "Abela", "Mifsud", "Cassar",
      "Muscat", "Xuereb", "Micallef", "Schembri", "Attard", "Agius",
      "Buttigieg", "Mizzi", "Bonello", "Caruana", "Aquilina", "Bezzina",
      "Fenech", "Falzon", "Sammut", "Spiteri", "Sciberras", "Busuttil",
      "Debono", "Scerri", "Bonnici", "Chetcuti", "Baldacchino", "Tabone",
      "Scicluna", "Gauci", "Briffa", "Chircop", "Portelli", "Dalli",
      "Cauchi", "Pisani", "Vassallo", "Cutajar", "Cilia", "Mallia",
      "Brincat", "Holland", "Saliba", "Cardona", "Darmanin", "Cuschieri",
      "Zerafa", "Magri", "Said", "Frendo", "Sultana",
    ],
    CY: [
      "Ioannou", "Georgiou", "Michaelides", "Konstantinou", "Papadopoulos",
      "Nicolaides", "Panayiotou", "Christophides", "Christodoulou",
      "Dimitriou", "Kyprianou", "Clerides", "Kyriakou", "Constantinou",
      "Savvides", "Ioannidis", "Charalambous", "Sophokleous",
      "Dimitriadis", "Vasileiou", "Charalambides", "Antoniou", "Elia",
      "Christou", "Chrysostomou", "Savva", "Christodoulidis",
      "Christophorou", "Petridis", "Pierides", "Theodorou", "Stavrou",
      "Alexandrou", "Louka", "Demosthenous", "Eliades", "Stilianou",
      "Papaioannou", "Papageorgiou", "Pavlou", "Tornaritis", "Toumazis",
      "Christofi", "Costa", "Adamou", "Andreou", "Michael", "Georgiadis",
      "Efstathiou", "Anastasiadis", "Anastasiou", "Stavrakis", "Drakos",
      "Assiotis", "Angelides", "Erotokritou", "Themistocleous",
      "Theodoulou", "Moushiouttas", "Mouskos",
    ],
  },
  india: {
    IN: [
      "Singh", "Sharma", "Mishra", "Roy", "Joshi", "Ghosh", "Kumar",
      "Mohanty", "Jena", "Gupta", "Khan", "Kaur", "Patel", "Pattnaik",
      "Gandhi", "Dutta", "D'Souza", "Das", "Agarwal", "Shukla", "Mehta",
      "Malhotra", "Fernandes", "Basu", "Banerjee", "Shah", "Sengupta",
      "Kulkarni", "Rao", "Paul", "Mukherjee", "Jain", "Dasgupta", "George",
      "Devi", "Chatterjee", "Trivedi", "Chakrabarti", "Chaturvedi",
      "Dubey", "Bhattacharya", "Sinha", "Dey", "Deshmukh", "Desai",
      "Prasad", "Joseph", "Anand", "Bose", "Chakraborty", "Reddy", "Sen",
      "Modi", "Verma", "Pandey", "Rath", "Dwivedi", "Mehra", "Patil",
      "Menon",
    ],
    PK: [
      "Khan", "Ahmad", "Ali", "Ahmed", "Chowdhury", "Hussain", "Rahman",
      "Akhtar", "Malik", "Hossain", "Saeed", "Shah", "Butt", "Islam",
      "Hayat", "Haq", "Raza", "Iqbal", "Alam", "Bashir", "Anwar",
      "Chaudhry", "Baloch", "Choudhury", "Siddiqui", "Sarwar", "Waqas",
      "Hassan", "Akram", "Tahir", "Hasan", "Hamid", "Azam", "Rashid",
      "Mohammad", "Sharif", "Bhutto", "Abidi", "Qureshi", "Kaiser", "Roy",
      "Begum", "Aziz", "Bukhari", "Saleem", "Abbas", "Haider", "Abbasi",
      "Muhammad", "Mahmood", "Rehman", "Mir", "Karim", "Zaman", "Kamal",
      "Usmani", "Sidhwa", "Gilani", "Baig", "Masud",
    ],
  },
  central_asia: {
    KG: [
      "Zhorobekov", "Isakov", "Akayev", "Ivanov", "Sultanov", "Alimov",
      "Askarov", "Aliev", "Temirov", "Jeenbekov", "Beyshenaliyev",
      "Umetaliev", "Tashiev", "Musayev", "Azizov", "Amirov", "Tagoe",
      "Kuznetsov", "Tsarnayev", "Artykov", "Kadyrbekov", "Lazarev",
      "Karimov", "Aytmatov", "Kadyrov", "Sorokin", "Andreyeva", "Vasilyev",
      "Bogachyova", "Ismailov", "Omuraliev", "Bekbolotov", "Sultanbekov",
      "Temirbaev", "Tagaev", "Ibraev", "Kozubayev", "Maslova",
      "Kasymaliev", "Karabaēv", "Akmataliyev", "Yusupov", "Jordan",
      "Wacker", "Mamedov", "Abdraimov", "Bechterew", "Messmer", "Kulov",
      "Nazarov", "Nagorny", "Mashkevitch", "Begalijew", "Babanov",
      "Kazakbayev", "Sukharev",
    ],
    TJ: [
      "Nazarov", "Negmatov", "Rakhimov", "Abdullayev", "Karimov",
      "Solehov", "Dzhalilov", "Saidov", "Mahmudov", "Abdulloev", "Aliev",
      "Alimov", "Vasiev", "Aripov", "Safarov", "Zaripov", "Asimov",
      "Osimí", "Qosimov", "Scharipow", "Babayev", "Mirzoev", "Rabiev",
      "Yusupov", "Hakimov", "Gadoyev", "Saburov", "Mukhtarov", "Matveyev",
      "Frank", "Sultan", "Vohidov", "Ivanova", "Panfilov", "Usmanov",
      "Levchenko", "Bakhti", "Rahmonzoda", "Burkhanov", "Ovcharenko",
      "Anwar", "Hasanova", "Kasimov", "Gerasimenko", "Magomedow", "Kholov",
      "Rakhmonov", "Jalil", "Sysoyev", "Makhmudov", "Manasyan", "Qafarov",
      "Abduvaliyev", "Knitel", "Kuinova", "Makhsumov", "Ergashev",
      "Niyazova", "Malikov", "Suvonqulov",
    ],
  },
  latin_america: {
    BO: [
      "Vargas", "Rojas", "Sánchez", "Suárez", "Fernández", "Peña",
      "García", "López", "Quispe", "Navarro", "Quiroga", "Ramos", "Méndez",
      "Mamani", "Camacho", "Paz", "Pérez", "Mendoza", "Flores", "Morales",
      "Arce", "Álvarez", "Rodríguez", "Rivero", "Vaca", "Saavedra",
      "Galindo", "Cajías", "Pinedo", "Choque", "Ballivián", "Sandoval",
      "Miranda", "Castro", "Salazar", "Romero", "Chávez", "Coimbra",
      "Reyes", "Loza", "Castillo", "Torres", "Cárdenas", "Ríos", "Borda",
      "Montero", "Áñez", "Ramírez", "Jordan", "Aguilar", "González",
      "Pinto", "Otero", "Rocha", "Guardia", "Ruiz", "Salinas", "Zapata",
      "Machado", "Angulo",
    ],
    EC: [
      "Hurtado", "Zambrano", "Moreno", "Valencia", "González", "Rodríguez",
      "Pérez", "Delgado", "Mina", "Borja", "Sánchez", "Mendoza", "Andrade",
      "Angulo", "García", "Muñoz", "Caicedo", "Castro", "Castillo",
      "Martínez", "Romero", "Gómez", "López", "Guerrero", "Torres",
      "Calderón", "Maldonado", "Quiñónez", "Velasco", "Herrera", "León",
      "Larrea", "Vargas", "Palacios", "Nazareno", "Álvarez", "Peña",
      "Mora", "Jiménez", "Arroyo", "Paredes", "Naranjo", "Suárez",
      "Guerra", "Estrada", "Ortiz", "Ponce", "Serrano", "Guevara",
      "Bonilla", "Chiriboga", "Mosquera", "Fernández", "Tenorio",
      "Padilla", "Valverde", "Carrión", "Bravo", "Medina", "Vallejo",
    ],
    UY: [
      "Martínez", "González", "Rodríguez", "Fernández", "Pérez", "Silva",
      "López", "García", "Gómez", "Castro", "Díaz", "Acosta", "Medina",
      "Méndez", "Alonso", "Pereira", "Núñez", "Cabrera", "Álvarez",
      "Suárez", "Ramos", "Olivera", "Vidal", "Viera", "Pereyra", "Pintos",
      "Delgado", "Blanco", "Machado", "Guerra", "Cardozo", "Ramírez",
      "Aguirre", "Moreira", "Romero", "Herrera", "Santos", "Barrios",
      "Rivero", "Márquez", "Cardoso", "Ferreira", "Aguiar", "Flores",
      "Costa", "Morales", "Silveira", "Peralta", "Duarte", "Risso",
      "Barboza", "Castillo", "Varela", "Torres", "Reyes", "Lima",
      "Ribeiro", "Da Silva", "Miranda", "Bianchi",
    ],
    VE: [
      "González", "Pérez", "Rodríguez", "Martínez", "Díaz", "López",
      "Medina", "Fernández", "Hernández", "García", "Romero", "Castillo",
      "Torres", "Blanco", "Gómez", "Sánchez", "Rivas", "Herrera",
      "Ramírez", "Rojas", "Álvarez", "Moreno", "Mendoza", "Salazar",
      "Silva", "Márquez", "Machado", "Castro", "Suárez", "Delgado",
      "Ramos", "Ruiz", "Flores", "Vargas", "Contreras", "Guevara", "Reyes",
      "Méndez", "Mora", "Ortega", "Palacios", "Jiménez", "Parra", "Mata",
      "Quintero", "Guerra", "Campos", "Muñoz", "León", "Guzmán", "Pinto",
      "Acosta", "Escobar", "Gil", "Barrios", "Zambrano", "Navarro",
      "Rosales", "Peña", "Marcano",
    ],
    CO: [
      "González", "Gómez", "Martínez", "López", "García", "Rodríguez",
      "Mosquera", "Moreno", "Ramírez", "Valencia", "Pérez", "Restrepo",
      "Uribe", "Arango", "Castro", "Sánchez", "Vargas", "Torres", "Muñoz",
      "Salazar", "Jaramillo", "Álvarez", "Díaz", "Escobar", "Rojas",
      "Arias", "Murillo", "Hernández", "Palacios", "Herrera", "Zapata",
      "Ruiz", "Medina", "Montoya", "Osorio", "Rivas", "Ospina", "Morales",
      "Castillo", "Mejía", "Cardona", "Cruz", "Romero", "Quintero",
      "Duque", "Mendoza", "Giraldo", "Botero", "Silva", "Parra", "Acosta",
      "Vélez", "Guerrero", "Reyes", "Fernández", "Hurtado", "Mora",
      "Trujillo", "Lozano", "Angulo",
    ],
    PY: [
      "González", "Martínez", "Romero", "Fernández", "López", "Franco",
      "Giménez", "Benítez", "Escobar", "Ortiz", "Caballero", "Ferreira",
      "Peralta", "Acosta", "Ramírez", "Ayala", "Paredes", "Bogado",
      "Rojas", "Miranda", "Pérez", "Rodríguez", "Gómez", "Díaz",
      "Centurión", "Mendoza", "Vargas", "Godoy", "Torres", "Sánchez",
      "Barrios", "Aguilar", "Mora", "Duarte", "Acuña", "Cáceres",
      "Riveros", "Báez", "Santacruz", "Coronel", "García", "Riquelme",
      "Ruiz", "Delgado", "Gamarra", "Brizuela", "Aranda", "Cabrera",
      "Morel", "Olmedo", "Jara", "Espínola", "Ramos", "Bareiro", "Silva",
      "Bobadilla", "Lezcano", "Arce", "Pereira", "Cardozo",
    ],
    CR: [
      "González", "Rodríguez", "Mora", "Vargas", "Fernández", "Aguilar",
      "Jiménez", "Quesada", "Sánchez", "Vega", "Rojas", "Alvarado",
      "Brenes", "Alfaro", "Ramírez", "López", "Morales", "Castro",
      "Valverde", "Hernández", "Esquivel", "Trejos", "Pérez", "Gómez",
      "Herrera", "Blanco", "Fonseca", "Salas", "Álvarez", "Cruz", "Campos",
      "Villalobos", "Núñez", "Soto", "Araya", "Calvo", "Salazar", "Flores",
      "Chacón", "Chaves", "Quirós", "Miranda", "Ruiz", "Díaz", "Monge",
      "Calderón", "Arrieta", "Oviedo", "Castillo", "Carvajal", "Granados",
      "Pacheco", "Martínez", "Muñoz", "Solís", "Peña", "Acosta", "Mena",
      "Scott", "Arias",
    ],
  },
};
