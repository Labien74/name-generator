import { asianTitles } from "./asianTitles";
import { dictionary } from "./compose";

/** Титулы Китая и Тайваня. Учёные степени оставлены по звучанию, чины переведены. */
export const titles = new Map([
  ...asianTitles,
  ...dictionary(`
    Jinshi=Цзиньши, Juren=Цзюйжэнь, Xiucai=Сюцай/Сюцай, Licentiate=Сюцай/Сюцай
    Taotai=Даотай/Даотай, Mandarin=Сановник/Сановница, Censor=Цензор, Eunuch=Евнух
    Governor=Наместник/Наместница, Viceroy=Наместник/Наместница
    Prefect=Начальник Области/Начальница Области
    Magistrate=Уездный Начальник/Уездная Начальница, Commissioner=Уполномоченный
    Bannerman=Знамённый Воин, Warlord=Военный Правитель/Военная Правительница
    Headman=Староста, Pioneer=Переселенец/Переселенка
    Herbalist=Травник/Травница, Alchemist=Алхимик, Hermit=Отшельник/Отшельница
    Farmer=Крестьянин/Крестьянка, Fisher=Рыбак/Рыбачка, Amah=Няня
    Comprador=Торговый Посредник/Торговая Посредница, Comrade=Товарищ
    Commissar=Комиссар, Cadre=Партийный Работник/Партийная Работница
    Academician=Академик, Legislator=Депутат, Boss=Босс
  `),
]);
