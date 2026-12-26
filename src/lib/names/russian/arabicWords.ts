import { dictionary } from "./compose";

/**
 * Арабские страны от Марокко до Йемена, новые и средневековые.
 *
 * - привычная русская передача: «Мухаммад», «Хусейн», «Юсуф»; разные латинские записи одного имени
 *   сведены к одной форме: `Hussein`, `Houssine` и `Husayn` — «Хусейн»;
 * - французская запись Магриба и Ливана читается по-арабски: `Benaoui` — «Бенави»;
 * - имена европейцев, армян и евреев этих стран — по их языку, а не по стране.
 *
 * Слова записаны без артикля и женского рода, их добавляют правила в `oriental.ts`.
 */
export const given = dictionary(`
  Aban=Абан, Abbad=Аббад, Abbas=Аббас, Abbasa=Аббаса, Abbes=Аббас, Abd=Абд, Abd Allah=Абдаллах
  Abd Almumin=Абд аль-Мумин, Abd Alwahid=Абд аль-Вахид, Abd-Allah=Абдаллах, Abda=Абда
  Abdalla=Абдалла, Abdallah=Абдаллах, Abdallahi=Абдаллахи, Abdel=Абдель, Abdelaziz=Абдель-Азиз
  Abdelghani=Абдель-Гани, Abdelhadi=Абдель-Хади, Abdelhafid=Абдель-Хафиз, Abdelhak=Абдель-Хак
  Abdelhalim=Абдель-Халим, Abdelhamid=Абдель-Хамид, Abdelhay=Абдель-Хай, Abdeljelil=Абдель-Джалиль
  Abdelkader=Абдель-Кадер, Abdelkarim=Абдель-Карим, Abdelkebir=Абдель-Кебир
  Abdelkhalek=Абдель-Халик, Abdelkrim=Абдель-Карим, Abdellah=Абдалла, Abdellatif=Абдель-Латиф
  Abdelmadjid=Абдель-Маджид, Abdelmajid=Абдель-Маджид, Abdelmalek=Абдель-Малик
  Abdelouahed=Абдель-Вахид, Abdelrahman=Абдель-Рахман, Abdelsalam=Абдель-Салам
  Abdelwahab=Абдель-Ваххаб, Abdelwaheb=Абдель-Ваххаб, Abderrahim=Абдеррахим
  Abderrahman=Абдеррахман, Abderrahmane=Абдеррахман, Abderrazak=Абдерраззак, Abdeslam=Абдессалам
  Abdessalam=Абдессалам, Abdessalem=Абдессалам, Abdesselam=Абдессалам, Abdi=Абди, Abdou=Абду
  Abdul=Абдул, Abdulaziz=Абдул-Азиз, Abdulbasit=Абдул-Басит, Abdulelah=Абдул-Илах
  Abdulhadi=Абдул-Хади, Abdulhamid=Абдул-Хамид, Abduljalil=Абдул-Джалиль, Abdülkadir=Абдулкадир
  Abdulla=Абдулла, Abdullah=Абдулла, Abdullatif=Абдул-Латиф, Abdulmajeed=Абдул-Маджид
  Abdulqawi=Абдул-Кави, Abdulrahman=Абдул-Рахман, Abdulwahab=Абдул-Ваххаб, Abdur=Абдур
  Abdurahman=Абдуррахман, Abdurrahman=Абдуррахман, Abeer=Абир, Abi=Аби, Abid=Абид
  Abil-Saj=Абу ас-Садж, Abir=Абир, Abla=Абла, Abolhassan=Абольхасан, Abood=Абуд, Abou=Абу, Abu=Абу
  Abu Aljaysh=Абу аль-Джайш, Abu-L-Hassan=Абу аль-Хасан, Abubaker=Абу Бакр
  Abul-Qasim=Абу аль-Касим, Abw=Абу, Acacius=Акакий, Achour=Ашур, Achraf=Ашраф, Adam=Адам
  Addai=Аддай, Addi=Адди, Adeeb=Адиб, Adel=Адиль, Adham=Адхам, Adhra=Азра, Adi=Ади, Adib=Адиб
  Adiba=Адиба, Adil=Адиль, Adila=Адила, Adma=Адма, Adnan=Аднан, Afaf=Афаф, Afdal=Афдаль, Afif=Афиф
  Afifa=Афифа, Afifah=Афифа, Afiyah=Афия, Aflah=Афлах, Afnan=Афнан, Afra=Афра, Afrah=Афрах
  Aftimios=Афтимиос, Agag=Агаг, Aghlab=Аглаб, Aguila=Агила, Ahad=Ахад, Ahed=Ахед, Ahlaam=Ахлам
  Ahlam=Ахлам, Ahlem=Ахлам, Ahmad=Ахмад, Ahmed=Ахмед, Aicha=Аиша, Aida=Аида, Aidarus=Айдарус
  Aidh=Аид, Aisha=Аиша, Aïssa=Иса, Aja=Аджа, Ajlan=Аджлан, Akhfash=Ахфаш, Akila=Акила, Akram=Акрам
  Ala=Ала, Alaa=Алаа, Alam=Алам, Alanood=Алануд, Alanoud=Алануд, Alawi=Алави, Aldjia=Альджия
  Alexandre=Александр, Ali=Али, Alia=Алия, Alim=Алим, Alima=Алима, Aline=Алин, Aliouat=Аливат
  Aliya=Алия, Aliyah=Алия, Allal=Аллаль, Allaoua=Аллава, Allel=Аллаль, Altinbugha=Алтынбуга
  Aly=Али, Alya=Алья, Amal=Амаль, Amale=Амаль, Amani=Амани, Amar=Амар, Amat=Амат
  Amat Allah=Амат Аллах, Ameer=Амир, Ameera=Амира, Amel=Амаль, Amer=Амер, Amin=Амин, Amina=Амина
  Amīna=Амина, Aminah=Амина, Aminatou=Аминату, Amine=Амин, Amir=Амир, Amira=Амира, Amjad=Амджад
  Ammar=Аммар, Amna=Амна, Amor=Амор, Amr=Амр, Amra=Амра, Amrah=Амра, Amram=Амрам, Amran=Амран
  Amrw=Амр, Anas=Анас, Anbasa=Анбаса, Anfal=Анфаль, Anhar=Анхар, Anis=Анис, Anisa=Аниса
  Anissa=Аниса, Anthony=Энтони, Antoine=Антуан, Anushtakin=Ануштегин, Anwar=Анвар, Aqa=Ага
  Aqil=Акиль, Arabi=Араби, Arabshah=Арабшах, Arafah=Арафа, Ardashir=Ардашир, Areej=Аридж
  Aref=Ариф, Arezki=Арезки, Arib=Ариб, Ariel=Ариэль, Arif=Ариф, Arou=Ару, Aroussia=Арусия
  Arqam=Аркам, Arslan=Арслан, Artah=Арта, Arus=Арус, Arwa=Арва, As=Ас, Asaad=Асаад, Asad=Асад
  Asakir=Асакир, Asalbay=Асалбай, Asbagh=Асбаг, Aseel=Асиль, Asfandyar=Асфандьяр, Asha=Аша
  Ashour=Ашур, Ashraf=Ашраф, Ashras=Ашрас, Ashwaq=Ашвак, Asia=Асия, Asid=Асид, Asila=Асила
  Asim=Асим, Asima=Асима, Asis=Асис, Asiya=Асия, Askar=Аскар, Aslam=Аслам, Asma=Асма, Asmaa=Асма
  Asmae=Асма, Asmahan=Асмахан, Asrar=Асрар, Assaad=Асаад, Assia=Асия, Assou=Ассу, Aswad=Асвад
  Ata=Ата, Ataullah=Атаулла, Atf=Атф, Athir=Асир, Atika=Атика, Atiq=Атик, Atiqa=Атика, Atiyah=Атия
  Atta=Атта, Attab=Аттаб, Attallah=Атталла, Attash=Атташ, Atuf=Атуф, Auda=Ауда, Auguste=Огюст
  Auguste-Jules=Огюст-Жюль, Awad=Авад, Awadh=Авад, Awadiya=Авадия, Awatef=Аватиф, Awf=Ауф
  Awhad=Аухад, Awn=Аун, Awni=Ауни, Aws=Аус, Aya=Ая, Ayad=Аяд, Ayah=Ая, Ayat=Аят, Aybak=Айбак
  Ayesha=Аиша, Ayman=Айман, Aymen=Айман, Ayn=Айн, Ayoub=Айюб, Aysha=Аиша, Ayub=Айюб, Ayyash=Айяш
  Ayyub=Айюб, Azarmidokht=Азармидохт, Azim=Азим, Aziz=Азиз, Aziza=Азиза, Azizah=Азиза
  Azouaou=Азуау, Azrah=Азра, Azza=Азза, Azzan=Аззан, Azzedine=Иззеддин, Azzuz=Аззуз, Baba=Баба
  Babikr=Бабикр, Bachir=Башир, Bader=Бадер, Badhl=Базль, Badia=Бадиа, Badis=Бадис, Badiya=Бадия
  Badr=Бадр, Badra=Бадра, Badria=Бадрия, Badriah=Бадрия, Badriya=Бадрия, Badriyya=Бадрия
  Badryah=Бадрья, Baghdadi=Багдади, Baha=Баха, Bahaa=Баха, Bahadur=Бахадур, Bahdal=Бахдаль
  Bahia=Бахия, Bahiga=Бахига, Bahija=Бахиджа, Bahiya=Бахия, Bahram=Бахрам, Bahran=Бахран
  Bahri=Бахри, Bakhita=Бахита, Bakhtishu=Бахтишу, Bakkar=Баккар, Bakr=Бакр, Bakri=Бакри
  Balaban=Балабан, Balban=Балбан, Baldwin=Балдуин, Balghis=Балькис, Balian=Балиан
  Banafsha=Банафша, Bandar=Бандар, Bandari=Бандари, Banin=Банин, Banuqa=Банука, Baqer=Бакир
  Baqi=Баки, Baqir=Бакир, Bara=Бараа, Barakat=Баракат, Bardis=Бардис, Barin=Берин, Barquq=Баркук
  Barr=Барр, Barra=Барра, Barsegh=Барсег, Bashar=Башар, Bashayer=Башаир, Basheer=Башир
  Bashir=Башир, Bashshar=Башшар, Basil=Басиль, Basim=Басим, Basit=Басит, Basma=Басма
  Bassam=Бассам, Bassel=Басиль, Bassem=Басим, Batah=Бата, Batool=Батуль, Batoul=Батуль, Baya=Бая
  Bayan=Баян, Baybars=Байбарс, Bchira=Башира, Bedour=Бодур, Behçet=Бехчет, Behnam=Бехнам
  Belaid=Белаид, Belal=Билаль, Belkacem=Белькасем, Belkassem=Белькасем, Ben=Бен, Benali=Бенали
  Bensalem=Бенсалем, Bernardo=Бернардо, Beshara=Бишара, Betoule=Батуль, Beya=Бея, Bibi=Биби
  Bilal=Билаль, Bilarab=Билараб, Bilel=Билаль, Bilqis=Билькис, Bishr=Бишр, Blasem=Бласем
  Bodour=Бодур, Boghos=Погос, Bol=Бол, Boran=Боран, Boualem=Буалем, Boubaker=Абу Бакр
  Boubakr=Абу Бакр, Boubker=Абу Бакр, Bouchaib=Бушаиб, Bouchra=Бушра, Boudjemaa=Буджемаа
  Boujemaa=Буджемаа, Boulos=Булос, Bouraouia=Буравия, Bouthayna=Бутайна, Boutros=Бутрос
  Brahim=Брахим, Bstam=Бистам, Budaq=Будак, Budayr=Будайр, Bugha=Буга, Bukayr=Букайр
  Bülent=Бюлент, Buluggin=Бологгин, Buran=Буран, Burd=Бурд, Burhan=Бурхан, Burhanettin=Бурханеттин
  Bushra=Бушра, Busr=Буср, Busra=Бусра, Buthaina=Бутайна, Buthina=Бутайна, Butrus=Бутрус
  Butti=Бутти, Camille=Камиль, Carla=Карла, Carmen=Кармен, Carole=Кароль, Caroline=Каролин
  Celalettin=Джелалеттин, Celia=Селия, Celine=Селин, Cemal=Джемаль, Cemil=Джемиль, Cenap=Дженап
  Cevat=Джеват, Chadlia=Шадлия, Chafia=Шафия, Chafika=Шафика, Chaibia=Шаибия, Chaima=Шайма
  Chakib=Шакиб, Chalifa=Халифа, Chama=Шама, Charbel=Шарбель, Cheba=Шеба, Chedli=Шадли
  Chedly=Шадли, Cherif=Шериф, Chérif=Шериф, Cherifa=Шерифа, Chibli=Шибли, Chokri=Шукри
  Christian=Кристиан, Christina=Кристина, Cynthia=Синтия, Daad=Даад, Dafallah=Дафалла
  Daghfal=Дагфаль, Dahbia=Дахбия, Dahhak=Даххак, Dahmane=Дахман, Daho=Дахо, Dakhil=Дахиль
  Dalal=Далаль, Dalia=Далия, Dalila=Далила, Damra=Дамра, Dana=Дана, Dananir=Дананир, Dania=Дания
  Daniel=Даниэль, Danya=Дания, Daoud=Дауд, Daqiq=Дакик, Dardiri=Дардири, Darwish=Дарвиш
  Dasayn=Дасайн, Daud=Дауд, Dawlat=Давлат, Dawood=Дауд, Dawud=Дауд, Dayfa=Дайфа, Deng=Денг
  Dhiyab=Зияб, Dhuayb=Зуайб, Diana=Диана, Dihya=Дихья, Dilaram=Диларам, Dildar=Дильдар
  Dilshad=Дильшад, Dima=Дима, Din=Дин, Dīn=Дин, Dina=Дина, Dinar=Динар, Dirar=Дирар
  Dirgham=Диргам, Diya=Дия, Djamel=Джамаль, Djamila=Джамиля, Djaouher=Джаухар, Djelloul=Джеллуль
  Djida=Джида, Djilali=Джилали, Djoher=Джохар, Doaa=Доаа, Donia=Дуния, Doria=Дория, Dorra=Дорра
  Doudja=Дуджа, Dounia=Дуния, Driss=Идрис, Duaa=Дуаа, Duaij=Дуайдж, Dubays=Дубайс, Dunya=Дунья
  Durrah=Дурра, Ebrahim=Эбрахим, Ebtesam=Ибтисам, Ebtisam=Ибтисам, Egizio=Эджицио, Ehsan=Эхсан
  Eḥsan=Эхсан, Eiman=Иман, Elham=Ильхам, Elia=Илия, Elias=Элиас, Elie=Эли, Elissa=Элиса, Eman=Иман
  Emily=Эмили, Emna=Амна, Emrullah=Эмрулла, Emtithal=Имтисаль, Entisar=Интисар, Esma=Эсма
  Esraa=Исраа, Essa=Иса, Essam=Исам, Etem=Этем, Eunice=Юнис, Euthymius=Евфимий, Eya=Эя, Ezer=Эзер
  Fadda=Фадда, Fadel=Фадиль, Fadela=Фадила, Fadhel=Фадиль, Fadhil=Фадиль, Fadhila=Фадила
  Fadhma=Фадма, Fadi=Фади, Fadia=Фадия, Fadila=Фадила, Fadl=Фадль, Fadl Allah=Фадлалла
  Fadwa=Фадва, Faeqa=Фаика, Fahad=Фахд, Fahd=Фахд, Fahda=Фахда, Fahed=Фахд, Fahmi=Фахми
  Faidi=Файди, Faiqa=Фаика, Faisal=Фейсал, Faisel=Фейсал, Faiz=Фаиз, Faiza=Фаиза, Fajer=Фаджр
  Fakhitah=Фахита, Fakhr=Фахр, Fakhri=Фахри, Falah=Фалах, Falak=Фалак, Faleh=Фалех, Fallah=Фаллах
  Fannu=Фанну, Faouzi=Фаузи, Farah=Фарах, Faraḥ=Фарах, Faraj=Фарадж, Fares=Фарис, Farhah=Фарха
  farhan=Фархан, Farhan=Фархан, Farhat=Фархат, Farhun=Фархун, Farid=Фарид, Farida=Фарида
  Faridah=Фарида, Fariha=Фариха, Faris=Фарис, Farouk=Фарук, Faruk=Фарук, Farwa=Фарва, Farwah=Фарва
  Fatema=Фатима, Fatemeh=Фатеме, Faten=Фатин, Fath=Фатх, Fathallah=Фатхалла, Fathi=Фатхи
  Fathia=Фатхия, Fatiha=Фатиха, Fatik=Фатик, Fatima=Фатима, Fatimah=Фатима, Fatma=Фатма
  Fatmi=Фатми, Fatna=Фатна, Fattah=Фаттах, Fattouma=Фаттума, Fauzia=Фаузия, Fawaz=Фаваз
  Fawkiah=Фаукия, Fawzi=Фаузи, Fawzia=Фаузия, Fay=Фай, Fayez=Фаиз, Fayhan=Файхан, Fayruz=Файруз
  Faysal=Фейсал, Fayza=Фаиза, Fazil=Фазиль, Feras=Фирас, Ferhat=Ферхат, Feriel=Ферьяль
  Ferit=Ферит, Ferjani=Ферджани, Fethi=Фетхи, Fethia=Фетхия, Fethullah=Фетхулла, Fettouma=Феттума
  Firas=Фирас, Fityan=Фитьян, Flaviano=Флавиано, Floris=Флорис, Fotios=Фотиос, Fouad=Фуад
  Fouz=Фауз, Fouzan=Фаузан, Fouzia=Фузия, Fradji=Фараджи, Fraïm=Фраим, Fredj=Фарадж
  Friedrich=Фридрих, Fuad=Фуад, Fuat=Фуат, Fudayl=Фудайль, Furaykh=Фурайх, Futaym=Футайм
  Gamal=Гамаль, Gamalat=Гамалат, Gamil=Гамиль, Gamila=Гамиля, Gawhar=Гаухар, Gebran=Джебран
  Geoffroy=Жоффруа, George=Джордж, Georges=Жорж, Georgette=Жоржетта, Ghada=Гада, Ghadar=Гадар
  Ghaffar=Гаффар, Ghaith=Гайс, Ghalbun=Гальбун, Ghaleb=Галиб, Ghalia=Галия, Ghalib=Галиб
  Ghaliyah=Галия, Ghaliyya=Галия, Ghanem=Ганим, Ghani=Гани, Ghania=Гания, Ghanim=Ганим
  Ghanima=Ганима, Ghaniya=Гания, Ghanm=Ганм, Ghannam=Ганнам, Ghasem=Касем, Ghassan=Гассан
  Ghaylan=Гайлан, Ghazaal=Газаль, Ghazala=Газала, Ghazalah=Газала, Ghazi=Гази, Ghazia=Газия
  Ghazlan=Газлан, Ghazwan=Газван, Ghita=Гита, Ghiyath=Гияс, Ghulam=Гулам, Ghunaym=Гунайм
  Ghusun=Гусун, Gibrán=Джебран, Gibril=Джибриль, Giovanni=Джованни, Giuma=Джума, Gohar=Гохар
  Goharshad=Гаухаршад, Gokbori=Гёкбори, Gorgi=Горги, Gulnar=Гюльнар, Gumana=Гумана, Gunduz=Гюндюз
  Ḥabbubah=Хаббуба, Habbus=Хаббус, Habib=Хабиб, Habiba=Хабиба, Habibah=Хабиба
  Habibullah=Хабибулла, Habis=Хабис, Hacène=Хасан, Hachemi=Хашеми, Hadda=Хадда, Haddou=Хадду
  Haddu=Хадду, Hadeel=Хадиль, Hadel=Хадиль, Hadi=Хади, Hadj=Хадж, Hafida=Хафиза, Hafiz=Хафиз
  Hafız=Хафыз, Hafs=Хафс, Hafsa=Хафса, Hagar=Хагар, Hai=Хай, Haidar=Хайдар, Haider=Хайдар
  Haifa=Хайфа, Haitham=Хайсам, Hajar=Хаджар, Hajer=Хаджар, Hajib=Хаджиб, Hajir=Хаджир, Hajj=Хадж
  Hajja=Хаджа, Hajjaj=Хадджадж, Hakam=Хакам, Hakim=Хаким, Hakima=Хакима, Hala=Хала, Halim=Халим
  Halima=Халима, Halimah=Халима, Halime=Халиме, Hamad=Хамад, Hamada=Хамада, Hamadi=Хамади
  Hamda=Хамда, Hamdan=Хамдан, Hamdi=Хамди, Hamdun=Хамдун, Hamed=Хамид, Hameed=Хамид, Hamid=Хамид
  Hamida=Хамида, Hamidah=Хамида, Hammad=Хаммад, Hammadi=Хаммади, Hammam=Хаммам, Hammanah=Хаммана
  Hammou=Хамму, Hammouda=Хаммуда, Hammu=Хамму, Hammud=Хаммуд, Hammuda=Хаммуда, Hammus=Хаммус
  Hamoud=Хамуд, Hamouda=Хамуда, Hamza=Хамза, Hamzah=Хамза, Hamzeh=Хамзе, Hana=Хана, Hanaa=Ханаа
  Hanadi=Ханади, Hanan=Ханан, Hanane=Ханан, Hanania=Ханания, Hanbal=Ханбаль, Haneen=Ханин
  Hanem=Ханем, Hani=Хани, Hania=Хания, Haniyah=Хания, Hanna=Ханна, Hannou=Ханну, Hanzala=Ханзала
  Haqq=Хакк, Haram=Харам, Harb=Харб, Harib=Хариб, Harith=Харис, Haritha=Хариса, Harthama=Харсама
  Harthamah=Харсама, Harun=Харун, Harutyun=Арутюн, Hasan=Хасан, Hashem=Хашим, Hashim=Хашим
  Haşim=Хашим, Hasna=Хасна, Hasnaa=Хаснаа, Hassa=Хасса, Hassan=Хасан, Hassanein=Хасанейн
  Hassen=Хасан, Hassiba=Хасиба, Hassine=Хусейн, Hassouna=Хассуна, Hassun=Хасун, Hatem=Хатим
  Hatim=Хатим, Hawa=Хава, Haya=Хая, Hayat=Хаят, Haydar=Хайдар, Hayet=Хаят, Haytham=Хайсам
  Haythem=Хайсам, Haywa=Хайва, Hayy=Хайи, Hazem=Хазим, Hazim=Хазим, Hazza=Хаззаа, Heba=Хиба
  Hedi=Хеди, Hédi=Хеди, Hekmat=Хикмат, Hela=Хела, Henda=Хенда, Hennou=Хенну, Hesham=Хишам
  Hessa=Хесса, Hiba=Хиба, Hibat Allah=Хибаталла, Hibatullah=Хибатулла, Hicham=Хишам, Hichem=Хишам
  Hidaya=Хидая, Hidiya=Хидия, Hikmat=Хикмат, Hilal=Хилаль, Hilda=Хильда, Hilmi=Хильми
  Himyar=Химьяр, Hind=Хинд, Hisham=Хишам, Hissa=Хисса, Hiyam=Хиям, Hizam=Хизам, Hızır=Хызыр
  Hlima=Халима, Hocine=Хосин, Hoda=Хода, Hoor=Хур, Hooria=Хурия, Hormisdas=Ормизд, Hosam=Хусам
  Hosni=Хосни, Hossam=Хусам, Hossein=Хоссейн, Houari=Хуари, Houaria=Хуария, Houati=Хуати
  Houcine=Хусейн, Houda=Худа, Houmani=Хумани, Houria=Хурия, Houssem=Хусам, Hubab=Хубаб
  Hubayra=Хубайра, Hubayrah=Хубайра, Hubaysh=Хубайш, Hud=Худ, Huda=Худа, Hudayj=Худайдж
  Hudhafah=Хузафа, Hudhayfah=Хузайфа, Hugh=Гуго, Hujaymah=Худжайма, Hujr=Худжр, Hukm=Хукм
  Humaid=Хумайд, Humayd=Хумайд, Hunaina=Хунайна, Hunayf=Хунайф, Hunayn=Хунайн, Hurr=Хурр
  Hurrah=Хурра, Husain=Хусейн, Husam=Хусам, Husayn=Хусейн, Hushur=Хушур, Husni=Хусни
  Hussain=Хусейн, Hussam=Хусам, Hussein=Хусейн, Huzaima=Хузайма, Huzama=Хузама, Hywyh=Хавия
  Iannis=Яннис, Ibn=Ибн, Ibrahim=Ибрахим, Ibtesam=Ибтисам, Ibtihal=Ибтихаль, Ibtisam=Ибтисам
  Ibtissam=Ибтисам, Idris=Идрис, Idriss=Идрис, Idrus=Идрус, Iffat=Иффат, Ihab=Ихаб, Ihsan=Ихсан
  Ikram=Икрам, Ikrima=Икрима, Ilham=Ильхам, Ilyas=Ильяс, Imad=Имад, Iman=Иман, Imane=Иман
  Imbarek=Мбарек, Imene=Имен, Imran=Имран, Inal=Инал, Inan=Инан, Inaya=Иная, Ines=Инес
  Intisar=Интисар, Intissar=Интисар, Isa=Иса, Ishaq=Исхак, Ishraga=Ишрака, Ishraq=Ишрак
  Iskandar=Искандар, Islam=Ислам, Islem=Ислам, Isma=Исма, Ismail=Исмаил, Ismat=Исмат
  Ispand=Испанд, Issa=Иса, Issam=Исам, Istiqlal=Истиклаль, Iusf=Юсуф, Iyad=Ияд, Iyas=Ияс, Izz=Изз
  Izza=Изза, Izzat=Иззат, Izzeldin=Иззеддин, İzzet=Иззет, Ja'far=Джафар, Jabalah=Джабала
  Jabbar=Джаббар, Jaber=Джабир, Jabir=Джабир, Jabor=Джабор, Jacqueline=Жаклин, Jad=Джад
  Jadallah=Джадалла, Jafar=Джафар, Jahan=Джахан, Jahbal=Джахбаль, Jahsh=Джахш, Jalajil=Джаладжиль
  Jalal=Джалал, Jalil=Джалиль, Jalila=Джалила, Jalloul=Джеллуль, Jamal=Джамаль, Jameela=Джамиля
  Jamel=Джамаль, James=Джеймс, Jamil=Джамиль, Jamila=Джамиля, Jamilah=Джамиля, Jamileh=Джамиле
  Jamshid=Джамшид, Jana=Джана, Jaqmaq=Джакмак, Jarir=Джарир, Jarrah=Джаррах, Jaryr=Джарир
  Jasem=Джасим, Jasim=Джасим, Jassem=Джасим, Jassim=Джасим, Jawad=Джавад, Jawaher=Джавахир
  Jawhara=Джаухара, Jaysh=Джайш, Jean=Жан, Jehan=Джехан, Jeneina=Дженейна, Jessica=Джессика
  Jhyr=Джухайр, Jidawia=Джидавия, Jihad=Джихад, Jihan=Джихан, Jilali=Джилали, Jilani=Джилани
  Jiluwi=Джилюви, Jirjis=Джирджис, Jocelyne=Жослин, Joe=Джо, Joelle=Жоэль, Johar=Джохар
  Jokha=Джоха, Joscelin=Жослен, José Elías=Хосе Элиас, Joseph=Джозеф, Josephine=Жозефина
  Joudia=Джудия, Joumana=Джумана, Jubayr=Джубайр, Jubrān=Джубран, Julia=Джулия, Juma=Джума
  Jumana=Джумана, Jumhur=Джумхур, Junayd=Джунайд, Jussuf=Юсуф, Juwayriya=Джувайрия, Jwan=Джуан
  Kab=Кааб, Kacem=Касим, Kaci=Каси, Kaddour=Каддур, Kadri=Кадри, Kadria=Кадрия, Kahina=Кахина
  Kahlan=Кахлан, Kaltham=Кальсам, Kalthoum=Кальсум, Kamal=Камаль, Kamala=Камала, Kamaliyya=Камалия
  Kamaluddin=Камалуддин, Kamel=Камиль, Kami=Ками, Kamil=Камиль, Kanan=Канан, Kanzah=Канза
  Kaouther=Каусар, Kareem=Карим, Karema=Карима, Karen=Карен, Karim=Карим, Karīm=Карим
  Karima=Карима, Karl=Карл, Karrar=Каррар, Kassim=Касим, Kathir=Касир, Katia=Катя, Kawthar=Каусар
  Kawus=Кавус, Kaydar=Кайдар, Kayed=Каид, Kaykhusraw=Кей-Хосров, Kaysan=Кайсан, Kazem=Казим
  Kenza=Кенза, Khader=Хадир, Khadidja=Хадиджа, Khadiga=Хадига, Khadija=Хадиджа, Khadijah=Хадиджа
  Khadir=Хадир, Khair=Хайр, Khairallah=Хайралла, Khairi=Хайри, Khairuddin=Хайруддин, Khalaf=Халаф
  Khaldun=Хальдун, Khaled=Халед, Khalfan=Халфан, Khalid=Халид, Khalida=Халида, Khalifa=Халифа
  Khalifah=Халифа, Khalil=Халиль, Khaliq=Халик, Khamis=Хамис, Khan=Хан, Khanbash=Ханбаш
  Khansa=Ханса, Khaqan=Хакан, Kharija=Хариджа, Kharijah=Хариджа, Kharuf=Харуф, Khatib=Хатиб
  Khatima=Хатима, Khawla=Хаула, Khawlah=Хаула, Khayr=Хайр, Khayr Allah=Хайралла, Khayrat=Хайрат
  Khayriyah=Хайрия, Khaythama=Хайсама, Khazim=Хазим, Khazna=Хазна, Khdugha=Хадуга, Kheira=Хейра
  Khelil=Халиль, Khelladi=Хеллади, Khemais=Хамис, Khidir=Хидр, Khidr=Хидр, Khnata=Хната
  Kholoud=Хулуд, Khouloud=Хулуд, Khulood=Хулуд, Khumarawayh=Хумаравейх, Khunathah=Хунаса
  Khuzayma=Хузайма, Kilij=Кылыч, Kinda=Кинда, Koço=Кочо, Krikor=Крикор, Kulthum=Кульсум
  Kumayl=Кумайль, Kusayla=Кусайла, Labiba=Лабиба, Labibe=Лабибе, Lahab=Лахаб, Lahcen=Лахсен
  Lahoussine=Лахусин, Laila=Лейла, Laith=Лейс, Lajin=Ладжин, Lakhdar=Лахдар, Lalla=Лалла
  Lama=Ляма, Lamar=Ламар, Lamia=Ламия, Lamine=Ламин, Lamya=Ламия, Lara=Лара, Larbi=Ларби
  Latif=Латиф, Latifa=Латифа, Laure=Лора, Layachi=Лаяши, Layal=Лаяль, Layan=Лаян, Layla=Лейла
  Layyah=Лайя, Lazhar=Лазхар, Lea=Леа, Leila=Лейла, Leïla=Лейла, Leïlah=Лейла, Letard=Летар
  Lhadj=Хадж, Lina=Лина, Linda=Линда, Lla=Лалла, Lolwa=Лулва, Lotf=Лутф, Lotfi=Лутфи
  Lotfia=Лутфия, Loubna=Лубна, Louiza=Луиза, Loujain=Луджайн, Lubaba=Лубаба, Lubabah=Лубаба
  Lubana=Лубана, Lubna=Лубна, Lujaina=Луджайна, Lulah=Лула, Lulwa=Лулва, Lulwah=Лулва, Luna=Луна
  Luqman=Лукман, Lutf=Лутф, Lutf Allah=Лутфалла, Lutfallah=Лутфалла, Lutfi=Лутфи, Lütfi=Лютфи
  Lutfiya=Лутфия, Lydia=Лидия, Lynda=Линда, M'hamed=Мхамед, M'hammed=Мхамед, Maati=Маати
  Maazuza=Маазуза, Mabad=Маабад, Mabrouka=Мабрука, Mabruk=Мабрук, Madan=Мадан, Madani=Мадани
  Madawi=Мадави, Madeleine=Мадлен, Madiha=Мадиха, Madinah=Мадина, Madyan=Мадьян, Magda=Магда
  Magdi=Магди, Maha=Маха, Mahalli=Махалли, Mahasin=Махасин, Mahbuba=Махбуба, Mahdi=Махди
  Mahdī=Махди, Maher=Махер, Mahfoud=Махфуз, Mahfoudh=Махфуз
  Mahieddine Bachtarzi=Махиеддин Баштарзи, Mahinbanu=Махинбану, Mahjoub=Махджуб, Mahjub=Махджуб
  Mahmood=Махмуд, Mahmoud=Махмуд, Mahmud=Махмуд, Mahmut=Махмут, Mahra=Махра, Mahriya=Махрия
  Mai=Май, Maisoon=Майсун, Maisun=Майсун, Maitha=Майса, Majd=Маджд, Majda=Маджда, Majed=Маджид
  Majeed=Маджид, Majid=Маджид, Majida=Маджида, Makhlad=Махлад, Makhluf=Махлуф, Makhul=Махуль
  Makki=Макки, Makram=Макрам, Maksan=Максан, Maktoum=Мактум, Malak=Малак, Malek=Малик
  Maliha=Малиха, Malik=Малик, Malika=Малика, Mallal=Маллал, Mamar=Маамар, Mamdouh=Мамдух
  Mamia=Мамия, Mamoun=Мамун, Mamun=Мамун, Mana=Манаа, Manahel=Манахиль, Manal=Маналь, Manar=Манар
  Manasseh=Манассия, Manayer=Манайир, Mandah=Мандах, Manel=Маналь, Mani=Мани, Mannana=Маннана
  Mansoor=Мансур, Mansour=Мансур, Mansur=Мансур, Manzur=Манзур, Maqsud=Максуд, Marah=Марах
  Marajil=Мараджиль, Maram=Марам, Mardiya=Мардия, Mari=Мари, Maria=Мария, Mariam=Мариам
  Maridah=Марида, Marie=Мари, Mariem=Марьям, Marjan=Марджан, Mark=Марк, Markos=Маркос
  Marnia=Марния, Maron=Марон, Maroua=Марва, Marouane=Марван, Maruf=Маруф, Marwa=Марва
  Marwan=Марван, Mary=Мэри, Marya=Марья, Maryam=Марьям, Maryem=Марьям, Marzouk=Марзук
  Marzouq=Марзук, Marzuq=Марзук, Mashael=Машаиль, Mashish=Машиш, Masih=Масих, Maslama=Маслама
  Maslamah=Маслама, Masoud=Масуд, Masouma=Масума, Massoud=Масуд, Massouma=Масума, Masturah=Мастура
  Masud=Масуд, Masuda=Масуда, Masum=Масум, Matar=Матар, Matiel=Матиэль, Matityahu=Матитьяху
  Maurice=Морис, Mawdud=Мавдуд, Mawhub=Маухуб, Mawlūd=Маулуд, Maximos=Максимос, May=Мэй, Maya=Майя
  Mayada=Маяда, Maymun=Маймун, Maymuna=Маймуна, Maymunah=Маймуна, Mays=Майс, Maysaloun=Мейсалун
  Maysoon=Майсун, Maysoun=Майсун, Mayyar=Майяр, Mazen=Мазин, Mazhar=Мазхар, Mazin=Мазин
  Mazoon=Мазун, Mazun=Мазун, Mbarka=Мбарка, Mebarek=Мебарек, Meera=Мира, Mehdi=Мехди
  Meherzia=Мехерзия, Melia=Мелия, Melih=Мелих, Melissa=Мелиса, Memia=Мемия, Menashe=Менаше
  Menna=Менна, Mennana=Меннана, Meriem=Марьям, Mervat=Мерват, Meryem=Мерьем, Mesbah=Месбах
  Meshaal=Мишааль, Meshal=Мишаль, Messaoud=Мессауд, Messaouda=Мессауда, Mesut=Месут, Mhamed=Мхамед
  Mhand=Моханд, Michel=Мишель, Miftah=Мифтах, Mihera=Михера, Mihran=Михран, Mikel=Микель
  Mikhail=Михаил, Miloud=Милуд, Mimount=Мимунт, Mina=Мина, Mira=Мира, Mireille=Мирей
  Miriam=Мириам, Misbah=Мисбах, Misfer=Мисфер, Mishari=Мишари, Mishary=Мишари, Missoum=Миссум
  Mitri=Митри, Moamel=Муаммаль, Moataz=Моатаз, Moez=Моэз, Moha=Моха, Mohamad=Мохамад
  Mohamed=Мохаммед, Mohammad=Мохаммад, Mohammed=Мохаммед, Mohand=Моханд, Mohannad=Муханнад
  Mohsen=Мохсен, Mohsin=Мохсин, Mokhtar=Мохтар, Mona=Мона, Moncef=Монсеф, Monem=Мунем, Mongi=Монги
  Mongia=Монгия, Monia=Мония, Moosa=Муса, Morad=Мурад, Morteza=Мортеза, Mosaab=Мусаб, Moshé=Моше
  Mosheh=Моше, Mostafa=Мостафа, Mostefa=Мостефа, Mouatasem=Мутасим, Moudi=Моуди, Moufida=Муфида
  Mouha=Моха, Moulay=Мулай, Mouldi=Мульди, Mouloud=Мулуд, Mouna=Муна, Mounia=Муния, Mounir=Мунир
  Mounira=Мунира, Mourad=Мурад, Mousa=Муса, Moussa=Муса, Moustafa=Мустафа, Moza=Моза
  Mririda=Мририда, Muad=Муад, Muadh=Муаз, Muadha=Муаза, Muafa=Муафа, Muarrij=Муарридж
  Muawiya=Муавия, Muawiyah=Муавия, Muayyad=Муайяд, Muazzam=Муаззам, Mubarak=Мубарак
  Mubaraka=Мубарака, Mudather=Муддассир, Mudhawi=Модави, Mudi=Моуди, Mudrik=Мудрик
  Mufaddal=Муфаддаль, Mufid=Муфид, Mufida=Муфида, Muflih=Муфлих, Muftah=Мифтах, Mugahid=Мугахид
  Mughira=Мугира, Muhamed=Мохаммед, Muhammad=Мухаммад, Muhammad Sa'id=Мухаммад Саид
  Muhammed=Мухаммед, Muhanad=Муханнад, Muhanna=Муханна, Muhdi=Мухди, Muhibb=Мухибб
  Muhittin=Мухиттин, Muhriz=Мухриз, Muhsin=Мухсин, Muhtar=Мухтар, Muhyi=Мухйи, Muin=Муин
  Muizz=Муизз, Mujahid=Муджахид, Mujir=Муджир, Mukhallad=Мухаллад, Mulay=Мулай, Mulhim=Мульхим
  Mumin=Мумин, Muna=Муна, Munabbih=Мунаббих, Mundhir=Мунзир, Munif=Муниф, Munim=Муним, Munir=Мунир
  Munira=Мунира, Munirah=Мунира, Munqidh=Мункиз, Muntadher=Мунтазар, Muqatil=Мукатиль
  Muqbil=Мукбиль, Murad=Мурад, Murshid=Муршид, Murtuza=Муртуза, Musa=Муса, Musab=Мусаб
  Musaid=Мусаид, Musbah=Мисбах, Muslih=Муслих, Muslim=Муслим, Mussa=Муса, Mustafa=Мустафа
  Mustapha=Мустафа, Mutahar=Мутаххар, Mutassim=Мутасим, Mutayyam=Мутайям, Muthanna=Мусанна
  Mutim=Мутим, Muzaffar=Музаффар, Muzaffer=Музаффер, Muzahim=Музахим, Muzna=Музна, Mwafak=Муваффак
  Myriam=Мириам, Naaman=Нааман, Nabawiyya=Набавия, Nabeel=Набиль, Nabi=Наби, Nabiha=Набиха
  Nabil=Набиль, Nabila=Набила, Naceur=Насер, Nada=Нада, Nadeem=Надим, Nader=Надир, Nadhir=Назир
  Nadhira=Назира, Nadia=Надия, Nadim=Надим, Nadine=Надин, Nadiyah=Надия, Nadra=Надра, Naeema=Наима
  Naema=Наима, Nafi=Нафи, Nafis=Нафис, Nafisa=Нафиса, Nafisah=Нафиса, Nafissa=Нафиса
  Naglaa=Наглаа, Nagmeldin=Нагм ад-Дин, Naguib=Нагиб, Nagwa=Нагва, Nahed=Нахид, Nahid=Нахид
  Nahil=Нахиль, Nahit=Нахит, Nahla=Нахла, Nai=Най, Naif=Наиф, Naim=Наим, Naima=Наима
  Najafqulu=Наджафкулу, Najah=Наджах, Najat=Наджат, Najeeb=Наджиб, Naji=Наджи, Najib=Наджиб
  Najiba=Наджиба, Najiya=Наджия, Najiyah=Наджия, Najiyeh=Наджие, Najla=Наджла, Najlaa=Наджлаа
  Najm=Наджм, Najma=Наджма, Najmiyya=Наджмия, Najwa=Наджва, Nakhla=Нахла, Nakhleh=Нахле, Nami=Нами
  Nancy=Нэнси, Nariman=Нариман, Narjes=Нарджис, Narjis=Нарджис, Naser=Насер, Nashi=Наши
  Nashwa=Нашва, Nashwan=Нашван, Nasib=Насиб, Nasif=Насиф, Nasir=Насир, Nasr=Наср, Nasra=Насра
  Nasrallah=Насралла, Nasser=Насер, Nassera=Насера, Nassib=Насиб, Nassif=Насиф, Nassim=Насим
  Nassima=Насима, Natalie=Натали, Nathalie=Натали, Nawaf=Наваф, Nawal=Наваль, Nawel=Наваль
  Nawfal=Науфаль, Naya=Ная, Nayef=Наиф, Nayla=Наиля, Naziha=Назиха, Nazira=Назира, Nazlı=Назлы
  Nebiha=Небиха, Necip=Неджип, Neila=Нейла, Nejib=Наджиб, Nejmeh=Неджме, Nelly=Нелли, Nemat=Немат
  Nermin=Нермин, Nesren=Несрин, Nesrine=Несрин, Nessim=Несим, Nezha=Нузха, Neziha=Незиха
  Nicola=Никола, Nicolas=Николя, Nidhal=Нидаль, Nimr=Нимр, Nizam=Низам, Nizar=Низар, Noam=Ноам
  Noha=Ноха, Noman=Номан, Noof=Нуф, Noor=Нур, Noora=Нура, Nora=Нора, Norah=Нора, Norma=Норма
  Nouara=Нувара, Nouf=Нуф, Noufissa=Нуфиса, Nouh=Нух, Nour=Нур, Noura=Нура, Nouran=Нуран
  Noureddine=Нуреддин, Noureya=Нурия, Nouri=Нури, Nouria=Нурия, Nuayr=Нуайр, Nubar=Нубар, Nuh=Нух
  Nuha=Нуха, Nujood=Нуджуд, Nujoom=Нуджум, Numan=Нуман, Numayr=Нумайр, Nur=Нур, Nura=Нура
  Nuri=Нури, Nusaybah=Нусайба, Nusayr=Нусайр, Nuzha=Нузха, Obaid=Обейд, Obeid=Обейд, Odai=Удай
  Odeh=Оде, Odette=Одетта, Odo=Одо, Ohoud=Охуд, Ola=Ола, Olfa=Ольфа, Omaima=Умайма, Omar=Омар
  Omer=Омер, Omnia=Омния, Omran=Омран, Ons=Онс, Osama=Осама, Osman=Осман, Othman=Осман
  Othmane=Осман, Ouarda=Варда, Ouardia=Вардия, Ourida=Варида, Ousha=Уша, Oussama=Усама, Pari=Пари
  Parikhan=Парихан, Paul=Поль, Perla=Перла, Peter=Питер, Philippe-Jacques=Филипп-Жак, Pierre=Пьер
  Qabiha=Кабиха, Qabisah=Кабиса, Qabool=Кабуль, Qaboos=Кабус, Qaddur=Каддур, Qadi=Кади
  Qadir=Кадир, Qadri=Кадри, Qahtaba=Кахтаба, Qais=Кайс, Qaitbay=Кайтбай, Qalaqis=Калакис
  Qalawun=Калаун, Qamar=Камар, Qara=Кара, Qaratis=Каратис, Qasim=Касим, Qatada=Катада, Qatr=Катр
  Qawi=Кави, Qays=Кайс, Qudama=Кудама, Qudamah=Кудама, Qumash=Кумаш, Qundus=Кундус
  Quraines=Куранис, Qurayba=Курайба, Qurqmas=Куркмас, Qurra=Курра, Qusai=Кусай, Qutayba=Кутайба
  Qutaybah=Кутайба, Qutayla=Кутайла, Qutaylah=Кутайла, Qutb=Кутб, Qutlubugha=Кутлубуга
  Qutlugh=Кутлуг, Rabab=Рабаб, Rabah=Рабах, Rabea=Рабия, Rabha=Рабха, Rabia=Рабия, Rabiah=Рабия
  Rabie=Рабиа, Rabih=Рабих, Rabiha=Рабиха, Rached=Рашид, Rachid=Рашид, Rachida=Рашида, Radhi=Ради
  Radhia=Радия, Radi=Ради, Radia=Радия, Radina=Радина, Radwa=Радва, Radwan=Радван, Raed=Раид
  Rafi=Рафи, Rafia=Рафия, Rafik=Рафик, Rafiq=Рафик, Ragaa=Рагаа, Raghd=Рагд, Raghda=Рагда
  Ragheb=Рагиб, Raghib=Рагиб, Rahaf=Рахаф, Rahali=Рахали, Rahamim=Рахамим, Rahila=Рахила
  Rahim=Рахим, Rahma=Рахма, Rahman=Рахман, Raiya=Рая, Raja=Раджа, Rajaa=Раджаа, Rajab=Раджаб
  Rajae=Раджаа, Rajih=Раджих, Rakan=Ракан, Rakia=Рукия, Ralph=Ральф, Ramadan=Рамадан, Rami=Рами
  Ramla=Рамла, Ramy=Рами, Ramziya=Рамзия, Rana=Рана, Randa=Ранда, Raneen=Ранин, Rania=Рания
  Raouf=Рауф, Raqiyah=Рукия, Rasad=Расад, Rasha=Раша, Rashad=Рашад, Rashed=Рашид, Rashid=Рашид
  Rashida=Рашида, Rashiq=Рашик, Rashwan=Рашван, Rasim=Расим, Raslan=Раслан, Rasmea=Расмия
  Ratbeh=Ратбе, Ratiba=Ратиба, Rauf=Рауф, Raufa=Рауфа, Rawaa=Раваа, Rawan=Раван, Rawand=Раванд
  Rawda=Рауда, Rawh=Раух, Rawia=Равия, Rawya=Равия, Raya=Рая, Rayan=Раян, Raymond=Раймон
  Rayta=Райта, Razak=Раззак, Razan=Разан, Razi=Рази, Razieh=Разие, Razin=Разин, Raziq=Разик
  Raziya=Разия, Razzaq=Раззак, Rebiha=Ребиха, Recep=Реджеп, Reda=Реда, Redha=Рида, Redouane=Ридван
  Reem=Реем, Reema=Рима, Refa'el=Рефаэль, Refii=Рефии, Rehana=Рехана, Rejeb=Раджаб, Reşit=Решит
  Reza=Реза, Riad=Рияд, Rida=Рида, Ridha=Рида, Ridwan=Ридван, Rihab=Рихаб, Rijad=Рияд, Rim=Реем
  Rima=Рима, Rita=Рита, Riyad=Рияд, Riyadh=Рияд, Rizq Allah=Ризкалла, Rıfat=Рыфат, Rkiya=Рукия
  Roaa=Роаа, Robert=Робер, Rogaia=Рукая, Rola=Рола, Roméo=Ромео, Rooba=Руба, Roshanak=Рошанак
  Ruba=Руба, Rubab=Рубаб, Rufaida=Руфайда, Ruhi=Рухи, Rula=Рула, Rumaitha=Румайса, Ruman=Руман
  Rumaysa=Румайса, Rumaythah=Румайса, Ruqayya=Рукайя, Ruqayyah=Рукайя, Rushdi=Рушди, Rustam=Рустам
  Rustum=Рустум, Ruwajda=Руваджда, Ruzaika=Рузайка, Ruzbihan=Рузбихан, Rym=Реем, Sa'ida=Саида
  Saad=Саад, Saada=Саада, Saadallah=Саадалла, Saadia=Саадия, Saadiah=Саадия, Saba=Саба
  Sabah=Сабах, Sabat=Сабат, Sabatino=Сабатино, Sabika=Сабика, Sabiq=Сабик, Sabit=Сабит
  Sabla=Сабла, Sabri=Сабри, Sabrina=Сабрина, Sabrine=Сабрин, Sad=Саад, Sadaqa=Садака
  Sadaqah=Садака, Saddeka=Сиддика, Sadek=Садек, Sadettin=Садеттин, Sadida=Садида, Sadik=Садик
  Sadika=Садика, Sadiq=Садик, Sadok=Садок, Sadr=Садр, Sadullah=Садулла, Saeb=Саиб, Saed=Саид
  Saeed=Саид, Saeeda=Саида, Safa=Сафа, Safaa=Сафаа, Safar=Сафар, Safi=Сафи, Safia=Сафия
  Safiya=Сафия, Safiye=Сафие, Safwan=Сафван, Sahaba=Сахаба, Sahar=Сахар, Sahbi=Сахби, Sahib=Сахиб
  Sahifa=Сахифа, Sahl=Сахль, Sahnun=Сахнун, Saib=Саиб, Said=Саид, Saïd=Саид, Saida=Саида
  Saif=Сейф, Saip=Саип, Sajida=Саджида, Sajir=Саджир, Sajjad=Садджад, Sakhr=Сахр, Sakina=Сакина
  Salah=Салах, Salam=Салам, Salama=Салама, Salamah=Салама, Saleh=Салех, Salem=Салем, Salha=Салха
  Salih=Салих, Saliha=Салиха, Salim=Салим, Salima=Салима, Sallama=Саллама, Salm=Салм, Salma=Сальма
  Salman=Салман, Saloua=Сальва, Salsal=Сальсаль, Salwa=Сальва, Samad=Самад, Samah=Самах
  Saman=Саман, Samar=Самар, Sameera=Самира, Sameh=Самих, Samer=Самир, Sami=Сами, Samia=Самия
  Samih=Самих, Samiha=Самиха, Şamil=Шамиль, Samir=Самир, Samira=Самира, Samy=Сами, Sana=Сана
  Sanaa=Санаа, Sanad=Санад, Sanae=Санаа, Sandra=Сандра, Sania=Сания, Sanjar=Санджар
  Sanussi=Сануси, Saoud=Сауд, Saqer=Сакр, Saqr=Сакр, Sara=Сара, Sarah=Сара, Sari=Сари
  Sarmad=Сармад, Sarra=Сарра, Saru=Сару, Sasra=Сасра, Sassi=Саси, Satomi=Сатоми, Sattar=Саттар
  Satti=Сатти, Saud=Сауд, Sawda=Сауда, Sawsan=Саусан, Sayed=Сайед, Sayf=Сейф, Sayida=Сайида
  Sayyid=Сайид, Seeta=Сита, Seferiye=Сеферие, Seghir=Сагир, Seham=Сихам, Seifeddine=Сейфеддин
  Selcan=Сельджан, Selim=Селим, Selma=Сельма, Sema=Сема, Senussi=Сенуси, Şerif=Шериф, Sewar=Севар
  Sfia=Сафия, Shaban=Шаабан, Shabib=Шабиб, Shaddad=Шаддад, Shaden=Шаден, Shadhan=Шазан, Shadi=Шади
  Shadia=Шадия, Shafe'=Шафи, Shafi=Шафи, Shafika=Шафика, Shafiq=Шафик, Shafiqa=Шафика
  Shaghab=Шагаб, Shahad=Шахад, Shahd=Шахд, Shahrbanu=Шахрбану, Shahriyar=Шахрияр, Shaikha=Шейха
  Shaikhah=Шейха, Shaima=Шайма, Shaimaa=Шаймаа, Shajar=Шаджар, Shakhbut=Шахбут, Shakir=Шакир
  Shaklah=Шакла, Sham=Шам, Shamaa=Шамаа, Shamma=Шамма, Shams=Шамс, Shamsa=Шамса, Shapur=Шапур
  Shaqrun=Шакрун, Sharaf=Шараф, Sharhabil=Шархабиль, Sharif=Шариф, Sharifa=Шарифа, Sharik=Шерик
  Shariyah=Шария, Shatha=Шаза, Shavkat=Шавкат, Shawar=Шавар, Shayba=Шайба, Shaybah=Шайба
  Shayban=Шайбан, Shaykh=Шейх, Shaykhan=Шейхан, Shefa=Шифа, Sheikh=Шейх, Shemtob=Шемтов
  Sherif=Шериф, Sherifa=Шерифа, Shihab=Шихаб, Shinoona=Шинуна, Shion=Шион, Shirkuh=Ширкух
  Shiroug=Шурук, Shmuel=Шмуэль, Shouq=Шаук, Shuayb=Шуайб, Shuba=Шууба, Shubah=Шууба, Shubar=Шубар
  Shuhda=Шухда, Shuja=Шуджа, Shukr=Шукр, Shukri=Шукри, Shurahbil=Шурахбиль, Sibt=Сибт, Sid=Сид
  Siddiq=Сиддик, Siddons=Сиддонс, Sidi=Сиди, Sidiga=Сиддика, Sidqī=Сидки, Siham=Сихам, Sihem=Сихам
  Simon=Симон, Simone=Симона, Sinan=Синан, Siraj=Сирадж, Sirin=Сирин, Sita=Сита, Sitouna=Ситуна
  Sitt=Ситт, Sitt al-Arab=Ситт аль-Араб, Skander=Искандер, Slaheddine=Салахеддин, Slim=Слим
  Sliman=Слиман, Slimane=Слиман, Smail=Смаил, Soad=Суад, Sofia=София, Sofiane=Суфьян
  Sofyan=Суфьян, Soliman=Солиман, Somaya=Сумая, Sonia=Соня, Sophie=Софи, Soraya=Сорая, Soso=Сосо
  Souad=Суад, Soufiane=Суфьян, Soukaina=Сукейна, Souleymane=Сулейман, Soumaya=Сумая, Soumiya=Сумия
  Stephanie=Стефани, Stephen=Стефан, Su'ad=Суад, Suad=Суад, Suat=Суат, Subhi=Субхи, Subhieh=Субхие
  Sudun=Судун, Sufyan=Суфьян, Suha=Суха, Suhail=Сухейль, Suhaila=Сухейла, Suhaim=Сухейм
  Suhayl=Сухейль, Suheir=Сухейр, Sukayna=Сукейна, Sukayrij=Сукейридж, Sulaf=Суляф, Sulafa=Суляфа
  Sulaiman=Сулейман, Sulaym=Сулейм, Sulayman=Сулейман, Suleiman=Сулейман, Sultan=Султан
  Sultana=Султана, Sumaya=Сумая, Suraqa=Сурака, Suraqah=Сурака, Surayj=Сурайдж, Surur=Сурур
  Sutaytah=Сутайта, Suwayd=Сувайд, Syrine=Сирин, Taghreed=Тагрид, Taha=Таха, Tahani=Тахани
  Tahar=Тахар, Taher=Тахир, Tahia=Тахия, Tahir=Тахир, Tahman=Тахман, Tahmasp=Тахмасп
  Tahnoon=Тахнун, Tahnoun=Тахнун, Taiba=Тайиба, Taibah=Тайиба, Taieb=Тайеб, Taïeb=Тайеб
  Taimur=Таймур, Taj=Тадж, Tāj=Тадж, Tajanni=Таджанни, Tajlu=Таджлу, Takwa=Таква, Tala=Тала
  Talal=Талал, Talbia=Тальбия, Talha=Тальха, Talhah=Тальха, Talib=Талиб, Tamam=Тамам, Tamar=Тамар
  Tamara=Тамара, Tameem=Тамим, Tamer=Тамер, Tamim=Тамим, Tamima=Тамима, Tammam=Таммам, Tania=Таня
  Tankiz=Танкиз, Tantawi=Тантави, Taos=Таос, Taougrat=Тауграт, Taous=Таус, Taqi=Таки, Taqiya=Такия
  Tarek=Тарик, Tareq=Тарик, Tarfa=Тарфа, Tarif=Тариф, Tarifa=Тарифа, Tarik=Тарик, Tariq=Тарик
  Taryam=Тарьям, Tashfin=Ташфин, Tashufin=Ташуфин, Tasneem=Тасним, Tassadit=Тасадит
  Tawakkol=Тавакколь, Tawfik=Тауфик, Tawfiq=Тауфик, Tawhida=Таухида, Tawus=Тавус, Tayba=Тайиба
  Tayeb=Тайеб, Taymiyah=Таймия, Taysir=Тайсир, Tayyib=Тайиб, Terken=Теркен, Tevhide=Тевхиде
  Tewa=Тева, Tewfik=Тауфик, Tewhida=Таухида, Thabet=Сабит, Thabit=Сабит, Thalaba=Салаба
  Thamer=Самир, Thami=Тами, Thani=Тани, Tharwan=Сарван, Thawabah=Саваба, Thawr=Саур
  Théogène=Теожен, Thouria=Сурая, Thunayyan=Сунайян, Thuraya=Сурая, Thuriya=Сурая
  Thuwaibah=Сувайба, Thuwaini=Сувайни, Thuwaybah=Сувайба, Tia=Тия, Tirad=Тирад, Tirimmah=Тириммах
  Toghrul=Тогрул, Tohami=Тохами, Touda=Туда, Toufik=Тауфик, Toujan=Туджан, Touria=Сурая
  Troughton=Траутон, Tufayl=Туфейль, Tughj=Тугдж, Tughtakin=Тугтегин, Tulun=Тулун, Tumadir=Тумадир
  Tuman=Туман, Tunshuq=Туншук, Turan-Shah=Туран-Шах, Turghud=Тургуд, Turki=Турки, Turkia=Туркия
  Ubadah=Убада, Ubay=Убай, Ubayd=Убайд, Ubayd Allah=Убайдаллах, Ubayda=Убайда, Ubaydah=Убайда
  Ubaydallah=Убайдаллах, Ulayya=Улайя, Ulu=Улу, Um=Умм, Umaima=Умайма, Umama=Умама, Umar=Умар
  Umara=Умара, Umayma=Умайма, Umayr=Умайр, Umayya=Умайя, Umm=Умм, Uqba=Укба, Uqbah=Укба, Urwa=Урва
  Urwah=Урва, Usama=Усама, Usfur=Усфур, Utarid=Утарид, Utba=Утба, Utbah=Утба, Uthman=Усман
  Uthmana=Усмана, Uways=Увайс, Vahan=Ваган, Vasfi=Васфи, Vera=Вера, Vita=Вита, Waad=Ваад
  Wadad=Видад, Wadha=Вадха, Wadhah=Вадха, Wael=Ваиль, Wafa=Вафа, Wafaa=Вафаа, Wafika=Вафика
  Wahb=Вахб, Wahban=Вахбан, Waheeba=Вахиба, Waheed=Вахид, Wahhab=Ваххаб, Wahid=Вахид, Wail=Ваиль
  Wajdi=Ваджди, Wajih=Ваджих, Wajihah=Ваджиха, Waki=Ваки, Walaa=Валаа, Waleed=Валид, Walid=Валид
  Walter=Вальтер, Wanis=Ванис, Waqqas=Ваккас, Waraqa=Варака, Warda=Варда, Wardah=Варда
  Wàrith=Варис, Wasif=Васиф, Wasil=Васил, Wassila=Васила, Wassim=Васим, Wasul=Васуль
  Wathila=Васила, Wedad=Видад, Widad=Видад, Wijdan=Виджан, Wissam=Висам, Wissem=Висам
  Wuzara=Вузара, Ya'qub=Якуб, Yacine=Ясин, Yacob=Якоб, Yacoub=Якуб, Yafur=Яафур
  Yaghmurasan=Ягморасан, Yahia=Яхья, Yahya=Яхья, Yaish=Яиш, Yakoub=Якуб, Yakub=Якуб, Yala=Яля
  Yamina=Ямина, Yamna=Ямна, Yaqoob=Якуб, Yaqoub=Якуб, Yaqub=Якуб, Yaqut=Якут, Yara=Яра, Yarab=Яраб
  Yasamin=Ясамин, Yasar=Ясар, Yaser=Ясир, Yasin=Ясин, Yasir=Ясир, Yasmin=Ясмин, Yasmina=Ясмина
  Yasmine=Ясмин, Yasser=Ясир, Yassin=Ясин, Yassine=Ясин, Yassir=Ясир, Yazan=Язан, Yazid=Язид
  Yedidia=Едидия, Yehudah=Иехуда, Yoel=Йоэль, Yom Tov=Йом Тов, Yosra=Юсра, Youcef=Юсеф
  Younes=Юнес, Youness=Юнес, Younis=Юнис, Yousef=Юсеф, Yousif=Юсиф, Yousra=Юсра, Youssef=Юсеф
  Yuhanna=Юханна, Yūḥannā=Юханна, Yunus=Юнус, Yusef=Юсеф, Yusf=Юсуф, Yusra=Юсра, Yusuf=Юсуф
  Yusufa=Юсуфа, Zabyah=Забья, Zafir=Зафир, Zaher=Захир, Zahia=Захия, Zahid=Захид, Zahida=Захида
  Zahir=Захир, Zahira=Захира, Zahiya=Захия, Zahr=Захр, Zahra=Захра, Zahraa=Захра, Zahrah=Захра
  Zahran=Захран, Zaid=Зейд, Zaina=Зейна, Zainab=Зейнаб, Zakaria=Закария, Zakariya=Закария
  Zaki=Заки, Zakia=Закия, Zakieh=Закие, Zakiyah=Закия, Zamil=Замиль, Zamzam=Замзам, Zaven=Завен
  Zawi=Зави, Zayd=Зейд, Zaydan=Зейдан, Zayed=Заид, Zayn=Зейн, Zaynab=Зейнаб, Zein=Зейн
  Zeina=Зейна, Zeinab=Зейнаб, Zeinat=Зейнат, Zeineb=Зейнеб, Zekiye=Зекие, Zengi=Зенги
  Zeynab=Зейнаб, Zeynep=Зейнеп, Zhor=Зухур, Zhour=Зухур, Ziad=Зияд, Zidan=Зидан, Zied=Зияд
  Zina=Зина, Zinat=Зинат, Zine El Abidine=Зин аль-Абидин, Zineb=Зейнеб, Zion=Зион, Ziri=Зири
  Ziyad=Зияд, Zohour=Зухур, Zohra=Зохра, Zoubaida=Зубейда, Zoubeida=Зубейда, Zoubida=Зубейда
  Zoubir=Зубир, Zouina=Зуина, Zoulikha=Зулейха, Zubaida=Зубейда, Zubaidah=Зубейда, Zubair=Зубайр
  Zubayr=Зубайр, Zubeyde=Зубейде, Zufar=Зуфар, Zuhayr=Зухайр, Zuhdi=Зухди, Zuhra=Зухра
  Zulaikha=Зулейха, Zuleima=Зулейма, Zumurrud=Зумурруд, Zurara=Зурара, Zurarah=Зурара
  Zurayq=Зурайк
`);

/** Фамилии, которых нет среди имён или которые пишутся иначе. */
export const surnames = dictionary(`
  Aamri=Аамри, Ababneh=Абабне, Abadi=Абади, Abaza=Абаза, Abbasher=Аббашер, Abbasi=Аббаси
  Abbo=Аббо, Abbou=Аббу, Abboud=Аббуд, Abboushi=Аббуши, Abdallat=Абдаллат, Abdari=Абдари
  Abdelaal=Абдель-Ааль, Abdelgadir=Абдель-Кадир, Abdellaoui=Абделлави, Abdelrahim=Абдель-Рахим
  Abdo=Абдо, Abdulkadir=Абдул-Кадир, Abdulkarim=Абдул-Карим, Abed=Абед, Abeid=Абейд, Abel=Абель
  Abidin=Абидин, Abili=Абили, Abkāriyūs=Абкариус, Aboud=Абуд, Aboulker=Абулькер, Abri=Абри
  Absi=Абси, Abū=Абу, Abu-Saab=Абу Сааб, Abuarrah=Абу Арра, Abuhatzeira=Абухацейра
  Abuissa=Абу Иса, Abujbara=Абу Джбара, Abulafia=Абулафия, Abushagur=Абу Шагур, Abyad=Абьяд
  Achahbar=Ашахбар, Ache=Аш, Achkar=Ашкар, Adani=Адани, Adasani=Адасани, Adawi=Адави, Adès=Адес
  Adhrui=Азруи, Adlerblum=Адлерблум, Adwan=Адван, Adwani=Адвани, Adwok=Адвок, Afifi=Афифи
  Ageli=Агели, Agha=Ага, Aghbari=Агбари, Aghmati=Агмати, Agouram=Агурам, Ahbabi=Ахбаби
  Ahdal=Ахдаль, Ahmadi=Ахмади, Ahmar=Ахмар, Ahsai=Ахсаи, Ahwal=Ахваль, Aissa=Аиса, Aithan=Айсан
  Ajab=Аджаб, Ajaji=Аджаджи, Ajami=Аджами, Ajhuri=Аджхури, Ajlouny=Аджлуни, Ajluni=Аджлуни
  Ajmi=Аджми, Akbar=Акбар, Akbary=Акбари, Akensus=Акенсус, Akhdari=Ахдари, Akkad=Аккад
  Akkawi=Аккави, Akl=Акль, Aklan=Аклан, Akman=Акман, Akwa=Аква, Akyüz=Акьюз
  Al-Bu Nasir=Аль Бу Насир, Alai=Алаи, Alalem=аль-Алем, Alami=Алами, Alaoui=Алави
  Alasaly=аль-Асали, Alberola=Альберола, Alfaitouri=аль-Файтури, Alfaqiyah=аль-Факия, Alfi=Альфи
  Algharabi=аль-Гараби, Alghoul=аль-Гуль, Alhaj=аль-Хадж, Alimi=Алими, Alioui=Аливи
  Alissa=аль-Иса, Allali=Аллали, Allam=Аллам, Allan=Аллан, Allawi=Аллави, Allouche=Аллуш
  Alloush=Аллуш, Alnabawy=ан-Набави, Alshogre=аш-Шогре, Alusi=Алуси, Aman=Аман, Amara=Амара
  Amari=Амари, Amasi=Амаси, Ameri=Амери, Ameziane=Амезиан, Amidi=Амиди, Amili=Амили, Amiri=Амири
  Amoudi=Амуди, Amrane=Амран, Amrani=Амрани, Amrawi=Амрави, Amri=Амри, Amrouche=Амруш, Amuli=Амули
  Anabtawi=Анабтави, Anadoli=Анадоли, Anbari=Анбари, Anchad=Аншад, Andalusi=Андалуси
  Angari=Ангари, Ani=Ани, Anja=Анджа, Annab=Аннаб, Annabi=Аннаби, Ansari=Ансари, Ansi=Анси
  Antaki=Антаки, Antar=Антар, Antébi=Антеби, Antoun=Антун, Anzoor=Анзур, Aouad=Авад, Aoun=Аун
  Appuhn=Аппун, Aqeel=Акиль, Aqfahsi=Акфахси, Aqili=Акили, Aqta=Акта, Aquli=Акули
  Arabiyat=Арабият, Arafa=Арафа, Arafat=Арафат, Araji=Араджи, Araki=Араки, Arbi=Арби
  Ardabili=Ардабили, Arebi=Ареби, Arfaoui=Арфави, Arheemah=Архима, Arian=Ариан, Arifi=Арифи
  Arifin=Арифин, Armanazi=Арманази, Arnaoot=Арнаут, Arop=Ароп, Arslani=Арслани, Arusi=Аруси
  Asadallah=Асадалла, Asadi=Асади, Asali=Асали, Asam=Асам, Asbahi=Асбахи, Asem=Асем, Asfour=Асфур
  Asghar=Асгар, Ashari=Ашари, Ashjai=Ашджаи, Ashkanani=Ашканани, Ashkar=Ашкар, Ashoor=Ашур
  Ashrafi=Ашрафи, Ashtar=Аштар, Asir=Асир, Asiri=Асири, Askari=Аскари, Aslami=Аслами, Asmar=Асмар
  Asmari=Асмари, Asqalani=Аскалани, Assad=Асад, Assaf=Ассаф, Assi=Аси, Assiri=Асири
  Asswehly=Суэйхли, Astarabadi=Астарабади, Aswani=Асвани, Atallah=Аталла, Atassi=Атаси
  Ateeqi=Атики, Atef=Атеф, Athmani=Османи, Atiya=Атия, Atrash=Атраш, Attar=Аттар, Attas=Аттас
  Attia=Атия, Attiyah=Атыйя, Atwi=Атви, Aucourt=Окур, Audo=Аудо, Aujali=Ауджали, Aumeran=Омеран
  Aurasi=Аураси, Avi=Ави, Awada=Авада, Awadalla=Авадалла, Awadhi=Авади, Awadi=Авади, Awaed=Аваид
  Awaji=Аваджи, Awamleh=Авамле, Awazem=Авазим, Awlaki=Авлаки, Awlaqi=Авлаки, Awrabi=Аураби
  Awsi=Ауси, Awwad=Аввад, Ayachi=Аяши, Ayari=Аяри, Aydarus=Айдарус, Aydarusi=Айдаруси, Ayed=Аид
  Ayni=Айни, Ayyad=Айяд, Ayyashi=Айяши, Azani=Азани, Azar=Азар, Azaria=Азария, Azazi=Азази
  Azdi=Азди, Azemi=Азими, Azerkan=Азеркан, Azhari=Азхари, Azji=Азджи, Azm=Азм, Azmah=Азма
  Azmi=Азми, Azoulay=Азулай, Azraqi=Азраки, Azri=Азри, Azzam=Аззам, Azzawi=Аззави
  Ba-Hassan=Ба Хасан, Baalbaki=Баальбаки, Baban=Бабан, Babarti=Бабарти, Babiker=Бабикер
  Babikir=Бабикир, Baccouche=Баккуш, Bacha=Баша, Bacri=Бакри, Badaoui=Бадави, Badawi=Бадави
  Badina=Бадина, Badisi=Бадиси, Badran=Бадран, Badri=Бадри, Badwawi=Бадвави, Bagdadi=Багдади
  Baghai=Багаи, Bahah=Баха, Bahar=Бахар, Baharna=Бахарна, Bahbouh=Бахбух, Bahili=Бахили
  Bahlani=Бахлани, Bahlawi=Бахлави, Bahrani=Бахрани, Bajali=Баджали, Bajamal=Баджамаль
  Bajuri=Баджури, Baker=Бакер, Bakhit=Бахит, Bakili=Бакили, Bakir=Бакир, Bakkali=Баккали
  Bakose=Бакос, Bali=Бали, Balkhi=Балхи, Balooshi=Балуши, Balushi=Балуши, Balyani=Бальяни
  Banaja=Банаджа, Bandak=Бандак, Bani=Бани, Banna=Банна, Bannani=Баннани, Baqlah=Бакла
  Baqsami=Баксами, Bar'asi=Бараси, Baraghani=Барагани, Barbahari=Барбахари, Barbari=Барбари
  Barbreau=Барбро, Bardaki=Бардаки, Barghawati=Баргавати, Barghouti=Баргути, Barhoumi=Бархуми
  Bariqi=Барики, Barkan=Баркан, Barkat=Баркат, Barmada=Бармада, Barnawi=Барнави, Barnosa=Барноса
  Barrak=Баррак, Barshim=Баршим, Barudi=Баруди, Baruni=Баруни, Barzani=Барзани, Barzanji=Барзанджи
  Basha=Баша, Baslamah=Баслама, Basri=Басри, Bassan=Бассан, Bassou=Бассу, Bataihi=Батаихи
  Battashi=Батташи, Battikha=Баттиха, Bauni=Бауни, Bawab=Бавваб, Bawazir=Бавазир, Bayati=Баяти
  Bayazid=Баязид, Baydhaq=Байдак, Bayhaqi=Бейхаки, Bayles=Бейлз, Bayoud=Баюд, Bayoumi=Баюми
  Bayram=Байрам, Bayruti=Байрути, Bayṭār=Байтар, Bazam=Базам, Bazama=Базама, Bdour=Бдур
  Bechor=Бехор, Bedirhan=Бедирхан, Béguet=Беге, Bejaoui=Беджави, Belaïd=Белаид, Belgacem=Белькасем
  Belgasem=Белькасем, Belge=Бельге, Belhadj=Бельхадж, Belhaj=Бельхадж, Belimbau=Белимбау
  Belkhair=Бельхайр, Belkheir=Бельхейр, Belkhodja=Бельходжа, Bellaiche=Беллаиш, Belmondo=Бельмондо
  Beloushi=Белуши, Benaboura=Бенабура, Benachenhou=Бенашенху, Benaissa=Бенаиса, Benamara=Бенамара
  Benarroch=Бенаррош, Benayoun=Бенаюн, Bencheikh=Беншейх, Benchekroun=Беншекрун
  Bencheneb=Беншенеб, Benchimol=Беншимоль, Bendjelloul=Бенджеллуль, Benghabrit=Бенгабрит
  Benjelloul=Бенджеллуль, Benjelloun=Бенджеллун, Benkhadra=Бенхадра, Benkhelil=Бенхелиль
  Benkirane=Бенкиран, Benmoussa=Бенмуса, Bennani=Беннани, Benni=Бенни, Bennouna=Беннуна
  Bennuna=Беннуна, Benoliel=Бенолиэль, Benomar=Беномар, Bensaid=Бенсаид, Bensari=Бенсари
  Benslimane=Бенслиман, Bensmaia=Бенсмаия, Bensouda=Бенсуда, Bentobdji=Бентобджи
  Benyahia=Беньяхья, Benyaich=Беньяиш, Berrada=Беррада, Besikri=Бесикри, Bessis=Бессис
  Beydoun=Бейдун, Beyhum=Бейхум, Bijai=Биджаи, Biladi=Билади, Bilsel=Бильсель, Bimani=Бимани
  Bin Sulayem=бин Сулаим, Binali=Бин Али, Binetti=Бинетти, Binshatwan=Бин Шатван, Biqai=Бикаи
  Birmawi=Бирмави, Birzali=Бирзали, Bisati=Бисати, Bishara=Бишара, Bisharat=Бишарат
  Bishari=Бишари, Bishi=Биши, Bisisu=Бисису, Biskri=Бискри, Bismuth=Бисмут, Bitan=Битан
  Bitar=Битар, Biton=Битон, Bizarti=Бизерти, blacksmith=Хаддад, Blanchenay=Бланшне, Bloc=Блок
  Blooshi=Блуши, Bloushi=Блуши, Boccara=Боккара, Boirac=Буарак, Bondis=Бондис, Bonello=Бонелло
  Borgeaud=Боржо, Borgel=Боржель, Borra=Борра, Bouanani=Буанани, Bouazzaoui=Буаззави
  Boucetta=Бусетта, Boucherle=Бушерль, Bouchoucha=Бушуша, Bouhageb=Бухагеб, Boujendar=Буджендар
  Boukadoum=Букадум, Boukhari=Бухари, Boukhris=Бухрис, Boukli=Букли, Boumali=Бумали
  Boumediene=Бумедьен, Boumerdassi=Бумердаси, Bouras=Бурас, Bourazan=Буразан, Bouri=Бури
  Boushaki=Бушаки, Bousnina=Буснина, Boussaha=Бусаха, Boussaid=Бусаид, Boustani=Бустани
  Boutaleb=Буталеб, Bouthoul=Бутуль, Boutiche=Бутиш, Bouzar=Бузар, Bouzat=Бузат, Bouzid=Бузид
  Bouzidi=Бузиди, Brahimi=Брахими, Braïtou=Брайту, Brami=Брами, Brisk=Бриск, Bsciai=Бшаи
  Buainain=Буайнайн, Budayri=Будайри, Budeiri=Будейри, Bughaighis=Бугайгис, Buhturi=Бухтури
  Bukhamada=Бухамада, Bukhari=Бухари, Buloushi=Булуши, Bulqini=Булкини, Buni=Буни, Burai=Бураи
  Buraiki=Бурайки, Burhanpuri=Бурханпури, Burini=Бурини, Burla=Бурла, Burqawi=Буркави
  Burzuli=Бурзули, Busaidi=Бусаиди, Bushehri=Бушехри, Bushnak=Бушнак, Busiri=Бусири
  Buzgaiya=Бузгая, Cadi=Кади, Cammeo=Каммео, Canaan=Канаан, Cardahi=Кардахи, Carim=Карим
  Catalanotti=Каталанотти, Cattan=Каттан, Cazès=Казес, çelebi=Челеби, Chaabane=Шаабан
  Chaïbi=Шаиби, Chakir=Шакир, Chalabi=Шалаби, Chami=Шами, Chamoun=Шамун, Charbit=Шарбит
  Charef=Шареф, Charlap=Шарлап, Charobim=Харобим, Chebbi=Шебби, Chehab=Шехаб, Chelly=Шелли
  Chemla=Шемла, Chenik=Шеник, Cherifi=Шерифи, Cherkaoui=Шеркави, Chiguer=Шигер, Chiha=Шиха
  Chihab=Шихаб, Chikhi=Шихи, Chikli=Шикли, Chimenti=Кименти, Choueiri=Шуэйри, Chouikha=Шуйха
  Chraibi=Шрайби, Chuot=Чуот, Cicurel=Сикюрель, Corm=Корм, Crookshank=Крукшенк, Dabbas=Даббас
  Dabbās=Даббас, Dabbashi=Даббаши, Dabbi=Дабби, Daccache=Даккаш, Daghbaji=Дагбаджи, Dagher=Дагер
  Dahdouh=Дахдух, Daher=Дахер, Dahlan=Дахлан, Dahman=Дахман, Dahmani=Дахмани, Daihani=Дайхани
  Daihi=Дайхи, Dailami=Дейлами, Dajani=Даджани, Dajjani=Дадджани, Dallal=Даллаль, Damadi=Дамади
  Damaj=Дамадж, Damamini=Дамамини, Damanhuri=Даманхури, Dandan=Дандан, Dangoor=Дангур, Danon=Данон
  Daoudi=Дауди, Daouk=Даук, Dari=Дари, Darimi=Дарими, Darjini=Дарджини, Darqawi=Даркави
  Darwaza=Дарваза, Darwich=Дарвиш, Dashtaki=Даштаки, Dashti=Дашти, Dasuqi=Дасуки
  Dawalibi=Давалиби, Dawlah=Даула, Dawsi=Дауси, Daylami=Дейлами, Dayri=Дайри, Debbagh=Деббаг
  Deeb=Диб, Deen=Дин, Deghayes=Дегаис, Dehlavi=Дехлави, Delaquis=Делаки, Demnati=Демнати
  Derazi=Дерази, Derché=Дерше, Deriche=Дериш, Derviş=Дервиш, Deschizeaux=Дешизо, Devrim=Деврим
  Dhahabi=Захаби, Dhaheri=Захери, Dhanhani=Занхани, Dhaouadi=Давади, Dhib=Зиб, Diab=Дияб, Dib=Диб
  Digna=Дигна, Dilai=Дилаи, Dimashqi=Димашки, Dimashqiya=Димашкия, Dimyati=Димьяти
  Dinawari=Динавари, Dinguizli=Дингизли, Diop=Диоп, Diouri=Диури, Dirham=Дирхам, Djaït=Джаит
  Djellouli=Джеллули, Djermouni=Джермуни, Domet=Домет, Donboli=Донболи, Dooh=Доух, Dorda=Дорда
  Dosari=Досари, Doseri=Досери, Doski=Дуски, Doss=Дос, Dossari=Досари, Doueihy=Дуэйхи
  Doukkali=Дуккали, Draz=Драз, Dridi=Дриди, Duayf=Дуайф, Dukkali=Дуккали, Dulaimi=Дулайми
  Dulaymi=Дулайми, Duwaish=Дувейш, Dweck=Двек, Ebeid=Эбейд, Ebheri=Абхари, Edde=Эдде, Eddé=Эдде
  Edrei=Эдреи, Eid=Ид, Eisa=Иса, Eissa=Иса, Elamin=аль-Амин, Elbagir=аль-Бакир, Elbaz=Эльбаз
  Elhouni=аль-Хуни, Elmaleh=Эльмалех, Elmiladi=аль-Милади, Elsayed=ас-Сайед, Emad=Имад
  Emadi=Эмади, Enad=Инад, Enezi=Энези, Engros=Энгрос, Ennaifer=Эннайфер, Ensour=Энсур
  Erbil=Эрбиль, Erekat=Эрекат, Eryani=Эрьяни, Esfahani=Эсфахани, Eshtewi=Эштеви, Eskell=Эскелл
  Essid=Эссид, Ezzat=Эззат, Fadhli=Фадли, Fadil=Фадиль, Fadlallah=Фадлалла, Fagih=Факих
  Fahal=Фахаль, Fahmy=Фахми, Faihani=Файхани, Failakawi=Файлакави, Fakhiri=Фахири, Fakhouri=Фахури
  Fakhoury=Фахури, Fakhro=Фахро, Faki=Факи, Fakihi=Факихи, Fakroun=Факрун, Falaki=Фалаки
  Falasi=Фаласи, Fallas=Фалас, Fallatah=Фалата, Faqih=Факих, Farag=Фараг, Faragalla=Фарагалла
  Farage=Фараж, Farahidi=Фарахиди, Fardan=Фардан, Farfur=Фарфур, Farghali=Фаргали
  Farghani=Фаргани, Farhi=Фархи, Fariqi=Фарики, Farisi=Фариси, Farooqi=Фаруки, Farra=Фарра
  Farraj=Фаррадж, Farsi=Фарси, Faruqi=Фаруки, Faryabi=Фарьяби, Fasi=Фаси, Fassi=Фаси
  Fattal=Фатталь, Favodon=Фаводон, Fawtier=Фотье, Fawzan=Фаузан, Fawzy=Фаузи, Fayad=Фаяд
  Fayrooz=Файруз, Fayyad=Файяд, Fayyumi=Файюми, Fazari=Фазари, Fazazi=Фазази, Fazzani=Фаззани
  Feghali=Фегали, Fehmy=Фехми, Fergani=Фергани, Fergiani=Ферджани, Fezzani=Феззани, Fihri=Фихри
  Fikini=Фикини, Fikri=Фикри, Filali=Филали, Filastini=Филастини, Fitoussi=Фитусси, Fituri=Фитури
  Fleifel=Флейфель, Formilli=Формилли, Forzinetti=Форзинетти, Francis=Фрэнсис, Frangieh=Франжье
  Frassinelli=Фрасинелли, Frontali=Фронтали, Fustati=Фустати, Futtaim=Футтаим, Fuwati=Фувати
  Gabr=Габр, Gaddafi=Каддафи, Gaid=Каид, Galal=Галаль, Garaa=Гараа, Garang=Гаранг, Gargash=Гаргаш
  Gariani=Гарьяни, Gatteschi=Гаттески, Gazzah=Газза, Geha=Геха, Gemayel=Жмайель, Gendy=Генди
  Geraigiry=Джрейджири, Gerashi=Гераши, Gergawi=Гергави, Gergni=Гергни, Getten=Геттен
  Gezairy=Гезайри, Ghadi=Гади, Ghafiri=Гафири, Ghalayni=Галайни, Ghali=Гали, Ghaloum=Галум
  Ghamdi=Гамди, Ghanawi=Ганави, Gharaibeh=Гарайбе, Gharbi=Гарби, Ghariani=Гарьяни
  Gharnati=Гарнати, Ghassani=Гассани, Ghatafani=Гатафани, Ghattas=Гаттас, Ghazal=Газаль
  Ghazaleh=Газале, Ghaznawi=Газнави, Ghazzal=Газзаль, Ghazzawi=Газзави, Ghazzi=Газзи
  Gheilani=Гейлани, Gherainia=Грайния, Ghez=Гез, Ghifari=Гифари, Ghileb=Гилеб, Ghobash=Гобаш
  Ghoga=Гога, Ghosn=Госн, Ghoul=Гуль, Ghoussein=Гусейн, Ghubrini=Губрини, Ghudda=Гудда
  Ghuloom=Гулум, Ghuloum=Гулум, Ghumari=Гумари, Ghunaim=Гунайм, Ghurair=Гурайр, Ghuri=Гури
  Giffen=Гиффен, Gilani=Гилани, Glaoui=Глави, Gohl=Голь, Gomaa=Гомаа, Gorgani=Горгани
  Gosaibi=Госайби, Goundafi=Гундафи, Gourdji=Гурджи, Graeber=Гребер, Greenewalt=Гринуолт
  Gubara=Губара, Guebbas=Геббас, Guellaty=Геллати, Guennoun=Геннун, Guez=Гез, Guiga=Гига
  Gulsehri=Гюльшехри, Guraieb=Гурайеб, Habachy=Хабаши, Habash=Хабаш, Habshi=Хабши, Habsi=Хабси
  Habtoor=Хабтур, Hachem=Хашем, Hachimi=Хашими, Hacohen=Хакоэн, Haddad=Хаддад, Haddadin=Хаддадин
  Hadhiri=Хадири, Hadhrami=Хадрами, Hadidi=Хадиди, Hadithi=Хадиси, Hadjar=Хаджар, Hadji=Хаджи
  Hadrami=Хадрами, Hafez=Хафез, Hafsi=Хафси, Haftar=Хафтар, Hagège=Ажеж, Hahi=Хахи, Haidos=Хайдос
  Haïk=Хаик, Hairi=Хаири, Haj=Хадж, Hajari=Хаджари, Haji=Хаджи, Hajjar=Хаджар, Hajji=Хаджи
  Hajraf=Хаджраф, Hajri=Хаджри, Hakami=Хаками, Hakeem=Хаким, Halabi=Халаби, Halawani=Халавани
  Halbouni=Хальбуни, Halevi=Галеви, Hallaq=Халлак, Hamadani=Хамадани, Hamadeh=Хамаде
  Hamadhani=Хамадани, Hamar=Хамар, Hamawi=Хамави, Hamdani=Хамдани, Hamdaoui=Хамдави, Hamdok=Хамдок
  Hamdy=Хамди, Hamidi=Хамиди, Hammami=Хаммами, Hammouche=Хаммуш, Hammoud=Хаммуд, Hammouri=Хаммури
  Hamrouni=Хамруни, Hamwi=Хамви, Hanafi=Ханафи, Hanafy=Ханафи, Hanbali=Ханбали, Haniyeh=Хания
  Hanoon=Ханун, Hanoun=Ханун, Harastani=Харастани, Haravi=Харави, Harawi=Харави, Harazi=Харази
  Harbi=Харби, Harfushi=Харфуши, Hariri=Харири, Harishi=Хариши, Harithi=Хариси, Haroun=Харун
  Harrani=Харрани, Harraq=Харрак, Harrasi=Харраси, Harthi=Харси, Harush=Харуш, Hasani=Хасани
  Hashemi=Хашеми, Hashidi=Хашиди, Hashimi=Хашими, Hasnaoui=Хаснави, Hassani=Хасани, Hasson=Хассон
  Hassoun=Хассун, Hatmi=Хатми, Hattab=Хаттаб, Hattar=Хаттар, Hawsawi=Хаусави, Hawwari=Хаввари
  Hawwat=Хавват, Hayek=Хайек, Haykal=Хайкаль, Haytami=Хайтами, Hayun=Хаюн, Hazazi=Хазази
  Hazboun=Хазбун, Hedaya=Хедая, Hegazi=Хегази, Hegazy=Хегази, Helal=Хилаль, Helmy=Хельми
  Helou=Хелу, Heravi=Херави, Hesso=Хесо, Hewes=Хьюз, Hifzi=Хифзи, Hihi=Хейхи, Hijazi=Хиджази
  Hijjawi=Хидджави, Hijleh=Хиджле, Hilali=Хилали, Hilli=Хилли, Himsi=Химси, Himyari=Химьяри
  Hinai=Хинаи, Hinawi=Хинави, Hindawi=Хиндави, Hindi=Хинди, Hintati=Хинтати, Hisni=Хисни
  Hiti=Хити, Hitti=Хитти, Hoayek=Хувайек, Homsi=Хомси, Hosani=Хосани, Hotaki=Хотаки
  Hourani=Хурани, Houri=Хури, Hout=Хут, Houthi=Хуси, Hubaishi=Хубайши, Hudhali=Хузали
  Hulwani=Хулвани, Humaydi=Хумайди, Hünersdorff=Хюнерсдорф, Husaini=Хусейни, Husayni=Хусейни
  Husri=Хусри, Husseini=Хусейни, Ibrahimi=Ибрахими, Ibrashi=Ибраши, Ibri=Ибри, Ibyani=Ибьяни
  Idrissi=Идриси, Ifrani=Ифрани, Ihaddaden=Ихаддаден, Ijli=Иджли, Imache=Имаш, Imadi=Имади
  Iraqi=Ираки, Irbili=Ирбили, Iryani=Ирьяни, Isfahani=Исфахани, Isfarayini=Исфараини, Ishag=Исхак
  Ishbili=Ишбили, Iskafi=Искафи, Iskandarani=Искандарани, Islambouli=Исламбули, Ismaeel=Исмаил
  Ismaili=Исмаили, Isnawi=Иснави, Iyadi=Ияди, Izkawi=Изкави, Jabara=Джабара, Jabari=Джабари
  Jabarti=Джабарти, Jabburi=Джаббури, Jabr=Джабр, Jabri=Джабри, Jadiri=Джадири, Jafet=Джафет
  Jaffar=Джаффар, Jahwari=Джахвари, Jaidah=Джайда, Jalfuni=Джальфуни, Jalili=Джалили
  Jallad=Джаллад, Jalloud=Джаллуд, Jamali=Джамали, Jameel=Джамиль, Jammaili=Джаммайли
  Jamri=Джамри, Jamshir=Джамшир, Janadi=Джанади, Jannabi=Джаннаби, Jaradat=Джарадат
  Jarallah=Джаралла, Jarba=Джарба, Jariri=Джарири, Jarmi=Джарми, Jarrar=Джаррар, Jasmi=Джасми
  Jasser=Джасер, Jawhar=Джаухар, Jawhari=Джаухари, Jawharīyah=Джаухария, Jawshan=Джаушан
  Jawzi=Джаузи, Jayousi=Джаюси, Jayyusi=Джаюси, Jazairi=Джазаири, Jazari=Джазари
  Jazayeri=Джазаири, Jazayiri=Джазаири, Jaziri=Джазири, Jaznai=Джазнаи, Jazouli=Джазули
  Jazuli=Джазули, Jazzar=Джаззар, Jebali=Джебали, Jelassi=Джеласи, Jeraiwi=Джрейви, Jerbi=Джерби
  Jibli=Джибли, Jifri=Джифри, Jili=Джили, Jiraii=Джирааи, Jirari=Джирари, Jishi=Джиши
  Jizzini=Джиззини, Johani=Джохани, Johari=Джохари, Jouini=Джуини, Jowder=Джаудар, Jubai=Джубаи
  Jubbai=Джуббаи, Jubouri=Джубури, Judhami=Джузами, Jufairi=Джуфейри, Juffali=Джуффали
  Jufri=Джуфри, Juhani=Джухани, Jumaa=Джумаа, Jumahi=Джумахи, Jumblati=Джумблати
  Jumblatt=Джумблат, Jumean=Джумеан, Junaibi=Джунайби, Jundi=Джунди, Junied=Джунейд
  Jurjani=Джурджани, Jurmuzi=Джурмузи, Juvayni=Джувейни, Juwaili=Джувайли, Juwayni=Джувейни
  Kaabi=Кааби, Kaak=Каак, Kabazi=Кабази, Kabbaj=Каббадж, Kabbani=Каббани, Kabir=Кабир, Kabli=Кабли
  Kacimi=Касими, Kadhem=Казим, Kadhim=Казим, Kadiri=Кадири, Kaf=Каф, Kafi=Кафи, Kahill=Кахиль
  Kahlut=Кахлут, Kalbi=Кальби, Kallala=Каллала, Kamoun=Камун, Kanafani=Канафани, Kandari=Кандари
  Kanemi=Канеми, Kanoo=Кану, Kansu=Кансу, Karain=Карайн, Karaki=Караки, Karam=Карам
  Karamanli=Караманли, Karami=Карами, Karaosmanoğlu=Караосманоглу, Karasapan=Карасапан
  Karbalai=Карбалаи, Kardari=Кардари, Karkhi=Кархи, Karman=Карман, Karmani=Кармани, Karmi=Карми
  Karoui=Каруи, Kasdaglis=Касдаглис, Kashani=Кашани, Kashef=Кашиф, Kashi=Каши, Kashshab=Кашшаб
  Kasm=Касм, Kaspi=Каспи, Kassab=Кассаб, Kassem=Касим, Kassis=Кассис, Kasti=Касти
  Katerji=Катерджи, Kathiri=Касири, Kattani=Каттани, Kattānī=Каттани, Kavafis=Кавафис, Kawar=Кавар
  Kawkabani=Каукабани, Kayyal=Кайяль, Kayyali=Кайяли, Kazaruni=Казаруни, Kazim=Казим
  Kazimi=Казими, Kefi=Кефи, Keib=Киб, Kermani=Кермани, Kerwash=Керваш, Kessous=Кессус, Ketbi=Кетби
  Kettani=Кеттани, Khabbaz=Хаббаз, Khadher=Хадир, Khadim=Хадим, Khafaji=Хафаджи, Khafi=Хафи
  Khaibari=Хайбари, Khakhmishvili=Хахмишвили, Khaldi=Хальди, Khalidi=Халиди, Khalife=Халифе
  Khalili=Халили, Khalkhali=Халхали, Khallal=Халлаль, Khalvan=Халван, Khalwani=Халвани
  Khalwati=Халвати, Khamees=Хамис, Khandakji=Хандакджи, Khani=Хани, Khaqani=Хакани, Kharafi=Харафи
  Kharashi=Хараши, Kharoub=Харуб, Kharousi=Харуси, Kharrat=Харрат, Kharroubi=Харруби
  Kharusi=Харуси, Khasawneh=Хасауне, Khashoggi=Хашогги, Khater=Хатир, Khathami=Хасами
  Khatim=Хатим, Khatry=Хатри, Khattabi=Хаттаби, Khattal=Хатталь, Khatti=Хатти, Khawaja=Хаваджа
  Khawaldeh=Хавальде, Khawlani=Хаулани, Khawly=Хаули, Khayachi=Хаяши, Khayat=Хаят, Khazen=Хазин
  Khazin=Хазин, Khaznadar=Хазнадар, Khaznaji=Хазнаджи, Khazraji=Хазраджи, Kheirallah=Хейралла
  Kheireddine=Хейреддин, Khelif=Хелиф, Khelifi=Хелифи, Kherbache=Хербаш, Khodja=Ходжа, Khoei=Хои
  Khouri=Хури, Khoury=Хури, Khouzam=Хузам, Khudair=Худейр, Khudri=Худри, Khujandi=Худжанди
  Khulaifi=Хулейфи, Khurasani=Хурасани, Khushani=Хушани, Khuzai=Хузаи, Khvafi=Хвафи
  Khwarazmi=Хорезми, Kikhia=Кихия, Kikli=Кикли, Kilabi=Килаби, Kilani=Килани, Kimhi=Кимхи
  Kinani=Кинани, Kindi=Кинди, Kinetic=Кинетик, Kirmani=Кирмани, Kiwan=Киван, Kırdar=Кырдар
  Klibi=Клиби, Kliewer=Кливер, Knobel=Кнобель, Koloğlu=Кологлу, Kooheji=Кухеджи, Korbi=Корби
  Kordofani=Кордофани, Koussa=Куса, Kozanoğlu=Козаноглу, Ksentini=Ксентини, Kubaisi=Кубейси
  Kubar=Кубар, Kufayri=Куфайри, Kufi=Куфи, Kumi=Куми, Kuni=Кауни, Kunti=Кунти, Kurani=Курани
  Kurd=Курд, Kurdi=Курди, Kutami=Кутами, Kuwaiti=Кувейти, Kuwari=Кувари, Kuzbari=Кузбари
  Labadi=Лабади, Labib=Лабиб, Labidi=Лабиди, Ladiqi=Ладики, Lahham=Лаххам, Lahiji=Лахиджи
  Lahlou=Лахлу, Lahoud=Лахуд, Lakhmi=Лахми, Lakhoua=Лахуа, Lamati=Ламати, Lamrani=Ламрани
  Lamtuni=Ламтуни, Langhi=Ланги, Laraki=Лараки, Lashuel=Лашуэль, Lassoued=Лассуэд, Latreche=Латреш
  Lavi=Лави, Laythi=Лейси, Lechani=Лешани, Ledoulx=Леду, Letaiwish=Летайвиш, Libi=Либи
  Lihlafi=Лихлафи, Liol=Лиоль, Lootah=Лута, Loukili=Лукили, Maadeed=Маадид, Maafiri=Маафири
  Maalouf=Маалуф, Maani=Маани, Maarri=Маарри, Maawali=Маавали, Maaytah=Маайта, Maazmi=Маазми
  Mabrouk=Мабрук, Madharai=Мазараи, Madhhiji=Мазхиджи, Madkhali=Мадхали, Magariaf=Магарьяф
  Magdy=Магди, Maghili=Магили, Maghrabi=Маграби, Maghrawi=Маграви, Maghribi=Магриби, Maghur=Магур
  Mahadin=Махадин, Maharmeh=Махарме, Mahdad=Махдад, Mahdawi=Махдави, Mahfouz=Махфуз
  Mahgoub=Махгуб, Mahi=Махи, Mahmudi=Махмуди, Mahri=Махри, Mahruqi=Махруки, Maisir=Майсир
  Majali=Маджали, Majdalani=Мадждалани, Majdi=Маджди, Majlisi=Маджлиси, Majrashi=Маджраши
  Makarem=Макарим, Makhlafi=Махлафи, Makhlouf=Махлуф, Makhloufi=Махлуфи, Makhzumi=Махзуми
  Makk=Макк, Maksour=Максур, Malallah=Малалла, Malhas=Мальхас, Maliki=Малики, Malkawi=Малкави
  Malki=Малки, Mallah=Маллах, Mallat=Маллат, Malluhi=Маллухи, Malouf=Маалуф, Maluf=Маалуф
  Mamalek=Мамалик, Mamari=Маамари, Mammeri=Маммери, Manai=Манаи, Manbiji=Манбиджи, Mandasi=Мендаси
  Mangoush=Мангуш, Manini=Манини, Manjur=Манджур, Mannai=Маннаи, Mansoori=Мансури
  Mansouri=Мансури, Mansuri=Мансури, Manufi=Мануфи, Maouche=Мауш, Maqdisi=Макдиси
  Maqdissi=Макдиси, Maqqari=Маккари, Maqrizi=Макризи, Marashi=Мараши, Mardawi=Мардави
  Mardawiya=Мардавия, Mardini=Мардини, Marghinani=Маргинани, Marhoon=Мархун, Marini=Марини
  Marjani=Марджани, Marrakushi=Марракуши, Marri=Марри, Martini=Мартини, Marwarrudhi=Марваррузи
  Marwazi=Марвази, Marzooqi=Марзуки, Marzouki=Марзуки, Marzubani=Марзубани, Masalati=Масалати
  Mascari=Маскари, Mascia=Маша, Mashaddali=Машаддали, Mashani=Машани, Mashari=Машари
  Mashhadani=Машхадани, Mashhadi=Машхади, Mashri=Машри, Masili=Масили, Maskari=Маскари
  Maskary=Маскари, Maskati=Маскати, Masmari=Масмари, Masmudi=Масмуди, Maso=Масо, Masri=Масри
  Massad=Масаад, Massini=Массини, Massuh=Масух, Matalqa=Маталка, Materi=Матери, Mathlouthi=Маслуси
  Matoub=Матуб, Matrooshi=Матруши, Mattmüller=Маттмюллер, Mawsili=Маусили, Maysi=Майси
  Mazandarani=Мазандарани, Mazini=Мазини, Maziq=Мазик, Mazroui=Мазруи, Mazuni=Мазуни, Mazuz=Мазуз
  Mbarek=Мбарек, Mebarki=Мебарки, Mechkarini=Мешкарини, Meddad=Меддад, Meddeb=Меддеб
  Medjahed=Меджахед, Medjaoui=Меджави, Meer=Мир, Megglé=Мегле, Megrahi=Меграхи, Mejri=Меджри
  Mekouar=Меквар, Menemencioğlu=Менеменджиоглу, Menfi=Менфи, Menhali=Менхали, Meni=Мени
  Merabet=Мерабет, Merghani=Мергани, Merza=Мирза, Meshari=Мешари, Mesk=Меск, Messaoudi=Мессауди
  Meziane=Мезиан, Meziani=Мезиани, Mhassani=Мхасани, Mheiri=Мхейри, Midfa=Мидфа, Miitig=Митиг
  Mijaji=Миджаджи, Mikati=Микати, Miknasi=Микнаси, Miladi=Милади, Miled=Милед, Milli=Милли
  Milyani=Мильяни, Minshawi=Миншави, Mirghani=Миргани, Mirighti=Миригти, Mishri=Мишри
  Misiri=Мисири, Mismar=Мисмар, Misrati=Мисрати, Misri=Мисри, Missned=Миснед, Mizzi=Миззи
  Moayad=Муайяд, Moftah=Мифтах, Mogannam=Моганнам, Mohannadi=Моханнади, Mokhtari=Мохтари
  Mokrani=Мокрани, Momani=Момани, Monsoor=Мансур, Morsi=Морси, Mosawi=Мусави, Mosbah=Мисбах
  Mosharafa=Мошарафа, Mosseri=Моссери, Mourali=Мурали, Mourid=Мурид, Mousavi=Мусави, Moyal=Мояль
  Mrabet=Мрабет, Mrad=Мрад, Msmare=Мсмари, Mtouggi=Мтугги, Mualla=Муалла, Muammar=Муаммар
  Muasher=Муашер, Muawda=Муавда, Mufti=Муфти, Muhallabi=Мухаллаби, Muhayshi=Мухайши
  Muhdhar=Мухдар, Muhibbi=Мухибби, Muhsini=Мухсини, Mukhaini=Мухайни, Mukhtar=Мухтар, Mulki=Мулки
  Mulla=Мулла, Mullah=Мулла, Mumini=Мумини, Munawi=Мунави, Munayyir=Мунайир, Mundhiri=Мунзири
  Muntasir=Мунтасир, Muntasser=Мунтасир, Munufi=Мунуфи, Muqbali=Мукбали, Muqrin=Мукрин
  Muradi=Муради, Muraikhi=Мурейхи, Murbati=Мурбати, Murhibi=Мурхиби, Murr=Мурр
  Murrakushi=Мурракуши, Murri=Мурри, Murshidi=Муршиди, Mursi=Мурси, Musallam=Мусаллам
  Musallami=Мусаллами, Musalli=Мусалли, Musawi=Мусави, Mushaima=Мушайма, Mustansir=Мустансир
  Mustawfi=Мустауфи, Mutadid=Мутадид, Mutairi=Мутейри, Mutawa=Мутава, Mutawakkil=Мутаваккиль
  Muti'y=Мутии, Muwallad=Муваллад, Muzani=Музани, Mzabi=Мзаби, Mzali=Мзали, Nabarawi=Набарави
  Nabati=Набати, Nabbous=Наббус, Nabhan=Набхан, Nabhani=Набхани, Nabulsi=Набульси, Nabwani=Набвани
  Naccache=Наккаш, Naciri=Насири, Nadav=Надав, Naddaf=Наддаф, Nadhim=Назим, Nadir=Надир
  Nafisi=Нафиси, Nafti=Нафти, Nafusi=Нафуси, Nafzawi=Нафзави, Naghi=Наги, Nagi=Наги, Nahdi=Нахди
  Nahhas=Наххас, Nahwi=Нахви, Nahyan=Нахайян, Naib=Наиб, Naihoum=Найхум, Naimi=Нуайми, Naja=Наджа
  Najafi=Наджафи, Najdi=Наджди, Najei=Наджеи, Najim=Наджим, Najjar=Наджар, Najrani=Наджрани
  Nakhai=Нахаи, Nakhli=Нахли, Naoum=Наум, Naqbi=Накби, Naqib=Накиб, Nasafi=Насафи
  Nashashibi=Нашашиби, Nashiri=Нашири, Nashnush=Нашнуш, Nasibi=Насиби, Nasiri=Насири
  Nassar=Нассар, Nataf=Натаф, Nathanson=Натансон, Navon=Навон, Nawaji=Наваджи, Nayed=Наид
  Nayem=Наим, Nazih=Назих, Ndao=Ндао, Neffati=Неффати, Nefzi=Нефзи, Nehme=Нехме, Nekkache=Наккаш
  Nesf=Несф, Neyadi=Неяди, Neyshabouri=Нейшабури, Nida=Нида, Nili=Нили, Nimah=Нима
  Nimeiry=Нимейри, Nisa=Ниса, Nisaburi=Нисабури, Nishapuri=Нишапури, Nizwani=Низвани, Njeim=Нджейм
  Noaimi=Нуайми, Nonoo=Нону, Nuaimi=Нуайми, Nuaymi=Нуайми, Numayri=Нумайри, Nun=Нун
  Nuqrashi=Нукраши, Nuwayri=Нувайри, nwyhḍ=Нувайхид, Obaidi=Обейди, Obaidly=Обейдли
  Obeidat=Обейдат, Obeidi=Обейди, Ofiesh=Офиш, Ojjeh=Одже, Okasha=Окаша, Okby=Окби, Omair=Омейр
  Omari=Омари, Orabi=Ораби, Orosdi=Оросди, Osaimi=Осейми, Otaiba=Отейба, Otaibi=Отейби
  Ouadah=Вадда, Ouahabi=Вахаби, Ouahioune=Вахиун, Ouaknine=Вакнин, Ouali=Вали, Ouazzani=Ваззани
  Oueslati=Веслати, Oufkir=Уфкир, Ouskounti=Ускунти, Oussedik=Уседик, Outum=Утум, Owais=Увейс
  Owaisi=Увейси, Özdemir=Оздемир, Panayiotou=Панайоту, Périchon=Перишон, Polat=Полат
  Pollonera=Поллонера, Qabbani=Каббани, Qabisi=Кабиси, Qaddal=Каддаль, Qaddumi=Каддуми, Qadhi=Кади
  Qadiri=Кадири, Qafsi=Кафси, Qahtan=Кахтан, Qahtani=Кахтани, Qaim=Каим, Qaisi=Кайси
  Qalanisi=Каланиси, Qali=Кали, Qallaf=Каллаф, Qalqashandi=Калькашанди, Qalqīlī=Калькили
  Qalyubi=Кальюби, Qarafi=Карафи, Qardaei=Кардаи, Qari=Кари, Qarmati=Кармати, Qarni=Карни
  Qasabi=Касаби, Qasem=Касем, Qasimi=Касими, Qasri=Касри, Qassas=Касас, Qassimi=Касими
  Qastallani=Касталлани, Qatifi=Катифи, Qato=Като, Qattan=Каттан, Qayrawani=Кайравани
  Qaysarani=Кайсарани, Qaysi=Кайси, Qazvini=Казвини, Qazwini=Казвини, Qifti=Кифти, Qirati=Кирати
  Qubaisi=Кубейси, Qubaty=Кубати, Qudah=Кудаа, Quduri=Кудури, Qudwa=Кудва, Qumindan=Куминдан
  Qummi=Кумми, Qunaba=Кунаба, Qunawi=Кунави, Qundusi=Кундуси, Qurashi=Курейши, Qureshi=Курейши
  Qurtubi=Куртуби, Qusantini=Кусантини, Qushashi=Кушаши, Qushayri=Кушайри, Qusi=Куси
  Quwatli=Куатли, Quwayri=Кувейри, Raad=Раад, Rabai=Рабаи, Rabii=Рабии, Racim=Расим, Rafii=Рафии
  Ragab=Рагаб, Rahal=Раххаль, Rahbani=Рахбани, Rahbi=Рахби, Rahmani=Рахмани, Rahmoune=Рахмун
  Rahnama=Рахнама, Raif=Раиф, Raisi=Раиси, Rajhi=Раджхи, Ramadhan=Рамадан, Ramli=Рамли
  Rannat=Раннат, Raqqi=Ракки, Rasbi=Расби, Rashaid=Рашаид, Rasheed=Рашид, Rasheedi=Рашиди
  Rashidi=Рашиди, Rasmuki=Расмуки, Rassa=Рассаа, Rassam=Рассам, Rasuli=Расули, Rawabdeh=Равабде
  Rawaf=Раваф, Rawahi=Равахи, Rawandi=Раванди, Rawashdeh=Равашде, Rawi=Рави, Raymi=Райми
  Rayyis=Раис, Rebai=Ребаи, Regragui=Реграги, Remadni=Ремадни, Remaoun=Ремаун, Riahi=Рияхи
  Ricoux=Рику, Rifai=Рифаи, Rihani=Рейхани, Rimawi=Римави, Rivlin=Ривлин, Riyahi=Рияхи
  Riyami=Риями, Rizgalla=Ризгалла, Rizk=Ризк, Rohold=Рохолд, Romaihi=Румайхи, Romdhane=Ромдан
  Rouabah=Руаба, Roudhan=Рудан, Rousan=Русан, Rowaiei=Рувайи, Rsmouki=Рсмуки, Ruayni=Руайни
  Rubaie=Рубаи, Rubaye=Рубаи, Rudani=Рудани, Rugibani=Ругибани, Ruhuni=Рухуни, Rumaithi=Румайси
  Rumayyan=Румайян, Rumeau=Рюмо, Rumhy=Румхи, Rumi=Руми, Rundi=Рунди, Rushaidi=Рушейди
  Rustaqi=Рустаки, Ruwaili=Рувейли, Ruyani=Руяни, Sa'doun=Саадун, Saab=Сааб, Saadawi=Саадави
  Saade=Сааде, Saadeh=Сааде, Saadi=Саади, Saadun=Саадун, Sabbagh=Саббаг, Sabbah=Саббах
  Sabban=Саббан, Saber=Сабир, Sabi=Саби, Sabra=Сабра, Sabry=Сабри, Sabt=Сабт, Sabti=Сабти
  Sabuni=Сабуни, Sabzevari=Сабзевари, Sada=Сада, Sadat=Садат, Sadeq=Садек, Sader=Садер, Sadi=Саади
  Sadiki=Садики, Sadiqi=Садики, Sadusi=Садуси, Saedi=Саиди, Safadi=Сафади, Safarini=Сафарини
  Safavi=Сафави, Saffar=Саффар, Saffuri=Саффури, Safti=Сафти, Safwat=Сафват, Saghani=Сагани
  Sahli=Сахли, Sahlieh=Сахлие, Sahmi=Сахми, Sahnoune=Сахнун, Sahraoui=Сахрави, Saidam=Сайдам
  Saidi=Саиди, Saig=Саиг, Sakakini=Сакакини, Sakhawi=Сахави, Sakka=Сакка, Sakuni=Сакуни
  Salame=Саламе, Salameh=Саламе, Saleeby=Салиби, Salhi=Салхи, Saliba=Салиба, Salihi=Салихи
  Salihiya=Салихия, Salimi=Салими, Sallabi=Саллаби, Salloum=Саллум, Samaha=Самаха
  Samaheeji=Самахиджи, Samaili=Самаили, Samama=Самама, Samani=Самани, Samara=Самара
  Samarqandi=Самарканди, Samarrai=Самарраи, Samawi=Самави, Samhudi=Самхуди, Samman=Самман
  Sana=Санаа, Sanani=Санаани, Sandubi=Сандуби, Sanhaji=Санхаджи, Sanhuri=Санхури, Sanini=Санини
  Sanusi=Сануси, Saqqaf=Саккаф, Sarakhsi=Сарахси, Sarkis=Саркис, Sarmi=Сарми, Sarori=Сарори
  Sarraf=Сарраф, Sarraj=Саррадж, Sarsari=Сарсари, Sasbo=Сасбо, Sasson=Сассон, Saumagne=Сомань
  Sawafta=Савафта, Sawalha=Савальха, Sawaya=Савая, Sayani=Саяни, Sayegh=Сайег, Sayigh=Сайиг
  Saymari=Саймари, Sayrafi=Сайрафи, Sbai=Сбаи, Sbihi=Сбихи, Scalesi=Скалези, Schauffler=Шауффлер
  Scher=Шер, Schinazi=Скинази, Sebti=Себти, Sebzali=Себзали, Sedira=Седира, Sefrioui=Сефриви
  Serdaroğlu=Сердароглу, Seriati=Сериати, Sfaqusi=Сфакуси, Sfar=Сфар, Sfeir=Сфейр, Sfindja=Сфинджа
  Sghaier=Сгайер, Shaabi=Шааби, Shaalan=Шаалан, Shaath=Шаас, Shabbi=Шабби, Shabrawi=Шабрави
  Shadhili=Шазили, Shafii=Шафии, Shafique=Шафик, Shaghuri=Шагури, Shah=Шах, Shahari=Шахари
  Shaheen=Шахин, Shahid=Шахид, Shahin=Шахин, Shahla=Шахла, Shahrani=Шахрани, Shahrazuri=Шахразури
  Shahrestani=Шахрестани, Shaibani=Шайбани, Shaio=Шайо, Shajari=Шаджари, Shakhs=Шахс, Shakur=Шакур
  Shalabi=Шалаби, Shalgham=Шалгам, Shalmani=Шалмани, Shamani=Шамани, Shambih=Шамбих, Shami=Шами
  Shamlan=Шамлан, Shammakhi=Шаммахи, Shammam=Шаммам, Shammari=Шаммари, Shammeri=Шаммери
  Shamrani=Шамрани, Shamsi=Шамси, Shanfari=Шанфари, Shanqiti=Шанкити, Shaqrā=Шакра, Sharafi=Шарафи
  Sharahili=Шарахили, Sharairi=Шараири, Sharji=Шарджи, Sharqawi=Шаркави, Sharqi=Шарки
  Shartouni=Шартуни, Shartuni=Шартуни, Shataranji=Шатаранджи, Shatat=Шатат, Shatibi=Шатиби
  Shatti=Шатти, Shawa=Шава, Shawaf=Шаваф, Shawi=Шави, Shawish=Шавиш, Shawkani=Шаукани
  Shawkat=Шаукат, Shawky=Шауки, Shawqi=Шауки, Shaya=Шая, Shaybani=Шайбани, Shaybi=Шейби
  Shboul=Шбуль, Shehab=Шехаб, Shehabi=Шехаби, Shehada=Шехада, Shehadeh=Шехаде, Shehata=Шехата
  Shehhi=Шеххи, Shehri=Шехри, Shennib=Шенниб, Sherooqi=Шеруки, Shibani=Шибани, Shidyaq=Шидьяк
  Shihabi=Шихаби, Shihhi=Шиххи, Shilli=Шилли, Shinnawi=Шиннави, Shirazi=Ширази, Shirbini=Ширбини
  Shiyyab=Шийяб, Shmeh=Шмех, Shoman=Шоман, Shubayb=Шубайб, Shubayli=Шубайли, Shubeilat=Шубейлат
  Shuqayr=Шукайр, Shurayqi=Шурайки, Shuwayki=Шувайки, Siala=Сияла, Sibai=Сибаи, Sidawi=Сидави
  Siddig=Сиддик, Sidqi=Сидки, Sifaw=Сифау, Sijilmasi=Сиджилмаси, Sijistani=Сиджистани
  Sijzi=Сиджзи, Simaika=Симайка, Sinaceur=Сенасер, Sinadino=Синадино, Sinani=Синани, Sindi=Синди
  Sinjari=Синджари, Siqilli=Сикилли, Sirafi=Сирафи, Sitri=Ситри, Siyabi=Сияби, Skalli=Скалли
  Skirej=Скиредж, Slama=Слама, Slaoui=Слави, Slawi=Слави, Sleiman=Слейман, Slimani=Слимани
  Smadi=Смади, Snoussi=Снуси, Sobhi=Собхи, Soğukoğlu=Согукоглу, Solh=Сольх, Sonnino=Соннино
  Soua=Суа, Soubra=Субра, Soudani=Судани, Souissi=Суиси, Speich=Шпайх, Suarès=Суарес, Subaie=Субаи
  Subaihi=Субейхи, Subaiy=Субаи, Subki=Субки, Sud=Сууд, Sudairi=Судейри, Sudani=Судани, Sufi=Суфи
  Sufyani=Суфьяни, Suhari=Сохари, Suheimat=Сухеймат, Suhrawardi=Сухраварди, Sukhtian=Сухтиян
  Sulaim=Сулейм, Sulaiti=Сулейти, Sulami=Сулами, Sulayhi=Сулейхи, Suli=Сули, Suliman=Сулейман
  Sunbul=Сунбуль, Suri=Сури, Suroor=Сурур, Sursock=Сурсок, Susi=Суси, Suwaidi=Сувейди
  Suwailem=Сувейлим, Suwaydi=Сувайди, Suyuti=Суюти, Swar=Свар, Swehli=Суэйхли, Sweid=Свейд
  Taan=Таан, Tabarani=Табарани, Tabari=Табари, Tabatabaei=Табатабаи, Tabatabai=Табатабаи
  Tabet=Табет, Tabrizi=Табризи, Tadallisi=Тадаллиси, Tadifi=Тадифи, Tadmuri=Тадмури, Tafesh=Тафеш
  Taghlibi=Таглиби, Tahawi=Тахави, Tahiri=Тахири, Tahirti=Тахирти, Tahseen=Тахсин, Tai=Таи
  Taifi=Таифи, Taizzi=Таиззи, Tajir=Таджир, Tajouri-Shradi=Таджури-Шради, Takbali=Такбали
  Takla=Такла, Tal=Таль, Talamali=Таламали, Talay=Талай, Talbi=Тальби, Taleb=Талеб
  Taleghani=Талегани, Talhouni=Талхуни, Tamanarti=Таманарти, Tamari=Тамари, Tamartashi=Тимурташи
  Tamgruti=Тамгрути, Tamimi=Тамими, Tanasi=Танаси, Tanji=Танджи, Tannous=Таннус, Tanukhi=Танухи
  Tappouni=Таппуни, Tarabulusi=Тараблуси, Tarawneh=Тараване, Tarhouni=Тархуни, Tarnane=Тарнан
  Tarsusi=Тарсуси, Tarzi=Тарзи, Tashko=Ташко, Tawati=Тавати, Tawwam=Таввам, Tayalisi=Таялиси
  Tayer=Тайер, Taymi=Тайми, Tazerout=Тазерут, Tazi=Тази, Tbessi=Тбеси, Tebib=Тебиб
  Tehrani=Техрани, Terbil=Тербиль, Thaalbi=Саальби, Thaalibi=Саалиби, Thalabi=Саалаби
  Thalith=Салис, Thamali=Самали, Thamini=Самини, Thaqafi=Сакафи, Thawabteh=Савабте, Thawadi=Савади
  Thunayan=Сунаян, Tibnini=Тибнини, Tietjen=Титьен, Tifashi=Тифаши, Tijani=Тиджани
  Tikriti=Тикрити, Tilimsani=Тлемсани, Tillisi=Тиллиси, Tinnisi=Тинниси, Titwani=Титвани
  Tlass=Тласс, Tlatli=Тлатли, Tlili=Тлили, Tobi=Тоби, Torshizi=Торшизи, Toson=Тусон, Totah=Тота
  Touati=Туати, Toubal=Тубаль, Toukan=Тукан, Toumi=Туми, Tounsi=Тунси, Touzani=Тузани
  Trabelsi=Трабельси, Trad=Трад, Treki=Треки, Triki=Трики, Tubni=Тубни, Tuğsavul=Тугсавул
  Tujibi=Туджиби, Tukan=Тукан, Tumi=Туми, Tunbul=Тунбуль, Tunisi=Туниси, Turabi=Тураби
  Turayhi=Турайхи, Turjman=Турджман, Turk=Турк, Turkumani=Туркмани, Tusi=Туси, Tuwaijri=Тувайджри
  Twal=Твал, Ubbi=Убби, Udfuwi=Удфуви, Uhry=Ухри, Ujhuri=Уджхури, Ukbari=Укбари, Ulama=Улама
  Ulunay=Улунай, Umani=Умани, Umari=Умари, Umawi=Умави, Ungaretti=Унгаретти, Unsi=Унси
  Uqayli=Укайли, Uqbani=Укбани, Uraibi=Урайби, Urayyid=Урайид, Ürgüplü=Ургюплю, Urmavi=Урмави
  Urmawi=Урмави, Ushari=Ушари, Ushmuni=Ушмуни, Ushnandani=Ушнандани, Usta=Уста, Ustuwani=Устувани
  Utaybi=Утайби, Uthaymin=Усаймин, Uthmani=Усмани, Uyuni=Уюни, Vernoni=Вернони, Wadi=Вади
  Wafai=Вафаи, Waghlisi=Ваглиси, Wahaibi=Вахейби, Wahba=Вахба, Wahbah=Вахба, Wahbi=Вахби
  Wahby=Вахби, Wahrani=Вахрани, Wakim=Ваким, Wali=Вали, Wannan=Ваннан, Wansharisi=Ваншариси
  Warghi=Варги, Warglani=Варглани, Warraq=Варрак, Wartatani=Вартатани, Warthilani=Варсилани
  Wartmann=Вартман, Waryaghli=Варьягли, Wasii=Васии, Wasiti=Васити, Wattasi=Ваттаси, Wazir=Вазир
  Weissfisch=Вайсфиш, Werfalli=Верфалли, Wildenbruch=Вильденбрух, Wissa=Висса, Wuhayshi=Вухайши
  Yafaee=Яфии, Yafei=Яфии, Yafi=Яфи, Yafii=Яфии, Yahiaoui=Яхьяви, Yahri=Яхри, Yahyouh=Яхьюх
  Yak=Як, Yaman=Яман, Yamani=Ямани, Yami=Ями, Yaqoubi=Якуби, Yarimi=Ярими, Yarubi=Яруби
  Yaseen=Ясин, Yasiri=Ясири, Yassi=Яси, Yazar=Язар, Yazdi=Йезди, Yazeedi=Язиди, Yazidi=Язиди
  Yaziji=Язиджи, Yedid=Едид, Yelin=Елин, Yellin=Еллин, Yemeni=Йемени, Yücesoy=Юджесой
  Yunini=Юнини, Zaabi=Зааби, Zabarah=Забара, Zabidi=Забиди, Zaghloul=Заглуль, Zaghouani=Загвани
  Zaglam=Заглам, Zaguri=Загури, Zahawi=Захави, Zahāwī=Захави, Zahiri=Захири, Zahrani=Захрани
  Zahrawi=Захрави, Zahri=Захри, Zaidi=Зейди, Zainal=Зейнал, Zaiter=Зайтер, Zakkur=Заккур
  Zamzami=Замзами, Zanati=Занати, Zangar=Зангар, Zanjani=Занджани, Zaouche=Зауш, Zaqout=Закут
  Zaqqaq=Заккак, Zarhuni=Зархуни, Zarkashi=Заркаши, Zarnuji=Зарнуджи, Zarouni=Заруни
  Zarrouk=Заррук, Zawawi=Завави, Zayani=Заяни, Zayat=Зайят, Zaydani=Зейдани, Zayid=Заид
  Zaylai=Зайлаи, Zaynabi=Зейнаби, Zayyani=Зайяни, Zeenoubah=Зенуба, Zeidan=Зейдан, Zenagui=Зенаги
  Zenkawi=Зенкави, Zerhouni=Зерхуни, Zerouali=Зеруали, Zeyoudi=Зеюди, Ziane=Зиан, Ziani=Зиани
  Zidane=Зидан, Zikri=Зикри, Zindani=Зиндани, Zitouni=Зитуни, Ziwar=Зивар, Zmerli=Змерли
  Zniber=Знибер, Zogbé=Зогбе, Zouari=Зуари, Zoubi=Зуби, Zreik=Зрейк, Zuaiter=Зуайтер
  Zubaidi=Зубейди, Zubairi=Зубейри, Zubayri=Зубейри, Zuhayri=Зухайри, Zuhdī=Зухди, Zuhri=Зухри
  Zulfikar=Зульфикар, Zurayqi=Зурайки, Zureikat=Зурейкат, Zurqani=Зуркани, Zwawi=Завави
`);
