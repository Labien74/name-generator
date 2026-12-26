import { dictionary } from "./compose";

/**
 * Титулы, общие для Индии, Китая и Японии: обитель здесь буддийская или
 * индуистская, и во главе её настоятель, а не аббат.
 */
export const asianTitles = dictionary(`
  Abbot=Настоятель, Abbess=Настоятельница, Monk=Монах, Nun=Монахиня, Lady=Госпожа
  Dowager=Вдовствующая Государыня, Consort=Супруга Государя
  Envoy=Посланник/Посланница, Interpreter=Переводчик/Переводчица, Poet=Поэт/Поэтесса
  Minister=Министр, Secretary=Секретарь, Manager=Менеджер, Teacher=Учитель/Учительница
  Chairman=Председатель, Chairwoman=Председательница, Astrologer=Звездочёт
`);
