/**
 * Чужие общины внутри страны: венгры в Словакии, поляки в Литве, русские в
 * Казахстане — и потолок на их долю. Решение Лабиэна, v0.43.0: **все пришлые
 * общины вместе — не больше 30% имён и фамилий страны**, остальное местное.
 *
 * Зачем правило, если общины там правда жили. Подсчёт по месту рождения
 * берёт всех, кто родился на земле нынешней страны, а записывали чаще
 * дворян и горожан. В Словакии XIX века венгерских и немецких форм выходило
 * 63% имён и 85% фамилий, и на просьбу «словак» генератор отвечал венгром.
 *
 * Как считается. Имя чужое, если его **написание** принадлежит другому языку:
 * `János` в Словакии чужой, `Ján` свой, `Anna` и `Martin` общие и считаются
 * своими. Списки составлены чтением всех имён региона, поэтому слово, которого
 * здесь нет, считается своим.
 *
 * Файлы импорта не меняются: лишнее отсекается при загрузке, с хвоста, так что
 * остаются самые частые чужие имена.
 *
 * В словах пробел записан как `_`.
 */
import { africanLabelNames, withLabelNames } from "./africanLabelNames";
import { africanModern } from "./africanNames";
import { feminineForms, surnameGender } from "./surnameGender";

export const COMMUNITY_SHARE = 0.3;

const words = (text: string) =>
  new Set(text.trim().split(/\s+/).map((word) => word.replaceAll("_", " ")));

/** Язык страны. Стран, которых здесь нет, потолок имён не касается. */
const LANGUAGE: Record<string, string> = {
  SK: "SK",
  RO: "RO",
  HR: "HR",
  SI: "SI",
  LT: "LT",
  UA: "UA",
  BG: "BG",
  HU: "HU",
  CZ: "CZ",
  PL: "PL",
  RU: "RU",
  GR: "GR",
  CY: "GR",
};

/**
 * Написания имён по языкам. `W` — западные, `TR` — османские, `JE` — еврейские.
 */
const GIVEN: Record<string, Set<string>> = {
  HU: words(`
    Aladár Alajos Anasztázia Andor András Anikó Annamária Antal Antónia
    Aranka Artúr Attila Balázs Benedek Benjámin Bernát Bertalan Boldizsár
    Bonifác Borbála Boriska Bálint Béla Cecília Csaba Dezső Domokos Dániel
    Dávid Dénes Ede Edit Egyed Elek Elemér Emese Emánuel Emília Endre Enikő
    Ernő Erzsi Erzsébet Eszter Etel Etelka Fanni Farkas Ferdinánd Ferenc
    Flóra Franciska Frigyes Fülöp Gabriella Gergely Gerzson Gizella Gusztáv
    Gyula György Győző Gábor Gáspár Géza Henrik Hermin Ignác Ildikó Illés
    Ilona Imre Ince Irma Irén István Izsák Jakab Janka Jenő Jolán Judit
    Julianna János Jób József Júlia Kajetán Kata Katalin Keresztély Klára
    Kornél Kornélia Kristóf Krisztina Kálmán Károly Kázmér Lajos Levente
    Lilla Lipót Lujza László Lázár Lénárd Lőrinc Margit Mariska Menyhért
    Mihály Miklós Miksa Mária Márk Márta Márton Mátyás Máté Mór Mózes Noémi
    Nándor Orsolya Oszkár Ottó Panna Piroska Polixéna Pál Péter Rezső
    Rozália Róza Rózsa Samu Sarolta Sebestyén Szaniszló Szidónia Sámuel
    Sándor Sári Tamás Teréz Terézia Tibor Tivadar Tádé Tóbiás Tünde Vazul
    Vilma Vilmos Vince Zoltán Zsigmond Zsolt Zsuzsa Zsuzsanna Zsófia Ábrahám
    Ádám Ágnes Ágoston Ákos Ármin Árpád Éva Ödön
  `),
  DE: words(`
    Adalbert Adele Adelheid Adolph Adolphe Agneta Albrecht Alma Alois
    Aloysia Aloïse Amalie Anders Andreas Arthur August Auguste Balthasar
    Bartholomäus Benedikt Bernhard Berta Bertha Berthold Betty Bruno Carl
    Caroline Caspar Catharina Charlotta Charlotte Christian Christiane
    Christina Christoph Clara Conrad Cäcilie Dorothea Edith Eleonore
    Elfriede Elisabeth Elise Ella Elsa Elsbeth Else Emerich Emilie Erich
    Erna Ernestine Ernst Eugen Eustach Fanny Franz Franz_Xaver Franziska
    Frieda Friederike Friedrich Fritz Gabriele Georg Gerhard Gertrud Gisela
    Gottfried Gottlieb Gottlob Grete Gustaf Gustav Hans Hedwig Heinrich
    Helena Helene Henriette Herbert Hermann Hermine Hertha Hieronymus Hubert
    Hugo Hulda Ignaz Isabella Isidor Jaan Jacob Jakob Jeanette Jenny
    Jeremias Joachim Johan Johann Johann_Joseph Johanna Johanne Johannes
    Josef Josefine Joseph Josepha Josephine Juliane Julie Julius Jānis Karl
    Karoline Kaspar Katharina Klothilde Konrad Kurt Käthe Kārlis Lars
    Leopold Leopoldine Lina Lorenz Louisa Louise Lucie Ludwig Luise Lukas
    Magdalene Margarete Margarethe Marianne Marie Martha Mathias Mathilde
    Matthias Matthäus Max Maximilian Mechthild Melanie Melchior Meta Michael
    Minna Moritz Nathanael Nepomuk Nicolaus Nikolaus Ottilie Otto Paul Paula
    Pauline Peter Philipp Philippine Philomena Regine Reinhold Rosa Rosalie
    Rosina Sebastian Selma Sidonie Siegfried Sigismund Sigmund Sophie
    Stephan Stephanie Susanna Susanne Theodor Therese Theresia Thomas Tobias
    Vilhelm Vinzenz Walter Walther Wenzel Werner Wilhelm Wilhelmine Willy
    Woldemar Wolf Wolfgang Xaver Zacharias
  `),
  PL: words(`
    Agnieszka Aleksander Andrzej Aniela Antoni Bartłomiej Bazyli Benedykt
    Bolesław Bronisław Bronisława Czesław Danuta Dorota Dymitr Edward
    Elżbieta Eugeniusz Felicja Feliks Ferdynand Franciszek Franciszka
    Fryderyk Grzegorz Halina Henryk Hieronim Ignacy Jadwiga Jakub Jan Janina
    Janusz Jerzy Joanna Juliusz Józef Józefa Józefina Kacper Kajetan Karol
    Kasper Katarzyna Kazimiera Kazimierz Klemens Klementyna Konstancja
    Konstanty Krystyna Krzysztof Ksawera Kunegunda Ludwik Ludwika Maciej
    Marcin Marcjanna Marek Marian Małgorzata Michał Mieczysław Mikołaj
    Onufry Paweł Piotr Rozalia Róża Seweryn Stanisław Stanisława Stefania
    Szymon Tadeusz Teodor Teresa Tomasz Urszula Wacław Walenty Waleria
    Walerian Wanda Wiktor Wincenty Witold Wojciech Władysław Włodzimierz
    Zbigniew Zdzisław Zofia Zygmunt
  `),
  IT: words(`
    Agostino Andrea Angelo Antonio Bernardo Carlo Dario Demetrio Domenico
    Francesca Francesco Gemma Gerolamo Giacomo Giorgio Giovanni
    Giovanni_Battista Girolamo Giulio Giunio Giuseppe Guido Leonardo Luca
    Ludovica Luigi Marco Maria_Francesca Marietta Marino Mario Matteo Paola
    Paolo Pierina Pietro Raineria Riccardo Roberto Sebastiano Serafino
    Simeone Simone Spiridione Stefano Tommaso Vincenzo Vittorio
  `),
  RU: words(`
    Afanasy Aleksandr Aleksandra Aleksey Anastasiya Anatoly Andrey Arkady
    Artyom Boris Darya Dmitry Ekaterina Elena Evgenia Fyodor Galina Gavriil
    Gennady Georgy Grigory Ignaty Igor Ilya Iosif Irina Khristofor Kirill
    Konstantin Larisa Leonid Lev Lidiya Lyubov Lyudmila Maksim Mariya
    Mikhail Nadezhda Nataliya Nikolaj Nikolay Oleg Pavel Pyotr Raisa Semyon
    Sergey Svetlana Tatyana Valentin Valery Varvara Vasily Vitaly Vladimir
    Vladislav Vsevolod Vyacheslav Xenia Yakov Yelena Yelizaveta Yevdokiya
    Yevgeny Yulian Yuliya Yury Zinaida Zoya
  `),
  CZ: words(`
    Alois Alžběta Antonín Bedřich Bedřiška Eliška Jiří Josef Karel Pavlína
    Růžena Terezie Vojtěch Václav Věra Zdeněk Čihák Žofie
  `),
  W: words(`
    Adelaide Alexander Alexandre Alice Anthony Antonius Arthur Caroline
    Catherine Charles Christopher Cyrille Céline Elizabeth Ellie Ernest
    Eugénie Flore Frank François George Georges Georgius Helen Henry Hélène
    Irene Jacques Jean Joannes John Joseph Julie Lilian Lily Lora Louis
    Louise Majella Marcus Margaret Marguerite Mary Michel Nathalie Nerea
    Nicholas Nicolas Olívia Pauline Petrus Pierre Renée Richard Rose Sarah
    Théodore Victoria William Yonne nerea
  `),
  TR: words(`
    Ahmed Ahmet Ali Ayşe Aḥmad Emin Emine Enver Esat Esme Fatin Fikriye
    Hafız Hamit Hasan Hatice Hilmi Hüseyin Ibrahim Ismail Kamil Mahmud
    Makbule Mehmed Mehmet Muhammad Mustafa Muḥammad Necmi Rıza Sabiha Yusuf
    Zehra Zübeyde İsmail Şevket Şükrü
  `),
  JE: words(`
    Aaron Abraham Abram Chaim Chana Chava Eliezer Elijah Ester Esther Fradel
    Gittel Golda Herman Isaac Isaak Israel Jacob Joshua Lea Leah Leib Malka
    Mariam Miriam Mordecai Moses Moshe Nachman Nissim Perl Pessel Pinchas
    Rachel Rahel Rebecca Rebekka Rifka Salomon Samson Sara Sarah Shlomo
    Shmuel Solomon Taube Yitzhak Zvi
  `),
  SK: words(`
    Jozef Jozefa Juraj Ján Michal Mikuláš Pavol Ľudovít Štefan
  `),
  UA: words(`
    Hanna Mariia Mykhailo Mykhaylo Mykola Nataliia Oleksandr Olena Vira
    Volodymyr Yaroslav
  `),
  BG: words(`
    Anastas Atanas Dimitar Filip Georgi Hristo Ivan Konstantin Manol Nikola
    Petar Stefan Todorka Vangeliya Vasil Zlata
  `),
  HR: words(`
    Franjo Ivo Josip Jovan Pavle Stevan Stojan Đuro
  `),
};

/** Написания, которые в стране свои, хотя стоят и в списке другого языка. */
const LOCAL_GIVEN: Record<string, Set<string>> = {
  SK: words(`
    Leopold Peter Pavel Karol Alexander Teodor Sebastian Joachim Tomáš
    Johanna Helena Paula Emília Klára Mária Antónia Terézia Cecília Regina
    Marína Gizela Edita Judita Oliver Dávid Benedikt Jakub Barbora Hugo
    Dorota Boris Igor Oleg Vladislav Eliška Miriam Ivan Filip Štefan
    Konstantin Xenia Kristína Valentin Marek Irena Tatiana Róza Pavlína Sára
  `),
  RO: words(`
    Theodor Paula George Marian Dan Elena Laura Lucia Irina Leopold
    Sebastian Albert Sara Miriam Mario Valentin Maria Ana Paul Victor
    Constantin Emilia Natalia Ecaterina Eugenia Teodor Sorin Stefan Anastas
    Filip Luca Sofia David Denis Alexandra Barbara
  `),
  HR: words(`
    Vladimir Igor Boris Karlo Pavao Valentin Leopold Hugo Bruno Paula Mario
    Dario Ivan Petar Nikola Marija Helena Konstantin August Klara Ella Laura
    Lea Josip Filip Anastas Klementina Ema Berta Sara Marta Oleg Stefan
    Franjo Đuro Ivo Stevan Jovan Pavle Stojan Zlata Magda Teodor Marino
    Joakim Roko Luka Karla Lucija Barbara Danijel Patricia Marina Elena
    Sebastijan Marian Andrea Antonio Gabrijel Vjera Zofija Benedikt Emil
  `),
  SI: words(`
    Karel Peter Vladimir Boris Igor Pavel Leopold Maks Hugo Bruno Paula
    Helena Robert Franjo Josip Ivo Filip Ivan Štefan Benedikt Valentin
    Avgust Marko Sara Maksimilijan Berta Hilda Elena Marija Marina Lea
    Barbara Aleksandra Sebastjan Jan Lina Nikola Mario Roza Laura Dorotea
    Meta Joachim Miriam Alojz Konrad Ludvik Dora
  `),
  LT: words(`
    Julius Paula Laura Helena Regina Marija Elena Sofija Paulina Benediktas
    Vladas Irena Aleksandra Tomas Johana Feliksas Evelina Sandra Valentinas
    Lina Erika Lidija Julija
  `),
  UA: words(`
    Boris Ivan Anton Roman Valentin Konstantin Marian Teodor Maksim Leonid
    Lev Marko Yaroslav Mykola Mykhailo Volodymyr Oleksandr Olena Nataliia
    Mariia Vira Hanna Stefan Filip Varvara Paulina Anastasiya Danilo Raisa
    Vadim Stanislav Artem Kateryna Zoya Zinayida Stefania Marina Xenia
    Aliona Boris
  `),
  BG: words(`
    Mikhail Vladimir Boris Konstantin Pavel Andrey Nikolay Georgy Kirill
    Valentin Vladislav Yordan Leonid Ivan Hristo Dimitar Georgi Vasil Atanas
    Petar Nikola Stefan Filip Manol Anastas Mariya Ekaterina Nadezhda
    Lyudmila Tatyana Lidiya Anastasiya Irina Galina Svetlana Yuliya Zoya
    Elena Evgenia Darya Sara Maria Todorka Vangeliya Zlata Paulina Emil
    Julian Lora Teodor Marian Mario Antonio Denis Aleksandra Bogdan Anton
    David Miriam Sofia Lazar Damyan Viktoriya Petra Laura Barbara Stojan
    Rumen
  `),
  HU: words(`
    Helena Paula Laura Albert Emma Johanna Edith Erik Barbara Andrea
    Alexandra Martin Patrik Roland Norbert Noel Krisztián Iván Hugó Bella
    Stefánia Magda Izabella Hanna Laura
  `),
  CZ: words(`
    Hugo Otto Walter Bruno Gustav Julius Theodor August Leopold Hubert Jan
    Jakub Pavel Bohuslav Sebastian Benedikt Marie Julie Emilie Helena Berta
    Paula Laura Ella Elsa Vladimír Marek Michal Ivan Filip Konstantin Marian
    Karolína Ondřej Regina Barbora Dorota Josefina Tobiáš Igor Vladislav
    Joachim Alice Marian Norbert Melchior Valentin Prokop Kamil Ludmila
    Rozina Michael Sára Mikuláš Marta Lucie Silvie Edita
  `),
  PL: words(`
    Hugo Bruno Albert Leopold Paula Helena Regina Maria Laura Barbara
    Joachim Melchior Walerian Konrad Jan Jakub Marian Hubert Sebastian
    Edward Dorota Berta Joanna Kasper Karolina Marta Emilia Eugenia Roman
    Stefan Hanna Natalia Anna Filip Antonina Sandra Marek Klementyna Irena
    Dawid Aleksandra Lidia Alicja Wanda Rozalia Pola Daria Olga Kamila
    Teresa Izabela Apolonia Tekla Salomea Beata Ewa Gustaw Oskar Robert Igor
  `),
  RU: words(`
    Konstantin Elena Maria Anna Ivan Filipp Anton Roman Mark Mariya Yaroslav
    Raisa Marina Zinaida Aleksandra Xenia Alexander Valentin German Iosif
    Nikolaj Lidia Natalia Ruslan Stanislav Bogdan Vladislav Vadim Danila
    Emilia Alexandra Regina Polina Mark Alexey Robert Albert Eduard
    Elizaveta Elizabeth
  `),
  GR: words(`
    Elena Alexander Sophia Irene Maria Eliza Andreas Michael Eugenia
    Alexandra Marina Marianna Natalia Theodora Sofia Eva Anna Leon Mary
    Loukas Victoria Stefanos Thomas Danae Margarita Filippos Barbara Lydia
    Xenia
  `),
  CY: words(`
    Elena Alexander Sophia Irene Maria Eliza Andreas Michael Eugenia
    Alexandra Marina Marianna Natalia Theodora Sofia Eva Anna Leon Mary
    Loukas Victoria Stefanos Thomas Danae Margarita Filippos Barbara Lydia
    Xenia Melanie Paola Andrea Emily Stephanie Christina Sophia
  `),
};

/** Фамилии. `DE` держит немецкие и еврейские вместе, `O` — случайные. */
const SURNAMES: Record<string, Set<string>> = {
  HU: words(`
    Adorján Andrassy Andrássy Antal Apponyi Balla Balog Balogh Balázs
    Barabás Baranyai Barkóczy Baross Bartha Belházy Beniczky Benyovszky
    Berde Bethlen Bihari Bodnár Bodor Bornemisza Boros Borovszky Bálint
    Bánffy Bíró Csajághy Csiky Csáky Czobor Daday Dessewffy Deák Dombay
    Draskovich Dávid Dérer Déri Elekes Erdélyi Erdődy Esterházy Faragó
    Farkas Fekete Ferenczi Ferenczy Feszty Fodor Forgách Fábry Fáy Földes
    Garay Gaál Greguss György Győrffy Gábor Gál Gáspár Görgey Hadik Hollósy
    Horváth Huszár Incze Jakab Jancsó Jekelfalussy Jeszenszky Juhász Justh
    Jókay Katona Kemény Kertész Kiss Konkoly-Thege Kornis Kovács Kozma
    Kubinyi Károlyi Kühár Lengyel Lovászy Lukács Lányi László Lázár Magyar
    Mednyánszky Mihalovich Mikes Mikó Molnár Máriássy Nagy Nedeczky Nemes
    Neméth Nyáry Nécsey Németh Ocskay Oláh Orbán Pap Papp Pataky Paál
    Pejácsevich Pongrácz Pálffy Rakovszky Reviczky Ruttkay Révész Sebestyén
    Semsey Simó Sipos Szabo Szabó Szapáry Szemere Szentiványi Szilágyi
    Szirmay Szmrecsányi Szontagh Sztáray Szántó Szász Székely Szőke Sándor
    Teleki Thuróczy Tóth Török Ugron Vajda Vajna Varga Veress Vermes Várady
    Wass Wesselényi Zeyk Zichy Ács
  `),
  DE: words(`
    Abbott Abraham Abramowitz Adler Aker Alexander Altmann Ancker Arndt Asch
    Auer Auerbach Bacher Baer Baron Bartsch Bauer Bayer Beck Becker Berg
    Berger Bergmann Berkman Bernstein Beskin Bitner Bloch Blumenthal Bondy
    Boor Borchardt Brandt Braun Bruck Buchholz Burhardt Böhm Cahan Carasso
    Cassirer Chajes Coburg Cohen Cohn Cui Daiches Dantzig Danziger Davidsohn
    Deutsch Doleschall Dubinsky Ehrlich Eisler Eisner Engel Engelhardt
    Epstein Eyb Falk Faller Fanta Feinberg Feldman Feldmann Fink Finn
    Fischer Fishbein Flegel Fleischer Florschütz Fraenkel Frank Frankfurter
    Freudenreich Freund Fried Friedländer Friedman Friedmann Friedrich
    Fränkel Fuchs Gabel Gerster Gessen Ginzberg Glaser Goldberg Goldberger
    Goldmann Goldschmidt Goldstein Golomb Gordon Gotha Gottlieb Graf Gresz
    Gross Grossmann Grünfeld Grünhut Gurevich Guttmann Haas Habsburg
    Habsburg-Lothringen Hafner Hager Hahn Haller Halperin Halpern Hamburger
    Hartmann Hecht Heller Herman Hermann Herrmann Hertz Heymann Hirsch
    Hirschberg Hirschfeld Hoffmann Hohenberg Holesch Homa Hoyos Hurwitz
    Hörschelmann Ibler Idelson Israel Jacobi Jacobsohn Jacoby Jaffe Jonas
    Joseph Kahn Kantorowicz Kaplan Katz Khuen Klausner Klein Koch Kogan Kohn
    Koller Kovner Kramberger Kramer Kraus Krause Krauss Krüger Kühn Lachmann
    Lampel Landau Lang Lange Langer Lederer Lehmann Lesser Levin Levinson
    Levitan Levy Lewin Lewy Lichtenstein Lipkin Lustig Luther Lux Láng Löbl
    Löwy Mahler Mandelshtam Marcus Margaliot Margolies Margolis Markus Matz
    Mayer Melamed Mendelsohn Merlin Meyer Michaelis Milleker Mindler
    Minkowski Moses Müller Neumann Petersen Pfeifer Pfeiffer Pick Pijade
    Pinkus Plater Pohl Pollak Popper Press Pumpyansky Rabinovich Rabinowitz
    Rappaport Rauch Reich Reimann Reiss Richter Riesenfeld Robinson Rosen
    Rosenbaum Rosenberg Rosenthal Roth Rubin Rubinstein Römer Sachs Sachsen
    Salem Salis Salomon Schach Schindler Schlesinger Schmid Schmidt
    Schneersohn Schneider Scholtz Schorr Schottländer Schreiber Schuller
    Schullerus Schultz Schulz Schuster Schwartz Schwarz Shapira Shapiro
    Silber Silberstein Silman Simon Singer Sofer Spitzer Stark Stein
    Steinberg Steiner Stern Sternberg Stock Struve Suppantschitsch Taussig
    Tur Wagner Walter Wassilko Weber Weil Weiss Weisz Wenckheim Werner
    Wiener Winter Wolf Wolff Wolpert Zelliger Ziegler Zimmermann von_Kothen
    von_Richthofen von_Waldstätten
  `),
  IT: words(`
    Albini Bartoli Caric Carli Carrara De_Franceschi Ferri Filippi Francisco
    Gigante Mazzoleni Mercina Miani Morpurgo Odescalchi Ossoinack Pavissich
    Peruzzi Pini-Corsi Politeo Rizzi Romano Smareglia Solitro Tacconi
    Tartaglia Tivaroni
  `),
  TR: words(`
    Aslan Aziz Bey Dervis Esmer Levent Pehlivan Sismanoglu Çami İnce
  `),
  O: words(`
    Chuchulain Dumblakov Tranka Škorpil
  `),
  CZ: words(`
    Nováček Čihák Škorpil
  `),
};

const LOCAL_SURNAMES: Record<string, Set<string>> = {
  HU: words(`
    Simon
  `),
  RO: words(`
    Roman Simon Dan
  `),
  CZ: words(`
    Fiala
  `),
  SI: words(`
    Simon
  `),
};

/** Фамилии, которые выдаёт окончание, а не список. */
const FOREIGN_ENDINGS: Record<string, RegExp> = {
  LT: /((ski|cki|wicz|ński|ska|cka)|(sky|ov|ich|vić|vič))$/,
  UA: /((ski|cki|wicz|ński|ska|cka)|(ov|ev|in|sky|ova|eva|ina))$/,
  GR: /(ov|ev)$/,
  CY: /(ov|ev)$/,
};
const GERMAN_ENDING = /(stein|mann|baum|sohn)$/;

/**
 * Средняя Азия, v0.44.0. Русские, украинские, немецкие, корейские и случайные
 * западные имена — один список на пять республик: своими они не бывают ни в
 * одной. `Ruslan`, `Timur`, `Elvira` и другие общие для мусульман бывшего
 * СССР имена считаются местными. Списки составлены чтением всех пулов.
 */
const CENTRAL_ASIA = new Set(["KG", "KZ", "TJ", "TM", "UZ"]);

const CENTRAL_ASIAN_FOREIGN_GIVEN = words(`
  Alexander Witalij Denis Andrej Alexandr Nikolay Aleksey Vladimir Aleksandr
  Sergey Valery Yevgeny Vladislav Dmitry Dmitriy Anton Pavel Roman Andrey
  Artyom Viktor Kirill Ivan Joel Georgi Igor Ilia Iuri Elijah Konstantin
  Mikhail Nikolai Oleg Danil Claude Robert Siergiej Vadim Anatoly Vitaly
  Vitus Vyacheslav Feliks Maksim David Davit Dawid Daniel Rafael Artur
  Albert Tamaz Rolan Ilya Nikita Stanislav Yury Daniil Gleb Leonid Yegor
  Gennady Georgy Vasily Eduard Eugen Pyotr Semyon Danila Bogdan Stepan
  Michail Matvey Fyodor Martin Mark Arkady Valentin Jan Ihor Iosif Ihar
  Iakov Jerry Henrik Kevin Heinrich Haruki Leonardo Grigory Lev Natan Nenad
  Nicolas Dustin Oskar Dmytro Petro Predrag Dimitry Demyan Darren Danylo
  Rostislav Rudolf Branko Brandon Boris Serhii Sviatoslav Arseny Anthony
  Andrew Vsevolod Aliaksandr Wilhelm Yaroslav Yawhen Aldin Yevhen Yura
  Zakhar Molik Gerasim Roger Arutyunyan Solomon Soslan Spartak Uladzislau
  Aliaksiej Aleksandre Waldemar Yannis Ignaty hope Adam Anastasiya Ekaterina
  Galina Karina Katerina Kristina Polina Sabine Vladislava Elena Olga Anna
  Arina Tatyana Jana Dariia Diana Angelique Angelina Evgenia Evgeniya
  Katharina Lyudmila Maria Nataliia Oksana Svetlana Valentina Veronika
  Viktoriya Xenia Yuliya Zita Alexandra Marina Yelena Irina Darya Aleksandra
  Nataliya Mariya Nadezhda Inna Yana Margarita Tamara Zhanna Antonina Alyona
  Yelizaveta Elizaveta Catherine Elizabeth Olesya Sofya Sofia Valeria
  Valeriya Valerie Varvara Lyubov Larissa Larisa Violetta Ida Ilyana Inessa
  Inga Faina Katarina Kateryna Korinna Adelaida Emma Elsa Lena Linda Ludmila
  Elianora Marian Dogmara Daniela Milana Mireia Daisy Christine Christina
  Camila Norah Olha Radmila Regina Romualda Roxanne Roksana Snezhana Anita
  Uliana Anabella Alla Alisa Vasilisa Victoria Vlada Vladlena Volha
  Yaroslava Yeva Agata Adelina Zoya Helena Lidia Hanna Jessica Lianna
  Fernanda Evelina Elina Marta Paola Renata Rita Yanina Ashley Anait Luisa
  Liliya Jelena Amalia
`);

const CENTRAL_ASIAN_FOREIGN_SURNAMES = words(`
  Kim Ivanov Kuznetsov Popov Li Tsoi Bondarenko Shevchenko Yakovlev Pavlov
  Vasilyev Litvinenko Medvedev Tarasov Rudenko Khokhlov Shchukin Sawitzki
  Savchenko Bogdanova Rypakov Alexandrov Sorokin Rublev Romanov Spiridonov
  Stepanenko Pushkaryov Petrov Novikov Nesterenko Morozov Miroshnychenko
  Mikheyev Mamonov Malyshev Lebedeva Lapina Vinokurov Kuzmin Kulakova Kozlov
  Babenko Koshkin Korolyov Kondratyev Kireyev Vorontsov Khromov Bogdanov
  Kharchenko Kazantsev Karpenko Yemelyanov Isachenko Ilyin Yevseyev
  Grigoryev Golubev Gavrilova Gavrilov Fyodorov Filimonov Li-Zhe-Yu Borowski
  Braun Bushaeva Bystrov Cheblakova Chernova Chorny Clemmons Danilina
  Dayneko Didic Dmitriyev Drobyshevsky Bogachyova Efremov Bochenski Fisher
  Fomichyov Gabyshev Blokhin Genin Germanovich Bezruchko Gorman Grigorenko
  Gruzdev Hammer Beresneva Ignatova Belkin Ivanchenko Izotov Jurado
  Kashechkin Balandin Bakanov Klemets Knecht Kolesnik Kolmakov Korshunov
  Kostenko Kozhanov Kruglik Kuchma Azarova Kupriyanova Le Levin Lipin
  Litvinov Loria Lutsenko Malgin Markin Matveyeva Ardalionova Moiseenko
  Muravyov Andreyeva Nedbaylo Nesterov Nikolayenko Novikova Obukhov Orlova
  Panarin Pepeljajew Petukhov Polovnikov Ponkratyev Postnikov Prokopenko
  Remkhe Rodichkin Romanova Rybakova Sarana Sedov Semenov Shaidorov Akolzin
  Sheyko Zuyev Shvedov Sinkowski Smolyakova Sokolov Sorokina Strelnikov
  Svedberg Tikhonova Tolochko Troitskaya Tydzytae Ustinovich Vitman Volodin
  Wiszniewska Yakovleva Yermolenko Zaharova Zemlyakov Zheleznyak Zhukov
  Zinovyev Tagoe Lazarev Maslova Jordan Wacker Bechterew Messmer Nagorny
  Mashkevitch Merk Agapov Berezovsky Bestawtae Bodrov Bondarets Borisov
  Borisova Bucher Bulgakov Chertkov Egen Fedoseev Glickman Gordeyev
  Artamonova Ari Kalman Kojo Kornilov Krupnyakov Lux Maier Pan Panov
  Petrashov Shcherban Shumeyko Sidorenko Sidorov Sirotkin Solomatina Tetteh
  Titov Tjapkin Usanov Veryovkin Vlasichev Volkov Zakharov Sukharev Taskin
  Matveyev Frank Ivanova Panfilov Levchenko Ovcharenko Gerasimenko Sysoyev
  Manasyan Knitel Andreyev Nikolayev Abramov Kovalenko Zoteev Chumakov
  Demyanenko Denisenko Dronin Duenas Dyatlov Boev Bocharov Filippov Fitz
  Folts Gokay Herrera Badalyan Istomin Jdanov Kalisher Avdeyev Kapadze
  Artemyev Khurshudyan Kiselyova Klishin Knyazev Kondratyuk Kopke Korneychuk
  Korobkov Kosmynin Kovalyov Kovalyova Kozak Kozlyuk Krushelnitskiy
  Kudryashov Kuskova Kutsenko Kuzin Kuznetsova Lobanov Makarov Markov Anton
  Borzov Mikhaylov Milano Modzmanashvili Mozgovoy Mushtakova Nazaryan Ni
  Pakina Park Pliego Ponomaryov Aleksin Safonov Savatyugin Afonin Serdyukov
  Sergeyev Shadrin Shchukina Aelbortae Silnova Skornyakov Smirnov Solomin
  Telegin Timofeeva Trofimova Vitt Volk Voronov Yurtseven Zaytsev Zhdanov
  Zhuravlyov Nazarenko Yassinskaya Gevorkyan Gorbunov Gouriev Gusev Schlegel Semyonova
`);

/**
 * Африка размечена наоборот: перечислены **свои** слова прежних списков, а
 * добор из africanLabelNames.ts свой целиком. Чужих здесь слишком много:
 * английских, бурских, датских, немецких и французских имён в одном списке
 * ЮАР за сотню.
 */
const AFRICAN_LOCAL_GIVEN: Record<string, Set<string>> = {
  NG: words(`
    Muhammad Ahmadou Aina Alhassan Ali Ibrahim Jibril Muhammadu Mustapha Nana
    Olumide Olumuyiwa Yusuf Fatima Maryam Oyinkansola
  `),
  GH: words("Kofi Kwabena Kwaku Kwame Kwasi Kweku Nana Yusuf Afua Yaa"),
  SN: words(`
    Amadou Ibrahima Lamine Alpha Bakary Bouna Fode Issa Malik Mamadou Mame
    Meissa Moussa Ngalandou Seydina
  `),
  ZA: words(""),
  ZW: words(`
    Tino Brighton Fikile Gugulethu Jekesai Makanaka Nomatter Kudakwashe
    Tinashe Sipho Thando Ayanda
  `),
};

for (const cell of ["19th_century", "20th_century", "21st_century"] as const)
  for (const gender of ["male", "female"] as const)
    for (const [country, names] of Object.entries(africanLabelNames[cell][gender]))
      for (const name of names) AFRICAN_LOCAL_GIVEN[country].add(name);

/**
 * Общие христианские имена нынешней Африки: есть хотя бы у двух стран из
 * Нигерии, Ганы, Кении и Уганды. `John` и `Grace` сегодня носят и зулу, и
 * шона, поэтому в XX–XXI веках они не чужие; `Pieter` и `Gavin` — чужие.
 */
const AFRICAN_COMMON_GIVEN = new Set<string>();
{
  const countries = new Map<string, Set<string>>();
  for (const cell of ["20th_century", "21st_century"] as const)
    for (const gender of ["male", "female"] as const)
      for (const country of ["NG", "GH", "KE", "UG"])
        for (const name of africanModern[cell][gender][country] ?? [])
          countries.set(name, (countries.get(name) ?? new Set()).add(country));
  for (const [name, found] of countries)
    if (found.size > 1) AFRICAN_COMMON_GIVEN.add(name);
}

/** У ЮАР и Зимбабве фамилии размечены по своим: чужих в списке большинство. */
const AFRICAN_LOCAL_SURNAMES: Record<string, Set<string>> = {
  ZA: words(`
    Witbooi Khumalo Dlamini Bhengu Mofokeng Mokoena Nkosi Tshabalala Mandela
    Ntuli Sithole Gwala Ndlovu Buthelezi Mahlangu Radebe Mthembu Vilakazi
    Mkhari
  `),
  ZW: words(`
    Moyo Ndlovu Ncube Mugabe Ngwenya Phiri Sibanda Dube Banda Matambanadzo
    Chihota Chitepo Hondo Hove Mahere Makamba Maraire Matsanura Mnangagwa
    Mpofu Ndiweni Nkomo Nyoni Mavunga
  `),
};
for (const [country, names] of Object.entries(africanLabelNames.surnames))
  for (const name of names) AFRICAN_LOCAL_SURNAMES[country].add(name);

/**
 * У Нигерии, Ганы и Сенегала — по чужим. Христианские имена отцов (`Samuel`,
 * `Daniel`) и фамилии прибрежных семей европейского письма (`Johnson`,
 * `Bartels`) здесь тоже чужие.
 */
const AFRICAN_FOREIGN_SURNAMES: Record<string, Set<string>> = {
  NG: words(`
    Johnson Davies Jackson Macaulay Williams Barber Barr Bill Bowyer Bradley
    Browne Christopher Cole Coquard Crowther Doherty Ehrhardt Girouard Glover
    Gollan Gowers Green Herrera Howe Jones Keating Lucas MacGregor Marshall
    Martin Martins Maxwell McCallum McCrear Pagener Payne Pearse Philip
    Phillips Randle Robertson Townsend Tugwell Veenstra de_Figueiredo John
    Daniel George Joseph Peters Samuel Adams Benjamin Benson David James
    Michael Solomon Paul Smith Taylor Thompson Brown Briggs Douglas Emmanuel
    Gabriel Moses Adam Dickson Dennis Edwards Godwin Henry Joshua Patrick
    Samson Vincent Antetokounmpo Braithwaite Coker Ezekiel Isaac Jonathan
    Lawson Simon Daniels Francis Friday Sunday
  `),
  GH: words(`
    Bartels Doyer Bamberg Barr Bradley Christaller Clerk Crabbe de_Leeuw
    de_Veer Du_Bois Ellis Grant Hall Hermans Hesse Huydecoper Last Reindorf
    Renner Ruhle Schroder Tak Thompson Tor Toupin Trip van_Dijk Vroom Wharton
    Adam Adams Arthur Hammond Benson Williams Hagan Johnson Nelson Forson
    Blankson Bossman Coleman Dadson Duncan Jackson Kingston Lawson Morgan
    Rawlings Taylor Barnes Bright Brown Bruce Chinery Collins Doe Elliott
    Erskine Foley Glover Hansen Hanson Hyde James Laing McCarthy Mends Mills
    Morrison Polley Sawyerr
  `),
  SN: words(`
    Molo Angoulvant Barr Berger Boilat Bradley Brueyre Dandy Dellorier Dodds
    Le_Gros Maurel Millet Pina Racine Aimable Carvalho Dias Lopez Moreau
  `),
};

/**
 * Северная Африка и Палестина, v0.46.0. Перечислены чужие: их меньше, чем
 * местных. Чужими считаются
 * - европейцы: французы, итальянцы, мальтийцы, испанцы, немцы;
 * - турецкое написание османских чиновников (`Recep`, `Koloğlu`). Арабское
 *   написание тех же имён местное, как и осевшие роды: `Karamanli`, `Bayram`;
 * - еврейские общины. Они жили здесь веками, но их имена — отдельный фонд,
 *   и в Восточной Европе еврейские имена тоже входят в эти 30%.
 *
 * Берберские имена и имена арабов-христиан (`Boutros`, `Canaan`) местные.
 * Слово, которое носили и мусульмане, и евреи (`Moussa`, `Haddad`,
 * `Allouche`), считается местным.
 */
const NORTH_AFRICAN_FOREIGN_GIVEN: Record<string, Set<string>> = {
  LY: words(`
    Ferit Zion Emrullah Muhittin Muzaffer Rasim Recep Sadettin Sadullah
    Suat Cenap
  `),
  DZ: words(`
    Auguste-Jules Roméo Théogène Christian Ezer Fraïm Elissa
  `),
  MA: words(`
    Amram Mosheh Refa'el
  `),
  TN: words(`
    Shion Zion Moshé Nessim Soso Vita Yacob Sophie
  `),
  PS: words(`
    Yoel Ariel Amram Jussuf Matityahu Menashe Rahamim Shemtob Yedidia
    İzzet Melih Hanania Tamar Myriam Vera
  `),
};

const NORTH_AFRICAN_FOREIGN_SURNAMES: Record<string, Set<string>> = {
  LY: words(`
    Talay Barkan Bitan Cammeo Koloğlu Kozanoğlu Lavi Tuğsavul Ürgüplü
  `),
  DZ: words(`
    Aboulker Ricoux Getten Fawtier Uhry Charbit Forzinetti Abbo Alberola
    Aucourt Aumeran Azoulay Badina Barbreau Béguet Belmondo Benayoun
    Binetti Blanchenay Bloc Boirac Bondis Bonello Borgeaud Borra Bouzat
    Boyau Broussouloux Bührer Capdepont Capot Carde Chelouche Cluny Coggia
    Colombani Cornuz Courtin Cribeillet Cuendet Cuttoli Dabat Danan
    Del_Santo Derrieu d'Espèrey Despierres Destenay Destremau Détrie
    Divisia Dorsenne Doyon Dufieux du_Pac Duranthon Elbaz Fenech Follacci
    Fourn Fourrier Fourtier Galy Gaudard Gazin Gensoli Gerbaud Grech Gregh
    Guelpa Guerrin Halimi Hauet Herfray Hontebeyrie Jahier Larras Liminana
    Machuel Maisonnet Male Mandeville Mandon Marguet Mazo Mesguich Monbrun
    Montader Morali Moreigne Morinaud Zoeller Nayrac Népoty Nouvion Œttly
    Ortuño Pallary Pérès Pignon Point Pozo Prevot Provençal Rattier
    Renucci Richepin Saint-Germain Salom Sardet Ségura Serda Sidos Smadja
    Steck Ténot
  `),
  MA: words(`
    Abuhatzeira Elbaz Benarroch Benchimol Ben_Harush Biton Cazès Abbou
    Elmaleh Ouaknine Zaguri Tietjen Benoliel Chimenti Diop
  `),
  TN: words(`
    Hacohen Fitoussi Chemla Brami Bismuth Bellaiche Bessis Bitan Boccara
    Borgel Boucherle Bouthoul Braïtou Catalanotti Danon Ghez Guez Hagège
    Haïk Houri Ledoulx Mascia Mazuz Nataf Saumagne Scalesi Scemama Samama
    Sfez Smadja Sitbon
  `),
  PS: words(`
    Hasson Navon Kaspi Amar Azoulay Bardaki Bassan Brisk Abbo Charlap
    Derviş Devrim Gohl Khakhmishvili Kimhi Mani Mattmüller Nadav Nathanson
    Rivlin Rohold Weissfisch Yelin Yellin Burla Adlerblum Knobel Avi
  `),
};

/**
 * Последние шесть стран правила, v0.47.0. Перечислены чужие. Чужими считаются
 * - в Финляндии шведские, немецкие и русские написания: `Gustaf`, `Lindberg`,
 *   `von Essen`. Их носили и шведоязычные финны, и сами финны до смены фамилий
 *   в 1906 году, но потолок считает язык слова. Имена, общие для обоих языков
 *   (`Emil`, `Oskar`, `Maria`), местные;
 * - на Мальте английские, немецкие и польские. Итальянские и сицилийские
 *   местные: `Camilleri` и `Giuseppe` здесь старше английского языка;
 * - в Уругвае и Парагвае итальянские, французские, немецкие, английские,
 *   португальские и славянские. Испанские, баскские, каталонские и галисийские
 *   местные, как и фамилии гуарани;
 * - в Пакистане индусские, сикхские, парсские и бенгальские. Мусульмане любого
 *   языка местные: пенджабцы, синдхи, пуштуны, белуджи, мухаджиры;
 * - в Египте европейцы, греки, армяне, евреи и турецкое написание (`Şerif`).
 *   Копты местные, осевшие сирийцы (`Khoury`, `Sabbagh`) тоже.
 */
const LAST_SIX_FOREIGN_GIVEN: Record<string, Set<string>> = {
  FI: words(`
    Johan Karl Gustaf Fredrik Wilhelm Axel Alexander Ernst Erik Anders Georg
    John Gunnar Arthur Gustav Theodor Nils Torsten Werner Walter Ivar Harald
    Ragnar Lars Leonard Reinhold Waldemar William Magnus Ludvig Berndt Albin
    Gösta Bernhard Oscar Victor Konrad Carl Hjalmar Vilhelm Knut Henrik Paul
    Fanny Augusta Sigrid Elin Elisabeth Charlotta Wilhelmina Signe Karin
    Mathilda Fredrika Alexandra Hedvig Ellen Louise Greta Hildur Gustava
    Lovisa Margareta Jenny Gerda Dagmar Ingeborg Edith Margit Josefina
    Vilhelmina Annie Constance Mary Ingrid Cecilia Emilie Emelie Elna
    Antoinette Rosina
  `),
  MT: words(`
    Percy Gerald Buchan Berkeley Cecil Edwyn Auguste Enrique Francisco Gustavo
    Franklyn Hannibal Horatio Ignác Ignacy Justin Lane Lauderdale Laurent
    Marmaduke Mikhail Nevill Otway Palmer Pierre Ramiro Achille Alfons
    Beatrix Blanche Juliet Eileen Hazel Joan Cynthia Joyce Lou Susan Ben
    Steven Noah Hannah Tracy
  `),
  UY: words(`
    Walter Washington Nelson Cläre Marcelle Marguerite Margarida Michella
    Alice Elizabeth Renée Fanny Mary Nelly Gladys Jonathan Brian Christian
    Enzo Stephanie Nicole Natalie Giovanna Antonella
  `),
  PY: words(`
    Karl Otto Wilhelm Walter William Emil Béla George Ivan János Johann
    Ampeliusz Alfred Léon Mark Mosè Nicolino Sampson António Fulgenzio Alice
    Renée Nathalie Joanna Eliza Nelly Marlene Richard Jessica Karen Nicole
    Pamela Erika Fiorella Antonella Elizabeth Christian
  `),
  PK: words(`
    Ram Sunder Amolak Mangharam Sadhu Shanti Tara Teja Nazlı
  `),
  EG: words(`
    Hafız Boghos Egizio Fotios Harutyun Iannis Koço Maximos Nubar Sabatino
    Şerif Siddons Troughton Jussuf Zeynep Tevhide Nazlı
  `),
};

/**
 * Английские формы на Мальте XIX века: язык гарнизона и чиновников. В XX веке
 * английский — второй государственный, и `Joseph` или `Mary` носят сами
 * мальтийцы: из 343 записей современных списков у людей с мальтийской
 * фамилией не встретилась лишь 31.
 */
const MALTA_ENGLISH_GIVEN = words(`
  George Joseph John William Henry Robert Paul Francis Alexander Charles
  Benjamin Augustus Cornelius Daniel Dominic Eddie Edmond Edmund Edward Andrew
  Francis_Xavier Frank Frederick Alfred Ignatius Albert Adrian Louis Michael
  Nicholas Patrick Peter Philip Roger Emmanuel Madeleine May Mabel Charlotte
`);

const LAST_SIX_FOREIGN_SURNAMES: Record<string, Set<string>> = {
  FI: words(`
    Snellman Johansson Forsman Lindberg Nyström Wrede Roos Wasastjerna
    Schauman Castrén Borg Järnefelt Heikel Nyberg Gripenberg Aminoff Ekman
    Lagus Blomqvist Jansson Hjelt Hildén Nylander Nordström Collan Lindfors
    Andersson Holmberg Lilius Thesleff Alfthan Reuter Donner Relander
    Furuhjelm Ehrnrooth Wegelius Gummerus Eklund Kyander Palmén Malm Runeberg
    Tigerstedt Sjöström Lindström Helenius Granfelt Bergroth Hellman
    Mannerheim Holmström Dahlström Tanner Sarlin Wallenius Pettersson
    Lindqvist Nordlund Zilliacus Ingman Stenbäck Neovius Fabritius Grotenfelt
    Stenberg Lindroos Elfving Bremer Ramsay Björkstén Björkenheim Westerlund
    Nordman Åström Brander Backman Krohn Ståhlberg Pipping Tawaststjerna
    Malmberg Karsten Nylund Palander Enckell Hackman Brofeldt Procopé
    Lindholm Warén von_Essen von_Bonsdorff Cajander Linder Krook von_Haartman
    Stjernvall Lavonius Holm Öhman Karlsson Eriksson Gustafsson Nyman Sirén
    Flink
  `),
  MT: words(`
    Whitmore Bland Strickland Renault Brenan Calvert Bary Chichester Cotter
    Davidson Defly Dieudé Dwane Finnerty Foster Fox-Pitt Hamilton Harding
    Hogan Howard Lane-Fox Lushington MacMahon Marks Matthews Mercer Miller
    Moynihan Ashe Nixon Alexander Adams Smith Telfer Tufnell Van_Straubenzee
    Williams Wolff Rappard Sachsen Mullen Gotha Butcher ffrench-Mullen Fawkes
    Coburg Holland Nicholl Collinson McGillivray Jackson Harper Dougall
    Sawyer
  `),
  UY: words(`
    Podestá Rossi Capurro Scarone Luisi Monteverde Barbieri Figari Piaggio
    Bayley Berta Varzi Ricaldoni Brown Armand_Ugón Bottaro Nebel Mondino
    Minelli Mezzera May Oxilia Panizza Peluffo Lombardi Larghero Penco
    Lamberti Piquet Lafone Laborde Abadie Jude Pittaluga Hamilton Giuria
    Giuffra Giot Giorgi Risso Gaminara Gaggero Aubriot Rubino Felde Fabini
    Barbagelata Barbot Baroffio Dupont Canessa Bianchi Ferrari Sanguinetti
    Solari Gallo Bruno Lombardo Campodónico da_Silva de_Mello dos_Santos
    Ribeiro Silveira Alves Freitas Vaz Abdala
  `),
  PY: words(`
    Bertoni Lynch Winther Barrett Belyayev Bozzano Bray Cadogan Da_Ponte
    Denis Friedmann Ageyev Gill Guggiari Harrison Hassler Kriege Milesi
    O'Leary Parodi Pellegrini Pfannl Ruffinelli Saguier Schaerer Spindler
    Stefanich Teleki Thompson Vischer Bruel Lloyd Codas Klassen Battaglia
    Chilavert
  `),
  PK: words(`
    Singh Advani Bahl Chatrik Gandhi Malkani Mehta Sahni Vaswani Bhatnagar
    Nehru Kaur Hossain Huq Shahidullah Chowdhury Choudhury Roy Sidhwa Kaiser
  `),
  EG: words(`
    Adès Gatteschi Bayles Abbo Appuhn Azaria Bacri Belimbau Cicurel
    Crookshank Delaquis Derché Deschizeaux Edrei Engros Favodon Formilli
    Frassinelli Frontali Giffen Graeber Hünersdorff Karaosmanoğlu Kasdaglis
    Kavafis Kliewer Massini Megglé Mosseri Özdemir Panayiotou Périchon Polat
    Pollonera Rumeau Schinazi Sinadino Sonnino Suarès Tashko Ungaretti
    Vernoni
  `),
};

/**
 * Аравия, Иордания и Судан, v0.54.0. Арабы любой страны местные. Чужие:
 * - в Аравии османские чиновники, выходцы из Западной Африки (`Hawsawi`), белуджи,
 *   персы, индийцы и пакистанцы; в Йемене и Бахрейне евреи;
 * - в Иордании европейские имена, боснийцы и курды;
 * - в Судане динка, нуэр и крещёные южане: до 2011 года страна была одна, но язык
 *   у них другой.
 */
const ARABIA_FOREIGN_GIVEN: Record<string, Set<string>> = {
  SA: words("Celalettin Şamil Abdülkadir Kami Atuf Muhtar"),
  YE: words("Vasfi Saadia"),
  OM: words(""),
  AE: words(""),
  QA: words(""),
  BH: words("Eunice Rehana"),
  KW: words(""),
  JO: words("Emily Natalie Stephanie Tia Hilda Mary Norma"),
  SD: words("Joseph George Peter Daniel James Deng Bol Arou"),
};
/** Без артикля: `Al-Balushi` и `al-Balushiyya` — одна фамилия. */
const ARABIA_FOREIGN_SURNAMES: Record<string, Set<string>> = {
  SA: words(`
    Akman Akyüz Arifin Chalabi Kansu Karasapan Safa Dehlavi Ojjeh Hawsawi Fallatah
    Barnawi Shanqiti
  `),
  YE: words("Arusi"),
  OM: words("Balushi Raisi Farsi"),
  AE: words("Khan Shah Meer Bloushi Blooshi Balooshi Zarouni Gargash Ghuloum"),
  QA: words("Ndao Abbasher Alnabawy Abel Radi Barshim Emadi"),
  BH: words("Khan Nonoo Jamshir Gerashi Merza Ghuloom Kooheji Kanoo"),
  KW: words(`
    Ashkanani Dashti Kandari Bushehri Asadallah Sebzali Buloushi Beloushi Ghaloum Qali
    Baqsami Farsi
  `),
  JO: words("Bushnak Karaki Farooqi"),
  SD: words("Deng Garang Adwok Bol Chuot Liol Yak Arop"),
};

/**
 * Чужое ли имя для страны Африки. Век важен: крещёных африканцев XIX века в
 * подсчёте десятки, и `John` там чаще служащий колонии, чем местный житель.
 */
export function isAfricanCommunityName(
  country: string,
  name: string,
  nineteenth: boolean
): boolean {
  const local = AFRICAN_LOCAL_GIVEN[country];
  if (!local || local.has(name)) return false;
  if (nineteenth) return true;
  return (country === "ZA" || country === "ZW") && !AFRICAN_COMMON_GIVEN.has(name);
}

/** Чужое ли имя для страны. Век важен только Мальте, см. MALTA_ENGLISH_GIVEN. */
export function isCommunityName(
  country: string,
  name: string,
  { nineteenth = false }: { nineteenth?: boolean } = {}
): boolean {
  if (CENTRAL_ASIA.has(country)) return CENTRAL_ASIAN_FOREIGN_GIVEN.has(name);
  if (country in NORTH_AFRICAN_FOREIGN_GIVEN)
    return NORTH_AFRICAN_FOREIGN_GIVEN[country].has(name);
  if (country in ARABIA_FOREIGN_GIVEN) return ARABIA_FOREIGN_GIVEN[country].has(name);
  if (country in LAST_SIX_FOREIGN_GIVEN)
    return (
      LAST_SIX_FOREIGN_GIVEN[country].has(name) ||
      (nineteenth && country === "MT" && MALTA_ENGLISH_GIVEN.has(name))
    );
  const own = LANGUAGE[country];
  if (!own || LOCAL_GIVEN[country]?.has(name) || GIVEN[own]?.has(name)) return false;
  return Object.entries(GIVEN).some(([language, names]) => {
    // Болгарские и хорватские формы — чужие только там, где их не спутать
    // со своими: `Ivan` и `Stefan` есть почти у всех славян.
    if (language === "BG" && country !== "GR" && country !== "CY") return false;
    if (language === "HR" && ["SI", "BG", "RO"].includes(country)) return false;
    return names.has(name);
  });
}

/** Чужая ли фамилия для страны. */
export function isCommunitySurname(country: string, surname: string): boolean {
  if (CENTRAL_ASIA.has(country)) return CENTRAL_ASIAN_FOREIGN_SURNAMES.has(surname);
  if (country in AFRICAN_LOCAL_SURNAMES)
    return !AFRICAN_LOCAL_SURNAMES[country].has(surname);
  if (country in AFRICAN_FOREIGN_SURNAMES)
    return AFRICAN_FOREIGN_SURNAMES[country].has(surname);
  if (country in NORTH_AFRICAN_FOREIGN_SURNAMES)
    return NORTH_AFRICAN_FOREIGN_SURNAMES[country].has(surname);
  if (country in ARABIA_FOREIGN_SURNAMES)
    return ARABIA_FOREIGN_SURNAMES[country].has(
      surname.replace(/^al-/i, "").replace(/iyya$/, "i")
    );
  if (country in LAST_SIX_FOREIGN_SURNAMES)
    return LAST_SIX_FOREIGN_SURNAMES[country].has(surname);
  if (!(country in LANGUAGE) && country !== "RS") return false;
  if (LOCAL_SURNAMES[country]?.has(surname)) return false;
  return (
    Object.entries(SURNAMES).some(
      ([language, names]) => language !== country && names.has(surname)
    ) ||
    (FOREIGN_ENDINGS[country]?.test(surname) ?? false) ||
    (country !== "HU" && GERMAN_ENDING.test(surname))
  );
}

function cap(
  names: string[],
  foreign: (name: string) => boolean,
  size: (local: string[]) => number = (local) => local.length
): string[] {
  const local = size(names.filter((name) => !foreign(name)));
  // Чужих столько, чтобы они были 30% от итога, а не от местных.
  let room = Math.floor((local * COMMUNITY_SHARE) / (1 - COMMUNITY_SHARE) + 1e-9);
  return names.filter((name) => !foreign(name) || room-- > 0);
}

export const capCommunityNames = (country: string, names: string[]) =>
  cap(names, (name) => isCommunityName(country, name));

export const capCommunitySurnames = (country: string, names: string[]) =>
  cap(
    names,
    (name) => isCommunitySurname(country, name),
    // Считается пол, которому местных досталось меньше: греческие Samaras и
    // Zervos женской формы не дают, и по общему счёту у гречанок чужих
    // выходило 38%. `Novotná` рядом с `Novotný` — та же фамилия, не вторая.
    (local) => {
      const base = local.filter((name) => surnameGender(country, name) !== "female");
      const forWomen = base.filter(
        (name) =>
          surnameGender(country, name) !== "male" ||
          feminineForms(country, name).length > 0
      );
      return Math.min(base.length, forWomen.length);
    }
  );

type ByCountry = Record<string, string[]>;

/** Все страны набора под потолком, без добора из современных фамилий. */
export const cappedSurnames = (byCountry: ByCountry) =>
  mapCountries(byCountry, capCommunitySurnames);

const mapCountries = (
  byCountry: ByCountry,
  change: (country: string, names: string[]) => string[]
): ByCountry =>
  Object.fromEntries(
    Object.entries(byCountry).map(([country, names]) => [
      country,
      change(country, names),
    ])
  );

export const cappedNames = (
  byCountry: ByCountry,
  century: { nineteenth?: boolean } = {}
) =>
  mapCountries(byCountry, (country, names) =>
    cap(names, (name) => isCommunityName(country, name, century))
  );

export const cappedAfricanNames = (
  byCountry: ByCountry,
  { nineteenth }: { nineteenth: boolean }
) =>
  mapCountries(byCountry, (country, names) =>
    cap(names, (name) => isAfricanCommunityName(country, name, nineteenth))
  );

/** Столько местных фамилий должно быть у страны, чтобы добор не понадобился. */
const ENOUGH_LOCAL_SURNAMES = 60;

/**
 * Фамилии XIX века под потолком. Местных там местами мало — у Словакии 23, —
 * и без добора потолок оставил бы тридцать фамилий на страну. Поэтому к ним
 * добавляются местные фамилии современного списка: фамилии наследуются.
 */
export const cappedPeriodSurnames = (byCountry: ByCountry, modern: ByCountry) =>
  mapCountries(byCountry, (country, names) => {
    const local = names.filter((name) => !isCommunitySurname(country, name));
    const added =
      local.length >= ENOUGH_LOCAL_SURNAMES
        ? []
        : (modern[country] ?? []).filter(
            (name) =>
              !names.includes(name) &&
              !isCommunitySurname(country, name) &&
              surnameGender(country, name) !== "female"
          );
    return capCommunitySurnames(country, [...names, ...added]);
  });

/**
 * Регион, где под потолок и добор попадают не все страны, а только перечисленные
 * в `added`; остальные остаются как посчитаны.
 */
export const withCappedPeriodSurnames = (
  counted: ByCountry,
  added: ByCountry,
  modern: ByCountry
): ByCountry => ({
  ...counted,
  ...cappedPeriodSurnames(
    withLabelNames(
      Object.fromEntries(
        Object.keys(added).map((country) => [country, counted[country] ?? []])
      ),
      added
    ),
    modern
  ),
});

/** То же для готовой ячейки, где страны идут вперемешку. */
export function cappedEntries<T extends { name: string; culture?: string }>(
  entries: T[]
): T[] {
  const byCountry: ByCountry = {};
  for (const { culture, name } of entries) (byCountry[culture ?? ""] ??= []).push(name);
  const kept = new Map(
    Object.entries(cappedNames(byCountry)).map(([country, names]) => [
      country,
      new Set(names),
    ])
  );
  return entries.filter(({ culture, name }) => kept.get(culture ?? "")!.has(name));
}
