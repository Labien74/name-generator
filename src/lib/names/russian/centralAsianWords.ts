import { dictionary } from "./compose";

/**
 * Средняя Азия: шесть новых стран, СССР, степь и средневековый Мавераннахр.
 *
 * Родное русское написание: «Нурсултан», «Гульнара», «Рахмонов». Женская форма фамилии
 * собирается из мужской. Русские имена этих стран ищутся в русском словаре, а арабские и
 * персидские имена Мавераннахра — в арабском и персидском.
 *
 * Слова записаны без артикля и женского рода, их добавляют правила в `oriental.ts`.
 */
export const given = dictionary(`
  Aaly=Аалы, Abay=Абай, Abd=Абд, Abdimanap=Абдиманап, Abdrakhman=Абдрахман, Abdugaffor=Абдугаффор
  Abduhalim=Абдухалим, Abdukarim=Абдукарим, Abdul=Абдул, Abdulaziz=Абдулазиз
  Abdulhakim=Абдулхаким, Abdulhay=Абдулхай, Abdulla=Абдулла, Abdullah=Абдулла, Abdullo=Абдулло
  Abdulmumin=Абдулмумин, Abdumalik=Абдумалик, Abdurahim=Абдурахим, Abdurahmon=Абдурахмон
  Abdurakhim=Абдурахим, Abdurashid=Абдурашид, Abdurauf=Абдурауф, Abdusalom=Абдусалом
  Abdusamad=Абдусамад, Abdussalom=Абдуссалом, Abduval=Абдували, Abdykadyr=Абдыкадыр
  Abraham=Авраам, Abubakir=Абубакир, Abubakr=Абубакр, Abyl=Абыл, Abylai=Абылай, Abzal=Абзал
  Adema=Адема, Adhamjon=Адхамджон, Adil=Адиль, Adilkhan=Адильхан, Adis=Адис, Afzal=Афзал
  Agageldi=Агагельды, Ahmad=Ахмад, Ahmadjon=Ахмаджон, Ahmed=Ахмед, Ahmet=Ахмет, Aibas=Айбас
  Aibek=Айбек, Aida=Аида, Aidabol=Айдабол, Aidai=Айдай, Aidana=Айдана, Aidar=Айдар, Aidos=Айдос
  Aidyn=Айдын, Aiganym=Айганым, Aiganysh=Айганыш, Aigerim=Айгерим, Aigul=Айгуль, Aiman=Айман
  Aina=Айна, Ainur=Айнур, Ainura=Айнура, Aipasha=Айпаша, Aiperi=Айпери, Aischa=Айша, Aisha=Айша
  Aisultan=Айсултан, Aisuluu=Айсулуу, Aiteke=Айтеке, Aizhan=Айжан, Ajjal=Аджал, Ajmal=Аджмал
  Ajnur=Айнур, Akai=Акай, Akbar=Акбар, Akbayan=Акбаян, Akhmad=Ахмад, Akhmatbek=Ахматбек
  Akhmetzhan=Ахметжан, Akhtam=Ахтам, Akim=Аким, Akja=Акджа, Akjemal=Акджемал, Akmal=Акмал
  Akmyrat=Акмырат, Aknur=Акнур, Akpan=Акпан, Akram=Акрам, Akrom=Акром, Aksoltan=Аксолтан
  Aktailak=Актайлак, Aktamberdi=Актамберди, Aktan=Актан, Ala=Ала, Alana=Алана, Albert=Альберт
  Aldiyar=Алдияр, Alexander=Александр, Alexandr=Александр, Alfina=Альфина, Alghu=Алгу, Ali=Али
  Aliaksiej=Алексей, Alibek=Алибек, Alik=Алик, Alikhan=Алихан, Alim=Алим, Alimbek=Алимбек
  Alimchan=Алимхан, Alinur=Алинур, Alisher=Алишер, Alixon=Алихон, Aliya=Алия, Almas=Алмас
  Almat=Алмат, Almaz=Алмаз, Almazbek=Алмазбек, Almen=Алмен, Almir=Альмир, Alp=Алп, Altan=Алтан
  Altun=Алтун, Altyn=Алтын, Altynai=Алтынай, Altynbek=Алтынбек, Amalia=Амалия, Aman=Аман
  Amanbek=Аманбек, Amandurdy=Амандурды, Amangeldy=Амангельды, Amangozel=Амангозель
  Amangul=Амангуль, Amanmyrat=Аманмырат, Amantur=Амантур, Amin=Амин, Amina=Амина, Amir=Амир
  Amira=Амира, Amon=Амон, Amrullo=Амрулло, Anara=Анара, Anatol=Анатоль, Andrej=Андрей, Anel=Анель
  Angelina=Ангелина, Angelique=Анжелика, Annabibi=Аннабиби, Annageldi=Аннагельды, Annagul=Аннагуль
  Annaguly=Аннагулы, Annasoltan=Аннасолтан, Anora=Анора, Anouar=Ануар, Anuar=Ануар, Anvar=Анвар
  Anwar=Анвар, Aqmaral=Акмарал, Arab=Араб, Aralbai=Аралбай, Ardaq=Ардак, Arman=Арман, Arna=Арна
  Arsalan=Арсалан, Arslan=Арслан, Arslanbek=Арсланбек, Arslanmyrat=Арсланмырат
  Arstanbek=Арстанбек, Artyk=Артык, Aruuke=Арууке, Aruuzat=Аруузат, Aruzhan=Аружан
  Arystanbai=Арыстанбай, Asad=Асад, Asadkhuja=Асадхуджа, Asadullo=Асадулло, Asalbegim=Асальбегим
  Asan=Асан, Asanbek=Асанбек, Asankul=Асанкул, Asemgul=Асемгуль, Aset=Асет, Äset=Асет, Ashat=Асхат
  Asila=Асила, Asilim=Асылым, Asiya=Асия, Askar=Аскар, Askarali=Аскарали, Askarbek=Аскарбек
  Askhat=Асхат, Aslan=Аслан, Aslanbek=Асланбек, Asliddin=Аслиддин, Asma=Асма, Asqar=Аскар
  Asqarbek=Аскарбек, Asror=Асрор, Assan=Асан, Assel=Асель, Asylbek=Асылбек, Ata=Ата
  Atajan=Атаджан, Atamyrat=Атамырат, Atika=Атика, Ato=Ато, Avanek=Аванек, Avaz=Аваз, Awwal=Аввал
  Ayala=Аяла, Ayan=Аян, Ayazhan=Аяжан, Aygozel=Айгозель, Aygul=Айгуль, Aygyl=Айгыл, Ayim=Айым
  Ayjahan=Айджахан, Aylin=Айлин, Ayna=Айна, Aynabat=Айнабат, Aynagozel=Айнагозель
  Aynagul=Айнагуль, Aynur=Айнур, Aynura=Айнура, Ayşa=Айша, Aysalkyn=Айсалкын, Aysoltan=Айсолтан
  Aysulu=Айсулу, Ayub=Аюб, Ayzada=Айзада, Ayzere=Айзере, Azadeh=Азаде, Azam=Азам, Azamat=Азамат
  Azat=Азат, Azhar=Ажар, Azim=Азим, Azimbek=Азимбек, Aziz=Азиз, Aziza=Азиза, Azizbek=Азизбек
  Azkajwar=Азкаджвар, Babur=Бабур, Badi=Бади, Bagdat=Багдат, Baglan=Баглан, Bagtyyar=Бахтияр
  Bahargul=Бахаргуль, Bahodir=Баходир, Bahor=Бахор, Bahr=Бахр, Bahram=Бахрам, Baiansuluu=Баянсулуу
  Baigara=Байгара, Baigel=Байгель, Baigozy=Байгозы, Baikara=Байкара, Baizak=Байзак
  Bakhodir=Баходир, Bakhrom=Бахром, Bakhtiar=Бахтияр, Bakhtiyar=Бахтияр, Bakhtiyor=Бахтиёр
  Bakhyt=Бахыт, Bakhytzhan=Бахытжан, Baktybai=Бактыбай, Baktybek=Бактыбек, Baktygul=Бактыгуль
  Bakyt=Бакыт, Balbai=Балбай, Baldirgan=Балдырган, Balgozha=Балгожа, Balim=Балим, Balnur=Балнур
  Balpyk=Балпык, Banu=Бану, Baqyt=Бакыт, Baqytjan=Бакытжан, Barak=Барак, Barlybai=Барлыбай
  Barmak=Бармак, Barno=Барно, Barpy=Барпы, Basybai=Басыбай, Batyr=Батыр, Batyrbek=Батырбек
  Batyrkhan=Батырхан, Baubek=Баубек, Bauyrjan=Бауыржан, Baxtiyor=Бахтиёр, Bayan=Баян
  Bayken=Байкен, Baymyrat=Баймырат, Bayram=Байрам, Baysonqor=Байсонкур, Baytik=Байтик
  Bazarbek=Базарбек, Beg=Бек, Bega=Бега, Begench=Бегенч, Begenchmyrat=Бегенчмырат, Begimay=Бегимай
  Begli=Бегли, Begtuzun=Бегтузун, Behrouz=Бехруз, Beisenbai=Бейсенбай, bek=Бек, Bek=Бек
  Bekbolot=Бекболот, Beket=Бекет, Bekhzod=Бехзод, Beksultan=Бексултан, Bektas=Бекташ
  Bektur=Бектур, Bekzat=Бекзат, Bekzod=Бекзод, Berdi=Берды, Berdibek=Бердибек
  Berdimyrat=Бердымырат, Berik=Берик, Bermet=Бермет, Bibigul=Бибигуль, Biboldy=Биболды
  Biktimer=Биктимер, Bilal=Билал, Bilge=Бильге, Bobojon=Бободжон, Bobur=Бобур, Bogenbai=Богенбай
  Bolat=Болат, Bolot=Болот, Bolotbek=Болотбек, Boltirik=Болтирик, Boobek=Бообек, Boranbai=Боранбай
  Bori=Бури, Boribai=Борибай, Botir=Ботир, Bujugha=Буджуга, Bukhar=Бухар, Bulanbai=Буланбай
  Bulat=Булат, Bulgak=Булгак, Burayda=Бурайда, Burhoniddin=Бурхониддин, Burkirek=Буркирек
  Burul=Бурул, Buruljan=Бурулжан, Burunduk=Бурундук, Buzau=Бузау, Buzurgmehr=Бузургмехр
  Cansel=Джансель, Chapay=Чапай, Chary=Чары, Charymyrat=Чарымырат, Chasan=Хасан, Chin=Чин
  Chinar=Чинар, Chingiz=Чингиз, Cholpon=Чолпон, Cholponbek=Чолпонбек, Chorshanbe=Чоршанбе
  Chulpan=Чулпан, Chupan=Чупан, Claude=Клод, Daler=Далер, Damesh=Дамеш, Damir=Дамир, Dana=Дана
  Dangatar=Дангатар, Daniar=Данияр, Daniel=Даниэль, Danil=Данил, Daniyal=Данияль, Daniyar=Данияр
  Danyal=Данияль, Dariga=Дарига, Dariia=Дария, Dastan=Дастан, Dat=Дат, Daulet=Даулет
  Dauren=Даурен, Davit=Давит, Davlat=Давлат, Davlatbek=Давлатбек, Davlatmand=Давлатманд
  Davlyat=Давлят, Davron=Даврон, Dawid=Давид, Dawla=Даула, Dawlat=Давлат, Dayana=Даяна
  Dayanch=Даянч, Denis=Денис, Deniz=Дениз, Derbisali=Дербисали, Dias=Диас, Didar=Дидар
  Dilbar=Дильбар, Dildora=Дильдора, Dilnoza=Дильноза, Dilorom=Дилором, Dilrabo=Дильрабо
  Dilshod=Дильшод, Dilyara=Диляра, Din=Дин, Dina=Дина, Dinara=Динара, Dinmukhamed=Динмухамед
  Dinmukhamet=Динмухамет, Divashtich=Диваштич, Diyora=Диёра, Djamila=Джамиля, Dmitriy=Дмитрий
  Domalak=Домалак, Dosai=Досай, Dosmukhambet=Досмухамбет, Dost=Дост, Doszhan=Досжан
  Dowletmyrat=Довлетмырат, Dowran=Довран, Dulat=Дулат, Dunyagozel=Дуньягозель, Durbek=Дурбек
  Durdy=Дурды, Durmish=Дурмиш, Durra=Дурра, Dursoltan=Дурсолтан, Dustmurod=Дустмурод, Duwa=Дува
  Dzanat=Джанат, Dzhokhar=Джохар, Ebu=Эбу, Edem=Эдем, Edigu=Едигей, Edil=Едил, Elbek=Эльбек
  Eldar=Эльдар, Eldor=Эльдор, Eliezer=Элиэзер, Elijah=Элайджа, Eljigidey=Эльджигидей
  Ellina=Эллина, Elmar=Эльмар, Elmir=Эльмир, Elmira=Эльмира, Elnur=Эльнур, Elnura=Эльнура
  Elubai=Елубай, Elvira=Эльвира, Emilbek=Эмильбек, Emir=Эмир, Emomali=Эмомали, Enejan=Энеджан
  Enver=Энвер, Erbolat=Ерболат, Erden=Ерден, Ergash=Эргаш, Erke=Ерке, Erkebulan=Еркебулан
  Erken=Еркен, Erkin=Эркин, Erlan=Ерлан, Ermek=Ермек, Erulan=Ерулан, Esan=Эсен, Esdäulet=Есдаулет
  Esen=Есен, Esenaman=Есенаман, Eset=Есет, Esim=Есим, Eugen=Ойген, Faiq=Фаик, Faiziddin=Файзиддин
  Fakhr=Фахр, Fakhriddin=Фахриддин, Farahnoz=Фарахноз, Farangis=Фарангис, Farhad=Фархад
  Farhat=Фархат, Farhod=Фарход, Farid=Фарид, Farida=Фарида, Fariza=Фариза, Farkhod=Фарход
  Farogat=Фарогат, Farrukh=Фаррух, Faruk=Фарук, Farzona=Фарзона, Fasih=Фасих, Fathulla=Фатхулла
  Fatima=Фатима, Fátima=Фатима, Fatkhullo=Фатхулло, Fayoziddin=Файозиддин, Fayzulla=Файзулла
  Fereydun=Ферейдун, Feruz=Феруз, Firuz=Фируз, Firuza=Фируза, Fliura=Флюра, Fozil=Фозил, Fuat=Фуат
  Gabdulla=Габдулла, Gabit=Габит, Gafur=Гафур, Galiaskar=Галиаскар, Galiya=Галия, Galym=Галым
  Galymbek=Галымбек, Galymjan=Галымжан, Gani=Гани, Ganj=Гандж, Garifa=Гарифа, Gauhar=Гаухар
  Gavhar=Гавхар, Gawhar=Гаухар, Gazala=Газала, Gaziza=Газиза, Georgi=Георги, Ghafur=Гафур
  Ghalym=Галым, Ghiyas=Гияс, Govher=Говхер, Gozel=Гозель, Gulalek=Гулялек, Gulandom=Гуландом
  Gulayim=Гулайим, Gulbadam=Гульбадам, Gulbadan=Гульбадан, Gulbarshyn=Гульбаршын
  Gulchehra=Гульчехра, Gulchihra=Гульчехра, Guli=Гули, Gulistan=Гулистан, Guljamal=Гульжамал
  Guljigit=Гулжигит, Guljihan=Гульджихан, Gulmira=Гульмира, Gulnabat=Гульнабат, Gulnar=Гульнар
  Gulnara=Гульнара, Gulnaz=Гульназ, Gulnora=Гульнора, Gulnur=Гульнур, Gulom=Гулом, Gulrukh=Гульрух
  Gulsanam=Гульсанам, Gulsara=Гульсара, Gulshan=Гульшан, Gulshat=Гульшат, Gulshen=Гульшен
  Gulshirin=Гульширин, Gulyam=Гулям, Gulzada=Гульзада, Gulzhan=Гульжан, Gulzura=Гульзура
  Guncha=Гунча, Gurbanbibi=Гурбанбиби, Gurbangeldi=Гурбангельды, Gurbanguly=Гурбангулы
  Gurbannazar=Гурбанназар, Guwanch=Гуванч, Habash=Хабаш, Habib=Хабиб, Habibullah=Хабибулла
  Hadicha=Хадича, Hafiz=Хафиз, Hafsa=Хафса, Hajar=Хаджар, Hajim=Хаджим, Hakim=Хаким, Halima=Халима
  Hamid=Хамид, Hamida=Хамида, Hamiduddin=Хамидуддин, Hamza=Хамза, Hanna=Ханна, Hasan=Хасан
  Hasen=Хасен, Haylan=Хайлан, Hikmat=Хикмат, Hind=Хинд, Hiwi=Хиви, Hofiz=Хофиз
  Hojamyrat=Ходжамырат, Hoji=Ходжи, Hurra=Хурра, Husan=Хусан, Husen=Хусен, Huseyin=Хусейн
  Hussein=Хусейн, Hydyr=Хыдыр, Ibrahim=Ибрахим, Ibrohim=Иброхим, Idris=Идрис, Ikramzhan=Икрамжан
  Ikrom=Икром, Il=Иль, Ilbars=Ильбарс, Ildar=Ильдар, Ilham=Ильхам, Ilhan=Ильхан, Ilia=Илья
  Ilias=Ильяс, Ilkhan=Ильхан, Ilmi=Ильми, Ilyas=Ильяс, Ilyos=Ильёс, Imad=Имад, Iman=Иман
  Inalchuq=Иналчук, Indira=Индира, Irina=Ирина, Isa=Иса, Isam=Исам, Isatay=Исатай
  Isfandiyar=Исфандияр, Iskandar=Искандар, Iskander=Искандер, Islam=Ислам, Ismail=Исмаил
  Ismatulloh=Исматулло, Ismet=Исмет, Ismoil=Исмоил, Iuri=Юрий, Izzat=Иззат, Jafar=Джафар
  Jahan=Джахан, Jahangir=Джахангир, Jahm=Джахм, Jahon=Джахон, Jahongirmirza=Джахонгирмирза
  Jamal=Джамаль, Jambul=Жамбыл, Jamila=Джамиля, Jamshed=Джамшед, Jamshid=Джамшид, Jan=Ян, Jana=Яна
  Janelle=Жанель, Jani=Джани, Janibek=Джанибек, Jannat=Жаннат, Jasmina=Жасмина, Javohir=Джавохир
  Jelena=Елена, Jemal=Джемал, Jennet=Дженнет, Jeren=Джерен, Jessica=Джессика, Joel=Жоэль
  Jomart=Жомарт, Jora=Джура, Juff=Джуфф, Jumghur=Джумгур, Jurabek=Джурабек, Juwayriya=Джувайрия
  Jyldyz=Жылдыз, Jyrgalbek=Жыргалбек, Kabanbai=Кабанбай, Kadyr=Кадыр, Kadyrbek=Кадырбек
  Kadyrzhan=Кадыржан, Kaidu=Хайду, Kairat=Кайрат, Kairbek=Каирбек, Kaisar=Кайсар, Kakajan=Какаджан
  Kalyk=Калык, Kambar=Камбар, Kamil=Камиль, Kamila=Камила, Kamilla=Камилла, Kamol=Камол
  Kamola=Камола, Kamran=Камран, Kanai=Канай, Kanat=Канат, Kanatbek=Канатбек, Kanybek=Каныбек
  Kanykei=Каныкей, Kapal=Капал, Kara=Кара, Karakul=Каракул, Karasai=Карасай, Karim=Карим
  Karima=Карима, Karomatullo=Кароматулло, Kasym=Касым, Kasymaly=Касымалы, Katerina=Катерина
  Katharina=Катарина, Kayum=Каюм, Kazbek=Казбек, Kazy=Казы, Kazybek=Казыбек, Kebek=Кебек
  Keldi=Кельды, Kelimberdi=Келимберди, Kenes=Кенес, Kenesbay=Кенесбай, Kengirbai=Кенгирбай
  Kerim=Керим, Khabiba=Хабиба, Khabibullo=Хабибулло, Khadija=Хадиджа, Khaitmurat=Хаитмурат
  Khanzada=Ханзада, Khasan=Хасан, Khasram=Хасрам, Khawla=Хаула, Khaydhar=Хайзар
  Khidhrawayh=Хизравейх, Khojanazar=Ходжаназар, Khosiyat=Хосият, Khudoidod=Худойдод
  Khurshed=Хуршед, Khurshid=Хуршид, Khuseyn=Хусейн, Khusrau=Хосров, Khutu=Хуту, Kilich=Кылыч
  Klara=Клара, Kokkoz=Коккоз, Kolbai=Колбай, Komiljon=Комилджон, Komronshoh=Комроншох
  Konchek=Кончек, Koshek=Кошек, Kozheke=Кожеке, Kuanysh=Куаныш, Kubanychbek=Кубанычбек
  Kuchlug=Кучлук, Kulash=Кулаш, Kurban=Курбан, Kurbonali=Курбонали, Kurmanjan=Курманжан
  Kuttybai=Куттыбай, Kuttygai=Куттыгай, Kuttymbet=Куттымбет, Kyrbas=Кырбас, Lachyn=Лачын
  Laila=Лайла, Latif=Латиф, Latofat=Латофат, Layla=Лейла, Laylo=Лайло, Laziz=Лазиз, Lazzat=Лаззат
  Leila=Лейла, Leyla=Лейла, Lianna=Лианна, Liya=Лия, Lola=Лола, Lubaba=Лубаба, Ludwik=Людвик
  Luisa=Луиза, Luiza=Луиза, Lunara=Лунара, Lutfi=Лютфи, Lutfiya=Лутфия, Lutfulla=Лутфулла
  Lutfullah=Лутфулла, Lutfullo=Лутфулло, Madina=Мадина, Mädïna=Мадина, Magomet=Магомет
  Maham=Махам, Mahbuba=Махбуба, Mahkam=Махкам, Mahmadsaid=Махмадсаид, Mahmoud=Махмуд
  Mahmud=Махмуд, Mahmudjon=Махмуджон, Mahmut=Махмут, Mahri=Махри, Mahrijemal=Махриджемал
  Mahsut=Махсут, Majduddin=Мадждуддин, Makhmud=Махмуд, Maksat=Максат, Maksud=Максуд, Maksut=Максут
  Malik=Малик, Malika=Малика, Malikat=Маликат, Mamadali=Мамадали, Mamadzhan=Мамаджан
  Mambet=Мамбет, Mamed=Мамед, Mamlakat=Мамлакат, Mammetveli=Мамметвели, Manap=Манап, Manas=Манас
  Manizha=Манижа, Manouchehr=Манучехр, Mansur=Мансур, Manzura=Манзура, Marajil=Мараджиль
  Maral=Марал, Marfugha=Марфуга, Mark=Марк, Markadam=Маркадам, Markhabat=Мархабат, Marlen=Марлен
  Mars=Марс, Marsel=Марсель, Martin=Мартин, Maruf=Маруф, Maryam=Марьям, Marziya=Марзия
  Masab=Масаб, Mashhur=Машхур, Masrur=Масрур, Mastona=Мастона, Masuma=Масума, Maten=Матен
  Matluba=Матлуба, Matlyuba=Матлюба, Maulen=Маулен, Mavjuda=Мавджуда, Mavlon=Мавлон
  Mavluda=Мавлуда, Maya=Майя, Mayanbai=Маянбай, Maymuna=Маймуна, Mayra=Майра, Mayram=Майрам
  Maysa=Майса, Medina=Медина, Meerim=Мээрим, Mehriban=Мехрибан, Mehrnigar=Мехрнигар, Meir=Меир
  Mekan=Мекан, Melis=Мэлис, Mels=Мэлс, Merdan=Мердан, Merjen=Мерджен, Meruert=Меруерт
  Meylis=Мейлис, Mihr=Михр, Mirak=Мирак, Mirbek=Мирбек, Mirgul=Миргуль, Mirlan=Мирлан, Mirza=Мирза
  Mirzo=Мирзо, Mohinabonu=Мохинабону, Mohira=Мохира, Moldir=Молдир, Monke=Монке, Mubarak=Мубарак
  Mubina=Мубина, Muhabbat=Мухаббат, Muhamed=Мухамед, Muhamedjan=Мухамеджан, Muhametali=Мухаметали
  Muhammad=Мухаммад, Muhammadali=Мухаммадали, Muhammadjon=Мухаммаджон, Muhammed=Мухаммед
  Muhiddin=Мухиддин, Mukhammed=Мухаммед, Mukhammedkali=Мухаммедкали, Mukhtar=Мухтар, Mulk=Мульк
  Mumin=Мумин, Mumina=Мумина, Munal=Мунал, Munavvara=Мунаввара, Munira=Мунира, Munisa=Муниса
  Muqaddas=Мукаддас, Murad=Мурад, Murager=Мурагер, Murat=Мурат, Muratbek=Муратбек
  Murodali=Муродали, Musa=Муса, Musabek=Мусабек, Mushkan=Мушкан, Muslim=Муслим, Muso=Мусо
  Mustafa=Мустафа, Musulman=Мусульман, Mutabar=Мутабар, Mutukan=Мутуган, Muwaffaq=Муваффак
  Muzaffar=Музаффар, Myktybek=Мыктыбек, Myrat=Мырат, Myratgeldi=Мыратгельды, Nabi=Наби
  Nadir=Надир, Nadira=Надира, Nadr=Надр, Nafisa=Нафиса, Nagima=Нагима, Nail=Наиль, Naim=Наим
  Naimantai=Наймантай, Narbuta=Нарбута, Nargis=Наргис, Nargiza=Наргиза, Nariman=Нариман
  Nasiba=Насиба, Nasibah=Насиба, Nasirdin=Насирдин, Nasr=Наср, Nasser=Насер, Natavan=Натаван
  Nathan=Натан, Nauryzbai=Наурызбай, Navruz=Навруз, Nawruz=Навруз, Nazar=Назар
  Nazarbegim=Назарбегим, Nazarguly=Назаргулы, Nazgul=Назгуль, Nazim=Назим, Nazir=Назир
  Nazira=Назира, Nazmina=Назмина, Nekruz=Некруз, Nemat=Немат, Nepes=Непес, Nicat=Ниджат
  Nigar=Нигар, Nigina=Нигина, Nigora=Нигора, Nilufar=Нилуфар, Nilufer=Нилуфер, Nisa=Ниса
  Niyazgul=Ниязгуль, Nizam=Низам, Nodirbek=Нодирбек, Nosir=Носир, Nosiruddin=Носируддин
  Numan=Нуман, Nur=Нур, Nurai=Нурай, Nurangez=Нурангез, Nurbek=Нурбек, Nurbergen=Нурберген
  Nurdin=Нурдин, Nurgozel=Нургозель, Nurhan=Нурхан, Nuriddin=Нуриддин, Nurila=Нурила
  Nurislam=Нурислам, Nurlan=Нурлан, Nurmuhammet=Нурмухаммет, Nurmukhamed=Нурмухамед, Nuron=Нурон
  Nurshat=Нуршат, Nursultan=Нурсултан, Nursuluu=Нурсулуу, Nurtai=Нуртай, Nurullo=Нурулло
  Nury=Нуры, Nusrat=Нусрат, Nuzup=Нузуп, Obid=Обид, Odiljon=Одилджон, Odina=Одина, Ogulay=Огулай
  Ogulgerek=Огульгерек, Oguljahan=Огульджахан, Oguljemal=Огульджемал, Ogulsapar=Огульсапар
  Ohurmahmad=Охурмахмад, Oisha=Оиша, Oktam=Уктам, Olim=Олим, Olimjon=Олимджон, Oljas=Олжас
  Omar=Омар, Omer=Омер, Omon=Омон, Omurbek=Омурбек, Oraz=Ораз, Orazbek=Оразбек
  Orazgeldi=Оразгельды, Orazgul=Оразгуль, Orazow=Оразов, Orghina=Эргэнэ, Ormon=Ормон
  Otabek=Отабек, Otkir=Уткир, Otynshy=Отыншы, Owezgeldi=Овезгельды, Ozoda=Озода, Ozodbek=Озодбек
  Parda=Парда, Parvina=Парвина, Parviz=Парвиз, Pavlo=Павло, Pir=Пир, Polat=Полат, Pulat=Пулат
  Qairat=Кайрат, Qamaruddin=Камаруддин, Qanat=Канат, Qasym=Касым, Qatton=Каттон, Qayrat=Кайрат
  Qazaghan=Казаган, Qazan=Казан, Qimmatgul=Кимматгуль, Qiwam=Кивам, Qosim=Косим, Quandyq=Куандык
  Quat=Куат, Quchqor=Кучкор, Quddus=Куддус, Quli=Кули, Qurban=Курбан, Qutham=Кусам, Qutlugh=Кутлуг
  Qutuz=Кутуз, Rabia=Рабия, Radik=Радик, Rafael=Рафаэль, Rafik=Рафик, Rafiqa=Рафика, Rahat=Рахат
  Rahim=Рахим, Rahmatullo=Рахматулло, Rahwayh=Рахвейх, Rais=Раис, Rajab=Раджаб, Rakhim=Рахим
  Rakhman=Рахман, Rakhmat=Рахмат, Raksana=Роксана, Ramazan=Рамазан, Ramazon=Рамазон, Ramil=Рамиль
  Ramiz=Рамиз, Ramla=Рамла, Ramzan=Рамзан, Rano=Рано, Ranohon=Ранохон, Rashid=Рашид, Rasim=Расим
  Rasul=Расул, Ratmir=Ратмир, Rauan=Рауан, Rauf=Рауф, Raul=Рауль, Ravil=Равиль, Ravshan=Равшан
  Ravshanbek=Равшанбек, Rayana=Раяна, Rayhana=Райхана, Raykhan=Райхан, Rena=Рена, Renat=Ренат
  Rifat=Рифат, Rima=Рима, Rinat=Ринат, Robert=Роберт, Roger=Роджер, Rolan=Ролан, Rovshen=Ровшен
  Roza=Роза, Rukhshona=Рухшона, Ruqayya=Рукайя, Ruslana=Руслана, Rustem=Рустем, Ruza=Руза
  Rysbai=Рысбай, Rysbek=Рысбек, Sabina=Сабина, Sabine=Сабина, Sabir=Сабир, Sabira=Сабира
  Sabit=Сабит, Sabrina=Сабрина, Sabuktigin=Себуктегин, Sabzali=Сабзали, Sadraddin=Садраддин
  Sadriddin=Садриддин, Sadulla=Садулла, Sadyk=Садык, Sadyr=Садыр, Safar=Сафар, Safarali=Сафарали
  Safina=Сафина, Safiya=Сафия, Sagyndyk=Сагындык, Said=Саид, Saida=Саида, Saidali=Саидали
  Saifiddin=Сайфиддин, Saken=Сакен, Sakhat=Сахат, Sakina=Сакина, Saliha=Салиха, Salim=Салим
  Salima=Салима, Salma=Сальма, Saltanat=Салтанат, Samad=Самад, Samara=Самара, Samat=Самат
  Samira=Самира, Sanam=Санам, Sanavbar=Санавбар, Sanjar=Санжар, Sanzhar=Санжар, Saodat=Саодат
  Sapar=Сапар, Saparmyrat=Сапармырат, Sapura=Сапура, Sara=Сара, Saray=Сарай, Sardor=Сардор
  Sargaldak=Саргалдак, Sartak=Сартак, Sarvinoz=Сарвиноз, Sary=Сары, Satar=Сатар, Sattar=Саттар
  Satybaldy=Сатыбалды, Satypaldy=Сатыпалды, Saule=Сауле, Sawda=Сауда, Sayan=Саян, Sayora=Саёра
  Sebnem=Шебнем, Selbi=Сельби, Selim=Селим, Selina=Селина, Seljuk=Сельджук, Senkibai=Сенкибай
  Seräli=Серали, Serdar=Сердар, Serik=Серик, Server=Сервер, Sesil=Сесиль, Sevil=Севиль
  Sevket=Шевкет, Seyitnazar=Сейитназар, Sezim=Сезим, Shabai=Шабай, Shabende=Шабенде
  Shabnam=Шабнам, Shad=Шад, Shagyrai=Шагырай, Shah=Шах, Shahbaz=Шахбаз, Shahla=Шахла, Shaiyr=Шайыр
  Shaken=Шакен, Shakhriyor=Шахриёр, Shakhzod=Шахзод, Shakir=Шакир, Shamil=Шамиль, Shamshiya=Шамшия
  Shanazar=Шаназар, Shaqiq=Шакик, Sharif=Шариф, Sharof=Шароф, Shavkat=Шавкат, Shayakhmet=Шаяхмет
  Sheker=Шекер, Shemshat=Шемшат, Sherali=Шерали, Sherubai=Шерубай, Sherzod=Шерзод, Shigay=Шигай
  Shingar=Шингар, Shir=Шир, Shirin=Ширин, Shirkhan=Ширхан, Shith=Шис, Shodi=Шоди, Shogy=Шогы
  Shohrat=Шохрат, Shoira=Шоира, Sholpan=Шолпан, Shuhrat=Шухрат, Shuja=Шуджа, Shukhrat=Шухрат
  Shukur=Шукур, Shukurjon=Шукурджон, Shumayl=Шумайл, Shyngys=Шынгыс, Shyrdak=Шырдак
  Siergiej=Сергей, Sirojiddin=Сироджиддин, Sita=Сита, Sitora=Ситора, Sobir=Собир, Sodiq=Содик
  Sohib=Сохиб, Soli=Соли, Solih=Солих, Solmaz=Солмаз, Soltan=Солтан, Sona=Сона, Soslan=Сослан
  Sovetbek=Советбек, Soyurghatmish=Суюргатмыш, Spartak=Спартак, Subhan=Субхан, Sufiyan=Суфиян
  Suhrob=Сухроб, Suiindik=Суиндик, Sukhrob=Сухроб, Sulaymon=Сулаймон, Suleyman=Сулейман
  Sultan=Султан, Sultanmurat=Султанмурат, Suluk=Сулук, Sumayah=Сумайя, Sumayya=Сумайя
  Surayo=Сураё, Surayyo=Сурайё, Suri=Сури, Syrym=Сырым, Taalaibek=Таалайбек, Taalaykul=Таалайкул
  Tabuyan=Табуян, Tachberdi=Тачберды, Tagai=Тагай, Tahir=Тахир, Tahmina=Тахмина, Tair=Таир
  Taj=Тадж, Takhir=Тахир, Talant=Талант, Talas=Талас, Talgat=Талгат, Tamaz=Тамаз
  Tamerlan=Тамерлан, Tanish=Таниш, Tariel=Тариэл, Tatimbet=Татимбет, Tauasar=Тауасар
  Tayman=Тайман, tegin=Тегин, Tekina=Текина, Temir=Темир, Temirkhan=Темирхан, Temirlan=Темирлан
  Temur=Темур, Terken=Теркен, Tevkel=Тевкель, Tileu=Тилеу, Timur=Тимур, Tohir=Тохир
  Toktayum=Токтаюм, Tolagai=Толагай, Tole=Толе, Tolegen=Толеген, Tolepbergen=Толепберген
  Toleu=Толеу, Tolib=Толиб, Tolibjon=Толибджон, Tolqin=Тулкин, Tomyris=Томырис, Tora=Тура
  Tughlugh=Туглуг, Tughshada=Тугшада, Tuktubai=Туктубай, Turdi=Турди, Turgun=Тургун, Turgut=Тургут
  Tursun=Турсун, Tursunbek=Турсунбек, Tursunoy=Турсуной, Ualibaky=Уалибакы, Ubaydullah=Убайдулла
  Uladzislau=Владислав, Ulan=Улан, Ulanbek=Уланбек, Ularbek=Уларбек, Ulmas=Улмас, Ulugbek=Улугбек
  Ulugh=Улуг, Ulukman=Улукман, Umama=Умама, Umar=Умар, Umbetei=Умбетей, Umed=Умед, Umid=Умид
  Umida=Умида, Umirzak=Умирзак, Umm Kulthum=Умм Кульсум, Usman=Усман, Usmon=Усмон, Utkir=Уткир
  Utkirbek=Уткирбек, Vagif=Вагиф, Vakhit=Вахит, Valeriya=Валерия, Vali=Вали, Venera=Венера
  Vladislava=Владислава, Vohid=Вохид, Wadud=Вадуд, Wahyt=Вахыт, Waldemar=Вальдемар, Wali=Вали
  Wasi=Васи, Witalij=Виталий, Xamdam=Хамдам, Yadgar=Ядгар, Yakub=Якуб, Yalangtush=Ялангтуш
  Yana=Яна, Yannis=Яннис, Yanyl=Яныл, Yar=Яр, Yasaur=Ясаур, Yasmina=Ясмина, Yazdanbakhsh=Язданбахш
  Yeldos=Ельдос, Yerbol=Ербол, Yerik=Ерик, Yerlan=Ерлан, Yerzhan=Ержан, Yesken=Ескен
  Yoldosh=Юлдош, Yryszhan=Ырысжан, Yukuk=Юкук, Yulduz=Юлдуз, Yunus=Юнус, Yusuf=Юсуф, Yusup=Юсуп
  Zabira=Забира, Zad=Зад, Zafar=Зафар, Zahir=Захир, Zakir=Закир, Zaman=Заман, Zamanbek=Заманбек
  Zamira=Замира, Zangiota=Зангиота, Zarema=Зарема, Zarina=Зарина, Zaurbek=Заурбек, Zaure=Зауре
  Zauresh=Зауреш, Zaynab=Зейнаб, Zeynulla=Зейнулла, Zhadik=Жадик, Zhaiyl=Жайыл, Zhanak=Жанак
  Zhanar=Жанар, Zhanat=Жанат, Zhanbyrshy=Жанбыршы, Zhangir=Жангир, Zhankisi=Жанкиси
  Zhankozha=Жанкожа, Zhansaya=Жансая, Zhanuzak=Жанузак, Zhanyl=Жаныл, Zharas=Жарас
  Zhaugash=Жаугаш, Zhazira=Жазира, Zhibek=Жибек, Zhiembet=Жиембет, Zhoomart=Жоомарт, Zhukei=Жукей
  Zhumabek=Жумабек, Zhusip=Жусип, Zhylkyaman=Жылкыаман, Zita=Зита, Ziyouddin=Зиёуддин, Zohre=Зохре
  Zoir=Зоир, Zubayda=Зубейда, Zulayho=Зулайхо, Zulaykho=Зулайхо, Zulfiya=Зульфия
`);

/** Фамилии, которых нет среди имён или которые пишутся иначе. */
export const surnames = dictionary(`
  Abayev=Абаев, Abbasova=Аббасова, Abdrahmanov=Абдрахманов, Abdraimov=Абдраимов
  Abdrakhmanov=Абдрахманов, Abdualiev=Абдуалиев, Abdulayev=Абдулаев, Abdulin=Абдулин
  Abdulkhalikov=Абдулхаликов, Abdullaev=Абдуллаев, Abdullayev=Абдуллаев, Abdullazoda=Абдуллазода
  Abdullin=Абдуллин, Abdulloev=Абдуллоев, Abdullozoda=Абдуллозода, Abdurahimov=Абдурахимов
  Abdurahmanov=Абдурахманов, Abdurahmonov=Абдурахмонов, Abduraimov=Абдураимов
  Abdurakhimov=Абдурахимов, Abdurakhmanov=Абдурахманов, Abdurazzoqov=Абдураззоков
  Abdusamatov=Абдусаматов, Abduvaliyev=Абдувалиев, Abdykadyrov=Абдыкадыров, Abdysaev=Абдысаев
  Abubakirov=Абубакиров, Achilov=Ачилов, Adashev=Адашев, Adilov=Адилов, Agahanow=Агаханов
  Agamyradow=Агамырадов, Agapov=Агапов, Ahadov=Ахадов, Ahmadjonova=Ахмаджонова, Ahmadov=Ахмадов
  Ahmadzoda=Ахмадзода, Ahmedov=Ахмедов, Ahmedzoda=Ахмедзода, Ahmetov=Ахметов
  Aidarbekov=Айдарбеков, Aimbetov=Аймбетов, Akayev=Акаев, Akbarov=Акбаров, Akhmadov=Ахмадов
  Akhmedov=Ахмедов, Akhmedyarov=Ахмедяров, Akhmetov=Ахметов, Akhmetzhanov=Ахметжанов
  Akhsikati=Ахсикати, Akhunov=Ахунов, Akimov=Акимов, Akmataliyev=Акматалиев, Aknazarov=Акназаров
  Akramov=Акрамов, Akzhol=Акжол, Alibaev=Алибаев, Aliev=Алиев, Alijonov=Алиджонов
  Alikhanov=Алиханов, Alimbekov=Алимбеков, Alimov=Алимов, Alimzoda=Алимзода, Aliqulov=Аликулов
  Aliyev=Алиев, Alizoda=Ализода, Alovatov=Аловатов, Alpysbay=Алпысбай, Alybaev=Алыбаев
  Alykulov=Алыкулов, Alzhanov=Алжанов, Amanov=Аманов, Aminov=Аминов, Amirov=Амиров
  Andijani=Андиджани, Annadurdyev=Аннадурдыев, Annakow=Аннаков, Annakuliev=Аннакулиев
  Argynbekov=Аргынбеков, Aripov=Арипов, Artykov=Артыков, Aruzi=Арузи, Asadov=Асадов
  Asanbaev=Асанбаев, Asanov=Асанов, Asembekov=Асембеков, Ashimov=Ашимов, Ashurmatov=Ашурматов
  Ashyrow=Ашыров, Asimov=Асимов, Asimzoda=Асимзода, Askarov=Аскаров, Asqarov=Аскаров, Assam=Асамм
  Ataev=Атаев, Atayev=Атаев, Atayew=Атаев, Aubakirov=Аубакиров, Avdeyev=Авдеев, Aytmatov=Айтматов
  Azamov=Азамов, Azimov=Азимов, Azizov=Азизов, Babadzhanov=Бабаджанов, Babanov=Бабанов
  Babayan=Бабаян, Babayev=Бабаев, Babayew=Бабаев, Babazoda=Бабазода, Badakhshi=Бадахши
  Badalova=Бадалова, Badalyan=Бадалян, Baghawi=Багави, Bagirov=Багиров, Baisalov=Байсалов
  Baiseitov=Байсеитов, Baizakhov=Байзахов, Baizakov=Байзаков, Bakhshullaev=Бахшуллаев
  Bakhti=Бахти, Baltaev=Балтаев, Banakati=Банакати, Baqirghani=Бакиргани, Baratov=Баратов
  Batalov=Баталов, Batkayev=Баткаев, Batyrov=Батыров, Batyrow=Батыров, Bayalinov=Баялинов
  Bayhanov=Байханов, Bayramov=Байрамов, Bayseyitov=Байсеитов, Bazarow=Базаров, Bazdawi=Баздави
  Bechterew=Бехтерев, Begalijew=Бегалиев, Begalin=Бегалин, Begenjow=Бегенджов
  Bekbolotov=Бекболотов, Bekirov=Бекиров, Beknazarov=Бекназаров, Bektaev=Бектаев
  Bekzhanov=Бекжанов, Berdalin=Бердалин, Berdiev=Бердиев, Berdimuhamedow=Бердымухамедов
  Berdimurodov=Бердимуродов, Berdiyev=Бердиев, Berdiyew=Бердыев, Berezovsky=Березовский
  Bestawtae=Беставтаэ, Beyshenaliyev=Бейшеналиев, Biruni=Бируни, Bizhanov=Бижанов, Boboev=Бобоев
  Bobojonov=Бободжонов, Bobokalonov=Бобокалонов, Bocharov=Бочаров, Bodrov=Бодров, Boev=Боев
  Bogachyova=Богачёва, Boltaev=Болтаев, Bondarenko=Бондаренко, Bondarets=Бондарец, Borzov=Борзов
  Bucher=Бухер, Bulatov=Булатов, Burhanzoda=Бурханзода, Burkhanov=Бурханов, Busti=Бусти
  Chagaev=Чагаев, Charyyew=Чарыев, Chatti=Чатти, Chertkov=Чертков, Chishti=Чишти, Chumakov=Чумаков
  Dabusi=Дабуси, Darazi=Дарази, Davronov=Давронов, Davronzoda=Давронзода, Dayibekova=Дайибекова
  Demyanenko=Демьяненко, Denisenko=Денисенко, Dizbari=Дизбари, Djuraev=Джураев, Dronin=Дронин
  Duenas=Дуэньяс, Duisebaev=Дуйсебаев, Dulatov=Дулатов, Durdyyew=Дурдыев, Dusmatov=Дусматов
  Dyatlov=Дятлов, Dzhalilov=Джалилов, Dzhanibekov=Джанибеков, Egamberdiyev=Эгамбердиев
  Egemberdiev=Эгембердиев, Egen=Эген, Egizbaev=Егизбаев, Eraliev=Эралиев, Ergaliev=Ергалиев
  Ergashev=Эргашев, Ergashzoda=Эргашзода, Erkinov=Эркинов, Ermekov=Ермеков, Erzhanov=Ержанов
  Esdaulet=Есдаулет, Esenow=Эсенов, Faghnawi=Фагнави, Fakhrutdinova=Фахрутдинова
  Fanakati=Фанакати, Faraby=Фараби, Farahi=Фарахи, Fatkulin=Фаткулин, Fayz=Файз, Fayziyev=Файзиев
  Fayzullaev=Файзуллаев, Fedoseev=Федосеев, Fitz=Фиц, Folts=Фольц, Frank=Франк
  Gabdullin=Габдуллин, Gadoyev=Гадоев, Gafurov=Гафуров, Gafurzoda=Гафурзода, Galeyev=Галеев
  Galibov=Галибов, Galimov=Галимов, Ganiev=Ганиев, Ganiyev=Ганиев, Geldiyew=Гельдыев
  Gerasimenko=Герасименко, Gevorkyan=Геворкян, Ghijduvoni=Гиждувони, Ghijduwani=Гиждувани
  Glickman=Гликман, Gokay=Гёкай, Gorbunov=Горбунов, Gouriev=Гурьев, Gulamov=Гуламов
  Guliyev=Гулиев, Gurbanow=Гурбанов, Guseynov=Гусейнов, Habibi=Хабиби, Hajyyew=Хаджиев
  Hakimov=Хакимов, Hakimzoda=Хакимзода, Halvoi=Халвои, Halwani=Халвани, Hamidov=Хамидов
  Hamidzoda=Хамидзода, Hamroyev=Хамроев, Hasanov=Хасанов, Hasib=Хасиб, Hasiri=Хасири
  Haydarov=Хайдаров, Herrera=Эррера, Hisori=Хисори, Hoshimov=Хошимов, Hujwiri=Худжвири
  Ibraev=Ибраев, Ibragimov=Ибрагимов, Ibraguimov=Ибрагимов, Ibraimov=Ибраимов, Idrisov=Идрисов
  Ikhsangaliyev=Ихсангалиев, Ikramov=Икрамов, Ilyasov=Ильясов, Imamov=Имамов, Imanaliev=Иманалиев
  Imankulov=Иманкулов, Irismetov=Ирисметов, Isabekov=Исабеков, Isaev=Исаев, Isakov=Исаков
  Isayev=Исаев, Isfarangi=Исфаранги, Isferayini=Исфераини, Iskakov=Искаков, Iskandarov=Искандаров
  Iskhakov=Исхаков, Islamov=Исламов, Ismailov=Исмаилов, Ismanov=Исманов, Ismatov=Исматов
  Ismayilov=Исмаилов, Ismoilov=Исмоилов, Isoqov=Исоков, Israilov=Исраилов, Isroilov=Исроилов
  Issabayev=Исабаев, Istaravshani=Истаравшани, Istomin=Истомин, Iusupov=Юсупов
  Izmukhambetov=Измухамбетов, Izrailov=Израилов, Jabborov=Джабборов, Jaghmini=Джагмини
  Jalil=Джалил, Jalilov=Жалилов, Jamalov=Джамалов, Jandi=Джанди, Japarov=Жапаров, Jayhani=Джайхани
  Jdanov=Жданов, Jeenbekov=Жээнбеков, Jorayev=Джураев, Jordan=Йордан, Jumabekov=Жумабеков
  Jumadilov=Жумадилов, Jumagulov=Жумагулов, Jumayew=Джумаев, Jurabekov=Джурабеков
  Juzajani=Джузаджани, Juzjani=Джузджани, Kabaeva=Кабаева, Kadirov=Кадиров, Kadyrbekov=Кадырбеков
  Kadyrkulov=Кадыркулов, Kadyrov=Кадыров, Kaimova=Каимова, Kalabadhi=Калабази, Kaliev=Калиев
  Kalisher=Калишер, Kamaletdinov=Камалетдинов, Kamalov=Камалов, Kamasani=Камасани
  Kamiljanov=Камилджанов, Kamilov=Камилов, Kamolov=Камолов, Kapadze=Кападзе, Karabaev=Карабаев
  Karimov=Каримов, Karimzoda=Каримзода, Karpenko=Карпенко, Karybekova=Карыбекова, Kasani=Касани
  Kasimov=Касимов, Kasimzoda=Касимзода, Kasymaliev=Касымалиев, Kasymov=Касымов, Katayev=Катаев
  Kawsaj=Каусадж, Kaydar=Кайдар, Kaynazarov=Кайназаров, Kayumov=Каюмов, Kazakbayev=Казакбаев
  Kazbekov=Казбеков, Keldibekov=Келдибеков, Keldiyorova=Кельдиёрова, Kenenbay=Кененбай
  Kenjaboyev=Кенджабоев, Kenjebaev=Кенжебаев, Kerimov=Керимов, Khadzhiev=Хаджиев, Khakimov=Хакимов
  Khalikov=Халиков, Khalilov=Халилов, Khalokov=Халоков, Khalvati=Халвати, Khamdamov=Хамдамов
  Khamidov=Хамидов, Khamrayev=Хамраев, Kharaqi=Хараки, Khasanov=Хасанов, Khikmatov=Хикматов
  Khiwaqi=Хиваки, Khojaev=Ходжаев, Khokhlov=Хохлов, Kholikov=Холиков, Kholov=Холов
  Khoqandi=Коканди, Khurshudyan=Хуршудян, Khusnutdinov=Хуснутдинов, Khuttali=Хуттали
  Khwarizmi=Хорезми, Kim=Ким, Klishin=Клишин, Knitel=Книтель, Knyazev=Князев, Kodirov=Кодиров
  Kondratyuk=Кондратюк, Kopke=Копке, Kopzhanova=Копжанова, Korneychuk=Корнейчук, Korobkov=Коробков
  Kosmynin=Космынин, Kovalenko=Коваленко, Kozak=Козак, Kozlyuk=Козлюк, Kozubayev=Козубаев
  Krushelnitskiy=Крушельницкий, Kudermetov=Кудерметов, Kudryashov=Кудряшов, Kuinova=Куинова
  Kuliev=Кулиев, Kulmatov=Кулматов, Kulov=Кулов, Kurbanov=Курбанов, Kusainov=Кусаинов
  Kushumov=Кушумов, Kuskova=Кускова, Kutsenko=Куценко, Kuzhankulov=Кужанкулов, Kuzin=Кузин
  Kuztaeva=Кузтаева, Kyjlybajew=Кыйлыбаев, Lapina=Лапина, Levchenko=Левченко, Li=Ли
  Litvinenko=Литвиненко, Lobanov=Лобанов, Madaliyev=Мадалиев, Madumarov=Мадумаров
  Magomedow=Магомедов, Mahkamov=Махкамов, Mahmudov=Махмудов, Mahmudzoda=Махмудзода
  Mailybaev=Майлыбаев, Makhmudov=Махмудов, Makhsumov=Махсумов, Makiyev=Макиев, Malibekov=Малибеков
  Malikov=Маликов, Malikzoda=Маликзода, Malyshev=Малышев, Mamatkulov=Маматкулов, Mamatov=Маматов
  Mamatqulov=Маматкулов, Mambetaliyev=Мамбеталиев, Mambetov=Мамбетов, Mamedov=Мамедов
  Mamonov=Мамонов, Mamuni=Мамуни, Mamyrkhan=Мамырхан, Manasyan=Манасян, Mansurov=Мансуров
  Marghilani=Маргилани, Masaliev=Масалиев, Masharipov=Машарипов, Mashkevitch=Машкевич
  Matkarimov=Маткаримов, Maturidi=Матуриди, Maymandi=Майманди, Melikov=Меликов, Meredow=Мередов
  Merk=Мерк, Messmer=Месмер, Mikheyev=Михеев, Milano=Милано, Mingazov=Мингазов
  Miroshnychenko=Мирошниченко, Mirsaidov=Мирсаидов, Mirzaliev=Мирзалиев, Mirzayev=Мирзаев
  Mirziyoyeva=Мирзиёева, Mirzoev=Мирзоев, Mirzoyev=Мирзоев, Mirzozoda=Мирзозода
  Modzmanashvili=Модзманашвили, Moldazhanov=Молдажанов, Mozgovoy=Мозговой, Muhadow=Мухадов
  Muhamedov=Мухамедов, Muhammadiyev=Мухаммадиев, Muhtarzoda=Мухтарзода, Mukhambetov=Мухамбетов
  Mukhamedyarov=Мухамедяров, Mukhamedzhanov=Мухамеджанов, Mukhanov=Муханов, Mukhitdinov=Мухитдинов
  Mukhtarov=Мухтаров, Mukumi=Мукуми, Muminov=Муминов, Muradov=Мурадов, Muradzoda=Мурадзода
  Muratbaev=Муратбаев, Murghinani=Мургинани, Musabaev=Мусабаев, Musatayev=Мусатаев, Musayev=Мусаев
  Mushtakova=Муштакова, Musin=Мусин, Muslimov=Муслимов, Mustafayev=Мустафаев, Mustafin=Мустафин
  Mutarrizi=Мутарризи, Muydinkhujaev=Муйдинходжаев, Mynbayev=Мынбаев, Myradow=Мырадов
  Myrzakhmetov=Мырзахметов, Nabiev=Набиев, Nagawri=Нагаври, Nagorny=Нагорный, Namangani=Намангани
  Naqshbandi=Накшбанди, Narshakhi=Наршахи, Nasai=Насаи, Nasawi=Насави, Nasriddinov=Насриддинов
  Nasrullaev=Насруллаев, Nassen=Насен, Nazarbayev=Назарбаев, Nazarenko=Назаренко, Nazarov=Назаров
  Nazarzoda=Назарзода, Nazirov=Назиров, Negmatov=Негматов, Nepesow=Непесов, Nesterenko=Нестеренко
  Niyazov=Ниязов, Niyazow=Ниязов, Niyazymbetov=Ниязымбетов, Normatov=Норматов, Nosirov=Носиров
  Nosirzoda=Носирзода, Nozimzoda=Нозимзода, Nurdauletov=Нурдаулетов, Nurgaliev=Нургалиев
  Nurgaliyev=Нургалиев, Nurlybayev=Нурлыбаев, Nurmanbetov=Нурманбетов, Nurmanov=Нурманов
  Nurmatov=Нурматов, Nurmyradow=Нурмырадов, Nurov=Нуров, Nuryev=Нурыев, Odilov=Одилов
  Oktamov=Уктамов, Olimov=Олимов, Omarov=Омаров, Omuraliev=Омуралиев, Oqilov=Окилов
  Orazalin=Оразалин, Orazbayev=Оразбаев, Osimí=Осими, Osmonaliev=Осмоналиев, Ospanov=Оспанов
  Otpenov=Отпенов, Otunbayev=Отунбаев, Ovcharenko=Овчаренко, Panfilov=Панфилов
  Pushkaryov=Пушкарёв, Qafarov=Кафаров, Qaffal=Каффаль, Qaiyrbekov=Кайырбеков, Qalonisi=Калониси
  Qalymbetov=Калымбетов, Qarabaghi=Карабаги, Qasymov=Касымов, Qodirov=Кодиров
  Qojahmetova=Кожахметова, Qojamqulov=Кожамкулов, Qosimov=Косимов, Qosimzoda=Косимзода
  Qoziyev=Козиев, Qubavi=Кубави, Qumri=Кумри, Qurbonov=Курбонов, Qushji=Кушчи, Rabghuzi=Рабгузи
  Rabi=Раби, Rabiev=Рабиев, Rafikov=Рафиков, Rafiyev=Рафиев, Rafizoda=Рафизода, Rahimov=Рахимов
  Rahimzoda=Рахимзода, Rahmatov=Рахматов, Rahmon=Рахмон, Rahmonov=Рахмонов, Rahmonzoda=Рахмонзода
  Rajabov=Раджабов, Rakhimov=Рахимов, Rakhmanov=Рахманов, Rakhmetov=Рахметов
  Rakhmetullaeva=Рахметуллаева, Rakhmonov=Рахмонов, Ramazanov=Рамазанов, Ramitani=Рамитани
  Raqymjanov=Ракымжанов, Rashidov=Рашидов, Rasulov=Расулов, Raximov=Рахимов, Rejepow=Реджепов
  Riwgari=Ривгари, Rublev=Рублёв, Rubobi=Рубоби, Rudenko=Руденко, Rustamov=Рустамов
  Rustemov=Рустемов, Rypakov=Рыпаков, Ryskulov=Рыскулов, Sabakhi=Сабахи, Sabirov=Сабиров
  Sabitov=Сабитов, Saburov=Сабуров, Sadikov=Садиков, Sadullayev=Садуллаев, Sadykov=Садыков
  Safarov=Сафаров, Safarzoda=Сафарзода, Saffor=Саффор, Safin=Сафин, Sagulyyew=Сагулыев
  Saidov=Саидов, Saidzoda=Саидзода, Saifullin=Сайфуллин, Sain=Саин, Sakkaki=Саккаки
  Salamov=Саламов, Salikhov=Салихов, Salimov=Салимов, Salomov=Саломов, Samasi=Самаси
  Saodatov=Саодатов, Saparbekov=Сапарбеков, Saparov=Сапаров, Saparow=Сапаров, Sardarov=Сардаров
  Sarkori=Саркори, Sattarov=Саттаров, Savchenko=Савченко, Sawitzki=Савицки, Sayfiev=Сайфиев
  Sayfullayev=Сайфуллаев, Saygin=Сайгин, Saymardanef=Саймарданеф, Scharipow=Шарипов
  Schlegel=Шлегель, Serdarow=Сердаров, Serikbai=Серикбай, Serikov=Сериков, Shajmini=Шаджмини
  Shakirov=Шакиров, Shamshetov=Шамшетов, Shamukhanov=Шамуханов, Shamuradov=Шамурадов
  Shamyradow=Шамырадов, Sharipov=Шарипов, Shashi=Шаши, Shayakhmetov=Шаяхметов, Shchukin=Щукин
  Shevchenko=Шевченко, Shomurodov=Шомуродов, Shoshi=Шоши, Shukurov=Шукуров, Sindarov=Синдаров
  Sistani=Систани, Smagulov=Смагулов, Sodiqov=Содиков, Soghdi=Согди, Soghoni=Согони
  Solehov=Солехов, Spiridonov=Спиридонов, Stepanenko=Степаненко, Sughnaqi=Сугнаки
  Sukharev=Сухарев, Suleimenov=Сулейменов, Suleymanov=Сулейманов, Sultanbaev=Султанбаев
  Sultanbekov=Султанбеков, Sultangaziev=Султангазиев, Sultanov=Султанов, Suvonqulov=Сувонкулов
  Sysoyev=Сысоев, Taftazani=Тафтазани, Tagaev=Тагаев, Tagoe=Тагоэ, Tahirov=Тахиров
  Tajibulaev=Тажибулаев, Talanov=Таланов, Talasbayev=Таласбаев, Tarabi=Тараби, Tashiev=Ташиев
  Tayganov=Тайганов, Temirbaev=Темирбаев, Temirov=Темиров, Tirmidhi=Тирмизи, Tleubaev=Тлеубаев
  Toshkandi=Тошканди, Toshmuhamedov=Тошмухамедов, Tsarnayev=Царнаев, Tsoi=Цой, Tugaeva=Тугаева
  Tulaganov=Тулаганов, Turganbaev=Турганбаев, Turkistani=Туркистани, Turobov=Туробов
  Tursunov=Турсунов, Turysbekov=Турысбеков, Ulanov=Уланов, Umarov=Умаров, Umetaliev=Уметалиев
  Umurzakov=Умурзаков, Urganji=Урганджи, Urunov=Урунов, Ushi=Оши, Usmanov=Усманов
  Usmanzoda=Усманзода, Usmonov=Усмонов, Ustopiriyon=Устопириён, Utbi=Утби, Uzdenov=Узденов
  Uzjandi=Узджанди, Valiullin=Валиуллин, Valiyev=Валиев, Vasiev=Васиев, Vinokurov=Винокуров
  Vohidov=Вохидов, Vohidzoda=Вохидзода, Wacker=Ваккер, Xojayev=Ходжаев, Xudoyberdiyev=Худойбердиев
  Yakubov=Якубов, Yassavi=Ясави, Yassawi=Ясави, Yeraliyev=Ералиев, Yeshimkhanov=Ешимханов
  Yoldoshev=Юлдошев, Yoqubova=Якубова, Yuldashev=Юлдашев, Yunusov=Юнусов, Yusufi=Юсуфи
  Yusupov=Юсупов, Yusupzoda=Юсупзода, Zaghirmoshi=Загирмоши, Zaghuli=Загули, Zakhkati=Захкати
  Zakirov=Закиров, Zamakhshari=Замахшари, Zandakhoni=Зандахони, Zandani=Зандани
  Zaranjari=Заранджари, Zaripov=Зарипов, Zawzani=Завзани, Zhalmukhanova=Жалмуханова
  Zhanpeyisov=Жанпеисов, Zharmukhamedov=Жармухамедов, Zhorobekov=Жоробеков
  Zhumanazarova=Жуманазарова, Zoirov=Зоиров, Zoteev=Зотеев
`);
