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
  Loyalist=Лоялист/Лоялистка, Factor=Фактор, Fishing Admiral=Рыболовный Адмирал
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

  Burgomaster=Бургомистр, Scholar=Учёный, Pastor=Пастор/Пастор, Sexton=Пономарь
  Lay Preacher=Странствующий Проповедник/Странствующая Проповедница
  Skald=Скальд, Rune Carver=Резчик Рун/Резчица Рун, Völva=Вёльва
  Nunna=Монахиня, Abbedissa=Аббатиса, Skipper=Шкипер
  Crofter=Арендатор/Арендаторша

  Agronomist=Агроном, Ataman=Атаман, Batyushka=Батюшка, Starosta=Староста, Vojvoda=Воевода
  Szlachcic=Шляхтич, Szlachcianka=Шляхтянка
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

  Brave=Храбрый, Victorious=Победоносный, White=Белый, Stout=Дородный, Crooked=Кривой
  Silent=Молчаливый, Old=Старый, Lucky=Удачливый, Far-Travelled=Странствующий
  Deep-Minded=Мудрейший, Shipwright=Корабел/Корабел, Rune Carver=Резчик Рун/Резчица Рун
  Bear=Медведь/Медведица, Elk=Лось/Лосиха, Fox=Лис/Лисица, Wolf=Волк/Волчица
  Fisher=Рыбак/Рыбачка, Archer=Лучник/Лучница, Smith=Кузнец/Кузнечиха
  Ferryman=Паромщик/Паромщица, Singer=Певец/Певица, Hunter=Охотник/Охотница

  Blessed=Благословенный, Proud=Гордый, Fearsome=Страшный, Stern=Суровый

  Landless=Безземельный, Pale=Бледный, Hairy=Косматый, Curly=Кудрявый, Handsome=Красивый
  Bearded=Бородатый, Broad-Shouldered=Широкоплечий, Barefoot=Босой, Cruel=Жестокий
  Noble=Благородный, Magnanimous=Великодушный, Magnificent=Великолепный, Generous=Щедрый
  Fearless=Бесстрашный, Peaceful=Миролюбивый, Learned=Учёный, Courteous=Учтивый, Merry=Весёлый
  Prudent=Благоразумный, Valiant=Доблестный, Virtuous=Добродетельный, Warlike=Воинственный
  Mighty=Могучий, Grim=Мрачный, Mild=Кроткий, Merciful=Милосердный, Sorrowful=Печальный
  Eloquent=Красноречивый, Invincible=Непобедимый, Determined=Решительный, Strict=Строгий
  Beloved=Любимый, Rash=Опрометчивый, Kind-Hearted=Добросердечный, Affable=Приветливый
  Illustrious=Прославленный, Constant=Верный, Fortunate=Счастливый, Unfortunate=Несчастливый
  Lion=Лев/Львица, Navigator=Мореплаватель/Мореплавательница, Builder=Строитель/Строительница
  Lawgiver=Законодатель/Законодательница, Exile=Изгнанник/Изгнанница, Fowler=Птицелов/Птицелов
  Hermit=Отшельник/Отшельница, Warrior=Воин/Воительница, Avenger=Мститель/Мстительница
  Peacemaker=Миротворец/Миротворица, Liberator=Освободитель/Освободительница

  Scarred=Меченый, Left-Handed=Леворукий, Long-Legged=Длинноногий, Lean=Поджарый
  Grey-Haired=Седой, Moustached=Усатый, Unlucky=Невезучий, Honest=Честный, Cautious=Осторожный
  Reckless=Бесшабашный, Daring=Дерзкий, Crafty=Хитрый, Clever=Умный, Stubborn=Упрямый
  Talkative=Болтливый, Loud=Громкий, Cheerful=Весёлый, Hot-Headed=Вспыльчивый
  Cold-Blooded=Хладнокровный, Iron-Willed=Непреклонный, Tireless=Неутомимый
  Restless=Неугомонный, Sleepless=Бессонный, Sleepy=Сонный, Stingy=Скупой, Penniless=Безденежный
  Rich=Богатый, Merciless=Безжалостный, Gentle=Нежный, Patient=Терпеливый
  Silver-Tongued=Сладкоречивый, Sharp-Eyed=Зоркий, Well-Read=Начитанный, Secretive=Скрытный
  Jealous=Ревнивый, Gambler=Картёжник/Картёжница, Vagabond=Бродяга/Бродяга
  Runaway=Беглец/Беглянка, Ragamuffin=Оборванец/Оборванка, Orphan=Сирота/Сирота
  Foundling=Подкидыш/Подкидыш, Stranger=Чужак/Чужачка, Widow=Вдова/Вдова, Widower=Вдовец/Вдовец
  Survivor=Уцелевший, Duellist=Дуэлянт/Дуэлянтка, Storyteller=Рассказчик/Рассказчица
  Dreamer=Мечтатель/Мечтательница, Trickster=Плут/Плутовка, Charmer=Сердцеед/Сердцеедка
  Troublemaker=Смутьян/Смутьянка, Sharpshooter=Стрелок/Стрелок
  Smuggler=Контрабандист/Контрабандистка, Thief=Вор/Воровка, Spendthrift=Транжира/Транжира
  Miser=Скряга/Скряга, Rebel=Бунтарь/Бунтарка, Night Owl=Полуночник/Полуночница
  Dancer=Плясун/Плясунья

  Cross-Eyed=Косой, Blind=Слепой, Hunchbacked=Горбатый, Clubfooted=Косолапый, Boneless=Бескостный
  Wry-Mouthed=Криворотый, Flat-Nosed=Плосконосый, Slit-Nosed=Безносый, Big-Bellied=Пузатый
  Beardless=Безбородый, Sickly=Хворый, Half-Dead=Полумёртвый, Weak=Слабый, Trembling=Трясущийся/Трясущаяся
  Mad=Безумный, Bad=Злой, Accursed=Окаянный, Bloody=Кровавый, Drunkard=Пьяница/Пьяница
  Lazy=Ленивый, Clumsy=Неуклюжий, Noisy=Шумный, Vain=Тщеславный, Treacherous=Вероломный
  Vengeful=Мстительный, Inconstant=Непостоянный, Ill-Tempered=Вздорный, Bastard=Бастард/Бастард
  Usurper=Узурпатор/Узурпаторша, Tyrant=Тиран/Тиранка, Executioner=Палач/Палач
  Devil=Дьявол/Дьяволица

  Deaf=Глухой, Mute=Немой, Bow-Legged=Кривоногий, One-Armed=Однорукий, Three-Fingered=Трёхпалый
  Toothless=Беззубый, Pockmarked=Рябой, Big-Nosed=Носатый, Lop-Eared=Лопоухий, Spiteful=Злобный
  Greedy=Жадный, Cowardly=Трусливый, Foolish=Глупый, Grubby=Чумазый, Glutton=Обжора/Обжора
  Liar=Лжец/Лгунья, Gossip=Сплетник/Сплетница, Cuckold=Рогоносец/Рогоносец

  Scoundrel=Негодяй/Негодяйка, Coward=Трус/Трусиха, Dog=Пёс/Псина
  Oaf=Увалень/Увалень, Wretch=Ничтожество/Ничтожество, Fratricide=Братоубийца/Братоубийца
  Rogue=Мерзавец/Мерзавка, Rascal=Прохвост/Прохвостка, Swindler=Мошенник/Мошенница
  Scum=Отребье/Отребье, Vermin=Гнида/Гнида, Carrion=Падаль/Падаль, Pest=Зараза/Зараза
  Cutthroat=Душегуб/Душегуб, Corpse=Покойник/Покойница, Swine=Свинья/Свинья, Rat=Крыса/Крыса
  Toad=Жаба/Жаба, Louse=Вошь/Вошь, Viper=Гадюка/Гадюка, Old Goat=Старый Козёл/Старый Козёл
  Hag=Карга/Карга, Witch=Ведьма/Ведьма, Blockhead=Болван/Болван, Dimwit=Тупица/Тупица
  Windbag=Пустозвон/Пустомеля, Lickspittle=Подхалим/Подхалимка, Freeloader=Дармоед/Дармоедка
  Good-For-Nothing=Бездельник/Бездельница, Slob=Неряха/Неряха
`);

/**
 * Клички XX–XXI веков. Отдельно от прозвищ с «the»: `Lucky` там «Удачливый», а
 * здесь «Счастливчик». Одно слово без пары — форма общая для обоих полов.
 */
export const streetNames = dictionary(`
  Lefty=Левша, Ace=Ас, Doc=Док, Professor=Профессор, Boss=Босс, Slim=Тощий, Tiny=Малыш/Малышка
  Shorty=Коротышка, Stretch=Каланча, Curly=Кудряш/Кудряшка, Scar=Шрам, Smiley=Улыбка
  Grumpy=Ворчун/Ворчунья, Sleepy=Соня, Lucky=Счастливчик/Счастливица, Rookie=Новичок
  Fixer=Решала, Motormouth=Трещотка, Night Owl=Полуночник/Полуночница, Sarge=Сержант
  Gramps=Дед, Granny=Бабуля, King=Король, Queenie=Королева, Duke=Герцог, Duchess=Герцогиня
  Baron=Барон, Baroness=Баронесса

  Fox=Лис/Лиса, Wolf=Волк/Волчица, Bear=Медведь/Медведица, Tiger=Тигр/Тигрица, Panther=Пантера
  Cat=Кот/Кошка, Mouse=Мышь, Bull=Бык, Hawk=Ястреб, Falcon=Сокол, Raven=Ворон, Owl=Сова
  Sparrow=Воробей, Magpie=Сорока, Moth=Мотылёк, Spider=Паук/Паучиха, Cobra=Кобра, Shark=Акула

  Hammer=Молот, Razor=Бритва, Needle=Игла, Nails=Гвоздь, Blade=Клинок, Bullet=Пуля
  Trigger=Курок, Fuse=Фитиль, Knuckles=Кулак, Brick=Кирпич, Steel=Сталь, Stone=Камень
  Button=Кнопка, Compass=Компас, Anchor=Якорь, Boots=Сапог, Pepper=Перчик

  Spark=Искра, Smoke=Дым, Ash=Пепел, Storm=Шторм, Thunder=Гром, Frost=Мороз, Ice=Лёд
  Ghost=Призрак, Shadow=Тень, Whisper=Шёпот, Echo=Эхо

  Joker=Джокер, Dice=Кости, Domino=Домино, Jackpot=Джекпот, Zero=Ноль, Riddle=Загадка
  Cipher=Шифр, Radio=Радио, Turbo=Турбо, Rocket=Ракета

  Limpy=Хромой, Squint=Косой, One Eye=Одноглазый, Four Eyes=Очкарик, Hunchback=Горбун/Горбунья
  Toothless=Беззубый, Stumpy=Культя, Pockface=Рябой, Stutters=Заика, Baldy=Лысый
  Fatso=Толстяк/Толстуха, Beanpole=Жердь, Big Ears=Лопоухий, Beaky=Носатый, Stinky=Вонючка
  Psycho=Псих, Boozer=Пьянчуга, Slacker=Лодырь, Loser=Неудачник/Неудачница
  Liar=Врун/Врунья, Cheapskate=Жмот, Snitch=Стукач/Стукачка, Crybaby=Плакса, Blockhead=Дубина
  Chicken=Трус/Трусиха, Butcher=Мясник

  Rat=Крыса, Weasel=Хорёк, Snake=Змея, Toad=Жаба, Pig=Свинья, Leech=Пиявка, Jackal=Шакал
  Cockroach=Таракан, Vulture=Стервятник

  Bastard=Сволочь, Scumbag=Подонок, Scum=Мразь, Dirtbag=Гнида, Trash=Отброс, Creep=Урод/Уродина
  Jerk=Козёл/Коза, Idiot=Идиот/Идиотка, Moron=Кретин/Кретинка, Airhead=Бестолочь
  Jackass=Осёл/Ослица, Mutt=Шавка, Skunk=Скунс, Maggot=Опарыш, Louse=Вошь, Viper=Гадюка
  Punk=Шпана, Big Mouth=Балабол/Балаболка, Old Fart=Старый Хрыч/Старая Карга, Bitch=Стерва
`);

/**
 * Прозвища викингов из двух частей. Часть тела складывается в одно слово по роду
 * носителя: `Blue` + `tooth` — «Синезубый», `Синезубая`; вещь остаётся фразой со
 * своим родом: `Blood` + `axe` — «Кровавая Секира». Где сборка звучит плохо или
 * прозвище давно известно, слово записано целиком.
 */
export const compoundBynames = {
  stems: dictionary(`
    Blood=Кровавый|Кроваво, Fork=Раздвоенный|Вило, Blue=Синий|Сине
    Iron=Железный|Железно, Fair=Светлый|Светло, Grey=Серый|Серо, Silk=Шёлковый|Шелково
    Long=Длинный|Длинно, Red=Красный|Красно, Black=Чёрный|Черно, White=Белый|Бело
    Sharp=Острый|Остро, Stout=Толстый|Толсто, Broad=Широкий|Широко
    Hard=Жёсткий|Твердо, Bare=Обнажённый|Голо, Thin=Тонкий|Тонко, Wry=Кривой|Криво
  `),
  heads: dictionary(`
    axe=f:Секира, cloak=m:Плащ
    beard=-бородый, tooth=-зубый, side=-бокий, hair=-волосый, leg=-ногий, foot=-ногий
    hand=-рукий, brow=-бровый, eye=-глазый, skull=-головый, back=-спинный, mouth=-ротый
  `),
  whole: dictionary(`
    Fair hair=Прекрасноволосый, Red hair=Рыжеволосый, Red beard=Рыжебородый
    Red brow=Рыжебровый, Grey hair=Седоволосый, Grey beard=Седобородый
    Grey brow=Седобровый, Bare hair=Простоволосый, Bare foot=Босоногий
    Bare beard=Безбородый, Bare brow=Безбровый, Bare tooth=Беззубый, Bare skull=Лысый
    Bare cloak=Потёртый Плащ, Bare eye=Пучеглазый, Bare mouth=Безусый
    Hard axe=Твёрдая Секира, Hard hair=Жестковолосый, Hard beard=Жесткобородый
    Silk hair=Шелковолосый, Blood hair=Кровавокудрый, Grey skull=Седоголовый
  `),
};
