/**
 * Чистка списков реализма (v0.64.1): слова, которые подсчёт принял за имена.
 *
 * Списки приходят из выгрузок (json в data-import и ts-файлы, собранные из них),
 * и сами выгрузки мы не правим: новый импорт вернул бы мусор на место. Поэтому
 * решения лежат здесь и применяются при загрузке — к именам в realistic.ts, к
 * фамилиям в realisticSurnames.ts и realisticPeriodSurnames.ts, до того как из
 * мужских форм строятся женские.
 *
 * Убираем только то, что не имя, не из этой страны и не из её общин, стоит не в
 * том поле или искажено так, что верного вида не восстановить. Редкость — не
 * причина. Чистка идёт после потолка общин (communities.ts): иначе на место
 * убранных слов поднялись бы чужие имена из отрезанного хвоста.
 *
 * Строка — «культуры поле: слова», пробел внутри слова пишется как `_`.
 */
export type NameField = "male" | "female" | "surnames";

/** Не имена: обычные слова, вандализм, названия мест, пометки «младший» и «внук». */
const NOT_NAMES = `
  PT,BR surnames: Júnior
  BR surnames: Filho
  DO male: Papa
  CL female: Winétt
  DZ male: Mahieddine_Bachtarzi
  LB surnames: blacksmith
  SY surnames: Kinetic Omar_al-Ali
  ET female: Hibotep
  GH surnames: Last Trip Tor Tak
  india male: Gujarat
  IN female: Kalamandalam Kaviyoor Sikkil
  india surnames: Founder General House Hyderabad Limited Organisors Private Pit ush Kashmir
    Mewar Satara Dihli
  japan female: Monrimonnyu
`;

/** Титулы, должности и обращения. Титул ставит генератор, вторым он не нужен. */
const TITLES = `
  mena male: Shaykh Sheikh Qadi Hajj Hadj Hajib Khatib Aqa Khan
  ottoman male: Ahmed-Pasha Semiz Seytan Kemankes Kalaylikoz Musahip Sarhos
  DZ female: Cheba
  anatolia_greek female: Megalo
  IR surnames: Khanum
  TR surnames: Bey Efendi Pasha
  ET male: Abune Prince
  ET female: Woizero Emahoy Princess
  IN male: Saw
  india male: Jathedar Ustad Sahibzada Mulla
  IN female: Miss Mrs Naw
  CY surnames: Bey
`;

/** Обрывки: частица без имени, половина титула или составной фамилии. */
const FRAGMENTS = `
  MT surnames: Sachsen Gotha
  HR surnames: Sachsen Gotha Coburg
  BR surnames: Gotha
  PT female: Gonzaga Xavier_de_Paula de_Jesus Jesus
  BR female: Gonzaga Xavier_de_Paula
  CU female: del_Carmen
  spanish_america female: Borja
  central_asia male: Ebu
  IQ male: Abu
  LB male: Ibn
  mena male: Abw Abou
  IQ female: Umm
  DZ female: Lla
  IQ surnames: Al-Deen al-Din
  LB surnames: al-Din
  PS surnames: Abu
  SY surnames: al-Sud
  mena surnames: al-Dawlah al-Ulama al-Nisa al-Nun al-Thalith al-Abidin al-Mamalek
    al-Ramadhan al-Salihiya al-Mardawiya al-Jawshan
  ottoman surnames: Abapus-I Bayram-I Nimetullah-I Saban-I
  KE male: Arap
  IN male: Mohd Abdus
  PK male: Uddin
  india surnames: Tarka Ara Xah
  EG,IQ,LY,MA,PS,SY male: Abd
  EG,MA male: Abdel
  IQ,LY,SY male: Abdul
`;

/** Не из этой страны и не из её общин: путешественники, чиновники, ошибки карточек. */
const FOREIGN = `
  IS surnames: Cahill Gaetz Köcher Morini Meulenberg Strada Frede Forberg Julius Smith Hoppe
  MT male: Ignác Francisco Enrique
  MT surnames: ffrench-Mullen Van_Straubenzee Rappard Dieudé Renault Defly
  HR surnames: Habsburg Habsburg-Lothringen Hoyos Salis
  LU female: Rafaela Micaela Maria_Ana_do_Carmo Inês Inácia Henrique Gonzaga Eulália
    Bernardina Joana Isabel Leopoldina Malvīne
  IT surnames: Borbón-Dos_Sicilias
  BG female: nerea Majella Yonne Maria_Pia Flore
  BG male: Nicholas
  BG surnames: Chuchulain Tranka
  HR female: Nerea Raineria Renée Maria_Francesca Olívia Josie Mariam Yelena Konstance
  HR male: Mykhailo
  GR female: Juana
  GR male: Foma
  CY male: Francisco Louis
  CY surnames: Cariddi Constantin
  SI male: John Frank
  CU female: Concepció
  PY male: Ampeliusz János Béla Mosè
  EC male: Béla
  CL female: Karméla
  UY female: Cläre
  brazil surnames: Abbott Blauw Fabritius Doux Chamberlain Marmontel Riedel
  DO surnames: Chassériau Conduché Hohlt Ekman Noelting Mayran Metz
  EC surnames: Fisch Moritz
  PY surnames: Teleki
  VE surnames: Aagaard Krychevskyi Lutowski Melbye Harrassowitz Gerstl Hämmerle Heyden
    Betegh
  KG male: Claude Elijah Joel
  UZ male: Roger Yannis
  SU male: Ludwik
  KG female: Angelique Zita Katharina
  KZ female: Janelle
  UZ female: Jessica Luisa
  KG surnames: Bestawtae Bucher Jordan Tagoe Messmer
  UZ surnames: Duenas Fitz Gokay Herrera Milano Kopke
  IQ male: Philippe-Jacques
  LB male: Agag Flaviano Mikel
  SY male: José_Elías
  mena male: Auguste
  LB female: Satomi
  LB surnames: Greenewalt Hewes Schauffler Speich Wildenbruch
  IR surnames: Adamkiewicz Alpiger Groseclose MacIvor Kargareteli Qazıyeva
  IQ surnames: Scher Wartmann
  EG surnames: Appuhn Kliewer Hünersdorff Graeber Engros Megglé
  PS surnames: Mattmüller Rohold
  MA surnames: Tietjen
  QA surnames: Abel
  ET male: Kfir Lionel Sancho Shantam Bhan Lorenzo Lucien Mickael Kamuzu Theo
  GH male: Burghardt
  KE male: Catullo
  NG male: Remigio
  SN male: Dutty
  ET female: Astrid
  GH female: Gizella
  KE female: Elsebeth Mirella Kalonzo
  SN female: Majken Manolita
  GH surnames: Du_Bois Toupin
  NG surnames: Girouard Gowers Ehrhardt Coquard Pagener Veenstra Herrera McCrear
  KE surnames: Brunlehner Trzebinski
  ET surnames: Vassallo Bohm
  india male: Adrianus Antonie Baltus Dawsonne Ernst Henricus Jeronis Johan Laurens Nicolaas
    Pieter Hakob
  india surnames: Cornelius Erberveld Franciscus Frederik Guillaume Gustaf Jacobsz Jonge
    Josef Krayenhoff Leur Lier Mossel Rudolphus Sadelijn Sohsten Spanoghe
  japan male: Adams Xuanjian Seongwang
  japan surnames: James Mancio Buyeo
  BO surnames: Wex von_Kries
  CY female: Grace
`;

/** Имя другого пола. */
const WRONG_GENDER = `
  FR male: Renée
  BE,FR,LU,NL male: Marie
  AT,BE,DE,ES,IT,LU,MT,NL,PT,CO,EC male: Maria
  ES,BO,EC,MX,PE male: María
  PT male: Celeste
  PT female: Jose José
  US female: George Lewis Cecil Alden Gray
  BO male: Else
  CO female: Maximiliano
  CR male: Luz
  PY male: Eduvigis
  central_asia male: Domalak
  mena male: Hajar Zahrah
  EG,LB,TN female: Hamada
  CD,CM male: Marie
  CD female: Bill
  CI female: Emile
  india male: Abirami
  india surnames: Honnamma Chennamma Giriyamma Sankavve Viranavve Nanaki
  japan female: Tadamitsu Nagatsugu
  BE male: Fastraad
  TR female: Halim
`;

/** Фамилия среди личных имён. */
const SURNAMES_AMONG_GIVEN = `
  PT male: Costa Ferreira
  MT male: Buchan Berkeley
  US male: Williams Brown Johnson Thompson
  CU female: Cunningham
  brazil male: Azevedo Fredericksen Baptista
  SU male: Orazow
  EG male: Siddons Troughton
  india male: Pillai
  japan male: Mishima Kiyokawa Momokawa Kameda Kushimoto Shimosato Kamitsukeno Kadobe Hieda
    Fujinami
  japan female: Kushihashi Fuwa Iwashiro
  PY male: Sampson
`;

/** Личное имя среди фамилий. */
const GIVEN_AMONG_SURNAMES = `
  japan surnames: Fūgai Genjun Teisai Tokifusa Yasukage Sanetada Seitoku
`;

/**
 * Искажённое — в верный вид: чужая транслитерация (`Scharipow`), потерянные
 * диакритики (`Jose` рядом с `José`), знаки научной записи (`Faraḥ`), частицы.
 * Если верный вид в списке уже есть, слово остаётся одно.
 */
const RESPELLED = `
  IS female: Bjørg=Björg Katrin=Katrín Dora=Dóra Juliana=Júlíana
  IS surnames: Eyolfson=Eyjólfsson Gislason=Gíslason Olafsson=Ólafsson
    Kristjansson=Kristjánsson Josefsson=Jósefsson Oskarsson=Óskarsson Bjornson=Björnsson
    Thorsteinson=Thorsteinsson
  IS male: Skuli=Skúli Magnus=Magnús Johannes=Jóhannes
  PT female: Edīte=Edite María=Maria Ines=Inês Luisa=Luísa Barbara=Bárbara Angela=Ângela
    Fatima=Fátima Sofía=Sofia Julia=Júlia Emilia=Emília Natalia=Natália Cecilia=Cecília
    Claudia=Cláudia Olivia=Olívia Silvia=Sílvia Monica=Mónica Virginia=Virgínia
    Patricia=Patrícia Vania=Vânia Jessica=Jéssica Tania=Tânia Sonia=Sónia
  BG surnames: Rajtschew=Raychev Nikolow=Nikolov Dančov=Danchov Danowski=Danovski
  GR surnames: Zaimīs=Zaimis Simítis=Simitis Papandréou=Papandreou
  GR,CY male: Nikólaos=Nikolaos
  GR female: Sofía=Sofia
  LT female: Grazhina=Gražina
  RU surnames: Obolenski=Obolensky Vvedenski=Vvedensky Janowski=Yanovsky Magomedow=Magomedov
  CL,PE,VE male: Nikanor=Nicanor
  UY female: Léonor=Leonor Angela=Ángela
  VE female: Héléna=Helena
  US surnames: García=Garcia
  KG,KZ male: Siergiej=Sergey
  KZ,UZ male: Michail=Mikhail
  UZ male: Aliaksiej=Aleksey Uladzislau=Vladislav Waldemar=Vladimir
  TJ male: Witalij=Vitaly Andrej=Andrey Alexandr=Alexander
  KG female: Fátima=Fatima
  KG surnames: Bechterew=Bekhterev Begalijew=Begaliyev Kyjlybajew=Kyilybayev
  KZ surnames: Sawitzki=Savitsky
  TJ surnames: Osimí=Osimi Magomedow=Magomedov
  TJ,UZ surnames: Scharipow=Sharipov Scharipowa=Sharipova
  UZ surnames: Saymardanef=Saymardanov Berdiyew=Berdiyev
  TM surnames: Gouriev=Guriev
  EG male: Asis=Aziz Abd-al-Wàrith=Abd_al-Warith Abd-al-Alim=Abd_al-Alim
  IL male: Mosche=Moshe Pesaḥ=Pesach
  IQ male: farhan=Farhan Blasem=Blasim Mawlūd=Mawlud Sidqī=Sidqi
  LB male: Jubrān=Jubran Yūḥannā=Yuhanna Faraḥ=Farah
  LY male: Chalifa=Khalifa
  SY male: Gibrán=Gibran Eḥsan=Ehsan Tāj_al-Dīn=Taj_al-Din
  MA male: Al-Mahdī=Al-Mahdi
  mena male: Amrw=Amr Jaryr=Jarir Jhyr=Jahir Hywyh=Haywayh Bstam=Bistam Iusf=Yusuf
    Yusf=Yusuf Abu-L-Hassan=Abu_al-Hasan Abil-Saj=Abu_al-Saj Abd_Allah=Abdallah
    Abd-Allah=Abdallah Abd_Alwahid=Abd_al-Wahid Abd_Almumin=Abd_al-Mumin
    Abd-al-Baqi=Abd_al-Baqi Abu_Aljaysh=Abu_al-Jaysh Abi_Talib=Abu_Talib Abi_Bakr=Abu_Bakr
    Abi_Sufyan=Abu_Sufyan Abi_al-As=Abu_al-As Abi_al-Afiyah=Abu_al-Afiyah
    Abi_Salama=Abu_Salama Abi_Waqqas=Abu_Waqqas Abi_Muslim=Abu_Muslim Abi_Mansur=Abu_Mansur
    Abi_Sadiq=Abu_Sadiq Abi_Dawud=Abu_Dawud Abi_Zayd=Abu_Zayd Abi_al-Lutf=Abu_al-Lutf
    Abi_al-Izz=Abu_al-Izz Abi_Sharif=Abu_Sharif Abi_Mahalli=Abu_Mahalli
  IL female: Šošana=Shoshana
  LB female: Ḥabbubah=Habbubah Leïlah=Leila
  EG female: Amīna=Amina
  LB surnames: nwyhḍ=Nuwayhid Abkāriyūs=Abkariyus Abū_Shaqrā=Abu_Shaqra Dabbās=Dabbas
    Jubrān=Jubran çelebi=Chalabi
  IR surnames: Minassjan=Minassian Qacar=Qajar
  IQ surnames: az-Zahāwī=al-Zahawi
  IL surnames: Ḥazzan=Hazzan
  IL,PS surnames: Jawharīyah=Jawhariyyeh
  PS,JO surnames: Qalqīlī=Qalqili
  MA surnames: Al-Kattānī=al-Kattani
  SY surnames: Bayṭār=Baytar Zuhdī=Zuhdi
  TN surnames: bin_Ali=Ben_Ali
  ET male: Mosche=Moshe Jakoub=Yaqob
  ET female: Maji-da=Majida
  NG surnames: Antetokounmpo=Adetokunbo
  ET surnames: Ghevre=Gebre
  CD surnames: LuaLua=Lualua
  IN male: Enkateshwarlu=Venkateshwarlu Hafız=Hafiz
  IN,PK,IR,IQ,LB,SA male: Abd_al-Karīm=Abd_al-Karim
  india male: La'lchand=Lalchand
  JP male: Koichi=Kōichi Koji=Kōji Kozo=Kōzō Ichiro=Ichirō Jiro=Jirō Saburo=Saburō
    Shiro=Shirō Shoji=Shōji Shozo=Shōzō Shuichi=Shūichi Shuji=Shūji Shuya=Shūya Toru=Tōru
    Yuichi=Yūichi Yuji=Yūji Taro=Tarō Keichi=Keiichi Kenichi=Ken'ichi Shinichi=Shin'ichi
    Junichi=Jun'ichi Kinichi=Kin'ichi
  JP female: Kyoko=Kyōko Shoko=Shōko Yuko=Yūko
  JP surnames: Matsūra=Matsuura
  CN surnames: Miào=Miao Shū=Shu Tán=Tan Zuǒ=Zuo Zōng=Zong Gūwalgiya=Guwalgiya
  china surnames: Lv=Lü Aixinjueluo=Aisin_Gioro Fucha=Fuca Guaerjia=Guwalgiya
    Yiergenjueluo=Irgen_Gioro Jueluo=Gioro
  british_america female: Isabela=Isabella Hendrietta=Henrietta
  CY surnames: Haggipavlou=Hadjipavlou Haggigrigoriou=Hadjigrigoriou
  FR male: Andre=André Etienne=Étienne Sebastien=Sébastien Jerome=Jérôme Frederic=Frédéric
    Stephane=Stéphane Cedric=Cédric Eric=Éric Emile=Émile Leon=Léon Edouard=Édouard
    Regis=Régis Gerard=Gérard Joel=Joël Noel=Noël Raphael=Raphaël Clement=Clément
    Mickael=Mickaël Gregory=Grégory
  FR female: Genevieve=Geneviève Helene=Hélène Valerie=Valérie Veronique=Véronique
    Michele=Michèle Daniele=Danièle Evelyne=Évelyne Regine=Régine Aurelie=Aurélie
    Elodie=Élodie Stephanie=Stéphanie Emilie=Émilie Elise=Élise Edith=Édith Lea=Léa
    Agnes=Agnès Beatrice=Béatrice
  canada_fr female: Genevieve=Geneviève Emilie=Émilie Stephanie=Stéphanie Edith=Édith
    Melanie=Mélanie
  canada_fr male: Eric=Éric
  BE male: Andre=André Etienne=Étienne Sebastien=Sébastien Jerome=Jérôme Frederic=Frédéric
    Cedric=Cédric Edouard=Édouard Eric=Éric Emile=Émile Leon=Léon
  BE female: Veronique=Véronique Cecile=Cécile Helene=Hélène Eliane=Éliane Celine=Céline
    Amelie=Amélie Emilie=Émilie Eugenie=Eugénie Josephine=Joséphine Clemence=Clémence
  LU male: Frederic=Frédéric Edouard=Édouard
  LU female: Joelle=Joëlle
  FR surnames: García=Garcia Andre=André Gerard=Gérard
  PT male: Joao=João Alvaro=Álvaro Antonio=António Antônio=António Luis=Luís Andre=André
    Jose=José Tomas=Tomás Mario=Mário Vitor=Vítor Sergio=Sérgio Raúl=Raul Anibal=Aníbal
    Angelo=Ângelo Helder=Hélder Amilcar=Amílcar Candido=Cândido Oscar=Óscar
    Virgilio=Virgílio Octavio=Octávio Rubén=Rúben Ruben=Rúben Fabio=Fábio Kévin=Kevin
    Joël=Joel
  PT surnames: Da_Silva=da_Silva Da_Ponte=da_Ponte García=Garcia
  BR surnames: García=Garcia
  BR male: António=Antônio Antonio=Antônio
  BR female: Cecilia=Cecília Julia=Júlia Emilia=Emília
  brazil male: Antonio=Antônio
  ES,MX male: Jose=José
  ES male: Martin=Martín Jesus=Jesús Angel=Ángel Jose_Antonio=José_Antonio Victor=Víctor
    Raul=Raúl Oscar=Óscar Marti=Martí Ruben=Rubén Adrian=Adrián Felix=Félix Ramon=Ramón
    Ivan=Iván
  ES female: Lucia=Lucía Angela=Ángela Sofia=Sofía
  CO male: Tomas=Tomás Benjamin=Benjamín
  CU male: Ramon=Ramón Angel=Ángel Oscar=Óscar
  EC male: Victor=Víctor Alvaro=Álvaro Oscar=Óscar
  PR male: Felix=Félix
  AR,VE,BO,CL,UY male: Oscar=Óscar
  PY male: Serafin=Serafín Ivan=Iván António=Antonio
  CU female: Rosalia=Rosalía Eloisa=Eloísa Maria_Teresa=María_Teresa
  CL female: Lucia=Lucía Maria_Teresa=María_Teresa Maria_del_Rosario=María_del_Rosario
  PE female: Maria_Josefa=María_Josefa
  BO female: Ana_Maria=Ana_María Aida=Aída
  AR,CL,CO,CU,MX,PE,UY,VE female: Maria=María
  ES surnames: Garcia=García Rodriguez=Rodríguez Martinez=Martínez Martin=Martín
  DO surnames: Garcia=García Martinez=Martínez Henriquez=Henríquez Mejia=Mejía
  MX surnames: Garcia=García Rodriguez=Rodríguez Dominguez=Domínguez
  CU surnames: Rodriguez=Rodríguez
  CR,MX surnames: Fernandez=Fernández
  EC,UY surnames: Martinez=Martínez
  CR surnames: Jimenez=Jiménez
  CO surnames: Alvarez=Álvarez
  UY surnames: Pena=Peña
  PY surnames: Benitez=Benítez Colman=Colmán
  TR male: Huseyin=Hüseyin Ismail=İsmail Ibrahim=İbrahim Omer=Ömer Suleyman=Süleyman
  TR female: Ayse=Ayşe
  TR surnames: Aydin=Aydın Ozdemir=Özdemir Ozturk=Öztürk Dogan=Doğan Celik=Çelik Kilic=Kılıç
    Yucel=Yücel Cakir=Çakır Guler=Güler Isik=Işık Yazici=Yazıcı
  SK female: Beata=Beáta Ludmila=Ľudmila Antonia=Antónia Olga=Oľga Karolina=Karolína
  SK male: Robert=Róbert
  CZ female: Karolina=Karolína Klara=Klára
  RO male: Stefan=Ștefan
  NL surnames: De_Jong=de_Jong De_Vries=de_Vries Van_den_Berg=van_den_Berg Van_Dijk=van_Dijk
    Van_Dyk=van_Dyk De_Boer=de_Boer De_Groot=de_Groot Van_Leeuwen=van_Leeuwen De_Wit=de_Wit
    De_Graaf=de_Graaf Van_der_Meer=van_der_Meer Van_der_Veen=van_der_Veen
    Van_der_Linden=van_der_Linden De_Bruin=de_Bruin De_Bruijn=de_Bruijn
    Van_der_Hoek=van_der_Hoek De_Graaff=de_Graaff De_Waard=de_Waard
    Van_Doorninck=van_Doorninck
  BG male: Stojan=Stoyan Ilija=Iliya
  BG female: Nadja=Nadya Katja=Katya Nadejda=Nadezhda Manja=Manya
  RU male: Nikolaj=Nikolai
  RU female: Marija=Maria
  KZ female: Aischa=Aisha
  UZ female: Ajnur=Aynur
  GR male: Ioánnis=Ioannis
  CR male: Luís=Luis
`;

function parse(text: string): Map<string, string[]> {
  const byKey = new Map<string, string[]>();
  let keys: string[] = [];
  for (const token of text.trim().split(/\s+(?=\S+ (?:male|female|surnames):)/)) {
    const [head, words] = token.split(":", 2);
    const [cultures, field] = head.trim().split(" ");
    keys = cultures.split(",").map((culture) => `${culture} ${field}`);
    const list = words.trim().split(/\s+/).map((word) => word.replaceAll("_", " "));
    for (const key of keys) byKey.set(key, [...(byKey.get(key) ?? []), ...list]);
  }
  return byKey;
}

const removed = new Map<string, Set<string>>();
for (const text of [
  NOT_NAMES,
  TITLES,
  FRAGMENTS,
  FOREIGN,
  WRONG_GENDER,
  SURNAMES_AMONG_GIVEN,
  GIVEN_AMONG_SURNAMES,
]) {
  for (const [key, words] of parse(text)) {
    removed.set(key, new Set([...(removed.get(key) ?? []), ...words]));
  }
}

const respelled = new Map(
  [...parse(RESPELLED)].map(([key, pairs]) => [
    key,
    new Map(pairs.map((pair) => pair.split("=") as [string, string])),
  ])
);

/** Список одной культуры и одного поля без мусора и с верными написаниями. */
export function cleaned(culture: string, field: NameField, names: string[]): string[] {
  const key = `${culture} ${field}`;
  const drop = removed.get(key);
  const fix = respelled.get(key);
  const present = new Set(names);
  return names.flatMap((name) => {
    if (drop?.has(name)) return [];
    // Одна арабская фамилия с `Al-` и с `al-` — это одна фамилия.
    if (field === "surnames" && name.startsWith("Al-") && present.has(`al-${name.slice(3)}`)) {
      return [];
    }
    const right = fix?.get(name);
    if (right === undefined) return [name];
    if (present.has(right)) return [];
    present.add(right);
    return [right];
  });
}
