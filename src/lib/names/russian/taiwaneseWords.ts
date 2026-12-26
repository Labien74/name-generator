import { dictionary } from "./compose";

/**
 * Тайваньские имена. Словарь, а не правило: в этой записи нет апострофов, и `Ch` — это
 * и «чж», и «цз», и «ч», и «ц». `Chih-ming` — «Чжимин» (Zhiming), `Chi-ming` — «Цимин».
 * Имена 1550–1800 годов взяты из китайского списка, и чтение у них оттуда.
 */
export const given = dictionary(`
  Ah-hsin=Асинь, Ah-mei=Амэй, Ai-yu=Айюй, An-chen=Аньчжэнь, Chang-chi=Чанци, Chang-jen=Чанжэнь
  Chang-ling=Чанлин, Chang-shih=Чанши, Chang-yi=Чанъи, Chao-chi=Чжаоци, Chao-hsiung=Чжаосюн
  Chao-ming=Чжаомин, Chao-shun=Чжаошунь, Che-yu=Чжэюй, Chen-chi=Чжэньци, Chen-ling=Чжэньлин
  Chen-nan=Чжэньнань, Chen-tung=Чжэньдун, Chen-wei=Чжэньвэй, Chen-wen=Чжэньвэнь, Chen-wu=Чжэньу
  Chen-yi=Чжэньи, Cheng-chieh=Чэнцзе, Cheng-chien=Чэнцзянь, Cheng-en=Чэнъэнь, Cheng-fa=Чэнфа
  Cheng-hao=Чэнхао, Cheng-hsien=Чэнсянь, Cheng-hsun=Чэнсюнь, Cheng-hua=Чэнхуа, Cheng-jen=Чэнжэнь
  Cheng-kung=Чэнгун, Cheng-lung=Чэнлун, Cheng-ming=Чэнмин, Cheng-sheng=Чэншэн, Cheng-tsai=Чэнцай
  Cheng-wei=Чэнвэй, Cheng-wen=Чжэнвэнь, Cheng-yi=Чжэнъи, Cheng-yu=Чэнъюй, Cheng-yuan=Чжэнъюань
  Chi-chang=Цичан, Chi-chuan=Цичуань, Chi-chun=Цицзюнь, Chi-fang=Цифан, Chi-feng=Цифэн
  Chi-hsien=Цзисянь, Chi-hung=Цихун, Chi-ming=Цимин, Chi-sheng=Цишэн, Chi-shih=Цзиши
  Chi-tang=Цитан, Chi-wei=Цивэй, Chi-yuan=Циюань, Chia-chi=Цзяци, Chia-ching=Цзяцин
  Chia-chun=Цзяцзюнь, Chia-en=Цзяэнь, Chia-fen=Цзяфэнь, Chia-hao=Цзяхао, Chia-hsien=Цзясянь
  Chia-hsin=Цзясинь, Chia-hui=Цзяхуэй, Chia-hung=Цзяхун, Chia-ling=Цзялин, Chia-ping=Цзяпин
  Chia-wei=Цзявэй, Chia-yen=Цзяянь, Chia-ying=Цзяин, Chiao-ju=Цяожу, Chiao-ling=Цяолин
  Chieh-an=Цзеань, Chieh-mei=Цземэй, Chieh-sen=Цзесэнь, Chieh-yu=Цзеюй, Chien-chi=Цзяньци
  Chien-chih=Цзяньчжи, Chien-chou=Цзяньчжоу, Chien-chung=Цзяньчжун, Chien-hao=Цзяньхао
  Chien-hui=Цзяньхуэй, Chien-hung=Цзяньхун, Chien-jung=Цзяньжун, Chien-kuo=Цзяньго
  Chien-liang=Цзяньлян, Chien-ming=Цзяньмин, Chien-pi=Цзяньби, Chih-chi=Чжицзи
  Chih-chiang=Чжицян, Chih-chieh=Чжицзе, Chih-chien=Чжицзянь, Chih-chun=Чжицзюнь
  Chih-chung=Чжичжун, Chih-en=Чжиэнь, Chih-fen=Чжифэнь, Chih-hao=Чжихао, Chih-hsien=Чжисянь
  Chih-hsiung=Чжисюн, Chih-jou=Чжижоу, Chih-kan=Чжигань, Chih-kang=Чжиган, Chih-ming=Чжимин
  Chih-pin=Чжибинь, Chih-ping=Чжипин, Chih-sheng=Чжишэн, Chih-te=Чжидэ, Chih-wei=Чживэй
  Chih-yi=Чжии, Chih-yu=Чжиюй, Chih-yuan=Чжиюань, Chih-yung=Чжиюн, Chin-chou=Цзиньчжоу
  Chin-chu=Цзиньчжу, Chin-chuan=Цзиньчуань, Chin-fa=Цзиньфа, Chin-huo=Цзиньхо, Chin-lan=Цзиньлань
  Chin-lang=Цзиньлан, Chin-ling=Цзиньлин, Chin-lung=Цзиньлун, Chin-ming=Цзиньмин
  Chin-sheng=Цзиньшэн, Chin-shui=Цзиньшуй, Chin-ting=Цзиньтин, Ching=Цин, Ching-chen=Цзинчжэнь
  Ching-chuan=Цинцюань, Ching-chung=Цинчжун, Ching-feng=Цзинфэн, Ching-hsiang=Цинсян
  Ching-hsing=Цинсин, Ching-hui=Цинхуэй, Ching-kao=Цингао, Ching-lien=Цинлянь, Ching-min=Цзинминь
  Ching-ming=Цинмин, Ching-wen=Цзинвэнь, Ching-ya=Цзинъя, Ching-yao=Цинъяо, Ching-yi=Цзинъи
  Ching-yin=Цзинъинь, Ching-yuan=Цинъюань, Ching-yun=Цзинъюнь, Chiu-chin=Цюцзинь
  Chiung-yu=Цюнъюй, Chu-lan=Чжулань, Chu-mei=Чжумэй, Chuan-ju=Цзюаньжу, Chui-sheng=Чуйшэн
  Chun-chi=Цзюньци, Chun-chieh=Цзюньцзе, Chun-han=Цзюньхань, Chun-hsien=Цзюньсянь
  Chun-hsiung=Цзюньсюн, Chun-hung=Цзюньхун, Chun-kai=Цзюнькай, Chun-mei=Чуньмэй, Chun-mi=Чуньми
  Chun-mien=Чуньмянь, Chun-te=Чуньдэ, Chun-yang=Чуньян, Chun-yi=Цзюньи, Chun-ying=Чуньин
  Chun-yu=Цзюньюй, Chung-chuan=Чжунцюань, Chung-hsiao=Чжунсяо, Chung-hua=Чжунхуа, Chung-ku=Чунгу
  Chung-mei=Чжунмэй, Chung-ming=Чжунмин, Chung-wei=Чжунвэй, Chung-yen=Чжунъянь, Chung-yi=Чжунъи
  Chung-yu=Чунъюй, Chung-yuan=Чжунъюань, En-tzu=Эньцы, Fa-chien=Фацянь, Fa-shan=Фашань
  Fa-yen=Фаянь, Fan-erh=Фаньэр, Fang-hua=Фанхуа, Fang-jui=Фанжуй, Fang-mei=Фанмэй
  Fang-pei=Фанпэй, Fang-tuan=Фандуань, Fang-yi=Фанъи, Feng-chen=Фэнчжэнь, Feng-chia=Фэнцзя
  Feng-chih=Фэнчи, Feng-hui=Фэнхуэй, Feng-lun=Фэнлунь, Feng-yi=Фэнъи, Fo-hsiu=Фосю
  Fu-chen=Фучжэнь, Fu-cheng=Фучжэн, Fu-chiang=Фуцзян, Fu-hsing=Фусин, Fu-mei=Фумэй
  Hai-chuan=Хайчуань, Hai-ling=Хайлин, Han-chang=Ханьчжан, Hao-yu=Хаоюй, Heng-po=Хэнбо
  Hsi-huang=Сихуан, Hsi-meng=Симэн, Hsi-tseng=Сицэн, Hsiang-chun=Сянцзюнь, Hsiang-lung=Сянлун
  Hsiao-ching=Сяоцин, Hsiao-li=Сяоли, Hsiao-wan=Сяовань, Hsiao-yun=Сяоюнь, Hsien-jung=Сяньжун
  Hsien-tang=Сяньтан, Hsien-ying=Сяньин, Hsin-hui=Синьхуэй, Hsin-yu=Синьюй, Hsing-hua=Синхуа
  Hsing-yu=Синъюй, Hsiu-chu=Сючжу, Hsiu-fen=Сюфэнь, Hsiu-hua=Сюхуа, Hsiu-wen=Сювэнь
  Hsiu-ying=Сюин, Hua-chen=Хуачжэнь, Hua-chiang=Хуацзян, Hua-erh=Хуаэр, Hua-huan=Хуахуань
  Hua-nien=Хуанянь, Hua-yen=Хуаянь, Huai-feng=Хуайфэн, Huan-fang=Хуаньфан, Huan-tai=Хуаньтай
  Hui-chen=Хуэйчжэнь, Hui-chi=Хуэйцзи, Hui-ching=Хуэйцин, Hui-erh=Хуэйэр, Hui-kung=Хуэйгун
  Hui-lin=Хуэйлинь, Hui-ling=Хуэйлин, Hui-shu=Хуэйшу, Hui-tuan=Хуэйдуань, Hui-tung=Хуэйтун
  Hui-wen=Хуэйвэнь, Hung-chih=Хунчжи, Hung-chiu=Хунцю, Hung-hsiang=Хунсян, Hung-yi=Хунъи
  Huo-shen=Хошэнь, Jen-lung=Жэньлун, Jou-tse=Жоуцзэ, Ju-lin=Жулинь, Ju-lung=Жулун, Ju-shih=Жуши
  Jui-chu=Жуйчжу, Jui-yueh=Жуйюэ, Jung-tai=Жунтай, Kai-tai=Кайтай, Kai-wen=Кайвэнь
  Kan-erh=Ганьэр, Ko-tsang=Кэцзан, Kua-yu=Гуаю, Kuan-kuan=Гуаньгуань, Kuan-ting=Гуаньтин
  Kuan-wei=Гуаньвэй, Kuan-ying=Гуаньин, Kuang-chi=Гуанци, Kuang-chien=Гуанцянь
  Kuang-ming=Гуанмин, Kuang-shih=Гуанши, Kuang-wen=Гуанвэнь, Kuang-yao=Гуанъяо, Kuang-yu=Гуанъюй
  Kuei-hua=Гуйхуа, Kuei-lan=Гуйлань, Kuei-mei=Гуймэй, Kuei-niang=Гуйнян, Kung-ho=Гунхэ
  Kung-sheng=Гуншэн, Kung-tsai=Гунцай, Kuo-chen=Гочжэнь, Kuo-jung=Гожун, Kuo-mei=Гомэй
  Lan-ying=Ланьин, Li-chen=Личжэнь, Li-chin=Лицинь, Li-chun=Лицзюнь, Li-hua=Лихуа, Li-ling=Лилин
  Li-ting=Литин, Li-ying=Лиин, Ling-yi=Линъи, Ling-yun=Линъюнь, Man-kuei=Маньгуй
  Man-ting=Маньтин, Mei-chi=Мэйци, Mei-chiao=Мэйцяо, Mei-chu=Мэйчжу, Mei-feng=Мэйфэн
  Mei-hua=Мэйхуа, Mei-hui=Мэйхуэй, Mei-lan=Мэйлань, Mei-ling=Мэйлин, Mei-yu=Мэйюй
  Meng-lan=Мэнлань, Mi-chien=Мицзянь, Miao-chen=Мяочжэнь, Miao-ching=Мяоцзин, Miao-hui=Мяохуэй
  Ming-chang=Минчан, Ming-chi=Минци, Ming-chin=Минцзинь, Ming-chung=Минчжун, Ming-shih=Минши
  Ming-yi=Минъи, Nan-ying=Наньин, Nang-hsien=Нансянь, Pa-niang=Банян, Pai-men=Баймэнь
  Pan-pan=Паньпань, Pao-chen=Баочэнь, Pei-chen=Пэйчжэнь, Pei-hsuan=Пэйсюань, Pei-lin=Пэйлинь
  Pei-shan=Пэйшань, Pei-ying=Пэйин, Pei-yu=Пэйюй, Pei-yun=Пэйюнь, Pen-chou=Бэньчжоу
  Pen-jou=Бэньжоу, Pi-chu=Бичжу, Pi-hai=Бихай, Pi-shan=Бишань, Ping-chung=Бинчжун
  Ping-yun=Бинъюнь, Po-wei=Бовэй, Po-yu=Боюй, San-lien=Саньлянь, Shan-chung=Шаньчжун
  Shen-yi=Шэньи, Shih-chang=Шичан, Shih-chen=Шичжэнь, Shih-chi=Шицзи, Shih-chieh=Шицзе
  Shih-chin=Шицзинь, Shih-chun=Шичунь, Shih-chung=Шичжун, Shih-fang=Шифан, Shih-heng=Шихэн
  Shih-hsi=Шиси, Shih-hsien=Шисянь, Shih-hsiung=Шисюн, Shih-hsun=Шисюнь, Shih-jen=Шижэнь
  Shih-jung=Шижун, Shih-lien=Шилянь, Shih-lin=Шилинь, Shih-yi=Шии, Shih-ying=Шиин, Shih-yu=Шиюй
  Shou-chen=Шоучжэнь, Shou-hsin=Шоусинь, Shou-ling=Шоулин, Shu-chen=Шучжэнь, Shu-chi=Шуци
  Shu-chin=Шуцинь, Shu-chuan=Шуцзюань, Shu-fen=Шуфэнь, Shu-hsi=Шуси, Shu-hsiu=Шусю, Shu-hua=Шухуа
  Shu-hui=Шухуэй, Shu-kuei=Шугуй, Shu-lan=Шулань, Shu-lin=Шулинь, Shu-mei=Шумэй, Shu-ying=Шуин
  Su-chen=Сучжэнь, Su-hsin=Сусинь, Su-mei=Сумэй, Sung-nien=Суннянь, Szu-chen=Сычжэнь
  Szu-chi=Сыци, Szu-hsuan=Сысюань, Szu-yu=Сыюй, Ta-cheng=Дачэн, Ta-ching=Дацзин, Ta-chun=Дачунь
  Ta-chung=Дачжун, Ta-kai=Дакай, Ta-shou=Дашоу, Ta-yun=Даюнь, Tai-ching=Дайцин, Tai-yuan=Тайюань
  Tan-hsien=Даньсянь, Tang-wu=Данъу, Tao-chien=Даоцзянь, Tao-jou=Даожоу, Tao-kang=Даокан
  Tao-kao=Даогао, Tao-kuei=Даогуй, Tao-ning=Даонин, Tao-sheng=Даошэн, Tao-yun=Даоюнь
  Tao-yung=Даоюн, Te-chai=Дэчай, Te-cheng=Дэчжэн, Te-chiung=Дэцюн, Te-fang=Дэфан, Te-fen=Дэфэнь
  Te-jou=Дэжоу, Te-jung=Дэжун, Te-pin=Дэпинь, Te-sheng=Дэшэн, Te-sun=Дэсунь, Te-tsao=Дэцао
  Te-yao=Дэяо, Te-yin=Дэинь, Teng-chiao=Тэнцзяо, Ti-ching=Дицин, Ti-niang=Динян
  Ting-chieh=Тинцзе, Ting-heng=Динхэн, Ting-kuei=Тингуй, Ting-li=Тинли, Ting-shan=Тиншань
  Ting-yu=Тинъюй, Tsai-chih=Цайчжи, Tsai-fu=Цайфу, Tsai-wei=Цайвэй, Tsan-sheng=Цаньшэн
  Tsu-nien=Цзунянь, Tsui-feng=Цуйфэн, Tsui-hsia=Цуйся, Tsui-ko=Цуйгэ, Tsung-ming=Цзунмин
  Tsung-yuan=Цзунъюань, Tuan-sheng=Дуаньшэн, Tuan-shu=Дуаньшу, Tung-an=Дунъань
  Tung-chen=Дунчжэнь, Tzu-chen=Цзычжэнь, Tzu-ching=Цзыцин, Tzu-hsuan=Цзысюань, Tzu-shun=Цышунь
  Tzu-wei=Цзывэй, Tzu-ying=Цзыин, Wan-fang=Ваньфан, Wan-ting=Ваньтин, Wang-cheng=Ванчэн
  Wei-cheng=Вэйчэн, Wei-chieh=Вэйцзе, Wei-chuan=Вэйцюань, Wei-chung=Вэйчжун, Wei-lin=Вэйлинь
  Wei-ling=Вэйлин, Wei-ting=Вэйтин, Wei-yi=Вэйи, Wen-chi=Вэньци, Wen-chung=Вэньчжун
  Wen-hsiung=Вэньсюн, Wen-hsuan=Вэньсюань, Wen-huan=Вэньхуань, Wen-hui=Вэньхуэй, Wen-ling=Вэньлин
  Ya-ching=Яцин, Ya-hui=Яхуэй, Ya-ting=Ятин, Yi-chen=Ичжэнь, Yi-chieh=Ицзе, Yi-chih=Ичжи
  Yi-chuan=Ицюань, Yi-chun=Ицзюнь, Yi-feng=Ифэн, Yi-hsien=Исянь, Yi-ting=Итин, Yi-ying=Иин
  Ying-lin=Инлинь, Ying-lung=Инлун, Ying-sheng=Иншэн, Ying-yuan=Инъюань, Yu-chen=Юйчжэнь
  Yu-cheng=Юйчэн, Yu-chi=Юйци, Yu-ching=Юйцзин, Yu-hsia=Юйся, Yu-hsiang=Юйсян, Yu-hsiu=Юйсю
  Yu-hsuan=Юйсюань, Yu-jen=Юйжэнь, Yu-kai=Юйкай, Yu-mei=Юймэй, Yu-niang=Юйнян, Yu-ting=Юйтин
  Yuan-chih=Юаньчжи, Yuan-hsi=Юаньси, Yuan-su=Юаньсу, Yuan-yuan=Юаньюань, Yueh-hsia=Юэся
  Yun-hui=Юньхуэй, Yun-sheng=Юньшэн, Yun-ying=Юньин, Yun-yu=Юньюй, Yung-chi=Юнцзи
  Yung-chin=Юнцзинь, Yung-ching=Юнцин, Yung-hsi=Юнси, Yung-hua=Юнхуа
`);

/** Из нескольких чтений взято частое: `Chang` — «Чжан», `Hsu` — «Сюй». */
export const surnames = dictionary(`
  Chan=Чжань, Chang=Чжан, Chao=Чжао, Chen=Чэнь, Cheng=Чжэн, Chi=Цзи, Chiang=Цзян, Chiao=Цяо
  Chien=Цзянь, Chin=Цзинь, Chiou=Цю, Chiu=Цю, Cho=Чжо, Chou=Чжоу, Chu=Чжу, Chuang=Чжуан
  Chung=Чжун, Fan=Фань, Fang=Фан, Fei=Фэй, Fu=Фу, Hao=Хао, Ho=Хэ, Hong=Хун, Hou=Хоу, Hsi=Си
  Hsia=Ся, Hsiang=Сян, Hsiao=Сяо, Hsieh=Се, Hsing=Син, Hsu=Сюй, Hsueh=Сюэ, Hu=Ху, Hua=Хуа
  Huang=Хуан, Hung=Хун, Huo=Хо, Hwang=Хуан, Jan=Жань, Jang=Чжан, Jen=Жэнь, Ju=Жу, Juan=Жуань
  Kang=Кан, Kao=Гао, Keng=Гэн, Ko=Кэ, Ku=Гу, Kuan=Гуань, Kuang=Куан, Kung=Гун, Kuo=Го, Lai=Лай
  Lan=Лань, Lee=Ли, Lei=Лэй, Li=Ли, Liang=Лян, Liao=Ляо, Lien=Лянь, Lin=Линь, Ling=Лин, Liou=Лю
  Liu=Лю, Lo=Ло, Lu=Лу, Lung=Лун, Ma=Ма, Mai=Май, Mei=Мэй, Mo=Мо, Ni=Ни, Nieh=Не, Niu=Ню, Ou=Оу
  Pai=Бай, Pan=Пань, Pang=Пан, Pei=Пэй, Peng=Пэн, Perng=Пэн, Shao=Шао, Shen=Шэнь, Sheng=Шэн
  Shih=Ши, Su=Су, Sun=Сунь, Sung=Сун, Tai=Дай, Tang=Тан, Tao=Тао, Teng=Дэн, Tien=Тянь, Ting=Дин
  Tsai=Цай, Tsao=Цао, Tseng=Цзэн, Tso=Цзо, Tsou=Цзоу, Tsui=Цуй, Tu=Ду, Tuan=Дуань, Tung=Дун
  Tzeng=Цзэн, Wan=Вань, Wang=Ван, Wei=Вэй, Wen=Вэнь, Weng=Вэн, Wu=У, Yang=Ян, Yao=Яо, Yeh=Е
  Yen=Янь, Yin=Инь, Ying=Ин, Yu=Юй, Yuan=Юань
`);
