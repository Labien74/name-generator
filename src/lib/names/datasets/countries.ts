import type { RealisticRegion } from "../types";

/**
 * Страны, которые можно выбрать внутри региона. Строка списка — не код
 * страны, а набор культур, которыми размечены имена: у современной полосы это
 * `CZ`, у домодерновой `bohemia`, а мастеру нужна одна Чехия.
 *
 * Одна культура может стоять в нескольких строках: викинги — в четырёх,
 * испанские Индии — во всей испанской Америке, Византия — в Греции и на Кипре. Так делается, только когда
 * подходит и сама форма имён. Франки записаны по-французски («de Austrasie»)
 * и Германии не годятся, Иберия по-испански и не годится Португалии, Русь
 * по-русски («Vladimir», а не «Volodymyr») и не годится Украине: у неё свой список. Арабо-персидский фонд до 1800 года стоит
 * своей строкой: внутри него страны не размечены, и «Египет 600–1100» выдавал бы
 * персов. У стран с v0.52.0 свои списки, у Турции по векам: `anatolia_greek` и
 * `seljuk` до 1300 года, `ottoman` после. `hejaz` — Саудовская Аравия.
 *
 * Соседи Индии и Тайвань со своими списками с v0.53.0. Строка Бангладеш держит
 * мусульман и индусов порознь, Пакистан до 1800 года — тоже: вторые элементы у
 * них разные. Санскритские имена Непала и Бенгалии общие с Индией, ханьские
 * имена Тайваня 1550–1800 — с Китаем, в островной записи.
 */
export interface Country {
  id: string;
  label: string;
  cultures: string[];
}

/** Меньше стольких имён на пол — сочетание помечается «few names». */
export const FEW_NAMES = 30;

const country = (id: string, label: string, ...cultures: string[]): Country => ({
  id,
  label,
  cultures,
});

export const countriesByRegion: Record<RealisticRegion, Country[]> = {
  western_europe: [
    country("austria", "Austria", "AT", "german"),
    country("belgium", "Belgium", "BE"),
    country("britain", "Britain", "GB", "england", "anglo_saxon"),
    country("france", "France & Franks", "FR", "france", "frankish"),
    country("germany", "Germany", "DE", "german"),
    country("ireland", "Ireland", "IE", "gaelic"),
    country("italy", "Italy", "IT", "italy"),
    country("luxembourg", "Luxembourg", "LU"),
    country("malta", "Malta", "MT"),
    country("netherlands", "Netherlands", "NL"),
    country("portugal", "Portugal", "PT", "andalusi_pt", "sephardi_pt"),
    country("spain", "Spain", "ES", "iberia", "andalusi", "sephardi"),
    country("switzerland", "Switzerland", "CH"),
  ],
  eastern_europe: [
    country("albania", "Albania", "AL", "albania"),
    country("bulgaria", "Bulgaria", "BG"),
    country("croatia", "Croatia", "HR"),
    country("cyprus", "Cyprus", "CY", "byzantium"),
    country("czechia", "Czechia & Bohemia", "CZ", "bohemia"),
    country("greece", "Greece & Byzantium", "GR", "byzantium"),
    country("hungary", "Hungary", "HU", "hungary"),
    country("lithuania", "Lithuania", "LT"),
    country("poland", "Poland", "PL", "poland"),
    country("romania", "Romania", "RO"),
    country("russia", "Russia & Rus", "RU", "rus"),
    country("serbia", "Serbia", "RS", "serbia"),
    country("slovakia", "Slovakia", "SK"),
    country("slovenia", "Slovenia", "SI"),
    country("ukraine", "Ukraine", "UA"),
  ],
  northern_europe: [
    country("denmark", "Denmark", "DK", "denmark", "norse"),
    country("finland", "Finland", "FI", "finland"),
    country("iceland", "Iceland", "IS", "iceland", "norse"),
    country("norway", "Norway", "NO", "norway", "norse"),
    country("sweden", "Sweden", "SE", "sweden", "norse"),
  ],
  north_america: [
    country("united_states", "United States & colonies", "US", "british_america"),
    country("canada_english", "Canada (English)", "canada_en"),
    country("canada_french", "Canada (French)", "canada_fr", "new_france"),
    country("algonquian", "Algonquian peoples", "algonquian"),
    country("iroquoian", "Iroquoian peoples", "iroquoian"),
  ],
  latin_america: [
    country("argentina", "Argentina", "AR", "spanish_america"),
    country("aztec", "Aztec", "aztec"),
    country("bolivia", "Bolivia", "BO", "spanish_america"),
    country("brazil", "Brazil", "BR", "brazil"),
    country("chile", "Chile", "CL", "spanish_america"),
    country("colombia", "Colombia", "CO", "spanish_america"),
    country("costa_rica", "Costa Rica", "CR", "spanish_america"),
    country("cuba", "Cuba", "CU", "spanish_america"),
    country("dominican_republic", "Dominican Republic", "DO", "spanish_america"),
    country("ecuador", "Ecuador", "EC", "spanish_america"),
    country("inca", "Inca", "inca"),
    country("mexico", "Mexico", "MX", "spanish_america"),
    country("paraguay", "Paraguay", "PY", "spanish_america"),
    country("peru", "Peru", "PE", "spanish_america"),
    country("puerto_rico", "Puerto Rico", "PR", "spanish_america"),
    country("uruguay", "Uruguay", "UY", "spanish_america"),
    country("venezuela", "Venezuela", "VE", "spanish_america"),
  ],
  // `central_asia` — оседлый Мавераннахр и Хорасан, `steppe` — казахи и
  // киргизы. Советская полоса по республикам не размечена, у неё своя строка.
  central_asia: [
    country("kazakhstan", "Kazakhstan", "KZ", "steppe"),
    country("kyrgyzstan", "Kyrgyzstan", "KG", "steppe"),
    country("soviet_central_asia", "Soviet Central Asia", "SU"),
    country("tajikistan", "Tajikistan", "TJ", "central_asia"),
    country("turkmenistan", "Turkmenistan", "TM", "central_asia"),
    country("uzbekistan", "Uzbekistan", "UZ", "central_asia"),
  ],
  mena: [
    country("algeria", "Algeria", "DZ", "algeria"),
    country("arab_persian", "Arab & Persian lands before 1800", "mena"),
    country("bahrain", "Bahrain", "BH"),
    country("egypt", "Egypt", "EG", "egypt"),
    country("iran", "Iran", "IR", "iran"),
    country("iraq", "Iraq", "IQ", "iraq"),
    country("israel", "Israel", "IL"),
    country("jordan", "Jordan", "JO"),
    country("kuwait", "Kuwait", "KW"),
    country("lebanon", "Lebanon", "LB", "lebanon"),
    country("libya", "Libya", "LY"),
    country("morocco", "Morocco", "MA", "morocco"),
    country("oman", "Oman", "OM", "oman"),
    country("palestine", "Palestine", "PS", "palestine"),
    country("qatar", "Qatar", "QA"),
    country("saudi_arabia", "Saudi Arabia", "SA", "hejaz"),
    country("sudan", "Sudan", "SD"),
    country("syria", "Syria", "SY", "syria"),
    country("tunisia", "Tunisia", "TN", "tunisia"),
    country("turkey", "Turkey & Ottomans", "TR", "ottoman", "seljuk", "anatolia_greek"),
    country("uae", "United Arab Emirates", "AE"),
    country("yemen", "Yemen", "YE", "yemen"),
  ],
  subsaharan_africa: [
    country("cameroon", "Cameroon", "CM"),
    country("dr_congo", "DR Congo", "CD"),
    country("ethiopia", "Ethiopia", "ET"),
    country("ghana", "Ghana", "GH"),
    country("ivory_coast", "Ivory Coast", "CI"),
    country("kenya", "Kenya", "KE"),
    country("nigeria", "Nigeria", "NG"),
    country("senegal", "Senegal", "SN"),
    country("south_africa", "South Africa", "ZA"),
    country("uganda", "Uganda", "UG"),
    country("zimbabwe", "Zimbabwe", "ZW"),
  ],
  india: [
    country("bangladesh", "Bangladesh", "BD", "bengal_hindu", "bengal_muslim"),
    country("india", "India", "IN", "india"),
    country("nepal", "Nepal", "NP", "nepal"),
    country("pakistan", "Pakistan", "PK", "indus_hindu", "indus_muslim"),
  ],
  japan: [country("japan", "Japan", "JP", "japan")],
  china: [
    country("china", "China", "CN", "china"),
    country("taiwan", "Taiwan", "TW", "taiwan"),
  ],
};
