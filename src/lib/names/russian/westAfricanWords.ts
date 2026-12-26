import { dictionary } from "./compose";

/**
 * Имена Ганы и Нигерии: акан, эве, йоруба, игбо, хауса. Запись английская, но
 * гласные читаются как пишутся. У акан `gy` — «гь», `ky` — «кь»: «Гьян»; конечная
 * «h» не читается: «Менса». Английские и арабские имена — в своих словарях, местная
 * форма арабского имени остаётся местной: `Abubakar` — «Абубакар».
 * **Добавил имя этим странам — добавь русскую форму**, иначе упадёт тест.
 */
export const given = dictionary(`
  Abass=Абасс, Abdulai=Абдулай, Abeiku=Абейку, Ablade=Абладе, Aboagye=Абоагье
  Abubakar=Абубакар, Abubakari=Абубакари, Adriaan=Адриан, Agyare=Агьяре, Akoto=Акото
  Akwasi=Акваси, Alhassan=Альхассан, Amadu=Амаду, Amankwa=Аманква, Amon=Амон, Anane=Анане
  Andreas=Андреас, Andrews=Эндрюс, Annor=Аннор, Asante=Асанте, Asare=Асаре, Asiedu=Асиеду
  Ato=Ато, Azumah=Азума, Babatu=Бабату, Badu=Баду, Blessing=Блессинг, Boahene=Боахене
  Boakye=Боакье, Bright=Брайт, Bukari=Букари, Burghardt=Бургхардт, Christiaan=Кристиан
  Christoph=Кристоф, Collins=Коллинз, Dako=Дако, Deen=Дин, Ebo=Эбо, Ekow=Эко, Elisa=Элиса
  Elvis=Элвис, Enock=Енох, Erasmus=Эразмус, Essuman=Эссуман, Evans=Эванс, Fiifi=Фифи
  Forster=Форстер, Godfred=Годфред, Godfried=Годфрид, Godson=Годсон, Godwin=Годвин
  Hackman=Хакман, Hamidu=Хамиду, Haruna=Харуна, Hendrik=Хендрик, Iddriss=Иддрис
  Iddrisu=Иддрису, Ignatius=Игнатиус, Imoro=Иморо, Ishmael=Измаил, Issah=Исса
  Issifu=Иссифу, Jojo=Джоджо, Justice=Джастис, Kingsley=Кингсли, Kobena=Кобена
  Kobina=Кобина, Koby=Коби, Kodwo=Кодво, Kodzo=Кодзо, Kofi=Кофи, Kojo=Коджо, Komla=Комла
  Kow=Коу, Kwabena=Квабена, Kwadwo=Квадво, Kwaku=Кваку, Kwakye=Квакье, Kwame=Кваме
  Kwamena=Квамена, Kwami=Квами, Kwasi=Кваси, Kwaw=Квав, Kweku=Квеку, Kwesi=Квеси, Lord=Лорд
  Mahama=Махама, Mathias=Матиас, Mawuli=Мавули, Mensa=Менса, Mumuni=Мумуни, Nana=Нана
  Nii=Нии, Ofosu=Офосу, Opoku=Опоку, Osei=Осей, Oti=Оти, Owusu=Овусу, Dartey=Дартей
  Papa=Папа, Pieter=Питер, Prempeh=Премпе, Prince=Принс, Prosper=Проспер, Quaye=Квей
  Ransford=Рансфорд, Raphael=Рафаэль, Richmond=Ричмонд, Rocky=Рокки, Salifu=Салифу
  Sarfo=Сарфо, Seidu=Сейду, Senyo=Сеньо, Tawia=Тавия, Tetteh=Тетте, Wahab=Вахаб
  Willem=Виллем, Yakubu=Якубу, Yao=Яо, Yaw=Яв, Yeboah=Йебоа

  Aba=Аба, Abena=Абена, Adjua=Аджуа, Adoma=Адома, Adwoa=Адвоа, Afi=Афи, Afia=Афия
  Afua=Афуа, Ajoa=Аджоа, Akofa=Акофа, Akorfa=Акорфа, Akosua=Акосуа, Akua=Акуа, Ama=Ама
  Amanua=Амануа, Amerley=Амерли, Amma=Амма, Ayishetu=Айишету, Benedicta=Бенедикта
  Comfort=Комфорт, Dzifa=Дзифа, Dzodzi=Дзодзи, Efua=Эфуа, Ernestina=Эрнестина, Esi=Эси
  Faustina=Фаустина, Francisca=Франсиска, Freda=Фреда, Frema=Фрема, Fulera=Фулера
  Gifty=Гифти, Gizella=Гизелла, Konadu=Конаду, Kyeiwaa=Кьейва, Laadi=Лаади, Lariba=Лариба
  Leticia=Летиция, Maa=Маа, Maame=Мааме, Mavis=Мэвис, Mawuena=Мавуэна, Memuna=Мемуна
  Naa=Наа, Naana=Наана, Peace=Пийс, Petronella=Петронелла, Portia=Порция, Princess=Принцесс
  Rahinatu=Рахинату, Ramatu=Рамату, Serwaa=Серваа, Takyiwaa=Такьива, Yaa=Яа, Yaba=Яба
  Zuweira=Зувейра

  Abayomi=Абайоми, Abba=Абба, Abdulkadir=Абдулкадир, Abdullahi=Абдуллахи, Abiodun=Абиодун
  Abiola=Абиола, Adamu=Адаму, Ade=Аде, Adebayo=Адебайо, Adebisi=Адебиси, Adedayo=Адедайо
  Adegboyega=Адегбойега, Adegoke=Адегоке, Adekunle=Адекунле, Ademola=Адемола
  Adeniji=Адениджи, Adeola=Адеола, Adeoye=Адеойе, Adesoji=Адесоджи, Adetokunbo=Адетокунбо
  Adewale=Адевале, Adeyemi=Адейеми, Adeyinka=Адейинка, Ado=Адо, Afolabi=Афолаби
  Agboola=Агбоола, Ahmadou=Ахмаду, Ahmadu=Ахмаду, Aina=Айна, Ajayi=Аджайи, Akeem=Аким
  Akenzua=Акензуа, Akin=Акин, Akinola=Акинола, Akinpelu=Акинпелу, Akintunde=Акинтунде
  Akpan=Акпан, Aliyu=Алию, Aminu=Амину, Audu=Ауду, Ayo=Айо, Ayodeji=Айодеджи, Ayodele=Айоделе
  Ayuba=Аюба, Azubuike=Азубуике, Babajide=Бабаджиде, Babatunde=Бабатунде, Bala=Бала
  Bamidele=Бамиделе, Bandele=Банделе, Bankole=Банколе, Bassey=Басси, Bello=Белло, Bode=Боде
  Bola=Бола, Bolaji=Боладжи, Boniface=Бонифас, Bulus=Булус, Celestine=Селестин, Chidi=Чиди
  Chijioke=Чиджиоке, Chike=Чике, Chima=Чима, Chinedu=Чинеду, Chinonso=Чинонсо
  Chukwuemeka=Чуквуэмека, Chukwuma=Чуквума, Crispin=Криспин, Dahiru=Дахиру
  Damilola=Дамилола, Danjuma=Данджума, Danladi=Данлади, Darlington=Дарлингтон, Dauda=Дауда
  Dele=Деле, Dickson=Диксон, Donatus=Донатус, Dosunmu=Досунму, Dotun=Дотун, Ebuka=Эбука
  Efe=Эфе, Effiong=Эффионг, Ejike=Эджике, Emeka=Эмека, Eshugbayi=Эшугбайи, Etim=Этим
  Eze=Эзе, Favour=Фейвор, Femi=Феми, Festus=Фестус, Friday=Фрайдей, Garba=Гарба
  Gbenga=Гбенга, Hamisu=Хамису, Ibikunle=Ибикунле, Idowu=Идову, Ifeanyi=Ифеаньи, Igwe=Игве
  Ike=Ике, Ikechukwu=Икечукву, Ikenna=Икенна, Ime=Име, Innocent=Инносент, Inuwa=Инува
  Ishaya=Ишая, Jaja=Джаджа, Jakob=Якоб, Jibril=Джибрил, Jide=Джиде, Jude=Джуд, Kabir=Кабир
  Kabiru=Кабиру, Kalu=Калу, Kayode=Кайоде, Kehinde=Кехинде, Kelechi=Келечи, Kitoye=Китойе
  Kola=Кола, Kolawole=Колаволе, Kunle=Кунле, Ladapo=Ладапо, Ladipo=Ладипо, Lawal=Лаваль
  Lawan=Лаван, Lucky=Лаки, Lukman=Лукман, Mamman=Мамман, Miracle=Миракл, Monday=Мандей
  Muhammadu=Мухаммаду, Nduka=Ндука, Niyi=Нийи, Nnamdi=Ннамди, Nuhu=Нуху, Obafemi=Обафеми
  Obinna=Обинна, Obiora=Обиора, Ogbonna=Огбонна, Ogedengbe=Огеденгбе, Ojo=Оджо
  Okechukwu=Окечукву, Okon=Окон, Oladipo=Оладипо, Olajide=Оладжиде, Olalekan=Олалекан
  Olamide=Оламиде, Olatunde=Олатунде, Olatunji=Олатунджи, Olawale=Олавале, Olayinka=Олайинка
  Olowe=Олове, Olu=Олу, Olufemi=Олуфеми, Olugbenga=Олугбенга, Olumide=Олумиде
  Olumuyiwa=Олумуйива, Olusegun=Олусегун, Olusola=Олусола, Oluwafemi=Олувафеми
  Oluwaseun=Олувасеун, Oluwatobi=Олуватоби, Oluwole=Олуволе, Onyekachi=Оньекачи
  Osita=Осита, Ovonramwen=Овонрамвен, Pascal=Паскаль, Pita=Пита, Pius=Пиус, Rasheed=Рашид
  Remi=Реми, Remigio=Ремиджио, Rotimi=Ротими, Salihu=Салиху, Salisu=Салису, Samson=Самсон
  Sani=Сани, Segun=Сегун, Seyi=Сейи, Shehu=Шеху, Shuaibu=Шуайбу, Siegfried=Зигфрид
  Sodeinde=Содейнде, Sule=Суле, Sunday=Сандей, Taiwo=Тайво, Tijjani=Тиджани, Tobi=Тоби
  Tosin=Тосин, Tunde=Тунде, Tunji=Тунджи, Uche=Уче, Uchenna=Ученна, Ugo=Уго
  Ugochukwu=Угочукву, Umaru=Умару, Usman=Усман, Wale=Вале, Wole=Воле, Yahaya=Яхая, Yemi=Йеми
  Yinka=Йинка, Micheal=Майкл

  Abike=Абике, Abimbola=Абимбола, Adaeze=Адаэзе, Adaku=Адаку, Adaora=Адаора
  Adebimpe=Адебимпе, Adejoke=Адеджоке, Adenike=Аденике, Aderonke=Адеронке, Aduke=Адуке
  Adunni=Адунни, Ahebi=Ахеби, Aishatu=Айшату, Ajoke=Аджоке, Alimotu=Алимоту, Amaka=Амака
  Amarachi=Амарачи, Anike=Анике, Arinola=Аринола, Asabe=Асабе, Ayinke=Айинке
  Balaraba=Балараба, Beauty=Бьюти, Bilkisu=Билкису, Bimbo=Бимбо, Binta=Бинта, Bisi=Биси
  Bisola=Бисола, Bolanle=Боланле, Bosede=Боседе, Buchi=Бучи, Bukola=Букола
  Chiamaka=Чиамака, Chidera=Чидера, Chika=Чика, Chimamanda=Чимаманда, Chinwe=Чинве
  Chinyere=Чиньере, Chioma=Чиома, Christie=Кристи, Ebele=Эбеле, Efunroye=Эфунройе
  Efunsetan=Эфунсетан, Eniola=Эниола, Eucharia=Эухария, Ezinne=Эзинне, Folake=Фолаке
  Folasade=Фоласаде, Folashade=Фолашаде, Franca=Франка, Funke=Функе, Funmi=Фунми
  Funmilayo=Фунмилайо, Gift=Гифт, Glory=Глори, Hadiza=Хадиза, Hafsat=Хафсат
  Hannatu=Ханнату, Hauwa=Хаува, Ifeoma=Ифеома, Ijeoma=Иджеома, Ini=Ини, Iyabo=Ийябо
  Johanna=Йоханна, Joke=Джоке, Jummai=Джуммаи, Jumoke=Джумоке, Justina=Джастина, Kemi=Кеми
  Kofoworola=Кофоворола, Maimuna=Маймуна, Mairo=Майро, Modupe=Модупе, Mojisola=Моджисола
  Morenike=Моренике, Ndidi=Ндиди, Ngozi=Нгози, Nike=Нике, Nkechi=Нкечи, Nkem=Нкем
  Nkiru=Нкиру, Nneka=Ннека, Nnenna=Нненна, Nwando=Нвандо, Obiageli=Обиагели
  Obianuju=Обиануджу, Obioma=Обиома, Olabisi=Олабиси, Olaitan=Олаитан, Olajumoke=Оладжумоке
  Oluchi=Олучи, Olufunke=Олуфунке, Oluremi=Олуреми, Oluwayemisi=Олувайемиси
  Omolara=Омолара, Onyinye=Оньинье, Onyinyechi=Оньиньечи, Oyeronke=Ойеронке
  Oyinkan=Ойинкан, Oyinkansola=Ойинкансола, Praise=Прейз, Precious=Прешес, Queen=Куин
  Rukayat=Рукаят, Sade=Шаде, Salamatu=Саламату, Saratu=Сарату, Saudatu=Саудату
  Temitayo=Темитайо, Tessy=Тесси, Titilayo=Титилайо, Titilope=Титилопе, Tomi=Томи
  Toyin=Тойин, Uduak=Удуак, Ursulina=Урсулина, Uwani=Увани, Yetunde=Йетунде
  Yewande=Йеванде
`);

/** Только то, чего нет среди личных имён или что фамилией пишется иначе. */
export const surnames = dictionary(`
  Abudu=Абуду, Acheampong=Ачампонг, Acquah=Аква, Addae=Аддаэ, Addo=Аддо, Addy=Адди
  Adjei=Аджей, Adjetey=Аджетей, Adomako=Адомако, Adu=Аду, Afful=Аффул, Afriyie=Афрейе
  Aggrey=Аггрей, Agyapong=Агьяпонг, Agyei=Агьей, Agyeman=Агьеман, Agyemang=Агьеманг
  Agyepong=Агьепонг, Ahenkorah=Ахенкора, Aidoo=Айду, Aku=Аку, Akuffo=Акуффо
  Amankwah=Аманква, Amarteifio=Амартейфио, Amartey=Амартей, Ameka=Амека, Ameyaw=Амейяв
  Amoah=Амоа, Amoako=Амоако, Amoakohene=Амоакохене, Amofah=Амофа, Ampem=Ампем
  Ampofo=Ампофо, Ampomah=Ампома, Amponsah=Ампонса, Amuzu=Амузу, Andam=Андам, Andoh=Андо
  Angkyier=Анкьер, Anim=Аним, Anima=Анима, Ankomah=Анкома, Ankrah=Анкра, Annan=Аннан
  Anokye=Анокье, Ansah=Анса, Antwi=Антви, Appiah=Аппиа, Armah=Арма, Aryee=Арьи
  Aryeetey=Арьити, Asamoah=Асамоа, Asantewaa=Асантева, Atta=Атта, Ashong=Ашонг, Asiamah=Асиама
  Atanga=Атанга, Attah=Атта, Atuahene=Атуахене, Awoonor=Авунор, Awuah=Авуа, Ayensu=Айенсу
  Ayew=Айю, Baah=Баа, Baffoe=Баффо, Baidoo=Байду, Bamberg=Бамберг, Bartels=Бартельс
  Bediako=Бедиако, Bekoe=Беко, Blankson=Бланксон, Blay=Блей, Boachi=Боачи, Boadi=Боади
  Boadu=Боаду, Boafo=Боафо, Boahen=Боахен, Boateng=Боатенг, Bonsu=Бонсу, Bossman=Боссман
  Botchway=Ботчвей, Botwe=Ботве, Boye=Бойе, Busia=Бусиа, Casely-Hayford=Кейсли-Хейфорд
  Chinery=Чинери, Christaller=Кристаллер, Cobbinah=Коббина, Coffie=Коффи, Cofie=Кофи
  Crabbe=Крабб, Cudjoe=Каджо, Dadson=Дадсон, Dadzie=Дадзи, Dankwah=Данква, Danquah=Данква
  Darko=Дарко, Doe=Доу, Donkor=Донкор, Doyer=Дойер, Du Bois=Дюбуа, Duah=Дуа, Dwamena=Двамена
  Dwomoh=Двомо, Edusei=Эдусей, Erskine=Эрскин, Eshun=Эшун, Forson=Форсон
  Frimpong=Фримпонг, Fuseini=Фусейни, Gbeho=Гбехо, Glover=Гловер, Gomashie=Гомаши
  Gyamfi=Гьямфи, Gyan=Гьян, Gyasi=Гьяси, Gyimah=Гьима, Hagan=Хаган, Hermans=Херманс
  Hesse=Хессе, Huydecoper=Хёйдекопер, Iddi=Идди, Karikari=Карикари, Kingston=Кингстон
  Koomson=Кумсон, Koranteng=Корантенг, Korsah=Корса, Kotei=Котей, Kotey=Котей
  Kuffour=Куффур, Kwarteng=Квартенг, Kyeremeh=Кьереме, Ladzekpo=Ладзекпо, Laing=Лэйнг
  Lamptey=Лэмпти, Lartey=Ларти, Last=Ласт, Limann=Лиманн, Mantey=Мантей, Manu=Ману
  Marfo=Марфо, Mends=Мендс, Mensah=Менса, Moro=Моро, Muntari=Мунтари, Musah=Муса, Narh=Нар
  Nartey=Нартей, Nkansah=Нканса, Nketia=Нкетиа, Nkrumah=Нкрума, Nortey=Нортей, Nsiah=Нсиа
  Nuamah=Нуама, Nurudeen=Нурудин, Nyantakyi=Ньянтакьи, Nyarko=Ньярко, Obeng=Обенг
  Ocansey=Оканси, Ocran=Окран, Odoi=Одой, Oduro=Одуро, Ofori=Офори, Ohene=Охене, Okyere=Окьере
  Ollennu=Олленну, Omaboe=Омабо, Opare=Опаре, Oppong=Оппонг, Otoo=Оту, Owoo=Ову
  Paintsil=Пантсил, Peprah=Пепра, Poku=Поку, Polley=Полли, Quansah=Кванса, Quarshie=Кварши
  Quartey=Квартей, Papafio=Папафио, Quashigah=Квашига, Quaynor=Квейнор, Rawlings=Ролингс
  Reindorf=Райндорф, Renner=Реннер, Ruhle=Руле, Sackey=Саки, Safo=Сафо, Sai=Сай
  Sarpong=Сарпонг, Sawyerr=Сойер, Schroder=Шрёдер, Sekyere=Секьере, Selormey=Селорми
  Sowah=Соуа, Suleman=Сулеман, Tagoe=Таго, Tak=Такк, Takyi=Такьи, Tor=Тор, Toupin=Тупен
  Trip=Трип, Tweneboah=Твенебоа, Twum=Твум, Twumasi=Твумаси, Vroom=Врум, Wharton=Уортон
  Wiredu=Виреду, Yamoah=Ямоа, Yaro=Яро, Yawson=Явсон, Yidana=Йидана, de Leeuw=де Леу
  de Veer=де Вер, van Dijk=ван Дейк

  Abdulsalam=Абдулсалам, Achebe=Ачебе, Adedeji=Адедеджи, Adedoyin=Адедойин
  Adefarasin=Адефарасин, Adejumo=Адеджумо, Adeleke=Аделеке, Adeleye=Аделейе, Adeniyi=Аденийи
  Adenuga=Аденуга, Aderemi=Адереми, Adesanya=Адесанья, Adeshina=Адешина, Adesina=Адесина
  Adetunji=Адетунджи, Adewunmi=Адевунми, Adeyemo=Адейемо, Agada=Агада, Agba=Агба
  Agbebi=Агбеби, Agbo=Агбо, Agu=Агу, Ajao=Аджао, Akande=Аканде, Akanji=Аканджи
  Akindele=Акинделе, Akintola=Акинтола, Akinyele=Акиньеле, Akinyemi=Акиньеми, Alabi=Алаби
  Alade=Аладе, Alakija=Алакиджа, Alao=Алао, Aluko=Алуко, Amadi=Амади, Ameh=Аме
  Anosike=Аносике, Antetokounmpo=Адетокунбо, Apata=Апата, Archibong=Арчибонг, Aremu=Арему
  Arinze=Аринзе, Ayeni=Айени, Babalola=Бабалола, Babangida=Бабангида, Badmus=Бадмус
  Bakare=Бакаре, Balogun=Балогун, Bowyer=Бойер, Braithwaite=Брейтуэйт, Buhari=Бухари
  Chukwu=Чукву, Coker=Кокер, Coquard=Кокар, Crowther=Краутер, Dada=Дада, Daniels=Дэниелс
  Dantata=Дантата, Daramola=Дарамола, Dawam=Давам, Dede=Деде, Dike=Дике, Duru=Дуру
  Egharevba=Эгаревба, Ehrhardt=Эрхардт, Ejiofor=Эджиофор, Eke=Эке, Ekezie=Экезие, Ekpo=Экпо
  Enenche=Эненче, Ezeh=Эзе, Fashola=Фашола, Gbadamosi=Гбадамоси, Girouard=Жируар
  Gollan=Голлан, Gowers=Гауэрс, Herrera=Эррера, Ibeh=Ибе, Ibekwe=Ибекве, Idahosa=Идахоса
  Igbokwe=Игбокве, Irabor=Ирабор, Iwuoha=Ивуоха, Kanu=Кану, Kosoko=Косоко, Kuti=Кути
  Laima=Лаима, Liman=Лиман, MacGregor=Макгрегор, Macaulay=Маколей, Madu=Маду, Maduka=Мадука
  Majekodunmi=Маджекодунми, Makanjuola=Маканджуола, Makinde=Макинде, Makinwa=Макинва
  Martins=Мартинс, McCallum=Маккаллум, McCrear=Маккрир, Njoku=Нджоку, Nnaji=Ннаджи
  Nwachukwu=Нвачукву, Nwafor=Нвафор, Nwana=Нвана, Nwankwo=Нванкво, Nweke=Нвеке, Nwoko=Нвоко
  Nwokolo=Нвоколо, Nwosu=Нвосу, Obasi=Обаси, Obi=Оби, Oboh=Оббо, Odia=Одиа, Odunsi=Одунси
  Ofoegbu=Офоэгбу, Ogundipe=Огундипе, Ogunlesi=Огунлеси, Okafor=Окафор, Okala=Окала, Oke=Оке
  Okeke=Океке, Okigbo=Окигбо, Okoh=Око, Okojie=Окоджи, Okoli=Околи, Okolie=Околи, Okolo=Околло
  Okonkwo=Оконкво, Okorie=Окори, Okoro=Окоро, Okoronkwo=Окоронкво, Okotie=Окоти, Okoye=Окойе
  Olanrewaju=Оланреваджу, Omagbemi=Омагбеми, Omoniyi=Омонийи, Omotoso=Омотосо, Oni=Онни
  Onu=Ону, Onyeka=Оньека, Onyema=Оньема, Opara=Опара, Oriakhi=Ориахи, Orji=Орджи, Oseni=Оссени
  Osofisan=Ософисан, Owolabi=Оволаби, Oyedepo=Ойедепо, Pagener=Пагенер, Popoola=Попоола
  Randle=Рэндл, Salami=Салами, Sambo=Самбо, Sapara=Сапара, Solanke=Соланке, Tafa=Тафа
  Tall=Таль, Tanko=Танко, Tinubu=Тинубу, Tugwell=Тагвелл, Uchendu=Ученду, Udoh=Удо, Ugwu=Угву
  Ukwuoma=Уквуома, Umoh=Умо, Uwaifo=Увайфо, Veenstra=Венстра, Waziri=Вазири
  de Figueiredo=ди Фигейреду
`);
