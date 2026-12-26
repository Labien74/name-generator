import type { FantasyCultureRequest } from "../types";
import type { FantasyHumanCulture } from "../datasets/fantasyHumanRegisters";
import { dictionary } from "./compose";

/**
 * Титулы, эпитеты и составные прозвища фэнтези по-русски. Это перевод по
 * смыслу, а не передача звука, и он согласован с полом носителя.
 *
 * Пара через косую черту — мужская и женская форма. Без пары стоит то, что по
 * родам не меняется («Капитан», «Боевой Маг»), и одиночное прилагательное: его
 * женский род выводит `agree`.
 */
export const titles = dictionary(`
  Lord=Лорд, Baron=Барон, Knight=Рыцарь, Squire=Оруженосец, Wizard=Волшебник
  Warlock=Чернокнижник, Sorcerer=Колдун, Enchanter=Чародей, Conjurer=Заклинатель
  Magus=Магус, Prior=Приор, Friar=Монах, Huntsman=Егерь, Prince=Принц, Count=Граф
  Lady=Леди, Baroness=Баронесса, Dame=Дама, Maiden=Дева, Witch=Ведьма
  Sibyl=Сивилла, Sorceress=Колдунья, Enchantress=Чародейка, Wise Woman=Ведунья
  Priestess=Жрица, Prioress=Приоресса, Huntress=Охотница, Princess=Принцесса
  Countess=Графиня, Midwife=Повитуха

  Alchemist=Алхимик, Mage=Маг, Magician=Кудесник/Кудесница, Archmage=Архимаг
  Battlemage=Боевой Маг, Illusionist=Иллюзионист/Иллюзионистка
  Necromancer=Некромант/Некромантка, Pyromancer=Пиромант/Пиромантка
  Summoner=Призыватель/Призывательница, Theurgist=Теург
  Diviner=Прорицатель/Прорицательница, Spellwright=Мастер Чар
  Runecaster=Заклинатель Рун/Заклинательница Рун, Sage=Мудрец/Мудрейшая
  Scholar=Учёный, Seer=Провидец/Провидица, Oracle=Оракул
  Astrologer=Астролог, Archivist=Архивариус, Scribe=Переписчик/Переписчица
  Chronicler=Летописец/Летописица, Cartographer=Картограф, Apprentice=Подмастерье
  Tutor=Наставник/Наставница

  Captain=Капитан, Commander=Командор, Marshal=Маршал, Sergeant=Сержант
  Champion=Поборник/Поборница, Guardian=Хранитель/Хранительница
  Warden=Смотритель/Смотрительница, Sentinel=Дозорный, Ranger=Следопыт
  Scout=Разведчик/Разведчица, Archer=Лучник/Лучница, Lancer=Копейщик/Копейщица
  Swordmaster=Мастер Меча, Duelist=Дуэлянт/Дуэлянтка, Gladiator=Гладиатор
  Mercenary=Наёмник/Наёмница, Sellsword=Наёмный Клинок
  Bodyguard=Телохранитель/Телохранительница, Watchman=Стражник/Стражница
  Gatekeeper=Привратник/Привратница, Jailer=Тюремщик/Тюремщица
  Executioner=Палач, Veteran=Ветеран, Recruit=Новобранец

  Regent=Регент, Steward=Управляющий, Chamberlain=Камергер, Chancellor=Канцлер
  Seneschal=Сенешаль, Castellan=Кастелян, Herald=Герольд
  Envoy=Посланник/Посланница, Ambassador=Посол, Magistrate=Магистрат, Judge=Судья
  Bailiff=Пристав, Treasurer=Казначей, Spymaster=Глава Шпионов, Courtier=Придворный
  Heir=Наследник/Наследница

  Acolyte=Послушник/Послушница, Cleric=Клирик, Paladin=Паладин
  Templar=Храмовник/Храмовница, Inquisitor=Инквизитор, Prophet=Пророк/Пророчица
  Pilgrim=Паломник/Паломница, Hermit=Отшельник/Отшельница
  Exorcist=Экзорцист/Экзорцистка, Druid=Друид/Друидка
  Healer=Целитель/Целительница, Shaman=Шаман/Шаманка

  Bard=Бард, Minstrel=Менестрель, Jester=Шут, Trickster=Плут/Плутовка, Gambler=Игрок
  Smuggler=Контрабандист/Контрабандистка, Thief=Вор/Воровка, Assassin=Ассасин
  Spy=Шпион/Шпионка, Pirate=Пират/Пиратка, Corsair=Корсар
  Outlaw=Разбойник/Разбойница, Bandit=Бандит/Бандитка, Vagabond=Бродяга
  Exile=Изгнанник/Изгнанница, Bounty Hunter=Охотник за Головами/Охотница за Головами
  Treasure Hunter=Искатель Сокровищ/Искательница Сокровищ
  Beast Tamer=Укротитель Зверей/Укротительница Зверей

  Apothecary=Аптекарь, Herbalist=Травник/Травница, Blacksmith=Кузнец
  Armorer=Оружейник/Оружейница, Merchant=Купец/Купчиха
  Innkeeper=Трактирщик/Трактирщица, Navigator=Штурман, Boatman=Лодочник/Лодочница
  Falconer=Сокольничий, Stablemaster=Конюший
  Gravedigger=Могильщик/Могильщица, Guildmaster=Глава Гильдии

  Clan Father=Отец Клана, Forgefather=Отец Кузни, Mountain King=Король Горы
  Greybeard=Седобородый, Longbeard=Длиннобородый
  Clan Mother=Мать Клана, Forgemother=Мать Кузни, Mountain Queen=Королева Горы
  Hearthmother=Мать Очага, Shieldmaiden=Дева Щита
  Thane=Тан, Lawspeaker=Законоговоритель/Законоговорительница
  Runesmith=Рунный Кузнец, Runemaster=Мастер Рун, Loremaster=Мастер Преданий
  Forgemaster=Мастер Кузни, Hammermaster=Мастер Молота, Axemaster=Мастер Секиры
  Shieldbearer=Щитоносец, Gatewarden=Страж Врат, Tunnelwarden=Страж Туннелей
  Deepwarden=Страж Глубин, Stonewarden=Страж Камня
  Vaultkeeper=Хранитель Сокровищницы/Хранительница Сокровищницы
  Oathkeeper=Хранитель Клятв/Хранительница Клятв
  Grudgekeeper=Хранитель Обид/Хранительница Обид, Guildwarden=Страж Гильдии
  Brewmaster=Мастер Пивоварни, Stonemason=Каменщик/Каменщица
  Gemcutter=Гранильщик/Гранильщица, Goldsmith=Золотых Дел Мастер
  Ironmonger=Торговец Железом/Торговка Железом
  Prospector=Рудознатец/Рудознатица, Delver=Рудокоп, Mine Captain=Капитан Шахты
  Clan Elder=Старейшина Клана

  Lord of Leaves=Владыка Листвы, Elder Brother=Старший Брат
  Forest King=Король Леса, Dawn Prince=Принц Рассвета
  Lady of Leaves=Владычица Листвы, Elder Sister=Старшая Сестра
  Forest Queen=Королева Леса, Dawn Princess=Принцесса Рассвета
  Lorekeeper=Хранитель Преданий/Хранительница Преданий, Lorewarden=Страж Преданий
  Starwarden=Страж Звёзд, Stargazer=Звездочёт, Moonwarden=Страж Луны
  Dawnwarden=Страж Рассвета, Bladesinger=Певец Клинка/Певица Клинка
  Spellsinger=Певец Чар/Певица Чар, Songweaver=Слагатель Песен/Слагательница Песен
  Dreamweaver=Ткач Снов/Ткачиха Снов, Dreamwalker=Странник Снов/Странница Снов
  Leafwarden=Страж Листвы, Grovekeeper=Хранитель Рощи/Хранительница Рощи
  Groveguard=Страж Рощи
  Treespeaker=Говорящий с Деревьями/Говорящая с Деревьями, Wayfinder=Искатель Путей/Искательница Путей
  Pathwarden=Страж Троп, Bowmaster=Мастер Лука
  Windrider=Наездник Ветра/Наездница Ветра, High Mage=Верховный Маг
  High Counselor=Верховный Советник/Верховная Советница
  Memory Keeper=Хранитель Памяти/Хранительница Памяти, Harper=Арфист/Арфистка
  Glade Warden=Страж Поляны, Light Bearer=Светоносец/Светоносица
  River Warden=Страж Реки

  Khan=Хан, Warfather=Отец Войны, Pit Lord=Владыка Ямы, Horde Lord=Владыка Орды
  Beast Lord=Владыка Зверей, Warmother=Мать Войны, Pit Queen=Королева Ямы
  Horde Queen=Королева Орды, Brood Mother=Мать Выводка, Batyr=Батыр
  Warchief=Вождь, Warlord=Военачальник/Военачальница, Warleader=Воевода
  Warcaller=Глашатай Войны, Warboss=Главарь, Chieftain=Вожак
  Overseer=Надсмотрщик/Надсмотрщица, Slaver=Работорговец
  Raider=Налётчик/Налётчица, Reaver=Грабитель/Грабительница, Berserker=Берсерк
  Skullkeeper=Хранитель Черепов/Хранительница Черепов, Bonesetter=Костоправ
  Bonereader=Гадатель на Костях/Гадалка на Костях
  Bloodspeaker=Говорящий с Кровью/Говорящая с Кровью, Spirit Talker=Говорящий с Духами/Говорящая с Духами
  Witch Doctor=Знахарь/Знахарка, Pitfighter=Боец Ямы, Pack Leader=Вожак Стаи
  Wolf Rider=Наездник на Волке/Наездница на Волке
  Boar Rider=Наездник на Вепре/Наездница на Вепре
  Beastmaster=Повелитель Зверей/Повелительница Зверей
  Drummer=Барабанщик/Барабанщица, Butcher=Мясник
  Headhunter=Собиратель Голов/Собирательница Голов
  Trophy Keeper=Хранитель Трофеев/Хранительница Трофеев

  Gaffer=Старина, Goodman=Хозяин, Uncle=Дядюшка, Grandfather=Дедушка
  Old Master=Старый Мастер, Alderman=Старейшина, Gammer=Старушка
  Goodwife=Хозяйка, Auntie=Тётушка, Granny=Бабушка, Old Mistress=Старая Госпожа
  Dairymaid=Молочница, Mayor=Мэр, Reeve=Староста, Constable=Констебль
  Postmaster=Почтмейстер, Beadle=Пристав, Miller=Мельник/Мельничиха
  Baker=Пекарь, Brewer=Пивовар, Cook=Повар/Повариха, Cheesemaker=Сыровар
  Beekeeper=Пасечник/Пасечница, Gardener=Садовник/Садовница
  Orchardist=Садовод, Shepherd=Пастух/Пастушка
  Gooseherd=Гусиный Пастух/Гусиная Пастушка, Tailor=Портной/Портниха
  Weaver=Ткач/Ткачиха, Thatcher=Кровельщик/Кровельщица, Tinker=Лудильщик/Лудильщица
  Peddler=Коробейник/Коробейница, Fiddler=Скрипач/Скрипачка
  Ferryman=Паромщик/Паромщица, Schoolmaster=Учитель/Учительница
  Storyteller=Сказитель/Сказительница, Burglar=Взломщик/Взломщица
  Pipe Master=Знаток Трубок

  Archon=Архонт, Flamefather=Отец Пламени, Brood King=Король Выводка
  Sky Lord=Владыка Неба, Archoness=Архонтесса, Flamemother=Мать Пламени
  Brood Queen=Королева Выводка, Sky Lady=Владычица Неба, Exarch=Экзарх
  Hierarch=Иерарх, Strategos=Стратег, Hierophant=Иерофант, Ethnarch=Этнарх
  Tetrarch=Тетрарх, Dynast=Династ, Autarch=Автарх
  Flamespeaker=Говорящий с Пламенем/Говорящая с Пламенем, Flamewarden=Страж Пламени
  Emberkeeper=Хранитель Углей/Хранительница Углей
  Hoardkeeper=Хранитель Клада/Хранительница Клада, Hoardwarden=Страж Клада
  Nestwarden=Страж Гнезда, Broodguard=Страж Выводка
  Scalebearer=Носитель Чешуи/Носительница Чешуи, Wingmaster=Мастер Крыла
  Stormcaller=Призыватель Бурь/Призывательница Бурь, Clan Speaker=Голос Клана
  Oath Speaker=Голос Клятвы, Honor Guard=Страж Чести, Egg Warden=Страж Кладки
  Ash Priest=Жрец Пепла/Жрица Пепла, Talon Master=Мастер Когтя
  Sky Marshal=Маршал Неба, First Claw=Первый Коготь

  Duke=Герцог, Marquis=Маркиз, Emperor=Император, Infernal Prince=Принц Ада
  Duchess=Герцогиня, Marquise=Маркиза, Empress=Императрица
  Infernal Princess=Принцесса Ада, President=Президент, Earl=Граф/Графиня
  Viceroy=Наместник/Наместница, Legate=Легат, Praetor=Претор, Consul=Консул
  Censor=Цензор, Tribune=Трибун, Prefect=Префект, Proconsul=Проконсул
  Centurion=Центурион, Quaestor=Квестор, Pontifex=Понтифик, Advocate=Адвокат
  Notary=Нотариус, Broker=Маклер, Tormentor=Мучитель/Мучительница
  Tempter=Искуситель/Искусительница, Soulbinder=Пленитель Душ/Пленительница Душ
  Soulkeeper=Хранитель Душ/Хранительница Душ
  Contract Keeper=Хранитель Договоров/Хранительница Договоров
  Pact Maker=Заключающий Сделки/Заключающая Сделки, Debt Collector=Сборщик Долгов/Сборщица Долгов
  Flesh Sculptor=Ваятель Плоти/Ваятельница Плоти, Cult Leader=Глава Культа
  Fallen Saint=Падший Святой/Падшая Святая
`);

/** Ключ без «the»: в русском артикля нет. */
export const epithets = dictionary(`
  Almighty=Всемогущий, Adept=Искусный, Bold=Смелый, Brave=Храбрый, Black=Чёрный
  Clever=Умный, Chosen=Избранный, Cursed=Проклятый, Dark=Тёмный
  Diplomatic=Дипломатичный, Fair=Прекрасный, Foresightful=Предусмотрительный
  Gray=Серый, Green=Зелёный, Holy=Святой, Lucky=Удачливый, Magical=Волшебный
  Mighty=Могучий, Magnanimous=Великодушный, Mad=Безумный, Mild=Кроткий
  Magnificent=Великолепный, Merciful=Милосердный, Noble=Благородный, Old=Старый
  Obscure=Безвестный, Rich=Богатый, Provident=Запасливый, Pure=Чистый
  Powerful=Могущественный, Peaceful=Миролюбивый, Sinister=Зловещий, Strong=Сильный
  Tall=Высокий, Vicious=Злобный, Violent=Свирепый, White=Белый, Wicked=Нечестивый
  Wise=Мудрый, Wild=Дикий, Well-Versed=Сведущий, Young=Молодой

  Cruel=Жестокий, Just=Справедливый, Gentle=Нежный, Proud=Гордый, Humble=Смиренный
  Stubborn=Упрямый, Restless=Неугомонный, Fearless=Бесстрашный, Cheerful=Весёлый
  Grim=Мрачный, Stern=Суровый, Silent=Молчаливый, Courteous=Учтивый, Crafty=Хитрый
  Rash=Опрометчивый, Patient=Терпеливый, Generous=Щедрый, Idle=Праздный
  Jealous=Ревнивый, Honest=Честный, Quarrelsome=Сварливый, Eloquent=Красноречивый
  Learned=Учёный, Solemn=Торжественный

  Red=Рыжий, Pale=Бледный, Lame=Хромой, Hairy=Косматый, Handsome=Красивый
  Short=Низкорослый, Stout=Дородный, Scarred=Меченый, One-Eyed=Одноглазый
  Barefoot=Босой, Bald=Лысый, Crooked=Кривой, Freckled=Веснушчатый
  Long-Legged=Длинноногий, Left-Handed=Леворукий, Silver-Tongued=Сладкоречивый

  Unlucky=Невезучий, Unready=Неразумный, Exiled=Изгнанный, Landless=Безземельный
  Lost=Потерянный, Forgotten=Забытый, Forsaken=Покинутый, Betrayed=Обманутый
  Twice-Born=Рождённый Дважды/Рождённая Дважды, Undying=Неумирающий, Unbroken=Несломленный
  Unburnt=Неопалимый, Oathbreaker=Клятвопреступник/Клятвопреступница
  Conqueror=Завоеватель/Завоевательница, Builder=Строитель/Строительница
  Lawgiver=Законодатель/Законодательница, Wanderer=Странник/Странница
  Far-Traveled=Бывалый, Usurper=Узурпатор/Узурпаторша, Deathless=Бессмертный
  Bewitched=Заколдованный, Nameless=Безымянный, Hunted=Гонимый, Last=Последний

  Unyielding=Неуступчивый, Deep-Delving=Копающий Вглубь/Копающая Вглубь, Stone-Deaf=Глухой
  Soot-Faced=Чумазый, Iron-Willed=Непреклонный, Grudgeful=Злопамятный
  Thrice-Forged=Кованый Трижды/Кованая Трижды, Gold-Hungry=Златолюбивый, Ale-Sodden=Хмельной
  Beard-Proud=Гордый Бородой/Гордая Бородой, Tireless=Неутомимый, Unbending=Несгибаемый
  Oath-Bound=Связанный Клятвой/Связанная Клятвой, Rune-Marked=Меченый Рунами/Меченая Рунами
  Anvil-Born=Рождённый у Наковальни/Рождённая у Наковальни

  Ageless=Нестареющий, Evergreen=Вечнозелёный, Starlit=Звёздный, Moonlit=Лунный
  Fair-Spoken=Благоречивый, Sorrowful=Печальный, Serene=Безмятежный
  Graceful=Грациозный, Far-Sighted=Дальновидный, Light-Footed=Легконогий
  Unfading=Неувядающий, Dreaming=Грезящий, Sleepless=Бессонный
  Soft-Voiced=Тихоголосый, Elder=Старший

  Savage=Лютый, Brutal=Беспощадный, Ugly=Уродливый, Hungry=Голодный, Loud=Громкий
  Toothless=Беззубый, Noseless=Безносый, Unwashed=Немытый, Merciless=Безжалостный
  Bloody=Кровавый, Unkillable=Неубиваемый, Foul=Гнусный, Furious=Яростный
  Limping=Хромающий, Howling=Воющий

  Hungry One=Вечно Голодный/Вечно Голодная, Jolly=Развесёлый, Plump=Пухлый
  Neighborly=Добрососедский, Nosy=Любопытный, Sleepy=Сонный, Late=Опаздывающий
  Sensible=Рассудительный, Respectable=Почтенный, Tidy=Опрятный
  Barely Tall=Почти Высокий/Почти Высокая, Ticklish=Щекотливый, Well-Fed=Сытый
  Curly=Кудрявый, Homesick=Скучающий по Дому/Скучающая по Дому

  Scaled=Чешуйчатый, Radiant=Сияющий, Molten=Расплавленный, Golden=Золотой
  Brazen=Медный, Burning=Пылающий, Winged=Крылатый, Ancient=Древний
  Hoarding=Копящий Клад/Копящая Клад, Clanless=Лишённый Клана/Лишённая Клана, Honorbound=Верный Чести/Верная Чести
  Ember-Eyed=Огнеглазый, Sharp-Clawed=Острокогтый, Smoldering=Тлеющий
  Thunderous=Громоподобный

  Damned=Обречённый, Horned=Рогатый, Fallen=Падший, Unholy=Несвятой
  Unforgiven=Непрощённый, Tempting=Соблазнительный, Hoofed=Копытный
  Ashen=Пепельный, Accursed One=Окаянный, Insatiable=Ненасытный
  Sulfurous=Серный, Deceitful=Лживый, Thrice-Damned=Проклятый Трижды/Проклятая Трижды
  Unrepentant=Нераскаянный, Velvet-Tongued=Бархатноголосый
`);

/**
 * Составные прозвища, которым нужен другой падеж: по частям их не собрать.
 * `Broker` торгует чем-то, поэтому записан со всеми своими парами.
 */
export const wholeNicknames = dictionary(`
  Leaf Dancer=Танцующий в Листве/Танцующая в Листве
  Broker Souls=Торговец Душами/Торговка Душами
  Broker Lies=Торговец Ложью/Торговка Ложью
  Broker Sins=Торговец Грехами/Торговка Грехами
  Broker Debts=Торговец Долгами/Торговка Долгами
  Broker Sorrows=Торговец Печалями/Торговка Печалями
  Broker Tears=Торговец Слезами/Торговка Слезами
  Broker Secrets=Торговец Тайнами/Торговка Тайнами
  Broker Names=Торговец Именами/Торговка Именами
  Broker Nightmares=Торговец Кошмарами/Торговка Кошмарами
  Broker Whispers=Торговец Шёпотами/Торговка Шёпотами
  Broker Regrets=Торговец Сожалениями/Торговка Сожалениями
  Broker Bargains=Торговец Сделками/Торговка Сделками
  Broker Shadows=Торговец Тенями/Торговка Тенями
  Broker Plagues=Торговец Поветриями/Торговка Поветриями
`);

/**
 * Как из пары слов получается прозвище:
 *
 * - `phrase` — часть тела берёт прилагательное в своём роде («Железная Рука»),
 *   деятель — родительный падеж («Сокрушитель Камней»), а с плюсом —
 *   прилагательное в роде носителя («Лунная Охотница»);
 * - `of` — английское «деятель of чего»: родительный падеж;
 * - `solid` — слитное, как «Костолом» и «Волкодав»; одно на оба рода.
 */
export type CompoundBynames =
  | {
      kind: "phrase";
      /** «прилагательное|родительный падеж», второго может не быть. */
      stems: Map<string, string>;
      /** «род:часть тела», «деятель/деятельница» или «+деятель/деятельница». */
      heads: Map<string, string>;
    }
  | { kind: "of" | "solid"; stems: Map<string, string>; heads: Map<string, string> };

export const compounds: Record<
  Exclude<FantasyCultureRequest, FantasyHumanCulture>,
  CompoundBynames
> = {
  any: {
    kind: "phrase",
    stems: dictionary(`
      Iron=Железный|Железа, Stone=Каменный|Камней, Storm=Грозовой|Бурь
      Frost=Ледяной|Льдов, Ash=Пепельный|Пепла, Ember=Тлеющий|Углей
      Silver=Серебряный|Серебра, Gold=Золотой|Золота, Bone=Костяной|Костей
      Blood=Кровавый|Крови, Moon=Лунный|Луны, Star=Звёздный|Звёзд
      Thorn=Терновый|Терний, Shadow=Теневой|Теней, Bright=Светлый, Grim=Угрюмый
      Pale=Бледный, Swift=Быстрый, Deep=Глубинный|Глубин, Cold=Холодный, Red=Красный
      Black=Чёрный, Grey=Серый, Wild=Дикий
    `),
    heads: dictionary(`
      Hand=f:Рука, Heart=n:Сердце, Brow=n:Чело, Tooth=m:Зуб, Eye=m:Глаз
      Fist=m:Кулак, Blade=m:Клинок, Shield=m:Щит, Axe=m:Топор, Helm=m:Шлем
      Mane=f:Грива, Wing=n:Крыло, Walker=Странник/Странница, Singer=Певец/Певица
      Warden=Страж/Стражница, Seeker=Искатель/Искательница
      Hunter=+Охотник/Охотница, Breaker=Сокрушитель/Сокрушительница
      Watcher=+Дозорный/Дозорная, Bearer=Носитель/Носительница
    `),
  },
  dwarvish: {
    kind: "phrase",
    stems: dictionary(`
      Anvil=Кованый|Наковален, Hammer=Тяжёлый|Молотов, Iron=Железный|Железа
      Granite=Гранитный|Гранита, Copper=Медный|Меди, Steel=Стальной|Стали
      Rune=Рунный|Рун, Gem=Самоцветный|Самоцветов, Coal=Угольный|Угля
      Rock=Каменный|Скал, Tunnel=Подземный|Туннелей, Ore=Рудный|Руды
      Bronze=Бронзовый|Бронзы, Slate=Сланцевый|Сланца
    `),
    heads: dictionary(`
      Breaker=Сокрушитель/Сокрушительница, Biter=Пожиратель/Пожирательница
      Hewer=Рубщик/Рубщица, Shaper=Ваятель/Ваятельница, Bearer=Носитель/Носительница
      Beard=f:Борода, Fist=m:Кулак, Hand=f:Рука, Brow=m:Лоб, Shoulder=n:Плечо
      Splitter=Раскалыватель/Раскалывательница, Warden=Страж/Стражница
      Back=f:Спина, Finder=Искатель/Искательница
    `),
  },
  elvish: {
    kind: "phrase",
    stems: dictionary(`
      Star=Звёздный|Звёзд, Moon=Лунный|Луны, Dawn=Рассветный|Рассвета
      Dusk=Сумеречный|Сумерек, Silver=Серебряный|Серебра, Leaf=Лиственный|Листвы
      Willow=Ивовый|Ив, River=Речной|Рек, Mist=Туманный|Туманов, Song=Певучий|Песен
      Wind=Воздушный|Ветра, Swan=Лебединый|Лебедей, Light=Светлый|Света
      Dream=Мечтательный|Снов
    `),
    heads: dictionary(`
      Weaver=Ткач/Ткачиха, Singer=Певец/Певица, Dancer=+Танцор/Танцовщица
      Whisperer=Заклинатель/Заклинательница, Walker=Странник/Странница
      Gazer=Созерцатель/Созерцательница, Runner=Гонец/Вестница, Friend=Друг/Подруга
      Listener=Слушатель/Слушательница, Caller=Призыватель/Призывательница
      Eyes=pl:Глаза, Tresses=pl:Косы, Keeper=Хранитель/Хранительница
      Strider=Скиталец/Скиталица
    `),
  },
  halfling: {
    kind: "phrase",
    stems: dictionary(`
      Pie=Пирожковый|Пирогов, Butter=Масляный|Масла, Honey=Медовый|Мёда
      Apple=Яблочный|Яблок, Barley=Ячменный|Ячменя, Kettle=Чайный|Чайников
      Cheese=Сырный|Сыра, Turnip=Репный|Репы, Mushroom=Грибной|Грибов
      Biscuit=Сдобный|Печенья, Jam=Ягодный|Варенья, Ale=Хмельной|Эля
      Pudding=Пудинговый|Пудингов, Bacon=Копчёный|Бекона
    `),
    heads: dictionary(`
      Thief=Похититель/Похитительница, Fingers=pl:Пальцы, Lover=Любитель/Любительница
      Belly=n:Брюшко, Taster=Ценитель/Ценительница, Cheeks=pl:Щёки
      Hoarder=Собиратель/Собирательница, Dropper=Растеряха, Nose=m:Нос
      Burner=Поджигатель/Поджигательница, Sniffer=Нюхатель/Нюхательница
      Whiskers=pl:Усы, Counter=Учётчик/Учётчица, Pockets=pl:Карманы
    `),
  },
  orcish: {
    kind: "solid",
    stems: dictionary(`
      Skull=Черепо, Bone=Косто, Gut=Кишко, Jaw=Челюсте, Tusk=Клыко, Blood=Крово
      Neck=Горло, Spine=Хребто, Wolf=Волко, Boar=Вепре, Man=Людо, Ear=Ухо
      Throat=Глотко, Rib=Ребро
    `),
    heads: dictionary(`
      Splitter=кол, Crusher=дав, Ripper=дёр, Eater=ед, Smasher=бой, Chewer=жуй
      Cutter=рез, Taker=хват, Gnasher=грыз, Breaker=лом, Drinker=глот, Render=пор
      Snapper=щёлк, Hacker=руб
    `),
  },
  draconic: {
    kind: "of",
    stems: dictionary(`
      Breaker=Сокрушитель/Сокрушительница, Keeper=Хранитель/Хранительница
      Bearer=Носитель/Носительница, Devourer=Пожиратель/Пожирательница
      Giver=Даритель/Дарительница, Slayer=Губитель/Губительница
      Guardian=Страж/Стражница, Seeker=Искатель/Искательница, Scourge=Бич
      Master=Повелитель/Повелительница, Herald=Вестник/Вестница
      Heir=Наследник/Наследница, Bane=Погибель, Child=Дитя
    `),
    heads: dictionary(`
      Flames=Пламени, Embers=Углей, Storms=Бурь, Crowns=Корон, Rings=Колец
      Thrones=Тронов, Oaths=Клятв, Ashes=Пепла, Giants=Великанов, Mountains=Гор
      Hoards=Сокровищ, Kings=Королей, Thunder=Грома, Beasts=Зверей
    `),
  },
  infernal: {
    kind: "of",
    stems: dictionary(`
      Whisperer=Нашёптыватель/Нашёптывательница, Binder=Пленитель/Пленительница
      Collector=Собиратель/Собирательница, Shepherd=Пастырь
      Drinker=Испиватель/Испивательница, Weaver=Ткач/Ткачиха
      Merchant=Купец/Купчиха, Reader=Чтец/Чтица
      Harvester=Жнец/Жница, Prisoner=Узник/Узница, Servant=Слуга/Служанка
      Voice=Голос, Thief=Похититель/Похитительница
    `),
    heads: dictionary(`
      Souls=Душ, Lies=Лжи, Sins=Грехов, Debts=Долгов, Sorrows=Печалей, Tears=Слёз
      Secrets=Тайн, Names=Имён, Nightmares=Кошмаров, Whispers=Шёпотов
      Regrets=Сожалений, Bargains=Сделок, Shadows=Теней, Plagues=Поветрий
    `),
  },
};
