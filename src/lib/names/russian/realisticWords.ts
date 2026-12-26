import { dictionary } from "./compose";

/**
 * Титулы и прозвища реализма по-русски — общие для всех языков.
 *
 * Титул, понятный по-русски, переведён, местный передан по звучанию. **Прежде чем
 * дописать слово со следующим языком, поищи его здесь**: Bishop один на всех.
 * Здесь лежат титулы, нужные двум языкам и больше; титул одного языка — в его
 * словаре, и он там важнее общего.
 * Пара через косую черту — мужская и женская форма, как в `fantasyBynames`; те
 * же слова там переведены так же, и это держит тест.
 */
export const titles = dictionary(`
  King=Король, Queen=Королева, Lord=Лорд, Lady=Леди, Baron=Барон, Baroness=Баронесса
  Count=Граф, Countess=Графиня, Earl=Граф/Графиня, Knight=Рыцарь, Squire=Сквайр, Sir=Сэр
  Dame=Дама, Damsel=Девица, Atheling=Этелинг, Ealdorman=Элдормен, Thegn=Тэн
  Chieftain=Вождь, Elder=Старейшина, Seeress=Провидица, Peaceweaver=Миротворица
  Herald=Герольд, Castellan=Кастелян, Seneschal=Сенешаль, Steward=Управляющий
  Chancellor=Канцлер, Marshal=Маршал, Provost=Провост, Reeve=Староста
  Bailiff=Пристав, Warden=Смотритель/Смотрительница, Constable=Констебль
  Burgess=Горожанин, Burgher=Бюргер, Alderman=Олдермен, Mayor=Мэр

  Abbot=Аббат, Abbess=Аббатиса, Bishop=Епископ, Canon=Каноник, Prior=Приор
  Prioress=Приоресса, Priest=Священник, Friar=Монах, Sister=Сестра, Mother=Матушка
  Anchoress=Затворница, Deacon=Дьякон/Дьяконисса, Chaplain=Капеллан
  Almoner=Податель Милостыни/Подательница Милостыни, Parson=Пастор, Vicar=Викарий/Викарий
  Curate=Помощник Викария/Помощница Викария, Reverend=Преподобный
  Preacher=Проповедник/Проповедница, Pilgrim=Паломник/Паломница

  Master=Мастер, Mistress=Госпожа, Goodman=Хозяин, Goodwife=Хозяйка, Goody=Тётушка
  Gammer=Старушка, Widow=Вдова, Mister=Мистер, Madam=Мадам
  Wanderer=Странник/Странница

  Apothecary=Аптекарь, Healer=Целитель/Целительница, Midwife=Повитуха
  Chronicler=Летописец/Летописица, Scribe=Переписчик/Переписчица, Clerk=Клерк
  Notary=Нотариус, Merchant=Купец/Купчиха, Trader=Торговец/Торговка
  Vintner=Виноторговец/Виноторговка, Innkeeper=Трактирщик/Трактирщица
  Blacksmith=Кузнец, Cooper=Бондарь, Mason=Каменщик/Каменщица
  Miller=Мельник/Мельничиха, Gunsmith=Оружейник/Оружейница
  Printer=Печатник/Печатница, Tutor=Наставник/Наставница, Governess=Гувернантка
  Schoolmaster=Учитель/Учительница, Schoolmistress=Учительница, Schoolmarm=Учительница
  Headmaster=Директор Школы, Surveyor=Землемер

  Governor=Губернатор, Senator=Сенатор, Magistrate=Магистрат, Justice=Судья
  Judge=Судья, Councillor=Советник/Советница, Ambassador=Посол, Prefect=Префект
  Selectman=Городской Советник/Городская Советница

  Colonel=Полковник, Major=Майор, Captain=Капитан, Lieutenant=Лейтенант
  Ensign=Прапорщик, Sergeant=Сержант, Corporal=Капрал, Officer=Офицер
  Quartermaster=Квартирмейстер, Brigadier=Бригадный Генерал
  Squadron Leader=Командир Эскадрильи

  Sheriff=Шериф, Deputy=Помощник Шерифа/Помощница Шерифа
  Scout=Разведчик/Разведчица, Trapper=Траппер, Homesteader=Поселенец/Поселенка
  Prospector=Старатель/Старательница, Teamster=Погонщик/Погонщица
  Barkeep=Бармен/Барменша, Postmaster=Почтмейстер
  Stationmaster=Начальник Станции/Начальница Станции
  Telegraph Operator=Телеграфист/Телеграфистка, Telegraphist=Телеграфист/Телеграфистка

  Doctor=Доктор, Dr.=Доктор, Professor=Профессор, Engineer=Инженер
  Architect=Архитектор, Chemist=Химик, Pharmacist=Фармацевт, Matron=Смотрительница
  Inspector=Инспектор, Detective=Детектив, Garda=Гарда, Chief=Шеф, Coach=Тренер
  Director=Директор, Curator=Куратор, Foreman=Бригадир
  Bookkeeper=Бухгалтер, Conductor=Кондуктор, Journalist=Журналист/Журналистка
  Reporter=Репортёр, Photographer=Фотограф

  Don=Дон, Doña=Донья, Padre=Падре, Cura=Священник, Maestro=Учитель/Учительница
  Maestra=Учительница, Patrón=Хозяин, Patrona=Хозяйка, Viuda=Вдова, Partera=Повитуха
  Curandera=Знахарка, General=Генерал, Coronel=Полковник, Comandante=Команданте
  Teniente=Лейтенант, Sargento=Сержант, Alcalde=Алькальд, Juez=Судья, Ingeniero=Инженер
  Escribano=Нотариус, Boticario=Аптекарь, Capataz=Надсмотрщик/Надсмотрщица
  Arriero=Погонщик/Погонщица
`);

/** До 1550 года эти слова значили другое. */
export const medievalTitles = dictionary("Squire=Оруженосец, Clerk=Писарь");

/** «the …»: и второй элемент имени, и необязательное прозвище. */
export const epithets = dictionary(`
  Great=Великий, Bold=Смелый, Wise=Мудрый, Fair=Прекрасный
  Lionheart=Львиное Сердце, Terrible=Грозный, Younger=Младший, Elder=Старший
  Conqueror=Завоеватель/Завоевательница, Good=Добрый, Just=Справедливый
  Unready=Неразумный

  Black=Чёрный, Red=Рыжий, Tall=Высокий, Strong=Сильный, Quiet=Тихий, Lame=Хромой
  Dark=Тёмный, Swift=Быстрый, Red-Handed=Краснорукий, One-Eyed=Одноглазый
  Pilgrim=Паломник/Паломница, Grey=Седой, Young=Молодой

  Bald=Лысый, Pious=Благочестивый, Simple=Простодушный, Stammerer=Заика/Заика
  Fat=Толстый, Quarrelsome=Сварливый, Hammer=Молот/Молот, Short=Низкорослый
`);
