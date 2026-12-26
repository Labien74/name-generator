import { dictionary } from "./compose";
import { asianTitles } from "./asianTitles";

/** Титулы Японии: понятные словом, известные по-русски — по звучанию. */
export const titles = new Map([
  ...asianTitles,
  ...dictionary(`
    Shōgun=Сёгун, Daimyō=Даймё, Hatamoto=Хатамото, Samurai=Самурай/Самурай, Rōnin=Ронин
    Sensei=Сэнсэй/Сэнсэй, Geisha=Гейша, Shishi=Патриот/Патриотка, Shōya=Староста
    Okami=Хозяйка Гостиницы, Governor=Наместник/Наместница
    Magistrate=Градоначальник/Градоначальница, Constable=Полицейский
    Regent=Регент, Chamberlain=Камергер, Retainer=Приближённый, Vassal=Вассал
    Warrior=Воин/Воительница, Archer=Лучник/Лучница, Swordmaster=Мастер Меча
    Swordsmith=Оружейник/Оружейница, Archivist=Архивариус, Priest=Жрец, Priestess=Жрица
    Diviner=Прорицатель/Прорицательница
  `),
]);
