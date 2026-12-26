import { asianTitles } from "./asianTitles";
import { dictionary } from "./compose";

/**
 * Титулы Индии, Пакистана, Бангладеш и Непала. Чин, который по-русски ничего не
 * говорит или читается другим словом, назван по смыслу: `Diwan` — «Главный Министр»,
 * `Mir` — «Эмир», `Baba` — «Старец».
 */
export const titles = new Map([
  ...asianTitles,
  ...dictionary(`
    Raja=Раджа, Rani=Рани, Rana=Рана, Rai=Раи, Maharaja=Махараджа, Maharani=Махарани
    Bada Maharani=Старшая Махарани, Rajkumari=Раджкумари, Maiya=Принцесса
    Mahadevi=Махадеви, Nawab=Наваб, Nawabzadi=Навабзади, Nizam=Низам, Thakur=Тхакур
    Jam=Джам, Arbab=Арбаб, Mir=Эмир, Mian=Миан, Zamindar=Заминдар, Subedar=Субедар
    Faujdar=Фаудждар, Jemadar=Джемадар, Havildar=Хавилдар, Risaldar=Рисалдар
    Sepoy=Сипай/Сипай, Sardar=Сардар, Sardarni=Сардарни, Misldar=Мисльдар
    Sahib=Сахиб, Memsahib=Мемсахиб, Babu=Бабу, Chaudhry=Чаудхри, Kaji=Каджи
    Bada Kaji=Бада Каджи, Subba=Субба, Pradhan=Прадхан, Chautariya=Чаутария
    Didi=Диди, Bai=Баи, Devi=Деви, Amma=Амма, Bhai=Бхаи, Bibi=Биби, Munshi=Мунши

    Guru=Гуру, Swami=Свами, Pandit=Пандит, Pandita=Пандита, Acharya=Ачарья
    Goswami=Госвами, Bhagat=Бхагат, Siddha=Сиддха, Vajracharya=Ваджрачарья
    Bhikshu=Бхикшу, Bhikshuni=Бхикшуни, Vaishnavi=Вайшнави, Baba=Старец, Mata=Матушка
    Mahant=Настоятель, Granthi=Чтец Писания/Чтица Писания
    Kirtaniya=Певец Гимнов/Певица Гимнов, Priest=Жрец, Priestess=Жрица
    Shaikh=Шейх, Sheikh=Шейх, Sheikha=Шейха, Maulana=Маулана, Maulvi=Маулви, Haji=Хаджи
    Kazi=Кази, Makhdoom=Махдум, Fakir=Факир, Darvesh=Дервиш

    Diwan=Главный Министр, Mukhtiyar=Первый Министр, Wazir=Визирь
    Amatya=Сановник/Сановница, Mahapatra=Первый Советник/Первая Советница
    Dandanayaka=Военачальник, Mahasamanta=Великий Вассал, Mahattara=Старейшина
    Uparika=Наместник/Наместница, Governor=Наместник/Наместница
    Pratihara=Хранитель Врат/Хранительница Врат, Dware=Сборщик Податей
    Majumdar=Хранитель Записей/Хранительница Записей, Mukhiya=Староста
    Daroga=Начальник Стражи/Начальница Стражи, Commander=Полководец
    Vakil=Адвокат, Advocate=Адвокат, Kaviraj=Лекарь, Astronomer=Астроном
    Jotishi=Звездочёт, Boatman=Лодочник/Лодочница, Mountain Guide=Горный Проводник
    Freedom Fighter=Партизан/Партизанка, Deputy=Помощник Судьи/Помощница Судьи
  `),
]);
