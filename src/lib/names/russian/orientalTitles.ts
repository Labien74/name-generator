import { dictionary } from "./compose";

/**
 * Титулы Ближнего Востока и Средней Азии и те общие, которые здесь значат не то,
 * что в Европе. Понятное переведено, местное историческое оставлено по звучанию.
 * Титул, который по-русски читается другим словом, назван по смыслу: «Старец», а
 * не «Пир», «Наместник», а не «Вали», «Староста», а не «Мухтар».
 */
export const titles = dictionary(`
  Amir=Эмир, Amira=Принцесса, Emir=Эмир, Sultan=Султан, Sultana=Султанша, Caliph=Халиф
  Khagan=Каган, Khan=Хан, Khanum=Ханум, Khatun=Хатун, Hatun=Хатун, Shah=Шах
  Shahbanu=Шахбану, Melik=Мелик, Melike=Мелике, Malik=Мелик, Malika=Мелика, Mek=Мек
  Dey=Дей, Khedive=Хедив, Prince=Принц, Princess=Принцесса, Tegin=Тегин, Tarkhan=Тархан
  Afshin=Афшин, Ikhshid=Ихшид, Tore=Торе, Manap=Манап, Biy=Бий/Бий, Batyr=Батыр

  Vizier=Визирь, Governor=Наместник/Наместница, Wali=Наместник, Beylerbey=Бейлербей
  Atabeg=Атабек, Atalyq=Аталык, Hajib=Хаджиб, Qaid=Каид, Darugha=Даруга
  Darughachi=Даругачи, Bitikchi=Битикчи, Divanbegi=Диванбеги, Qushbegi=Кушбеги
  Noyan=Нойон, Sadr=Садр, Pervane=Перване, Subashi=Субаши, Marzban=Марзбан
  Spahbed=Спахбед, Ustandar=Остандар, Dihqan=Дехкан, Mutasarrif=Мутасарриф
  Mudir=Мудир, Qaimaqam=Каймакам, Nazir=Назир, Naqib=Накиб, Omda=Омда, Aqil=Старейшина
  Mukhtar=Староста, Muhtasib=Мухтасиб, Treasurer=Казначей, Envoy=Посланник/Посланница
  Commander=Полководец, Mamluk=Мамлюк, Sipahi=Сипахи, Qurchi=Курчи, Bimbashi=Бимбаши
  Reis=Реис, Admiral=Адмирал, Pristav=Пристав, Akim=Аким

  Aga=Ага, Agha=Ага, Aqa=Ага, Aghacha=Агача, Beg=Бек, Bey=Бей, Begum=Бегум, Bibi=Биби
  Banu=Бану, Kadbanu=Кадбану, Pasha=Паша, Efendi=Эфенди, Celebi=Челеби, Mirza=Мирза
  Hanim=Ханым, Haseki=Хасеки, Valide=Валиде, Kadin=Кадын, Kalfa=Калфа, Baci=Баджи
  Sidi=Господин, Sitt=Госпожа, Sayyida=Госпожа, Lalla=Лалла, Hurra=Благородная
  Madame=Мадам, Aksakal=Аксакал, Apa=Апа, Comrade=Товарищ

  Imam=Имам, Shaykh=Шейх, Shaykha=Шейха, Sayyid=Сейид, Sharif=Шариф, Sharifa=Шарифа
  Mawla=Маула, Mawlana=Маулана, Mawlay=Мулай, Mufti=Муфтий/Муфтий, Qadi=Кади, Kadi=Кади
  Qazi=Кази, Faqih=Факих, Faki=Факих, Hafiz=Хафиз, Qori=Кори, Mullah=Мулла
  Mullaya=Муллая, Muezzin=Муэдзин, Dai=Проповедник, Dede=Деде, Ahi=Ахи, Akhund=Ахунд
  Ishan=Ишан, Otin=Отин, Pir=Старец, Khoja=Ходжа, Khwaja=Ходжа, Hoca=Ходжа, Hajji=Хаджи
  Hoji=Хаджи, Hajja=Хаджа, Hajiyeh=Хаджие, Murabit=Мурабит, Murabita=Мурабита
  Mutawwa=Мутавва, Mutawwif=Проводник Паломников, Mobad=Мобед, Khuri=Священник

  Scholar=Учёный, Poet=Поэт/Поэтесса, Astronomer=Астроном, Calligrapher=Каллиграф
  Katib=Писарь, Katip=Писарь, Dabir=Дабир, Munshi=Мунши
  Translator=Переводчик/Переводчица, Interpreter=Толмач, Dragoman=Драгоман, Qayna=Певица
  Akyn=Акын, Zhyrau=Жырау, Manaschy=Манасчи, Bakhshi=Бахши, Guide=Проводник
  Falconer=Сокольничий, Nakhoda=Шкипер, Shipwright=Корабел, Pearl Diver=Ловец Жемчуга

  Minister=Министр, Deputy=Депутат, Chairman=Председатель, Chairwoman=Председательница
  Secretary=Секретарь, Prosecutor=Прокурор, Advocate=Адвокат, Academician=Академик
  Teacher=Учитель/Учительница, Ustaz=Устаз, Ustaza=Устаза, Ustoz=Устоз, Domullo=Домулла
  Hakim=Хаким, Nurse=Медсестра, Pilot=Лётчик/Лётчица, Manager=Менеджер
  Brigadier=Бригадир
`);
