import { dictionary } from "./compose";

/**
 * Что не читается по пиньиню: маньчжурские роды, тибетские имена и кантонская
 * запись Гонконга (`Wong`, `Cheung`). Остальное правило в `chinese.ts` пишет само.
 */
export const exceptions = dictionary(`
  Aisin Gioro=Айсиньгёро, Aixinjueluo=Айсиньгёро, Irgen Gioro=Иргэн Гёро
  Yiergenjueluo=Иргэн Гёро, Jueluo=Гёро, Gūwalgiya=Гувалгия, Guaerjia=Гувалгия
  Fuca=Фуча, Hitara=Хитара, Tunggiya=Тунгия, Yehe Nara=Ехэ Нара, Borjigin=Борджигин
  Gyatso=Гьяцо

  Cheung=Чунг, Chiu=Чиу, Chow=Чоу, Kwok=Квок, Lam=Лам, Lau=Лау, Law=Ло, Lee=Ли, Ng=Ын
  Suen=Сунь, Tsui=Цуй, Wong=Вонг, Yeung=Юнг
`);
