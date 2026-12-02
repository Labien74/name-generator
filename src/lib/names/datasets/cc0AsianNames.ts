// Chinese and Indian given names, both from CC0 deposits in Harvard
// Dataverse. These were the two thinnest regions in the whole set: China had
// 40 given names in total and India 70, so picking either gave the same
// handful back every time.
//
// China — Shi and Tong, "An Open Dataset of Chinese Name-to-Gender
// Associations" (Scientific Data, 2025), https://doi.org/10.7910/DVN/UAARYY,
// CC0 1.0. The PinyinGender file holds 96,798 romanised given names with the
// number of men and women carrying each. Taken by frequency, keeping only
// the strongly gendered ones (90% or more one way), because the rest are
// genuinely unisex and would land on the wrong character half the time.
//
// Worth knowing about the Chinese list: it covers living people, so Jianguo
// and Weidong rank high — names of the 1950s to 70s. Those people are alive
// now, which is what a 21st-century cell holds, but they are not what a child
// born today is called.
//
// India — naampy electoral-roll tables, https://doi.org/10.7910/DVN/WZGJBM,
// CC0 1.0, via https://github.com/appeler/naampy (MIT, for the code).
//
// Coverage limit worth knowing: the deposit covers 12 states, and Andhra
// Pradesh supplies 21 million of the records against about one million for
// the next largest. There is no Uttar Pradesh, Maharashtra, Tamil Nadu,
// Bengal, Punjab or Kerala. Names are therefore taken per state rather than
// by overall rank — ranking the lot gave a Telugu list wearing the label
// "India".

export const chineseMale: string[] = [
  "Yong", "Jian", "Bin", "Tao", "Qiang", "Gang", "Peng", "Chao", "Liang",
  "Hao", "Jianjun", "Jianguo", "Kai", "Zhiqiang", "Cheng", "Dong",
  "Xiaodong", "Zhigang", "Long", "Weidong", "Zhiyong", "Jianfeng",
  "Jianming", "Zhijun", "Sheng", "Jianzhong", "Haijun", "Guoqiang",
  "Guoqing", "Hongjun", "Yongjun", "Zhong", "Hai", "Jianwei", "Haifeng",
  "Yongsheng", "Jianxin", "Haitao", "Zhiming", "Jiang", "Zhiwei", "Song",
  "Haibo", "Guoliang", "Guojun", "Quan", "Wenbin", "Xiaolong", "Weimin",
  "Zhiguo", "Junjie", "Biao", "Pengfei", "Shuai", "Jinlong", "Junfeng",
  "Weiguo", "Hongliang", "Hailong", "Hongbin", "Dongsheng", "Guang",
  "Yongqiang", "Shengli", "Guanghui", "Guangming", "Weiming", "Yonggang",
  "Hongtao", "Weifeng", "Jianqiang", "Xudong", "Jianbo", "Chunsheng",
  "Wensheng", "Haibin", "Guodong", "Jinsheng", "Xiaobing", "Yongming",
  "Shijun", "Dawei", "Wenlong", "Jianwen", "Zhijian", "Zhiyuan", "Guohui",
  "Jiansheng", "Jinming", "Yulong", "Xiangyang", "Xiangdong", "Xiaobin",
  "Guosheng", "Junwei", "Zhicheng", "Yiming", "Xiaoyong", "Jinliang",
  "Desheng", "Zhibin", "Xiong", "Weiqiang", "Weizhong", "Fusheng",
  "Wenming", "Jianlin", "Hongsheng", "Yongliang", "Kui", "Dejun",
  "Xiaogang", "Guofu", "Yunlong", "Xinmin", "Wenzhong", "Jiandong",
  "Zhiwen", "Hongbing", "Guomin",
];

export const chineseFemale: string[] = [
  "Juan", "Xia", "Xiaoyan", "Lili", "Mei", "Lijuan", "Hongmei", "Xiaoling",
  "Xiaomei", "Dongmei", "Xiuying", "Chunyan", "Yumei", "Hongxia",
  "Xiaoying", "Lina", "Chunmei", "Lan", "Xuemei", "Tingting", "Yulan",
  "Xiaoqin", "Liying", "Guiying", "Xiuhua", "Yanli", "Lingling", "Shuqin",
  "Lixia", "Yanling", "Yuqin", "Fengying", "Hongying", "Xiumei", "Yuying",
  "Xiulan", "Xiaoxia", "Xiuzhen", "Meihua", "Haixia", "Yanyan", "Lifang",
  "Xiuqin", "Guilan", "Meiying", "Shuzhen", "Yali", "Shuying", "Xiaojuan",
  "Xiaolan", "Caixia", "Xiuli", "Dandan", "Yuxia", "Meiling", "Limei",
  "Liqin", "Yingying", "Huifang", "Shanshan", "Jinmei", "Guizhen",
  "Wenjuan", "Yanmei", "Yanfang", "Xiufang", "Chunxia", "Yanxia", "Lizhen",
  "Xiuyun", "Fengqin", "Huiying", "Xiujuan", "Meifang", "Guiqin",
  "Huiling", "Shulan", "Shumei", "Yongmei", "Xiuling", "Fangfang", "Yaqin",
  "Huijuan", "Chunying", "Lanying", "Huiqin", "Fen", "Xiurong", "Suzhen",
  "Huizhen", "Chunling", "Xueying", "Yunxia", "Meizhen", "Guizhi", "Suqin",
  "Cuiping", "Yulian", "Chunlan", "Shufen", "Fenglan", "Aiqin", "Shuxia",
  "Caiyun", "Caihong", "Lifen", "Meili", "Meijuan", "Jianmei", "Fengxia",
  "Ailing", "Meirong", "Jinlan", "Shujuan", "Juanjuan", "Yufen", "Xiufen",
  "Meilan", "Fengmei", "Guifen",
];

export const indianMale: string[] = [
  "Abdul", "Mohammed", "Sanjay", "Rajesh", "Sunil", "Saw", "Anil", "Ram",
  "Ranjit", "John", "Suresh", "Ashok", "Gopal", "Dilip", "Pradeep",
  "Swapan", "Ajay", "Manoj", "Deepak", "Nirmal", "Srinivasarao", "Ramesh",
  "Nagaraju", "Apparao", "Sathyanarayan", "Ravi", "Rambabu", "Raju",
  "Satyanarayana", "Srinivasa", "Subbarao", "Srinu", "Sreenivasulu",
  "Nagaswararao", "Prasad", "Ramarao", "Ramakrishna", "Venkateswarlu",
  "Enkateshwarlu", "Shrinu", "Arun", "Takar", "Kaling", "Vijay", "Prem",
  "Rajen", "Tani", "Santosh", "Pradip", "Kamal", "Babul", "Kumar", "Mohan",
  "Ajit", "Tajum", "Ganesh", "Bijoy", "Arjun", "Rakesh", "Binod",
  "Prakash", "Jose", "Krishna", "Antonio", "Anand", "Narayan", "Mahesh",
  "Francisco", "Chandrakant", "Anthony", "Pandurang", "Rajendra",
  "Gurudas", "Umesh", "Prashant", "Sandeep", "Joao", "Mahadev", "Nilesh",
  "Subhash", "Mohammad", "Ghulam", "Mohd", "Haji", "Ali", "Zakir", "Syed",
  "Ahmad", "Gulzar", "Sajjad", "Nisar", "Manzoor", "Shabeer", "Fida",
  "Lama", "Sadiq", "Asghar", "Akbar", "Nazir", "Khadim", "David", "James",
  "Lokho", "Joseph", "Solomon", "Samuel", "Peter", "Thangminlen", "Daniel",
  "Thomas", "Lunminthang", "Benjamin", "Tomba", "Robert", "Jacob", "Moses",
  "Paul", "Paominthang", "Muhamad", "Seiminthang", "Francis", "Shanbor",
  "Lamphrang", "Banteilang", "Shemphang", "Teiborlang", "George",
  "Michael", "Richard", "Aiborlang", "Pynshailang", "Rahul", "Donboklang",
  "Kitboklang", "Dominic", "Shanborlang", "Kyrshan", "Augustine", "Albert",
  "Teibor", "Lalremruata", "Lalawmpuia", "Laltanpuia", "Lalrinawma",
  "Lalmuanpuia", "Malsawmtluanga", "Lalnunmawia", "Vanlalruata",
  "Lalnuntluanga", "Vanlalhruaia", "Lalduhawma", "Lalrinchhana",
  "Lalchhanhima", "Lalhruaitluanga", "Lalmalsawma", "Lalhmachhuana",
  "Lalthlamuana", "Lalhriatpuia", "Lalruatfela", "Lalchhuanawma",
  "Mhathung", "Nchumbemo", "Ato", "Chuba", "Mughato", "Mhabemo",
  "Nzanthung", "Moba", "Nzanbemo", "Obed", "Abemo", "Chingmak", "Robin",
  "Akato", "Chenithung", "Zubemo", "Bendang", "Mhao", "Zubenthung",
  "Orenthung", "Mohamed", "Murugan", "Manikandan", "Saravanan", "Arumugam",
  "Sivakumar", "Karthikeyan", "Selvam", "Raja", "Sakthivel", "Ramalingam",
  "Natarajan", "Kannan", "Sekar", "Balamurugan", "Sankar", "Senthilkumar",
  "Shanmugam", "Velmurugan", "Perumal",
];

export const indianFemale: string[] = [
  "Laxmi", "Anita", "Sunita", "Mary", "Naw", "Geeta", "Sumitra", "Sabita",
  "Usha", "Saraswati", "Anjali", "Rita", "Shanti", "Pushpa", "Sandhya",
  "Meena", "Basanti", "Anima", "Seema", "Urmila", "Lakshmi", "Satyavathi",
  "Nagamani", "Ramanamma", "Varalakshmi", "Padma", "Parvathi", "Kumari",
  "Lakshmidevi", "Venkatalakshmi", "Narayanamma", "Jyothi", "Devi",
  "Subbamma", "Nagalakshmi", "Aruna", "Lakshmamma", "Sujatha", "Bhavani",
  "Jayamma", "Yapi", "Yajum", "Maya", "Mina", "Yami", "Rina", "Yama",
  "Yania", "Yater", "Yape", "Asha", "Yanga", "Yabom", "Rupa", "Sita",
  "Yapa", "Manju", "Yame", "Renu", "Yari", "Manisha", "Sangita",
  "Sangitaben", "Manishaben", "Maria", "Reshma", "Fatima", "Savita",
  "Sneha", "Pooja", "Sangeeta", "Sarita", "Deepa", "Rukmini", "Ana",
  "Priya", "Priyanka", "Parvati", "Supriya", "Smita", "Rekha", "Jyoti",
  "Surekha", "Kavita", "Zainab", "Zohra", "Sakinah", "Maryam", "Nargis",
  "Yangchan", "Ameena", "Dechen", "Kulsum", "Khatija", "Ruqayya", "Hamida",
  "Kaneez", "Kunzes", "Marzia", "Razia", "Hajra", "Hakima", "Haleema",
  "Tahira", "Miss", "Mrs", "Rajkumari", "Esther", "Thoibi", "Amina",
  "Ibemcha", "Mercy", "Lucy", "Elizabeth", "Lhingneikim", "Ruth", "Martha",
  "Mamtaj", "Nengneilhing", "Lily", "Hoinu", "Nemneilhing", "Rose",
  "Kaini", "Bina", "Ridalin", "Banisha", "Sabina", "Darihun", "Monika",
  "Linda", "Monica", "Regina", "Purnima", "Martina", "Kristina", "Lina",
  "Shidalin", "Santi", "Pdianghun", "Gita", "Merina", "Darisha",
  "Christina", "Lalremruati", "Lalnunmawii", "Lalmuanpuii", "Vanlalruati",
  "Lalawmpuii", "Laltanpuii", "Lalhlimpuii", "Lalchhanhimi", "Lalrinpuii",
  "Lalnunpuii", "Lalrinmawii", "Lalnuntluangi", "Lalrindiki",
  "Lalhmingmawii", "Lalduhawmi", "Laldinpuii", "Lalhmangaihi",
  "Lalhriatpuii", "Lalhmangaihzuali", "Malsawmtluangi", "Asangla", "Monyu",
  "Alemla", "Mhalo", "Amenla", "Abeni", "Narola", "Amongla", "Vitoli",
  "Nchumbeni", "Atoli", "Mhabeni", "Arenla", "Hotoli", "Mughali", "Alila",
  "Naro", "Viholi", "Nzanbeni", "Akali", "Vijayalakshmi", "Selvi",
  "Dhanalakshmi", "Jayalakshmi", "Sumathi", "Vijaya", "Shanthi", "Kavitha",
  "Jayanthi", "Rani", "Santhi", "Rajalakshmi", "Rajeswari", "Saroja",
  "Vasantha", "Latha", "Saraswathi", "Amudha", "Valli", "Geetha",
];
