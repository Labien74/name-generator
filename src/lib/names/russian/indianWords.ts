import { dictionary } from "./compose";

/**
 * Индия, Пакистан, Бангладеш и Непал. Мусульманских имён, которые уже есть в арабском
 * и персидском словарях, здесь нет.
 *
 * - принятое русское написание: «Ганди», «Неру», «Чаттерджи», «Рабиндранат»;
 * - придыхание пишется: «Бхарат», «Сингх», «Гхош»;
 * - тамильское и малаяльское `th` — это «т»: `Karthikeyan` — «Картикеян»;
 * - бенгальское и непальское `ou` — «оу»: `Poudel` — «Поудел»;
 * - санскритская запись без значков читается с «ш»: `Kesava` — «Кешава».
 */
export const given = dictionary(`
  Aadhya=Адхья, Aale=Але, Aarav=Арав, Aarya=Арья, Aasha=Аша, Aashish=Ашиш, Abala=Абала
  Abdul Gani=Абдул-Гани, Abdul Ghafoor=Абдул-Гафур, Abdul Hafeez=Абдул-Хафиз
  Abdul Khaleque=Абдул-Халек, Abdul Mannan=Абдул-Маннан, Abdul Matin=Абдул-Матин
  Abdul Qayyum=Абдул-Кайюм, Abdul Wahab=Абдул-Ваххаб, Abdulqadir=Абдул-Кадир
  Abdur Razzak=Абдур Раззак, Abdus=Абдус, Abdus Salam=Абдус Салам, Abemo=Абемо, Abeni=Абени
  Abha=Абха, Abhai=Абхай, Abhay=Абхай, Abhaya=Абхая, Abhijit=Абхиджит, Abhimanyu=Абхиманью
  Abhishek=Абхишек, Abida=Абида, Abirami=Абирами, Abu'l=Абул, Abul=Абул, Abul Hashem=Абул Хашем
  Abul Kalam=Абул Калам, Achala=Ачала, Acharya=Ачарья, Achyutananda=Ачьютананда, Acyuta=Ачьюта
  Adeel=Адил, Adho=Адхо, Adidamu=Адидаму, Adina=Адина, Aditi=Адити, Aditya=Адитья
  Adrianus=Адрианус, Advaita=Адвайта, Afarin=Афарин, Afia=Афия, Afroza=Афроза, Afsana=Афсана
  Aftab=Афтаб, Agha=Ага, Ahalya=Ахалья, Ahilyabai=Ахильябай, Ahmadullah=Ахмадулла
  Ahmed Nawaz=Ахмед Наваз, Ahsan=Ахсан, Ahsanullah=Ахсанулла, Aiborlang=Айборланг, Ajabde=Аджабде
  Ajay=Аджай, Ajit=Аджит, Ajmal=Аджмал, Ajoy=Аджой, Akalanka=Акаланка, Akali=Акали, Akato=Акато
  Akha=Акха, Akhtar=Ахтар, Akinchan=Акинчан, Akkadevi=Аккадеви, Akkamma=Аккамма
  Aksapada=Акшапада, Akshay=Акшай, Akshobhya=Акшобхья, Aladdin=Аладдин, Alaka=Алака
  Alamelu=Аламелу, Alamgir=Аламгир, Alaol=Алаол, Alauddin=Алауддин, Alavi=Алави, Alemla=Алемла
  Alila=Алила, Alimuddin=Алимуддин, Alimullah=Алимулла, Alivardi=Аливарди, Alizeh=Ализе
  Alka=Алка, Allahdad=Аллахдад, Alok=Алок, Altaf=Алтаф, Amal=Амал, Amala=Амала, Amalendu=Амаленду
  Amanat=Аманат, Amar=Амар, Amar Das=Амар Дас, Amara=Амара, Amarsingha=Амарсингха, Amaru=Амару
  Amayra=Амайра, Amba=Амба, Ambalika=Амбалика, Ambika=Амбика, Ameed=Амид, Ameena=Амина
  Ameeta=Амита, Amena=Амена, Amenla=Аменла, Aminji=Аминджи, Aminul=Аминул, Amit=Амит, Amita=Амита
  Amitava=Амитава, Amiya=Амия, Amman=Амман, Amolak=Амолак, Amongla=Амонгла, Amrapali=Амрапали
  Amrit=Амрит, Amrita=Амрита, Amritadeva=Амритадева, Amro=Амро, Amshuverma=Амшуверма
  Amudha=Амудха, Anam=Анам, Anand=Ананд, Ananda=Ананда, Anandamayi=Анандамайи
  Anandamohan=Анандамохан, Anandapala=Анандапала, Anandavardhana=Анандавардхана, Anant=Анант
  Ananta=Ананта, Anasuya=Анасуя, Andal=Андал, Anga=Анга, Angad=Ангад, Angur=Ангур, Anika=Аника
  Anil=Анил, Anila=Анила, Anima=Анима, Anita=Анита, Anjali=Анджали, Anjan=Анджан, Anjana=Анджана
  Anju=Анджу, Anjum=Анджум, Anjuman=Анджуман, Annambhatta=Аннамбхатта, Annapurna=Аннапурна
  Anoop=Ануп, Antaji=Антаджи, Antonie=Антони, Anu=Ану, Anup=Ануп, Anupam=Анупам, Anupama=Анупама
  Anuradha=Анурадха, Anwara=Анвара, Aparna=Апарна, Appa=Аппа, Apparao=Аппарао, Arabinda=Арабинда
  Arafat=Арафат, Arakhita=Аракхита, Arati=Арати, Archana=Арчана, Ardeshir=Ардешир, Arenla=Аренла
  Ari=Ари, Arifa=Арифа, Arimalla=Арималла, Arinjaya=Аринджая, Arjan=Арджан, Arjun=Арджун
  Arjuna=Арджуна, Arman=Арман, Arnab=Арнаб, Arniko=Арнико, Arsalan=Арсалан, Arumugam=Арумугам
  Arun=Арун, Aruna=Аруна, Arunachala=Аруначала, Arundhati=Арундхати, Arup=Аруп, Arvind=Арвинд
  Aryabhata=Ариабхата, Asaduzzaman=Асадуззаман, Asaf=Асаф, Asaga=Асага, Asangla=Асангла
  Ashalata=Ашалата, Ashish=Ашиш, Ashmita=Ашмита, Ashok=Ашок, Ashutosh=Ашутош, Ashwini=Ашвини
  Asif=Асиф, Asim=Асим, Asit=Асит, Asmita=Асмита, Athar=Атар, Atharvanaacharyudu=Атхарваначарьюду
  Athirajendra=Атираджендра, Atif=Атиф, Atiqullah=Атикулла, Atish=Атиш, Atiya=Атия
  Atmaram=Атмарам, Ato=Ато, Atoli=Атоли, Attimabbe=Аттимаббе, Atul=Атул, Augustin=Августин
  Aulchand=Аулчанд, Aurangzeb=Аурангзеб, Avijit=Авиджит, Avinash=Авинаш, Avishek=Авишек
  Avtar=Автар, Avvaiyar=Аввайяр, Ayaz=Аяз, Ayush=Аюш, Azad=Азад, Azfari=Азфари, Azhar=Азхар
  Azimuddin=Азимуддин, Azizuddin=Азизуддин, Azra=Азра, Babar=Бабар, Baber Shumsher=Бабер Шумшер
  Babita=Бабита, Babul=Бабул, Babur=Бабур, Baburam=Бабурам, Baburao=Бабурао, Badakhshi=Бадахши
  Badruddin=Бадруддин, Badrul=Бадрул, Badrunnessa=Бадруннесса, Baghel=Багхел, Bahadur=Бахадур
  Bahauddin=Бахауддин, Bahawal=Бахавал, Bahinabai=Бахинабай, Bahlul=Бахлул, Bahu=Баху
  Bahuda=Бахуда, Baiza=Байза, Baji=Баджи, Bakht=Бахт, Bakhtawar=Бахтавар, Baksh=Бакш
  Bakshi=Бакши, Bal=Бал, Bal Narsingh=Бал Нарсингх, Bala=Бала, Balaji=Баладжи
  Balakrishna=Балакришна, Balakrishnan=Балакришнан, Balamurugan=Баламуруган, Balaram=Баларам
  Balarama=Баларама, Balasaheb=Баласахеб, Balbhadra=Балбхадра, Balbir=Балбир, Balchand=Балчанд
  Balchandra=Балчандра, Baldev=Балдев, Balkrishna=Балкришна, Ballal=Баллал, Balram=Балрам
  Baltus=Балтус, Balwant=Балвант, Bam Bahadur=Бам Бахадур, Banabhatta=Банабхатта
  Banamali=Банамали, Banarasidas=Банарасидас, Banda=Банда, Bande=Банде, Baneshwar=Банешвар
  Banisha=Баниша, Banteilang=Бантейланг, Bappa=Баппа, Bapu=Бапу, Bapusaheb=Бапусахеб
  Barajuram=Бараджурам, Barbak=Барбак, Bari=Бари, Barkat=Баркат, Barkatullah=Баркатулла
  Barkhurdar=Бархурдар, Barsha=Барша, Basant=Басант, Basanta=Басанта, Basanti=Басанти
  Basava=Басава, Basavamma=Басавамма, Basavaraj=Басаварадж, Basawan=Басаван, Bayazid=Баязид
  Baz=Баз, Bebe=Бебе, Beena=Бина, Bela=Бела, Bendang=Бенданг, Bhabani=Бхабани
  Bhagirath=Бхагиратх, Bhagwan=Бхагван, Bhairab=Бхайраб, Bhaju Ratna=Бхаджу Ратна, Bhakta=Бхакта
  Bhakti=Бхакти, Bhalchandra=Бхалчандра, Bhamaha=Бхамаха, Bhani=Бхани, Bhanu=Бхану
  Bhanubhakta=Бханубхакта, Bhanudatta=Бханудатта, Bhanumati=Бханумати, Bhanwari=Бханвари
  Bharat=Бхарат, Bharatchandra=Бхаратчандра, Bharathi=Бхарати, Bharati=Бхарати, Bharavi=Бхарави
  Bhargavi=Бхаргави, Bharmal=Бхармал, Bharti=Бхарти, Bhartrhari=Бхартрихари, Bhaskar=Бхаскар
  Bhaskara=Бхаскара, Bhattadeva=Бхаттадева, Bhatti=Бхатти, Bhattoji=Бхаттоджи
  Bhavabhuti=Бхавабхути, Bhavani=Бхавани, Bhavanidas=Бхаванидас, Bhim=Бхим
  Bhim Shumsher=Бхим Шумшер, Bhimadeva=Бхимадева, Bhimarjunadeva=Бхимарджунадева, Bhimsen=Бхимсен
  Bhoga=Бхога, Bhoja=Бходжа, Bhojadeva=Бходжадева, Bhrikuti=Бхрикути, Bhumman=Бхумман
  Bhupalendra=Бхупалендра, Bhupatindra=Бхупатиндра, Bhupendra=Бхупендра, Bhusana=Бхушана
  Bhuvana=Бхувана, Bhuwan=Бхуван, Bibek=Бибек, Bibhuti=Бибхути, Bichitr=Бичитр, Bidar=Бидар
  Bidya=Бидья, Bihari=Бихари, Bijay=Биджай, Bijayalaxmi=Биджаялакшми, Bijoy=Биджой, Bikash=Бикаш
  Bikram=Бикрам, Bilas Kumari=Билас Кумари, Bilawal=Билавал, Bilhana=Билхана, Bilquis=Билькис
  Bimal=Бимал, Bimala=Бимала, Bimla=Бимла, Bina=Бина, Binapani=Бинапани, Binda=Бинда, Bindu=Бинду
  Binita=Бинита, Binod=Бинод, Bipasha=Бипаша, Bipin=Бипин, Biplab=Биплаб, Bir Narayan=Бир Нараян
  Bir Shumsher=Бир Шумшер, Biraj=Бирадж, Birbal=Бирбал, Birdatta=Бирдатта, Biren=Бирен
  Birendra=Бирендра, Bishal=Бишал, Bishandas=Бишандас, Bishnu=Бишну, Bishnupriya=Бишнуприя
  Bismah=Бисма, Biswajit=Бисваджит, Biswanath=Бишванатх, Bodhendra=Бодхендра, Bodla=Бодла
  Brahmadeva=Брахмадева, Brahmagupta=Брахмагупта, Brahmananda=Брахмананда, Brajamohan=Браджамохан
  Brajanath=Браджанатх, Brij=Бридж, Brinda=Бринда, Buddha=Будда, Buddhi=Буддхи, Budha=Будха
  Budhu=Будху, Bukka=Букка, Bulleh=Булле, Burhanpuri=Бурханпури, Candrakirti=Чандракирти
  Cankili=Санкили, Chach=Чач, Chaitanya=Чайтанья, Chakar=Чакар, Chakrapani=Чакрапани
  Chamaraja=Чамараджа, Chamarasa=Чамараса, Chameli=Чамели, Champa=Чампа, Chand=Чанд, Chanda=Чанда
  Chandan=Чандан, Chandana=Чандана, Chandar=Чандар, Chandi=Чанди, Chandra=Чандра
  Chandra Shumsher=Чандра Шумшер, Chandrabhaga=Чандрабхага, Chandragomin=Чандрагомин
  Chandrakant=Чандракант, Chandralekha=Чандралекха, Chandraprabha=Чандрапрабха
  Chandrasekhar=Чандрасекхар, Chandrashekhar=Чандрашекхар, Chandravati=Чандравати
  Chandrika=Чандрика, Chandu=Чанду, Charat=Чарат, Chaudhary=Чаудхари, Chavundaraya=Чавундарая
  Chemakura=Чемакура, Chenithung=Ченитхунг, Chennamma=Ченнамма, Cherusseri=Черуссери
  Chetan=Четан, Chhatrasal=Чхатрасал, Chhaya=Чхая, Chhinnalata=Чхинналата, Chikka=Чикка
  Chimaji=Чимаджи, Chingmak=Чингмак, Chintamani=Чинтамани, Chintamanrao=Чинтаманрао
  Chiranjib=Чиранджиб, Chitarman=Читарман, Chitra=Читра, Chitralekha=Читралекха
  Chittaranjan=Читтаранджан, Chokkanatha=Чокканатха, Chuba=Чуба, Chuhar=Чухар, Dadi=Дади
  Dadu=Даду, Dahir=Дахир, Daksha=Дакша, Dalip=Далип, Dalpat=Далпат, Damayanti=Дамаянти
  Dambar=Дамбар, Dambar Shumsher=Дамбар Шумшер, Damodar=Дамодар, Damodara=Дамодара, Dandin=Дандин
  Daniyal=Данияль, Danuj=Данудж, Darab=Дараб, Dard=Дард, Darihun=Дарихун, Darisha=Дариша
  Darpanarayan=Дарпанараян, Darshan=Даршан, Darshana=Даршана, Darya=Дария, Dasharatha=Дашаратха
  Dasi=Даси, Dasopant=Дасопант, Datar=Датар, Daulat=Даулат, Daulatunnesa=Даулатуннеса
  Dawar=Давар, Dawsonne=Доусон, Dayaram=Даярам, Debabrata=Дебабрата, Debala=Дебала
  Debashish=Дебашиш, Debendra=Дебендра, Debi Prasad=Деби Прасад, Dechen=Дечен, Deep=Дип
  Deepa=Дипа, Deepak=Дипак, Deepali=Дипали, Deepika=Дипика, Deepti=Дипти, Delwar=Делвар
  Desan=Десан, Dev=Дев, Dev Shumsher=Дев Шумшер, Devaki=Деваки, Devala=Девала, Devapala=Девапала
  Devasena=Девасена, Devasuri=Девасури, Devendra=Девендра, Devi=Деви, Devika=Девика
  Devyani=Девьяни, Dhana Kumari=Дхана Кумари, Dhanalakshmi=Дханалакшми, Dhananjay=Дхананджай
  Dhanna=Дханна, Dharam=Дхарам, Dharanidhar=Дхаранидхар, Dharma=Дхарма, Dharmakirti=Дхармакирти
  Dharmapala=Дхармапала, Dharmawati=Дхармавати, Dheera=Дхира, Dheeran=Дхиран, Dhiman=Дхиман
  Dhir Shumsher=Дхир Шумшер, Dhirendra=Дхирендра, Dhoyi=Дхойи, Dhruv=Дхрув, Dhurjati=Дхурджати
  Dibya Kumari=Дибья Кумари, Didda=Дидда, Dilal=Дилал, Dilara=Дилара, Diler=Дилер, Dilip=Дилип
  Dilli=Дилли, Dilras=Дилрас, Dilruba=Дилруба, Dinakrushna=Динакрушна, Dinanath=Динанатх
  Dinesh=Динеш, Dinman=Динман, Dipak=Дипак, Dipali=Дипали, Dipankar=Дипанкар, Dipendra=Дипендра
  Dipok=Дипок, Disha=Диша, Divakara=Дивакара, Dnyaneshwar=Днянешвар, Dodda=Додда
  Donboklang=Донбокланг, Drabya=Драбья, Draupadi=Драупади, Dravya=Дравья, Dudu=Дуду
  Dulari=Дулари, Dulla=Дулла, Durga=Дурга, Durgaprasad=Дургапрасад, Durgavati=Дургавати
  Dwarika=Дварика, Dwarkanath=Дварканатх, Ehelepola=Эхелепола, Eknath=Экнатх
  Enkateshwarlu=Энкатешварлу, Enugula=Энугула, Ereyanga=Эреянга, Fahim=Фахим, Fahmida=Фахмида
  Fairooj=Файруз, Faizi=Файзи, Faizullah=Файзулла, Faizunnesa=Файзуннеса, Fakhruddin=Фахруддин
  Fakir=Факир, Faqir=Факир, Farad=Фарад, Faraz=Фараз, Farha=Фарха, Farhana=Фархана, Farooq=Фарук
  Farrah=Фаррах, Farrukh=Фаррух, Farrukhsiyar=Фаррукхсияр, Farzana=Фарзана, Fateh=Фатех
  Fateh Ali=Фатех Али, Fateh Muhammad=Фатех Мухаммад, Fatte Jang=Фатте Джанг, Fawad=Фавад
  Fazal=Фазал, Fazila=Фазила, Fazilatunnesa=Фазилатуннеса, Fazl=Фазл, Fazle=Фазле, Fazlul=Фазлул
  Fazlul Karim=Фазлул Карим, Ferdousi=Фердуси, Feroza=Фероза, Feruzudin=Ферузудин, Fida=Фида
  Firoz=Фироз, Firoza=Фироза, Fiza=Физа, Fozia=Фозия, Gadadhar=Гададхар
  Gadadharabhattacarya=Гададхарабхаттачарья, Gaj=Гадж, Gajaman=Гаджаман, Gajanan=Гаджанан
  Gajanana=Гаджанана, Gajendra=Гаджендра, Gajju=Гадджу, Gajpat=Гаджпат, Ganapati=Ганапати
  Gandaraditya=Гандарадитья, Ganesadaivajna=Ганешадайваджня, Ganesh=Ганеш, Ganesha=Ганеша
  Ganga=Ганга, Gangadeva=Гангадева, Gangadevi=Гангадеви, Gangadhar=Гангадхар, Gangaram=Гангарам
  Gargi=Гарги, Gauhar=Гаухар, Gauharara=Гаухарара, Gauri=Гаури, Gaurishankar=Гауришанкар
  Gautam=Гаутам, Gayatri=Гаятри, Geeta=Гита, Geetanjali=Гитанджали, Geetha=Гита
  Ghanaram=Гханарам, Ghanshyam=Гханшьям, Ghaseti=Гасети, Ghasidas=Гхасидас, Ghazanfar=Газанфар
  Ghiyasuddin=Гиясуддин, Ghulam Mohiuddin=Гулам Мохиуддин, Girdhar=Гирдхар, Girija=Гириджа
  Girish=Гириш, Girish Ballabh=Гириш Баллабх, Girvan=Гирван, Gita=Гита, Gobind=Гобинд
  Gobindram=Гобиндрам, Golam Kasem=Голам Касем, Golam Mostofa=Голам Мостофа, Goma=Гома
  Gopal=Гопал, Gopala=Гопала, Gopalacharana=Гопалачарана, Gopalakrishnan=Гопалакришнан
  Gopalakrusna=Гопалакрушна, Gopalan=Гопалан, Gopalanand=Гопалананд, Gopaldev=Гопалдев, Gopi=Гопи
  Gopikabai=Гопикабай, Gopinath=Гопинатх, Gorakshya=Горакшья, Gourangiya=Гаурангия, Gouri=Гаури
  Govardhan=Говардхан, Govind=Говинд, Govinda=Говинда, Govindachandra=Говиндачандра
  Govindan=Говиндан, Govindasvami=Говиндасвами, Govindoo=Говинду, Gowri=Гаури, Gujarat=Гуджарат
  Gujri=Гуджри, Gul=Гуль, Gulab=Гулаб, Gulbadan=Гульбадан, Gulbadi=Гульбади, Gulbahar=Гульбахар
  Gulrukh=Гульрух, Gulzar=Гульзар, Guman=Гуман, Gunabhadra=Гунабхадра, Gunakama=Гунакама
  Gunakamadeva=Гунакамадева, Gunavarma=Гунаварма, Gunwar=Гунвар, Gurbaksh=Гурбакш
  Gurcharan=Гурчаран, Gurdas=Гурдас, Gurudas=Гурудас, Gurunath=Гурунатх, Gusainji=Гусайнджи
  Gyan=Гьян, Gyandil=Гьяндил, Gyanendra=Гьянендра, Gyani=Гьяни, Gyanu=Гьяну, Habba=Хабба
  Hadidas=Хадидас, Haibat=Хайбат, Haimabati=Хаймабати, Haimanti=Хайманти, Haji=Хаджи
  Hajra=Хаджра, Hakeem=Хаким, Hakob=Акоп, Halayudha=Халаюдха, Haleema=Халима, Hambirao=Хамбирао
  Hamir=Хамир, Hansa=Ханса, Haqiqat=Хакикат, Har=Хар, Hara=Хара, Haradatta=Харадатта
  Haraprasad=Харапрасад, Hargobind=Харгобинд, Hari=Хари, Haribans=Харибанс, Haridas=Харидас
  Haridatta=Харидатта, Harihar=Харихар, Harihara=Харихара, Haripada=Харипада, Haris=Харис
  Harish=Хариш, Harisimhadeva=Харисимхадева, Harmanis=Харманис, Haroon=Харун, Harsh=Харш
  Harsha=Харша, Haseena=Хасина, Hashimi=Хашими, Hasina=Хасина, Hason=Хасон, Hasti Dal=Хасти Дал
  Hathiram=Хатхирам, Hayatullah=Хаятулла, Hema=Хема, Hemachandra=Хемачандра, Hemalatha=Хемалата
  Hemant=Хемант, Hemanta=Хеманта, Hemendranath=Хемендранатх, Hemlata=Хемлата, Hemprabha=Хемпрабха
  Hemu=Хему, Hena=Хена, Henricus=Хенрикус, Heyat=Хеят, Hijab=Хиджаб, Hina=Хина, Hira=Хира
  Hiralal=Хиралал, Hiranand=Хирананд, Hisila=Хисила, Hoinu=Хоину, Honaji=Хонаджи
  Honnamma=Хоннамма, Hosne Ara=Хосне Ара, Hotoli=Хотоли, Hulakki=Хулакки, Huma=Хума
  Humaira=Хумайра, Humayun=Хумаюн, Hushang=Хушанг, Husna=Хусна, I'tizam=Итизам, Ibemcha=Ибемча
  Iftekhar=Ифтехар, Iftikhar=Ифтихар, Ijaz=Иджаз, Ila=Ила, Imam Bakhsh=Имам Бахш
  Imamshah=Имамшах, Imdad=Имдад, Imtiaz=Имтияз, Inaya=Инайя, Inayat=Инаят, Inayatullah=Инаятулла
  Inder=Индер, Indira=Индира, Indra=Индра, Indradevi=Индрадеви, Indrani=Индрани, Indu=Инду
  Indumati=Индумати, Iqbal=Икбал, Iqra=Икра, Irayimman=Ираиман, Irfan=Ирфан, Ishvari=Ишвари
  Ishwor=Ишвор, Itty=Итти, Jacob=Якоб, Jadumani=Джадумани, Jadunath=Джадунатх, Jagadish=Джагадиш
  Jagadisha=Джагадиша, Jagajjyoti=Джагаджьоти, Jagan=Джаган, Jagannath=Джаганнатх
  Jagannatha=Джаганнатха, Jagat=Джагат, Jagat Jung=Джагат Джунг, Jagat Prakasha=Джагат Пракаша
  Jagatsimha=Джагатсимха, Jagdish=Джагдиш, Jahanara=Джаханара, Jahandar=Джахандар
  Jahangir=Джахангир, Jahaniyan=Джаханиян, Jahanzeb=Джаханзеб, Jahid=Джахид, Jahnava=Джахнава
  Jai=Джай, Jaimal=Джаймал, Jairam=Джайрам, Jaisal=Джайсал, Jaisimha=Джайсимха
  Jalaluddin=Джалалуддин, Jalaram=Джаларам, Jam=Джам, Jambheshwar=Джамбхешвар, Jamini=Джамини
  Jamsetjee=Джамсетджи, Jamshed=Джамшед, Jamshedji=Джамшедджи, Jamuna=Джамуна, Janabai=Джанабай
  Janaki=Джанаки, Janamejaya=Джанамеджая, Janardan=Джанардан, Janardanswamy=Джанардансвами
  Jannatul=Джаннатул, Janullah=Джанулла, Jasobanta=Джасобанта, Jasrat=Джасрат, Jassa=Джасса
  Jaswant=Джасвант, Jathedar=Джатхедар, Jatindra=Джатиндра, Javed=Джавед, Javeria=Джаверия
  Jawan=Джаван, Jaya=Джая, Jayabhima=Джаябхима, Jayadeva=Джаядева, Jayadharma=Джаядхарма
  Jayajyoti=Джаяджьоти, Jayalakshmi=Джаялакшми, Jayamkondar=Джаямкондар, Jayamma=Джаямма
  Jayant=Джаянт, Jayanta=Джаянта, Jayanthi=Джаянти, Jayanti=Джаянти, Jayapala=Джаяпала
  Jayaraja=Джаяраджа, Jayarjuna=Джаярджуна, Jayarudra=Джаярудра, Jayashree=Джаяшри
  Jayasimha=Джаясимха, Jayasthiti=Джаястхити, Jayatirtha=Джаятиртха, Jayayakshya=Джаяякшья
  Jaygopal=Джайгопал, Jayi=Джаи, Jaynarayan=Джайнараян, Jayshree=Джайшри, Jeronis=Йеронис
  Jharana=Джхарана, Jibanananda=Джибанананда, Jijabai=Джиджабай, Jilpa=Джилпа
  Jinaratna=Джинаратна, Jinasena=Джинасена, Jishnugupta=Джишнугупта, Jit Jung=Джит Джунг
  Jitamitra=Джитамитра, Jitendra=Джитендра, Jito=Джито, Jiwan=Дживан, Jiya=Джия
  Jnanadanandini=Джнанаданандини, Joginder=Джогиндер, Johan=Йохан, Joy=Джой, Joymoti=Джоймоти
  Juddha Shumsher=Джуддха Шумшер, Junaid=Джунайд, Jung Bahadur=Джунг Бахадур
  Jyesthadeva=Джьештхадева, Jyothi=Джьоти, Jyoti=Джьоти, Jyotirmoy=Джьотирмой, Jyotsna=Джьотсна
  Kabi=Каби, Kabiballabh=Кабибаллабх, Kabir=Кабир, Kabisurjya=Кабисурджья, Kabita=Кабита
  Kadambari=Кадамбари, Kafiluddin=Кафилуддин, Kafur=Кафур, Kailash=Кайлаш, Kaini=Кайни, Kala=Кала
  Kalamandalam=Каламандалам, Kalhana=Калхана, Kalim=Калим, Kaling=Калинг
  Kaliprasanna=Калипрасанна, Kalisankara=Калишанкара, Kallar=Каллар, Kallata=Каллата
  Kalpana=Калпана, Kalu=Калу, Kalyan=Кальян, Kalyana=Кальяна, Kalyanamalla=Кальянамалла
  Kalyani=Кальяни, Kam=Кам, Kama=Кама, Kamakshi=Камакши, Kamal=Камал, Kamala=Камала
  Kamalakanta=Камалаканта, Kamalakara=Камалакара, Kamalavarman=Камалаварман, Kambar=Камбар
  Kambuja=Камбуджа, Kamini=Камини, Kamla=Камла, Kamran=Камран, Kanai=Канай, Kanak=Канак
  Kanaka=Канака, Kanakaraya=Канакарая, Kanchan=Канчан, Kancherla=Канчерла, Kandasami=Кандасами
  Kaneez=Каниз, Kanha=Канха, Kanhoji=Канходжи, Kankanti=Канканти, Kannagi=Каннаги, Kannan=Каннан
  Kanta=Канта, Kanthirava=Кантирава, Kantilal=Кантилал, Kantiwati=Кантивати, Kanwal=Канвал
  Kanwar=Канвар, Kapil=Капил, Karam=Карам, Karan=Каран, Karanbahadur=Каранбахадур
  Karimunnesa=Каримуннеса, Karishma=Каришма, Karnapura=Карнапура, Karni=Карни, Kartar=Картар
  Karthikeyan=Картикеян, Karuna=Каруна, Karunai=Карунай, Kashibai=Кашибай, Kashif=Кашиф
  Kashinath=Кашинатх, Kashiram=Каширам, Kasturi=Кастури, Kaul=Каул, Kaura=Каура
  Kaushalyawati=Каушальявати, Kavikalanidhi=Кавикаланидхи, Kavita=Кавита, Kavitha=Кавита
  Kaviyoor=Кавиюр, Kazi=Кази, Kedar=Кедар, Kedarnath=Кедарнатх, Kehri=Кехри, Kempe=Кемпе
  Kesava=Кешава, Kesavadas=Кешавадас, Keshab=Кешаб, Keshav=Кешав, Kesiraja=Кешираджа
  Ketakadas=Кетакадас, Ketaki=Кетаки, Ketaladevi=Кеталадеви, Khadga=Кхадга
  Khadga Shumsher=Кхадга Шумшер, Khadim=Хадим, Khagendra=Кхагендра, Khaleda=Халеда, Khande=Кханде
  Khanderao=Кхандерао, Khatija=Хатиджа, Khem=Кхем, Khirodasundori=Кхиродасундори, Khivi=Кхиви
  Khodeja=Ходеджа, Khokon=Кхокон, Khuda=Худа, Khuda Bakhsh=Худа Бахш, Khudadad=Худадад
  Khurram=Хуррам, Khursheed=Хуршид, Khurshida=Хуршида, Khushal=Хушал, Khusrau=Хосров, Kiaan=Киан
  Kiran=Киран, Kiranbala=Киранбала, Kirat=Кират, Kirti=Кирти, Kishan=Кишан, Kishore=Кишор
  Kishori=Кишори, Kishorilal=Кишорилал, Kishwar=Кишвар, Kitboklang=Китбокланг
  Koilasbasiney=Койлашбасини, Koili=Коили, Komal=Комал, Koorathazhwan=Куратажван, Koravi=Корави
  Kotikalapudi=Котикалапуди, Kripa=Крипа, Krishan=Кришан, Krishna=Кришна
  Krishnadevaraya=Кришнадеварая, Krishnakanta=Кришнаканта, Krishnamishra=Кришнамишра
  Krishnamurthy=Кришнамурти, Krishnan=Кришнан, Krishnananda=Кришнананда, Krishnaraja=Кришнараджа
  Krittibas=Криттибас, Krushna=Крушна, Krutibas=Крутибас, Kshemaraja=Кшемараджа
  Kshemasundari=Кшемасундари, Kshemendra=Кшемендра, Kshemiswara=Кшемишвара, Kshetrayya=Кшетрайя
  Kulamandan=Куламандан, Kulbir=Кулбир, Kuldeep=Кулдип, Kulothunga=Кулоттунга, Kulsoom=Кульсум
  Kulsum=Кульсум, Kumar=Кумар, Kumara=Кумара, Kumaragurupara=Кумарагурупара, Kumaran=Кумаран
  Kumari=Кумари, Kumarila=Кумарила, Kumkum=Кумкум, Kumud=Кумуд, Kumudendu=Кумуденду
  Kumudini=Кумудини, Kunchan=Кунчан, Kunta=Кунта, Kuntala=Кунтала, Kunti=Кунти, Kunwar=Кунвар
  Kunzes=Кунзес, Kuppambika=Куппамбика, Kushal=Кушал, Kusum=Кусум, Kusumkumari=Кусумкумари
  Kutubi=Кутуби, Kyrshan=Киршан, La'lchand=Лалчанд, Lachit=Лачит, Ladi=Лади, Lahuji=Лахуджи
  Lakhan=Лакхан, Lakhimadevi=Лакхимадеви, Lakhmi=Лакхми, Lakhmi Das=Лакхми Дас, Lakho=Лакхо
  Lakshmamma=Лакшмамма, Lakshman=Лакшман, Lakshmi=Лакшми, Lakshmibai=Лакшмибай
  Lakshmidevi=Лакшмидеви, Lakshmikama=Лакшмикама, Lakshmikamadeva=Лакшмикамадева
  Laksmidhara=Лакшмидхара, Lal=Лал, Lal Dayal=Лал Даял, Lalawmpuia=Лалавмпуиа
  Lalawmpuii=Лалавмпуии, Lalchhanhima=Лалчханхима, Lalchhanhimi=Лалчханхими
  Lalchhuanawma=Лалчхуанавма, Laldinpuii=Лалдинпуии, Lalduhawma=Лалдухавма, Lalduhawmi=Лалдухавми
  Lalhlimpuii=Лалхлимпуии, Lalhmachhuana=Лалхмачхуана, Lalhmangaihi=Лалхмангайхи
  Lalhmangaihzuali=Лалхмангайхзуали, Lalhmingmawii=Лалхмингмавии, Lalhriatpuia=Лалхриатпуиа
  Lalhriatpuii=Лалхриатпуии, Lalhruaitluanga=Лалхруайтлуанга, Lalit=Лалит, Lalita=Лалита
  Lalitha=Лалита, Lalleshwari=Лаллешвари, Lalliya=Лаллия, Lallu=Лаллу, Lalmalsawma=Лалмалсавма
  Lalmuanpuia=Лалмуанпуиа, Lalmuanpuii=Лалмуанпуии, Lalnunmawia=Лалнунмавиа
  Lalnunmawii=Лалнунмавии, Lalnunpuii=Лалнунпуии, Lalnuntluanga=Лалнунтлуанга
  Lalnuntluangi=Лалнунтлуанги, Lalon=Лалон, Lalremruata=Лалремруата, Lalremruati=Лалремруати
  Lalrinawma=Лалринавма, Lalrinchhana=Лалринчхана, Lalrindiki=Лалриндики, Lalrinmawii=Лалринмавии
  Lalrinpuii=Лалринпуии, Lalruatfela=Лалруатфела, Laltanpuia=Лалтанпуиа, Laltanpuii=Лалтанпуии
  Lalthlamuana=Лалтхламуана, Lama=Лама, Lamphrang=Лампхранг, Lata=Лата, Latha=Лата, Latika=Латика
  Laurens=Лауренс, Lavanya=Лаванья, Laxman=Лакшман, Laxmi=Лакшми, Leela=Лила, Leelawati=Лилавати
  Leena=Лина, Lehna=Лехна, Lekhnath=Лекхнатх, Lhingneikim=Лхингнейким, Liaquat=Лиакат, Lila=Лила
  Lilavati=Лилавати, Lily=Лили, Litton=Литтон, Lochan=Лочан, Lochandas=Лочандас
  Lok Priya=Лок Прия, Lokanath=Локанатх, Lokho=Локхо, Lolita=Лолита, Lopamudra=Лопамудра
  Lunminthang=Лунминтханг, Lutfullah=Лутфулла, Lutfunnisa=Лутфунниса, Lutufullah=Лутуфулла
  Madan=Мадан, Madayyagari=Мадайягари, Madhab=Мадхаб, Madhav=Мадхав, Madhava=Мадхава
  Madhavacharya=Мадхавачарья, Madhavan=Мадхаван, Madhavdeva=Мадхавдева, Madhavendra=Мадхавендра
  Madhavi=Мадхави, Madho=Мадхо, Madhu=Мадху, Madhukar=Мадхукар, Madhuravani=Мадхуравани
  Madhuri=Мадхури, Madhusudan=Мадхусудан, Madhvacharya=Мадхвачарья, Mafizuddin=Мафизуддин
  Magha=Магха, Maha=Маха, Mahadaji=Махададжи, Mahadev=Махадев, Mahadevi=Махадеви, Maham=Махам
  Maharban=Махарбан, Mahasweta=Махасвета, Mahavira=Махавира, Mahbano=Махбано, Mahbub=Махбуб
  Mahendra=Махендра, Mahesh=Махеш, Mahesvarananda=Махешварананда, Maheswar=Махешвар
  Mahfuz=Махфуз, Mahfuza=Махфуза, Mahipala=Махипала, Mahipati=Махипати, Mahmuda=Махмуда
  Mahmudul=Махмудул, Mahtab=Махтаб, Mahua=Махуа, Maitreyi=Майтрейи, Makhan=Макхан, Makhdum=Махдум
  Mala=Мала, Malabika=Малабика, Maladhar=Маладхар, Malathi=Малати, Malati=Малати
  Malavika=Малавика, Malhar=Малхар, Malibari=Малибари, Malini=Малини, Mallamma=Малламма
  Mallika=Маллика, Mallikarjuna=Малликарджуна, Mallinatha=Маллинатха, Mallu=Маллу, Maloji=Малоджи
  Malsawmtluanga=Малсавмтлуанга, Malsawmtluangi=Малсавмтлуанги, Malti=Малти, Mamata=Мамата
  Mamta=Мамта, Mamtaj=Мамтадж, Man=Ман, Manadeva=Манадева, Manavala=Манавала, Mandakini=Мандакини
  Mandodari=Мандодари, Maneshvari=Манешвари, Mangal=Мангал, Mangala=Мангала, Mangammal=Мангаммал
  Mangharam=Мангарам, Mani=Мани, Manik=Маник, Manikandan=Маникандан, Manikarnika=Маникарника
  Manikkavasagar=Маниккавасагар, Manikuntala=Маникунтала, Manilal=Манилал, Manimala=Манимала
  Manimekalai=Манимекалай, Manindra=Маниндра, Manish=Маниш, Manisha=Маниша, Manishaben=Манишабен
  Manju=Манджу, Manjula=Манджула, Manjushree=Манджушри, Mankumari=Манкумари, Manmohan=Манмохан
  Manohar=Манохар, Manoj=Манодж, Manorama=Манорама, Manoranjan=Маноранджан, Mansingh=Мансингх
  Manumanci=Мануманчи, Manzoor=Манзур, Maqbul=Макбул, Marjana=Марджана, Marthanda=Мартанда
  Marui=Маруи, Marvi=Марви, Marzia=Марзия, Masood=Масуд, Mast=Маст, Mastani=Мастани
  Mathabar=Матхабар, Mathew=Мэтью, Mathuranath=Матхуранатх, Mati=Мати, Mati Das=Мати Дас
  Matia=Матия, Matsyendranath=Матсьендранатх, Maya=Майя, Mayurbhatta=Маюрбхатта
  Mazhamangalam=Мажамангалам, Medha=Медха, Meena=Мина, Meenakshi=Минакши, Meera=Мира
  Meghnad=Мегхнад, Mehar=Мехар, Mehedi=Мехеди, Meher=Мехер, Mehnaz=Мехназ, Mehr=Мехр
  Mehrab=Мехраб, Mehreen=Мехрин, Mehrunnisa=Мехрунниса, Mehwish=Мехвиш, Mekan=Мекан
  Menaka=Менака, Menuka=Менука, Merina=Мерина, Mhabemo=Мхабемо, Mhabeni=Мхабени
  Mhaimbhat=Мхаймбхат, Mhalo=Мхало, Mhao=Мхао, Mhathung=Мхатхунг, Mian=Миан, Miangul=Миангул
  Mihir=Михир, Mihr=Михр, Milan=Милан, Mina=Мина, Minakshi=Минакши, Minati=Минати, Minhaz=Минхаз
  Mini=Мини, Mira=Мира, Miskina=Мискина, Miss=Мисс, Mita=Мита, Mithila=Митхила, Mithun=Митхун
  Mitramisra=Митрамишра, Mitrasen=Митрасен, Moba=Моба, Mohan=Мохан, Mohan Shumsher=Мохан Шумшер
  Mohd=Мохаммад, Mohinder=Мохиндер, Mohini=Мохини, Mohiuddin=Мохиуддин, Mokham=Мокхам, Mola=Мола
  Momena=Момена, Momina=Момина, Momtaz=Момтаз, Momtazuddin=Момтазуддин, Monalisa=Моналиса
  Monika=Моника, Moniruzzaman=Монируззаман, Monowar=Моновар, Monowara=Моновара, Monyu=Монью
  Moran=Моран, Morarasaheb=Морарасахеб, Moreshwar=Морешвар, Moresvara=Морешвара, Morika=Морика
  Moropant=Моропант, Morshed=Моршед, Mosharraf=Мошарраф, Motahar=Мотахар, Moti=Моти
  Motiram=Мотирам, Moushumi=Моушуми, Mozaffar=Мозаффар, Mridula=Мридула, Mrinal=Мринал
  Mrinalini=Мриналини, Mrityunjay=Мритьюнджай, Mrs=Миссис, Mubarika=Мубарика, Muddu=Мудду
  Muddupalani=Муддупалани, Mughali=Мугали, Mughato=Мугхато, Muhamad=Мухамад, Muiz=Муиз
  Mukesh=Мукеш, Mukta=Мукта, Muktabai=Муктабай, Muktanand=Муктананд, Mukul=Мукул, Mukund=Мукунд
  Mukunda=Мукунда, Mukundaram=Мукундарам, Mukundraj=Мукундрадж, Mulaghatika=Мулагхатика
  Muldas=Мулдас, Mulla=Мулла, Mulugu=Мулугу, Mummadi=Муммади, Munishvara=Мунишвара, Munni=Мунни
  Muqarram=Мукаррам, Murali=Мурали, Murari=Мурари, Murshida=Муршида, Murtada=Муртада
  Murtaza=Муртаза, Murugan=Муруган, Musarrat=Мусаррат, Mushafi=Мушафи, Musharraf=Мушарраф
  Mushfiq=Мушфик, Mushtaq=Муштак, Muthuswami=Мутусвами, Mutty=Мутти, Muzafar=Музафар
  Nabakrishna=Набакришна, Nabhadasa=Набхадаса, Nabin=Набин, Nachiyar=Начияр, Nadira=Надира
  Naeem=Наим, Naeemullah=Наимулла, Nagalakshmi=Нагалакшми, Nagamani=Нагамани, Nagamma=Нагамма
  Nagaraju=Нагараджу, Nagaswararao=Нагасварарао, Nagendra=Нагендра, Naheed=Нахид, Naila=Наила
  Naimuddin=Наимуддин, Nain Singh=Найн Сингх, Naina=Найна, Nainsukh=Найнсукх, Najabat=Наджабат
  Najibuddin=Наджибуддин, Najmuddin=Наджмуддин, Nalini=Налини, Namdev=Намдев, Namita=Намита
  Nammalvar=Наммалвар, Namrata=Намрата, Nana=Нана, Nanak=Нанак, Nanaki=Нанаки, Nand=Нанд
  Nanda=Нанда, Nandini=Нандини, Nandita=Нандита, Nanha=Нанха, Nanjaraja=Нанджараджа
  Nanyadeva=Наньядева, Nara Bhupal=Нара Бхупал, Nara Dev=Нара Дев, Narahari=Нарахари
  Narasimha=Нарасимха, Narayan=Нараян, Narayana=Нараяна, Narayanacharya=Нараяначарья
  Narayanamma=Нараянамма, Narayanan=Нараянан, Narayanapala=Нараянапала
  Narayanaswamy=Нараянасвами, Narayanrao=Нараянрао, Narendra=Нарендра, Narendradeva=Нарендрадева
  Naresh=Нареш, Naresha=Нареша, Nargis=Наргис, Naro=Наро, Narola=Нарола, Naropa=Наропа
  Naseem=Насим, Naseeruddin=Насируддин, Nasim=Насим, Nasima=Насима, Nasiruddin=Насируддин
  Nasreen=Насрин, Nasruddin=Насруддин, Nassir=Нассир, Natarajan=Натараджан, Nauman=Науман
  Nausher=Наушер, Naveed=Навид, Naveen=Навин, Naw=Нав, Nayaka=Наяка, Nayana=Наяна
  Nayapala=Наяпала, Nazeer=Назир, Nazia=Назия, Nazimuddin=Назимуддин, Nazir=Назир, Nazma=Назма
  Nchumbemo=Нчумбемо, Nchumbeni=Нчумбени, Neela=Нила, Neelam=Нилам, Neelima=Нилима, Neena=Нина
  Neera=Нира, Neeraj=Нирадж, Neeta=Нита, Nemichandra=Немичандра, Nemneilhing=Немнейлхинг
  Nengneilhing=Ненгнейлхинг, Niaz=Нияз, Nibedita=Нибедита, Nicolaas=Николас, Nida=Нида
  Nidha=Нидха, Nigar=Нигар, Nighat=Нигат, Niharika=Нихарика, Nijaguna=Ниджагуна, Nikhil=Никхил
  Nikita=Никита, Nilakantha=Нилакантха, Nilambar=Ниламбар, Nilesh=Нилеш, Nilima=Нилима
  Nilmoni=Нилмони, Nimai=Нимай, Nipata=Нипата, Nirajan=Нираджан, Niranjan=Ниранджан
  Nirbhayadeva=Нирбхаядева, Nirmal=Нирмал, Nirmala=Нирмала, Nirmalendu=Нирмаленду
  Nirupama=Нирупама, Nisa=Ниса, Nisar=Нисар, Nisha=Ниша, Nishat=Нишат, Nishita=Нишита
  Nissanka=Ниссанка, Nisthananda=Нистхананда, Nita=Нита, Nitin=Нитин, Nitun=Нитун
  Nityananda=Нитьянанда, Nivedita=Ниведита, Nizamuddin=Низамуддин, Nomaan=Номан, Noorbibi=Нурбиби
  Nripatunga=Нрипатунга, Nripendra=Нрипендра, Nurbanu=Нурбану, Nurjahan=Нурджахан, Nurul=Нурул
  Nurul Amin=Нурул Амин, Nurul Huda=Нурул Худа, Nurullah=Нурулла, Nurunnahar=Нуруннахар
  Nurunnessa=Нуруннесса, Nuruzzaman=Нуруззаман, Nusrat=Нусрат, Nzanbemo=Нзанбемо
  Nzanbeni=Нзанбени, Nzanthung=Нзантхунг, Obed=Овед, Orenthung=Орентхунг, Pabitra=Пабитра
  Padma=Падма, Padma Shumsher=Падма Шумшер, Padmanabhan=Падманабхан, Padmavathy=Падмавати
  Padmavati=Падмавати, Padmini=Падмини, Pahalman=Пахалман, Pahar=Пахар, Palkuriki=Палкурики
  Palwasha=Пальваша, Pampa=Пампа, Pampha=Пампха, Panchanan=Панчанан, Pandurang=Пандуранг
  Pankaj=Панкадж, Pankajini=Панкаджини, Panna=Панна, Paominthang=Паоминтханг
  Parameshvara=Парамешвара, Paramjit=Парамджит, Parantaka=Парантака, Paras=Парас, Parbata=Парбата
  Parbati=Парбати, Parijat=Париджат, Parimal=Паримал, Paritosh=Паритош, Partha=Партха
  Parthibendra=Партхибендра, Parul=Парул, Parvathi=Парвати, Parvati=Парвати
  Parvatibai=Парватибай, Parveen=Парвин, Parvez=Парвез, Paul=Пол, Pawan=Паван, Payanda=Паянда
  Payel=Паель, Pdianghun=Пдиангхун, Peary=Пеари, Perumal=Перумал, Phalgunanda=Пхалгунанда
  Pieter=Питер, Pillai=Пиллай, Pillalamarri=Пиллаламарри, Pinak=Пинак, Pingala=Пингала
  Pingali=Пингали, Pir=Пир, Pitambar=Питамбар, Pitambara=Питамбара, Ponnamma=Поннамма
  Pooja=Пуджа, Poonam=Пунам, Poonthanam=Пунтанам, Poornima=Пурнима, Pothana=Потана, Prabha=Прабха
  Prabhakar=Прабхакар, Prabhasadharma=Прабхасадхарма, Prabhat=Прабхат, Prabhavati=Прабхавати
  Prabhu=Прабху, Prabodh=Прабодх, Pradeep=Прадип, Pradip=Прадип, Prafulla=Прафулла
  Prahlad=Прахлад, Prakash=Пракаш, Pramila=Прамила, Pramod=Прамод, Pran=Пран, Prana=Прана
  Pranab=Пранаб, Prasad=Прасад, Prasanna=Прасанна, Prasanta=Прасанта, Prashant=Прашант
  Pratap=Пратап, Pratapaditya=Пратападитья, Prataprudra=Пратапрудра, Pratibha=Пратибха
  Pratima=Пратима, Praveen=Правин, Pravin=Правин, Pravina=Правина, Preeti=Прити, Prem=Прем
  Prema=Према, Prithi=Притхи, Prithudaka=Притхудака, Prithvi=Притхви, Prithviraj=Притхвирадж
  Priti=Прити, Pritom=Притом, Priya=Прия, Priyanka=Приянка, Promila=Промила, Promode=Промод
  Prosenjit=Просенджит, Prova=Прова, Puja=Пуджа, Pulakeshi=Пулакеши, Pulin=Пулин, Purabi=Пураби
  Purandara=Пурандара, Purna=Пурна, Purnima=Пурнима, Purushottam=Пурушоттам
  Purushottama=Пурушоттама, Pushpa=Пушпа, Pynshailang=Пиншайланг, Qadan=Кадан, Qazi=Кази
  Qudsia=Кудсия, Qutub=Кутуб, Rabeya=Рабея, Rabi=Раби, Rabina=Рабина, Rabindra=Рабиндра
  Rabindranath=Рабиндранат, Rachana=Рачана, Radha=Радха, Radhakanta=Радхаканта
  Radhakrishnan=Радхакришнан, Radhamohana=Радхамохана, Radharaman=Радхараман, Radharani=Радхарани
  Radhika=Радхика, Raghavadeva=Рагхавадева, Raghavan=Рагхаван, Raghu=Рагху
  Raghunandan=Рагхунандан, Raghunath=Рагхунатх, Raghunatha=Рагхунатха, Raghuttama=Рагхуттама
  Ragini=Рагини, Rahat=Рахат, Rahima=Рахима, Rahmat=Рахмат, Rahul=Рахул, Raihan=Райхан, Raj=Радж
  Rajadhiraja=Раджадхираджа, Rajalakshmi=Раджалакшми, Rajalla=Раджалла, Rajam=Раджам
  Rajan=Раджан, Rajani=Раджани, Rajanikanta=Раджаниканта, Rajaraja=Раджараджа, Rajaram=Раджарам
  Rajasekhara=Раджасекхара, Rajashree=Раджашри, Rajasinha=Раджасинха, Rajchandra=Раджчандра
  Rajeev=Раджив, Rajen=Раджен, Rajendra=Раджендра, Rajendran=Раджендран, Rajesh=Раджеш
  Rajeshwari=Раджешвари, Rajeswari=Раджешвари, Rajinder=Раджиндер, Rajiv=Раджив
  Rajkumar=Раджкумар, Rajkumari=Раджкумари, Rajni=Раджни, Rajon=Раджон, Raju=Раджу
  Rajya Lakshmi=Раджья Лакшми, Rajyapala=Раджьяпала, Rajyavati=Раджьявати, Rakesh=Ракеш
  Rakib=Ракиб, Ram=Рам, Ram Das=Рам Дас, Rama=Рама, Ramabhadramba=Рамабхадрамба
  Ramachandra=Рамачандра, Ramachandran=Рамачандран, Ramai=Рамай, Ramakrishna=Рамакришна
  Ramakrishnan=Рамакришнан, Ramalingam=Рамалингам, Ramamoorty=Рамамурти, Raman=Раман
  Ramanamma=Раманамма, Ramananda=Рамананда, Ramanatha=Раманатха, Ramanathan=Раманатхан
  Ramanujacharya=Рамануджачарья, Ramapala=Рамапала, Ramarao=Рамарао, Ramaswamy=Рамасвами
  Rambabu=Рамбабу, Ramchandra=Рамчандра, Ramdas=Рамдас, Ramdev=Рамдев, Ramdulal=Рамдулал
  Ramendu=Раменду, Ramesh=Рамеш, Rameshwar=Рамешвар, Rami=Рами, Ramkamal=Рамкамал
  Ramnidhi=Рамнидхи, Ramprasad=Рампрасад, Ramram=Рамрам, Rana=Рана, Ranabir=Ранабир
  Ranadhoj=Ранадходж, Ranajit=Ранаджит, Ranajor=Ранаджор, Ranga=Ранга, Rani=Рани, Ranjan=Ранджан
  Ranjana=Ранджана, Ranjit=Ранджит, Ranjita=Ранджита, Ranna=Ранна, Ranodip=Ранодип, Rao=Рао
  Rasalu=Расалу, Rasamay=Расамай, Rasheda=Рашеда, Rashmi=Рашми, Rashmoni=Рашмони, Raskhan=Расхан
  Rasoul=Расул, Rassundari=Рассундари, Ratan=Ратан, Ratna=Ратна, Ratnamala=Ратнамала
  Ratnavali=Ратнавали, Ravidas=Равидас, Ravigupta=Равигупта, Ravindra=Равиндра, Rawat=Рават
  Rawshan Ara=Раушан Ара, Raya=Райя, Razia=Разия, Reena=Рина, Rekha=Рекха, Renu=Рену
  Renuka=Ренука, Reshma=Решма, Rezaul Karim=Резаул Карим, Riaz=Рияз, Richa=Рича, Ridalin=Ридалин
  Riddhi Bahadur=Риддхи Бахадур, Riddhi Lakshmi=Риддхи Лакшми, Rifat=Рифат, Rina=Рина
  Rishikesh=Ришикеш, Ritu=Риту, Ritwik=Ритвик, Rizwan=Ризван, Robert=Роберт, Rohini=Рохини
  Rohit=Рохит, Rokeya=Рокея, Roma=Рома, Roshan=Рошан, Roshanara=Рошанара, Roshani=Рошани
  Rosy=Роси, Rowshan=Раушан, Rozina=Розина, Rubel=Рубел, Rubina=Рубина, Rudra=Рудра
  Rudradeva=Рудрадева, Rudrata=Рудрата, Rukhsana=Рухсана, Rukmabai=Рукмабай, Rukmini=Рукмини
  Rukn=Рукн, Ruknuddin=Рукнуддин, Rumana=Румана, Rupa=Рупа, Rupna=Рупна, Ruqaiya=Рукайя
  Rushanara=Рушанара, Ruyyaka=Руйяка, Saadullah=Саадулла, Sabbir=Саббир, Sabiha=Сабиха
  Sabina=Сабина, Sabita=Сабита, Sabitri=Сабитри, Sachal=Сачал, Sachi=Сачи, Sada=Сада
  Sadanand=Садананд, Sadayavarman=Садаяварман, Saddam=Саддам, Sadhan=Садхан, Sadhana=Садхана
  Sadhu=Садху, Sadia=Садия, Sadman=Садман, Sadruddin=Садруддин, Sagar=Сагар, Sahana=Сахана
  Sahara=Сахара, Sahasi=Сахаси, Sahib=Сахиб, Sahibzada=Сахибзада, Sahiras=Сахирас, Saibai=Сайбай
  Saifuddin=Сайфуддин, Saima=Саима, Saira=Саира, Saiyyad=Сайяд, Sajid=Саджид, Sakeena=Сакина
  Sakhubai=Сакхубай, Sakinah=Сакинах, Sakthivel=Сактивел, Salahuddin=Салахуддин, Salar=Салар
  Saleem=Салим, Saleha=Салеха, Salil=Салил, Salimullah=Салимулла, Salivahan=Саливахан
  Sama'al=Самаал, Samanta=Саманта, Samar=Самар, Samata=Самата, Sambandar=Самбандар, Samina=Самина
  Sampada=Сампада, Samrajya Lakshmi=Самраджья Лакшми, Samsara=Самсара, Samudra=Самудра
  Samyukta=Самьюкта, Sanam=Санам, Sanatana=Санатана, Sanaullah=Санаулла, Sanchiya=Санчия
  Sandeep=Сандип, Sandhya=Сандхья, Sandip=Сандип, Sangeeta=Сангита, Sanghamitra=Сангхамитра
  Sangita=Сангита, Sangitaben=Сангитабен, Sanjana=Санджана, Sanjay=Санджай, Sanjeev=Санджив
  Sanjib=Санджиб, Sanjida=Санджида, Sanjit=Санджит, Sanjiv=Санджив, Sanjukta=Санджукта
  Sankar=Шанкар, Sankaran=Шанкаран, Sankaranarayana=Шанкаранараяна, Sankusala=Санкусала
  Santaraksita=Шантаракшита, Santha=Шанта, Santhi=Шанти, Santi=Санти, Santosh=Сантош
  Sapana=Сапана, Sapna=Сапна, Saqib=Сакиб, Sarada=Сарада, Saradasundari=Сарадасундари
  Sarala=Сарала, Sarasvati=Сарасвати, Saraswathi=Сарасвати, Saraswati=Сарасвати, Sarat=Сарат
  Saravanan=Сараванан, Sarbajit=Сарбаджит, Sardar=Сардар, Sarfaraz=Сарфараз, Sarfraz=Сарфраз
  Sarita=Сарита, Sarla=Сарла, Sarngadhara=Шарнгадхара, Saroj=Сародж, Saroja=Сароджа
  Sarojini=Сароджини, Sarvajnatman=Сарваджнятман, Sarwar=Сарвар, Saryu=Сарью, Satananda=Сатананда
  Sathyanarayan=Сатьянараян, Sati Das=Сати Дас, Satish=Сатиш, Satwant=Сатвант, Satya=Сатья
  Satyabhama=Сатьябхама, Satyananda=Сатьянанда, Satyanarayana=Сатьянараяна, Satyarupa=Сатьярупа
  Satyavathi=Сатьявати, Satyavati=Сатьявати, Satyendra=Сатьендра, Savita=Савита, Savithri=Савитри
  Savitri=Савитри, Saw=Сав, Sayana=Саяна, Sayeeda=Сайида, Sayera=Сайера, Seema=Сима, Seetha=Сита
  Seiminthang=Сейминтханг, Sekar=Секар, Selina=Селина, Selvam=Селвам, Selvi=Селви
  Senthilkumar=Сентилкумар, Serajul=Сераджул, Serajunnessa=Сераджуннесса, Seturam=Сетурам
  Shabbir=Шаббир, Shabeer=Шабир, Shachi=Шачи, Shachinandan=Шачинандан, Shahabuddin=Шахабуддин
  Shahadat=Шахадат, Shahbaz=Шахбаз, Shahdad=Шахдад, Shahed=Шахед, Shaheen=Шахин, Shahid=Шахид
  Shahida=Шахида, Shahjahan=Шахджахан, Shahnaz=Шахназ, Shahriar=Шахрияр, Shaila=Шайла
  Shailabala=Шайлабала, Shailaja=Шайладжа, Shaista=Шайста, Shakib=Шакиб, Shakil=Шакил
  Shakila=Шакила, Shakti=Шакти, Shakuntala=Шакунтала, Shalini=Шалини, Shama=Шама
  Shambhu Prasad=Шамбху Прасад, Shamim=Шамим, Shamima=Шамима, Shamsher=Шамшер
  Shamsuddin=Шамсуддин, Shamsul Huda=Шамсул Худа, Shamsunnahar=Шамсуннахар, Shanbor=Шанбор
  Shanborlang=Шанборланг, Shankar=Шанкар, Shankara=Шанкара, Shankaradeva=Шанкарадева
  Shanmugam=Шанмугам, Shanta=Шанта, Shantha=Шанта, Shanthi=Шанти, Shanti=Шанти
  Shantideva=Шантидева, Shantisudha=Шантисудха, Sharad=Шарад, Sharada=Шарада, Sharan=Шаран
  Sharda=Шарда, Sharfuddin=Шарфуддин, Sharfunnisa=Шарфунниса, Sharmila=Шармила, Sharmin=Шармин
  Shashanka=Шашанка, Shashi=Шаши, Shashikala=Шашикала, Shathi=Шатхи, Shaukat=Шаукат, Shazia=Шазия
  Sheela=Шила, Shefali=Шефали, Shekhar=Шекхар, Shemphang=Шемпханг, Sher=Шер, Shibani=Шибани
  Shibsundari=Шибсундари, Shidalin=Шидалин, Shihabuddeen=Шихабуддин, Shihabuddin=Шихабуддин
  Shilabhattarika=Шилабхаттарика, Shireen=Ширин, Shiromani=Широмани, Shiv=Шив, Shiva=Шива
  Shivadeva=Шивадева, Shivaji=Шиваджи, Shivamara=Шивамара, Shivansh=Шиванш, Shoaib=Шоаиб
  Shoba=Шоба, Shobana=Шобана, Shobha=Шобха, Shobhana=Шобхана, Shobhanasundari=Шобханасундари
  Shoma=Шома, Shoshi=Шоши, Shreya=Шрея, Shrikant=Шрикант, Shrinu=Шрину, Shripad=Шрипад
  Shristi=Шристи, Shuaib=Шуайб, Shubha=Шубха, Shubhangi=Шубханги, Shukraraj=Шукрарадж, Shyam=Шьям
  Shyama=Шьяма, Shyamacharan=Шьямачаран, Shyamal=Шьямал, Shyamala=Шьямала, Siddhartha=Сиддхартха
  Siddhi Narasimha=Сиддхи Нарасимха, Siddhidas=Сиддхидас, Siddika=Сиддика, Sidkeong=Сидкеонг
  Sidra=Сидра, Sikandar=Сикандар, Sikkil=Сиккил, Silabhadra=Шилабхадра, Sima=Сима, Sindhu=Синдху
  Singabhupala=Сингабхупала, Singh=Сингх, Sipra=Сипра, Sirajuddin=Сираджуддин
  Sirijunga=Сириджунга, Siriyamma=Сириямма, Sisir=Сисир, Sita=Сита, Sitaram=Ситарам
  Siva Simha=Шива Симха, Sivagami=Шивагами, Sivakumar=Шивакумар, Smita=Смита, Sneha=Снеха
  Snehasish=Снехасиш, Snehlata=Снехлата, Sobia=Собия, Sohail=Сохаил, Sohan=Сохан, Sohel=Сохел
  Soma=Сома, Somadeva=Сомадева, Somananda=Сомананда, Someshwara=Сомешвара, Somnath=Сомнатх
  Somsundar=Сомсундар, Sonal=Сонал, Sonali=Сонали, Soumya=Саумья, Sreedevi=Сридеви
  Sreenivasulu=Сринивасулу, Sri Chand=Сри Чанд, Srichandra=Сричандра, Sridhar=Сридхар
  Sridhara=Сридхара, Sriharsha=Срихарша, Srijana=Сриджана, Srinatha=Сринатха, Srinivas=Сринивас
  Srinivasa=Сриниваса, Srinivasan=Сринивасан, Srinivasarao=Сринивасарао, Srinu=Срину
  Sripadaraja=Срипадараджа, Sripati=Срипати, Sriram=Срирам, Sriranga=Сриранга, Subarna=Субарна
  Subashis=Субхашис, Subbamma=Суббамма, Subbarao=Суббарао, Subhadra=Субхадра, Subhash=Субхаш
  Subir=Субир, Subodh=Субодх, Subramaniam=Субраманиям, Subrata=Субрата, Sucheta=Сучета
  Suchitra=Сучитра, Sudarshan=Сударшан, Sudesh=Судеш, Sudeshna=Судешна, Sudha=Судха
  Sudhakar=Судхакар, Sudhir=Судхир, Sufia=Суфия, Sughra=Сугра, Suguna=Сугуна, Suhandi=Суханди
  Suhas=Сухас, Suhasini=Сухасини, Sujan=Суджан, Sujata=Суджата, Sujatha=Суджата, Sujit=Суджит
  Sukanya=Суканья, Sukhdev=Сукхдев, Sukumar=Сукумар, Sulabha=Сулабха, Sulakhni=Сулакхни
  Suleman=Сулеман, Sulochana=Сулочана, Sumaira=Сумайра, Sumaiya=Сумайя, Suman=Суман
  Sumathi=Сумати, Sumati=Сумати, Sumi=Суми, Sumita=Сумита, Sumitra=Сумитра, Sumon=Сумон
  Sunanda=Сунанда, Sundar=Сундар, Sundaram=Сундарам, Sundari=Сундари, Sunder=Сундер
  Sunetra=Сунетра, Sunil=Сунил, Sunita=Сунита, Suniti=Сунити, Supriya=Суприя, Sur=Сур
  Suraiya=Сурайя, Suraj=Сурадж, Suranjit=Суранджит, Surdas=Сурдас, Surekha=Сурекха
  Surendra=Сурендра, Surendranath=Сурендранатх, Suresh=Суреш, Surinder=Суриндер, Surjit=Сурджит
  Surya=Сурья, Sushanto=Сушанто, Susheela=Сушила, Sushil=Сушил, Sushila=Сушила, Sushma=Сушма
  Susmita=Сусмита, Suswani=Сусвани, Svatmarama=Сватмарама, Swapan=Свапан, Swapna=Свапна
  Swarnamoyee=Сварнамойи, Swarup=Сваруп, Swati=Свати, Syed=Сайед, Syeda=Сайеда, Syedi=Сайеди
  Tabassum=Табассум, Tahira=Тахира, Tahmima=Тахмима, Tajuddin=Таджуддин, Tajum=Таджум
  Takar=Такар, Talat=Талат, Tallapaka=Таллапака, Tamachi=Тамачи, Tamal=Тамал, Tamalika=Тамалика
  Tamanna=Таманна, Tamizuddin=Тамизуддин, Tandra=Тандра, Tani=Тани, Tania=Тания, Tansen=Тансен
  Tanvir=Танвир, Tapan=Тапан, Tara=Тара, Tarabai=Тарабай, Tarikonda=Тариконда, Taru=Тару
  Tarun=Тарун, Taslima=Таслима, Tazi=Тази, Teibor=Тейбор, Teiborlang=Тейборланг, Teja=Теджа
  Tejaswini=Теджасвини, Tek Bahadur=Тек Бахадур, Tenali=Тенали, Thangminlen=Тхангминлен
  Thimma=Тимма, Thoibi=Тхойби, Thunchaththu=Тунчатту, Tikkana=Тиккана, Tilak=Тилак
  Tilottama=Тилоттама, Timmaraja=Тиммараджа, Tirumalamba=Тирумаламба, Tithy=Титхи
  Titumir=Титумир, Tofail=Туфайл, Tofazzal=Тофаззал, Tomba=Томба, Trailokya=Трайлокья
  Trailokyanath=Трайлокьянатх, Trilochan=Трилочан, Trilochana=Трилочана
  Trilochanapala=Трилочанапала, Tripta=Трипта, Tripti=Трипти, Tripurasundari=Трипурасундари
  Tularam=Туларам, Tulashi=Тулаши, Tulasi=Туласи, Tulsi=Тулси, Tulsidas=Тулсидас, Tuluva=Тулува
  Tushar=Тушар, Ubaidullah=Убайдулла, Udai=Удай, Uday=Удай, Udayadeva=Удаядева, Udayana=Удаяна
  Uddharan=Уддхаран, Uddin=Уддин, Ujir Singh=Уджир Сингх, Ullas=Уллас, Uma=Ума, Umair=Умаир
  Umapati=Умапати, Umesh=Умеш, Umratul=Умратул, Unar=Унар, Upendra=Упендра, Urmila=Урмила
  Urvashi=Урваши, Usha=Уша, Usman=Усман, Ustad=Устад, Uththama=Уттама, Utpala=Утпала
  Utpaladeva=Утпаладева, Utsa=Утса, Uttam=Уттам, Uzair=Узаир, Uzma=Узма, Vacaspati=Вачаспати
  Vaiyapuri=Вайяпури, Vallabha=Валлабха, Valli=Валли, Vamana=Вамана, Vamika=Вамика
  Vamsharaj=Вамшарадж, Vandana=Вандана, Vani=Вани, Vanlalhruaia=Ванлалхруая
  Vanlalruata=Ванлалруата, Vanlalruati=Ванлалруати, Varalakshmi=Варалакшми, Varsha=Варша
  Vasant=Васант, Vasantadeva=Васантадева, Vasantha=Васанта, Vasanti=Васанти
  Vasavadatta=Васавадатта, Vasudevan=Васудеван, Vasudha=Васудха, Vasugupta=Васугупта
  Vasundhara=Васундхара, Vatsa=Ватса, Vatsala=Ватсала, Ved=Вед, Vedant=Ведант, Vedanta=Веданта
  Veena=Вина, Veer=Вир, Veera=Вира, Veeramma=Вирамма, Velmurugan=Велмуруган, Venkata=Венката
  Venkatalakshmi=Венкаталакшми, Venkatesh=Венкатеш, Venkateswarlu=Венкатешварлу, Venu=Вену
  Venugopal=Венугопал, Vibha=Вибха, Vidya=Видья, Vidyadhar=Видьядхар, Vidyapati=Видьяпати
  Vigrahapala=Виграхапала, Viholi=Вихоли, Vijay=Виджай, Vijaya=Виджая, Vijayakama=Виджаякама
  Vijayakamadeva=Виджаякамадева, Vijayalakshmi=Виджаялакшми, Vijayalaya=Виджаялая
  Vijayan=Виджаян, Vijayanandi=Виджаянанди, Vijayanka=Виджаянка, Vijayavati=Виджаявати
  Viji=Виджи, Vikram=Викрам, Vikrama=Викрама, Vilas=Вилас, Vimal=Вимал, Vimala=Вимала
  Vimla=Вимла, Vinay=Винай, Vineet=Винит, Vinita=Винита, Vinod=Винод, Vinodini=Винодини
  Viqar=Викар, Vira=Вира, Viraj=Вирадж, Virarajendra=Вирараджендра, Virendra=Вирендра
  Vishakha=Вишакха, Vishakhadatta=Вишакхадатта, Vishnu=Вишну, Vishnugupta=Вишнугупта
  Vishnupriya=Вишнуприя, Vishnuvardhana=Вишнувардхана, Vishva=Вишва, Vishwanath=Вишванатх
  Vishwarup=Вишваруп, Viswanatha=Вишванатха, Viswanathan=Вишванатхан, Vitoli=Витоли, Vivek=Вивек
  Vopadeva=Вопадева, Vrajanath=Враджанатх, Vrindavana=Вриндавана, Vyasatirtha=Вьясатиртха
  Waqar=Вакар, Waqas=Вакас, Waris=Варис, Wazir=Вазир, Yabom=Ябом, Yaduraya=Ядурая, Yajum=Яджум
  Yama=Яма, Yame=Яме, Yami=Ями, Yamuna=Ямуна, Yamunacharya=Ямуначарья, Yanga=Янга
  Yangchan=Янгчан, Yania=Яния, Yapa=Япа, Yape=Япе, Yapi=Япи, Yar Muhammad=Яр Мухаммад, Yari=Яри
  Yashobrahma=Яшобрахма, Yashoda=Яшода, Yashodha=Яшодха, Yashodhara=Яшодхара, Yashwant=Яшвант
  Yasmeen=Ясмин, Yater=Ятер, Yativrsabha=Ятивришабха, Yoga Narendra=Йога Нарендра
  Yogendra=Йогендра, Yogesh=Йогеш, Yogmaya=Йогмая, Yousaf=Юсаф, Yousuf=Юсуф, Zafar=Зафар
  Zain=Зейн, Zainuddin=Зайнуддин, Zainul Abedin=Зайнул Абедин, Zakir=Закир, Zamiruddin=Замируддин
  Zara=Зара, Zarina=Зарина, Zeb=Зеб, Zebunnisa=Зебунниса, Zeenat=Зинат, Zeeshan=Зишан
  Zehra=Зехра, Zinatunnisa=Зинатунниса, Zobeda=Зобеда, Zubeida=Зубейда, Zubemo=Зубемо
  Zubenthung=Зубентхунг, Zulfikar=Зульфикар, Zulfiqar=Зульфикар
`);

/** Фамилии, которых нет среди имён. */
export const surnames = dictionary(`
  Abhira=Абхира, Abidi=Абиди, Abroo=Абру, Achakzai=Ачакзай, Achanta=Ачанта, Achudan=Ачудан
  Adak=Адак, Adhikari=Адхикари, Adhikary=Адхикари, Advani=Адвани, Afridi=Африди, Agarwal=Агарвал
  Aggarwal=Аггарвал, Agrahari=Аграхари, Agrawal=Агравал, Ahluwalia=Ахлувалия, Aiyar=Айяр
  Akbarabadi=Акбарабади, Akhand=Аханд, Akhter=Ахтер, Akkiraju=Аккираджу, Akter=Ахтер
  Alaidroos=Алайдрус, Alpuri=Алпури, Alvar=Алвар, Alvi=Алви, Amatya=Аматья, Ambedkar=Амбедкар
  Amma=Амма, Amoghavarsha=Амогхаварша, Angre=Ангре, Annamacharya=Аннамачарья, Annaya=Анная
  Appasaheb=Аппасахеб, Apte=Апте, Ara=Ара, Arora=Арора, Arya=Арья, Aryal=Арьял, Ashabi=Ашаби
  Auliya=Аулия, Aurangabadi=Аурангабади, Awan=Аван, Azimabadi=Азимабади, Babaji=Бабаджи
  Babu=Бабу, Bada'uni=Бадауни, Badajena=Бададжена, Badayuni=Бадаюни, Bagchi=Багчи, Bahari=Бахари
  Bahl=Бахл, Bahraichi=Бахрайчи, Bahubalendra=Бахубалендра, Bai=Бай, Baig=Байг, Bairagi=Байраги
  Bajaj=Баджадж, Bajpai=Баджпай, Bajracharya=Баджрачарья, Bajwa=Баджва, Bakhsh=Бахш
  Baladeba=Баладеба, Ballala=Баллала, Baloch=Балоч, Bana=Бана, Bandopadhyay=Бандопадхьяй
  Bandyopadhyay=Бандопадхьяй, Banerjee=Банерджи, Banerji=Банерджи, Banik=Баник, Banjara=Банджара
  Bano=Бано, Banu=Бану, Bapa=Бапа, Baral=Барал, Barath=Барат, Bardai=Бардай, Barelvi=Барелви
  Barman=Барман, Barua=Баруа, Baruah=Баруа, Basnet=Баснет, Basnyat=Басньят, Basu=Басу, Bedi=Беди
  Bedil=Бедил, Beg=Бег, Begada=Бегада, Begum=Бегум, Behera=Бехера, Bengali=Бенгали, Bhadra=Бхадра
  Bhaduri=Бхадури, Bhagat=Бхагат, Bhagavathar=Бхагаватар, Bhalerao=Бхалерао, Bhalla=Бхалла
  Bhan=Бхан, Bhandari=Бхандари, Bhangu=Бхангу, Bhanja=Бханджа, Bhar=Бхар, Bharadvaja=Бхарадваджа
  Bhardwaj=Бхардвадж, Bhargava=Бхаргава, Bharo=Бхаро, Bhashani=Бхашани, Bhaskarudu=Бхаскаруду
  Bhat=Бхат, Bhatia=Бхатия, Bhatnagar=Бхатнагар, Bhatt=Бхатт, Bhatta=Бхатта
  Bhattacharjee=Бхаттачарджи, Bhattacharya=Бхаттачарья, Bhattacharyya=Бхаттачарья
  Bhattarai=Бхаттарай, Bhattarika=Бхаттарика, Bhattathiri=Бхаттатири, Bhattu=Бхатту, Bhau=Бхау
  Bhavaji=Бхаваджи, Bheemakavi=Бхимакави, Bhikshu=Бхикшу, Bhittai=Бхиттаи, Bhogaraju=Бхогараджу
  Bhoi=Бхои, Bhosale=Бхосале, Bhowmik=Бхоумик, Bhuiyan=Бхуиян, Bhupala=Бхупала, Bhushan=Бхушан
  Bhutta=Бхутта, Bhutto=Бхутто, Biabani=Биябани, Bidyanidhi=Бидьянидхи, Bijapuri=Биджапури
  Bilgrami=Бильграми, Birla=Бирла, Bishwakarma=Бишвакарма, Bista=Биста, Biswal=Бисвал
  Biswas=Бисвас, Bogati=Богати, Bohara=Бохара, Bora=Бора, Borphukan=Борпхукан, Bose=Бос
  Brahma=Брахма, Brahmendra=Брахмендра, Brar=Брар, Budhathoki=Будхатхоки, Bugti=Бугти
  Burfat=Бурфат, Burman=Бурман, Butt=Бутт, Castiriyar=Састирияр, Chadha=Чадха, Chahamana=Чахамана
  Chak=Чак, Chakma=Чакма, Chakrabarti=Чакрабарти, Chakrabarty=Чакрабарти, Chakraborty=Чакраборти
  Chakravarti=Чакраварти, Chakravarty=Чакраварти, Chakravorty=Чакраворти, Chalise=Чалисе
  Challa=Чалла, Chalukya=Чалукья, Chandela=Чандела, Chandpuri=Чандпури, Changezi=Чангези
  Charan=Чаран, Charana=Чарана, Chatrik=Чатрик, Chatterjee=Чаттерджи, Chattopadhyay=Чаттопадхьяй
  Chaturvedi=Чатурведи, Chaudhry=Чаудхри, Chaudhuri=Чаудхури, Chaudhury=Чаудхури, Chauhan=Чаухан
  Chavan=Чаван, Chavda=Чавда, Chawla=Чавла, Cheema=Чима, Chera=Чера, Chhetri=Чхетри
  Chilukuri=Чилукури, Chinnamalai=Чиннамалай, Chintaman=Чинтаман, Chiragh=Чираг, Chishti=Чишти
  Chitrakar=Читракар, Chola=Чола, Chopra=Чопра, Choudhary=Чоудхари, Choudhury=Чоудхури
  Chowdhury=Чоудхури, Chughtai=Чугтаи, Chundrigar=Чундригар, Cirag=Чираг, D'Silva=Д'Силва
  D'Souza=Д'Суза, Dada=Дада, Dahal=Дахал, Daivajna=Дайваджня, Dalawa=Далава, Dama=Дама
  Dangol=Дангол, Danishmand=Данишманд, Dar=Дар, Das=Дас, Dasa=Даса, Dasgupta=Дасгупта, Dash=Даш
  Dasti=Дасти, Dastidar=Дастидар, Datta=Датта, Dave=Даве, Dayal=Даял, Deb=Деб, Debbarma=Деббарма
  Debi=Деби, Debnath=Дебнатх, Deewana=Дивана, Dehlawi=Дехлави, Dehlvi=Дехлви, Deka=Дека, Deo=Део
  Desai=Десаи, Deshmukh=Дешмукх, Deshpande=Дешпанде, Desika=Десика, Desikar=Десикар, Deva=Дева
  Devaraja=Девараджа, Devarshi=Деварши, Devkota=Девкота, Devulapalli=Девулапалли, Dewan=Деван
  Dey=Дей, Dhakal=Дхакал, Dhar=Дхар, Dhara=Дхара, Dharmanna=Дхарманна, Dhawan=Дхаван
  Dhillon=Дхиллон, Dholakia=Дхолакия, Dhungel=Дхунгел, Didamari=Дидамари, Digavalli=Дигавалли
  Dihli=Дихли, Dikshit=Дикшит, Dikshita=Дикшита, Dikshitar=Дикшитар, Diksita=Дикшита, Ditta=Дитта
  Dixit=Диксит, Dogar=Догар, Dubey=Дубей, Durrani=Дуррани, Dutt=Дутт, Dutta=Дутта
  Duvvuri=Дуввури, Dvija=Двиджа, Dwija=Двиджа, Dwivedi=Двиведи, Erberveld=Эрбервельд
  Ezhuthachan=Эжутачан, Fadnavis=Фаднавис, Firdausi=Фирдауси, Founder=Фаундер
  Franciscus=Францискус, Frederik=Фредерик, Fyzee=Файзи, Gabharu=Габхару, Gabol=Габол
  Gaekwar=Гаэквар, Gagar=Гагар, Gahadavala=Гахадавала, Gaikwad=Гайквад, Gaikwar=Гайквар
  Gakhar=Гахар, Gami=Гами, Gandhe=Гандхе, Gandhi=Ганди, Gangadharakavi=Гангадхаракави
  Gangohi=Гангохи, Gangopadhyay=Гангопадхьяй, Ganguly=Гангули, Garg=Гарг, Garhori=Гархори
  Gaur=Гаур, Gautama=Гаутама, Gazdar=Газдар, Gazi=Гази, General=Дженерал, Gharti=Гхарти
  Ghatak=Гхатак, Ghatika=Гхатика, Ghimire=Гхимире, Ghose=Гхош, Ghosh=Гхош, Ghosha=Гхоша
  Ghoshal=Гхошал, Giri=Гири, Giriyamma=Гириямма, Godbole=Годболе, Goel=Гоэл, Goenka=Гоэнка
  Gogoi=Гогои, Gokhale=Гокхале, Gopamawi=Гопамави, Gopanna=Гопанна, Goparaju=Гопараджу
  Gosain=Госайн, Goswami=Госвами, Goud=Гауд, Gowda=Гауда, Goyal=Гоял, Guha=Гуха, Guhila=Гухила
  Guillaume=Гийом, Gujar=Гуджар, Gujarati=Гуджарати, Gujrati=Гуджрати, Gupta=Гупта, Gupte=Гупте
  Gurazada=Гуразада, Gurung=Гурунг, Gustaf=Густав, Gyawali=Гьявали, Habbari=Хаббари, Hafeez=Хафиз
  Haidri=Хайдри, Halder=Халдер, Hanuman=Хануман, Haq=Хак, Haque=Хак, Hardoul=Хардул, Hashmi=Хашми
  Hazarika=Хазарика, Hazarvi=Хазарви, Hembram=Хембрам, Holkar=Холкар, Hoque=Хок, Hosayn=Хосейн
  Hossain=Хоссейн, Hota=Хота, House=Хаус, Howladar=Хауладар, Howlader=Хауладер, Hoysala=Хойсала
  Huq=Хак, Hyderabad=Хайдарабад, Irani=Ирани, Isami=Исами, Islamabadi=Исламабади, Iyengar=Айенгар
  Iyer=Айер, Jacobsz=Якобс, Jadhav=Джадхав, Jagabandhu=Джагабандху, Jah=Джах
  Jahanabadi=Джаханабади, Jahangasht=Джахангашт, Jain=Джайн, Jaiswal=Джайсвал
  Jalandhari=Джаландхари, Janjua=Джанджуа, Jatoi=Джатои, Jaunpuri=Джаунпури
  Jayatirthacharya=Джаятиртхачарья, Jejeebhoy=Джеджибхой, Jena=Джена, Jha=Джха, Jhaveri=Джхавери
  Jhinjhanvi=Джхинджханви, Jinnah=Джинна, Jivan=Дживан, Jodha=Джодха, Jogezai=Джогезай
  Joglekar=Джоглекар, Jonge=Йонге, Joshi=Джоши, Junejo=Джунеджо, Jung=Джунг, Jurat=Джурат
  Juya=Джуя, Jyeshtadevan=Джьештхадеван, Kadam=Кадам, Kadamba=Кадамба, Kafle=Кафле, Kaiser=Кайсер
  Kakatiya=Какатия, Kalan=Калан, Kale=Кале, Kalhoro=Калхоро, Kamat=Камат, Kamble=Камбле
  Kamboh=Камбо, Kamilpuri=Камилпури, Kandali=Кандали, Kanhaiya=Канхайя, Kansakar=Кансакар
  Kanungo=Канунго, Kapoor=Капур, Kapur=Капур, Kar=Кар, Kara=Кара, Karikalan=Карикалан
  Karki=Карки, Karmakar=Кармакар, Karrani=Каррани, Kashmir=Кашмир, Kashmiri=Кашмири
  Kashyap=Кашьяп, Kasuri=Касури, Kathanar=Катанар, Kattabommu=Каттабомму, Kaur=Каур
  Kaushik=Каушик, Kaushika=Каушика, Kaviraj=Кавирадж, Kaviraja=Кавираджа, Kazmi=Казми
  Kempadevaraja=Кемпадевараджа, Ketana=Кетана, Khadka=Кхадка, Khairabadi=Хайрабади, Khalji=Халджи
  Khanal=Кханал, Khanam=Ханам, Khandakar=Хандакар, Khandaker=Хандакер, Khanna=Кханна
  Kharal=Харал, Khare=Кхаре, Kharel=Кхарел, Khasa=Кхаса, Khatik=Кхатик, Khatri=Кхатри
  Khattak=Хаттак, Khatun=Хатун, Khawas=Кхавас, Khokhar=Хохар, Khomane=Кхомане, Khosla=Кхосла
  Khoso=Хосо, Khuntia=Кхунтия, Khurana=Кхурана, Kirata=Кирата, Kohli=Кохли, Koirala=Коирала
  Kothari=Котхари, Koya=Коя, Krayenhoff=Крайенхофф, Kshemananda=Кшемананда, Kulkarni=Кулкарни
  Kunda=Кунда, Kundu=Кунду, Kunwari=Кунвари, Kuppayyar=Куппайяр, Kurup=Куруп, Kushwaha=Кушваха
  Kutty=Кутти, Labana=Лабана, Laha=Лаха, Lahiri=Лахири, Lahori=Лахори, Lahuri=Лахури
  Lakhnauti=Лахнаути, Lakkamma=Лаккамма, Lall=Лалл, Lamichhane=Ламичхане, Langah=Ланга, Laqa=Лака
  Lashari=Лашари, Lashkar=Лашкар, Lauriston=Лористон, Law=Лоу, Laya=Лая, Leghari=Легари, Leur=Лёр
  Licchavi=Личчави, Lier=Лир, Limbu=Лимбу, Limited=Лимитед, Lodhi=Лодхи, Lodi=Лоди, Lohana=Лохана
  Lokacharya=Локачарья, Mackintosh=Макинтош, Madabhushi=Мадабхуши, Magar=Магар, Magsi=Магси
  Mahajan=Махаджан, Mahaju=Махаджу, Mahal=Махал, Mahanta=Маханта, Mahapatra=Махапатра
  Mahaprabhu=Махапрабху, Maharaj=Махарадж, Maharjan=Махарджан, Mahato=Махато
  Maheshwari=Махешвари, Mahomed=Махомед, Mainali=Майнали, Majhi=Маджхи, Majlis=Маджлис
  Majumdar=Маджумдар, Majumder=Маджумдер, Makhdoom=Махдум, Makrani=Макрани, Mal=Мал, Malam=Малам
  Malhotra=Малхотра, Malihabadi=Малихабади, Malkani=Малкани, Malla=Малла, Mallana=Маллана
  Mallick=Маллик, Mallik=Маллик, Malpan=Малпан, Mamud=Мамуд, Mamunigal=Мамунигал
  Manandhar=Манандхар, Mandal=Мандал, Mandana=Мандана, Mandi=Манди, Mane=Мане, Maneri=Манери
  Manjhi=Манджхи, Mankeshwar=Манкешвар, Marar=Марар, Marehrawi=Марехрави, Masho=Машо
  Mathur=Матхур, Maurya=Маурья, Mazumdar=Мазумдар, Mehra=Мехра, Mehrotra=Мехротра, Mehta=Мехта
  Memon=Мемон, Menon=Менон, Merchant=Мерчант, Mewar=Мевар, Mia=Миа, Miah=Миа, Mir=Мир
  Mishra=Мишра, Misra=Мишра, Mistry=Мистри, Mitra=Митра, Mittal=Миттал, Mitter=Миттер, Modi=Моди
  Mohanty=Моханти, Mohapatra=Мохапатра, Mohite=Мохите, Mohmand=Мохманд, Molla=Молла, Mollah=Молла
  Mondal=Мондал, Moradabadi=Морадабади, Mossel=Моссел, Mridha=Мридха, Mudali=Мутали
  Mukerji=Мукерджи, Mukherjee=Мукерджи, Mukhopadhyay=Мукхопадхьяй, Mulmi=Мулми, Multani=Мультани
  Munda=Мунда, Munivar=Мунивар, Munshi=Мунши, Murmu=Мурму, Murthy=Мурти, Musliyar=Муслияр
  Nadkarni=Надкарни, Nag=Наг, Naga=Нага, Nahrawali=Нахравали, Naidu=Найду, Naik=Найк, Nair=Наир
  Nakai=Накай, Nalwa=Налва, Nambiar=Намбиар, Namboodiri=Намбудири, Namboothiri=Намбутири
  Nambudiri=Намбудири, Namgyal=Намгьял, Namputiri=Нампутири, Nandi=Нанди, Nandy=Нанди
  Naqvi=Накви, Narasa=Нараса, Narasaraja=Нарасараджа, Narasimhadasu=Нарасимхадасу
  Narasimham=Нарасимхам, Narasimhan=Нарасимхан, Nasikh=Насих, Nasrat=Насрат, Nath=Натх
  Nawaz=Наваз, Nayak=Наяк, Nayar=Наяр, Nazarekar=Назарекар, Nehru=Неру, Nepal=Непал
  Nepali=Непали, Neupane=Неупане, Niazi=Ниязи, Nihang=Ниханг, Nilame=Ниламе, Niranjana=Ниранджана
  Nirban=Нирбан, Nishtar=Ништар, Nitabandi=Нитабанди, Nona=Нона, Nowshehri=Наушехри
  Nrisimhakavi=Нрисимхакави, Nyaypanchanan=Ньяяпанчанан, Ojha=Оджха, Oli=Оли
  Organisors=Органайзорс, Padhi=Падхи, Pai=Пай, Pak=Пак, Pal=Пал, Pala=Пала, Palita=Палита
  Pallava=Паллава, Panda=Панда, Pande=Панде, Pandey=Пандей, Pandit=Пандит, Pandita=Пандита
  Panditaradhyudu=Пандитарадхьюду, Panditaraja=Пандитараджа, Pandya=Пандья, Pandyan=Пандьян
  Panicker=Паниккер, Panigrahi=Паниграхи, Panipati=Панипати, Pant=Пант, Panta=Панта
  Pantha=Пантха, Paparaju=Папараджу, Papayaradhyulu=Папаярадхьюлу, Paradkar=Парадкар
  Paramara=Парамара, Paravastu=Паравасту, Parekh=Парекх, Parida=Парида, Parihar=Парихар
  Parikh=Парикх, Pariyar=Парияр, Parmar=Пармар, Parthasarathy=Партхасарати, Paswan=Пасван
  Patar=Патар, Patasani=Патасани, Pathak=Патхак, Pathan=Патан, Pati=Пати, Patil=Патил
  Patnaik=Патнайк, Patra=Патра, Pattanaik=Паттанайк, Pattanayaka=Паттанаяка, Pattar=Паттар
  Pattnaik=Паттнайк, Patwardhan=Патвардхан, Patwari=Патвари, Patwary=Патвари, Paudel=Паудел
  Paudyal=Паудьял, Pawar=Павар, Peddana=Педдана, Peshawari=Пешавари, Peshwa=Пешва, Phukan=Пхукан
  Phula=Пхула, Phulani=Пхулани, Pinaveerabhadrudu=Пинавирабхадруду, Pingle=Пингле
  Pirharvi=Пирхарви, Pirzada=Пирзада, Pisarati=Пишарати, Pit=Пит, Pokharel=Покхарел
  Pokhrel=Покхрел, Poudel=Поудел, Poudyal=Поудьял, Pradhan=Прадхан, Prakasar=Пракашар
  Pratihara=Пратихара, Private=Прайвет, Prodhan=Продхан, Pujari=Пуджари, Pulavar=Пулавар
  Puri=Пури, Purohit=Пурохит, Qarshi=Карши, Qatil=Катил, Qizilbash=Кизилбаш, Rabbani=Раббани
  Raghoji=Рагходжи, Raheem=Рахим, Rai=Рай, Rajaguru=Раджагуру, Rajput=Раджпут
  Ramabhadrudu=Рамабхадруду, Ramakavi=Рамакави, Ramanakavi=Раманакави, Ramani=Рамани
  Ranade=Ранаде, Rangachari=Рангачари, Rangreta=Рангрета, Raniri=Ранири, Rashtrakuta=Раштракута
  Rasool=Расул, Rath=Ратх, Ratha=Ратха, Rathod=Ратход, Rathore=Ратхор, Raut=Раут, Rawal=Равал
  Ray=Рай, Rayalu=Раялу, Rayanna=Раянна, Raza=Раза, Razavi=Разави, Razzaque=Раззак, Reddy=Редди
  Regmi=Регми, Rehman=Рехман, Rijal=Риджал, Rimal=Римал, Rind=Ринд, Rizvi=Ризви, Rokaya=Рокая
  Rout=Роут, Routray=Роутрай, Roy=Рой, Rudolphus=Рудольфус, Sabzwari=Сабзвари, Sadelijn=Саделейн
  Sadhani=Садхани, Safawi=Сафави, Sah=Сах, Saha=Саха, Sahni=Сахни, Sahoo=Саху, Sahu=Саху
  Saikia=Сайкия, Saini=Сайни, Salve=Салве, Samal=Самал, Samma=Самма, Samrat=Самрат, Sandhu=Сандху
  Sanga=Санга, Sankavve=Санкавве, Sanyal=Саньял, Sapkota=Сапкота, Sarabhai=Сарабхай, Saraf=Сараф
  Saranankara=Сарананкара, Sarangi=Саранги, Sarfi=Сарфи, Sarkar=Саркар, Sarker=Саркер
  Sarma=Сарма, Sarmast=Сармаст, Sastri=Шастри, Sastry=Шастри, Satara=Сатара, Satpathy=Сатпатхи
  Saxena=Саксена, Scindia=Синдия, Seal=Сил, Sehgal=Сехгал, Sen=Сен, Sena=Сена, Sengupta=Сенгупта
  Seth=Сетх, Sethi=Сетхи, Shah=Шах, Shahamirean=Шаамирян, Shahi=Шахи, Shahidullah=Шахидулла
  Shahnawaz=Шахнаваз, Shaikh=Шейх, Shakya=Шакья, Shaliyathi=Шалияти, Shan=Шан
  Shariatullah=Шариатулла, Sharma=Шарма, Sharman=Шарман, Shastri=Шастри, Sherpa=Шерпа
  Shetty=Шетти, Shikoh=Шикох, Shil=Шил, Shila=Шила, Shilahara=Шилахара, Shilpakar=Шилпакар
  Shinde=Шинде, Shivayogi=Шивайоги, Shivji=Шивджи, Shori=Шори, Shrestha=Шрестха
  Shrikrishna=Шрикришна, Shrinivas=Шринивас, Shrivastava=Шривастава, Shukla=Шукла
  Shustari=Шустари, Sial=Сиал, Sialkoti=Сиалкоти, Siddhanta=Сиддханта, Siddiqi=Сиддики
  Siddiqui=Сиддики, Sidhanta=Сидханта, Sidhwa=Сидхва, Sikdar=Сикдар, Sikder=Сикдер, Sindhi=Синдхи
  Singana=Сингана, Singha=Сингха, Singhania=Сингхания, Singhara=Сингхара, Sinha=Синха
  Siraji=Сираджи, Sirhindi=Сирхинди, Siromani=Широмани, Sodha=Содха, Sodhi=Содхи, Sohsten=Сохстен
  Solanki=Соланки, Somanatha=Соманатха, Somayaji=Сомаяджи, Soni=Сони, Soomro=Сумро, Soren=Сорен
  Soysa=Сойса, Spanoghe=Спаноге, Srivastava=Сривастава, Suami=Свами, Subba=Субба, Subedi=Субеди
  Suhrawardy=Сухраварди, Sumra=Сумра, Sunargaoni=Сунаргаони, Sundara=Сундара, Surakavi=Суракави
  Suranna=Суранна, Swain=Свайн, Swami=Свами, Swamy=Свами, Swar=Свар, Tagore=Тагор, Talpur=Талпур
  Talukdar=Талукдар, Talukder=Талукдер, Tamang=Таманг, Tambat=Тамбат, Tambe=Тамбе, Tandon=Тандон
  Tanoli=Таноли, Tarar=Тарар, Tarka=Тарка, Tarkabagish=Таркабагиш, Tarkalankaar=Таркаланкар
  Tarkalankar=Таркаланкар, Tarkapanchanan=Таркапанчанан, Tata=Тата, Taunsvi=Таунсви
  Tawwama=Таввама, Teertha=Тиртха, Telaganna=Телаганна, Thakkar=Тхаккар, Thakkura=Тхаккура
  Thakur=Тхакур, Thakura=Тхакура, Thakuri=Тхакури, Thampi=Тампи, Thanai=Танай, Thapa=Тхапа
  Thapar=Тхапар, Tharu=Тхару, Thattvi=Таттви, Thebe=Тхебе, Tirtha=Тиртха, Tiwari=Тивари
  Tomar=Томар, Tomara=Томара, Tondaiman=Тондайман, Trehan=Трехан, Tripathi=Трипатхи
  Tripathy=Трипатхи, Tripura=Трипура, Trivedi=Триведи, Tudu=Туду, Tughlaq=Туглак, Tughluq=Туглук
  Tuladhar=Туладхар, Tyagi=Тьяги, Uchchi=Уччи, Upadhyay=Упадхьяй, Upadhyaya=Упадхьяя
  Upreti=Упрети, Usmani=Усмани, Vaghela=Вагхела, Vagisa=Вагиша, Vaidya=Вайдья
  Vajracharya=Ваджрачарья, Varma=Варма, Varman=Варман, Vaswani=Васвани, Verma=Верма
  Vidyalankar=Видьяланкар, Vinayaditya=Винаядитья, Viranavve=Виранавве, Vyas=Вьяс, Vyasa=Вьяса
  Wahab=Ваххаб, Warrier=Варриер, Wazirabadi=Вазирабади, Wodeyar=Водеяр, Xah=Шах, Yadav=Ядав
  Yadava=Ядава, Yousafzai=Юсуфзай, Yusufzai=Юсуфзай, Zaman=Заман, Zuberi=Зубери, ush=Уш
`);
