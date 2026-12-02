// Japanese given names from shuheilocale/japanese-personal-name-dataset.
//
//   https://github.com/shuheilocale/japanese-personal-name-dataset
//   MIT License, Copyright (c) 2022 shuheilocale
//
// Same licence family as the fantasy names already in this project. The
// upstream data is cross-checked against Wikidata (CC0) and the National
// Diet Library Web NDL Authorities.
//
// Taken from the "popular subset" files (702 male and 241 female readings),
// sampled evenly across the alphabet so the result is not all A-names. The
// upstream romaji column is wapuro style (sou, fuuma, yuuki); it is
// normalised here to Hepburn with macrons (Sō, Fūma, Yūki) to match the
// style of the CC0 names already in japan_21st_century.
//
// Why: that cell held twenty names per gender, the thinnest in the set.

export const japaneseMale: string[] = [
  "Akio", "Akito", "Akihisa", "Akiyoshi", "Atsuo", "Atsunori", "Atsuya",
  "Ayataka", "Isami", "Ittetsu", "Eikichi", "Eita", "Kaito", "Kazushi",
  "Kazutomo", "Kazuhisa", "Kazuma", "Kazuyasu", "Katsutoshi", "Katsuhiro",
  "Kitarō", "Kimiharu", "Kiyotaka", "Kiyoharu", "Kinichi", "Kunishige",
  "Keichi", "Keisuke", "Keiya", "Kenshin", "Kenta", "Kōichi", "Kōji",
  "Kōdai", "Kotetsu", "Sadatsugu", "Sadamitsu", "Satoru", "Shigeo",
  "Shigetada", "Shigenari", "Shigehisa", "Shigemitsu", "Shigeyoshi",
  "Shuji", "Shuya", "Shunji", "Shōji", "Shinichi", "Shinji", "Junji",
  "Jirō", "Seikō", "Seiya", "Sōma", "Taiji", "Taichi", "Takashige",
  "Takatoshi", "Takanori", "Takahito", "Takamitsu", "Takayuki", "Takuhiro",
  "Takurō", "Takezō", "Takenori", "Takemasa", "Takeru", "Tadakazu",
  "Tadahiro", "Tatsuo", "Tatsunori", "Tatsuma", "Tatsuyoshi", "Daigo",
  "Chikara", "Tsuneaki", "Tetsuo", "Teruki", "Tōma", "Toshikazu",
  "Toshihide", "Toshiyuki", "Tomoki", "Tomonaga", "Tomoharu", "Tomohiro",
  "Tomoyasu", "Toyoshige", "Naotaka", "Naomichi", "Nagamasa", "Narihiro",
  "Nobuaki", "Nobuto", "Nobuya", "Norio", "Noriyuki", "Hayato", "Harunobu",
  "Haruyasu", "Hikaru", "Hideaki", "Hidetsugu", "Hidenobu", "Hideyuki",
  "Hyūga", "Hiroki", "Hirotaka", "Hironao", "Hirofumi", "Hiroyasu",
  "Makoto", "Masashi", "Masatomo", "Masahiko", "Masafumi", "Masayoshi",
  "Mamoru", "Mikihiro", "Mitsuharu", "Mitsuyoshi", "Mirai", "Munehisa",
  "Motoaki", "Motoharu", "Moriaki", "Yasukazu", "Yasuteru", "Yasuharu",
  "Yasumasa", "Yasuyoshi", "Yūki", "Yūsuke", "Yukio", "Yukihiro", "Yōichi",
  "Yoshio", "Yoshisuke", "Yoshitada", "Yoshitomo", "Yoshihiko", "Yoshifumi",
  "Yoshiyasu", "Rikuto", "Ryūta", "Ryōgo", "Reigo",
];

export const japaneseFemale: string[] = [
  "Ai", "Aika", "Aino", "Airi", "Akari", "Akiko", "Akina", "Akiho",
  "Akiyo", "Isuzu", "Ibuki", "Urara", "Eiko", "Etsuko", "Ema", "Emiri",
  "Eri", "Eriko", "Erina", "Kairi", "Kaori", "Kaoruko", "Kasumi",
  "Kazuko", "Kazuha", "Kazuyo", "Kana", "Kanae", "Kano", "Kayoko", "Kie",
  "Kimiko", "Kyōko", "Kiyoko", "Kirara", "Kirari", "Kuniko", "Kumiko",
  "Kureha", "Kei", "Kōme", "Kokoa", "Kotoha", "Konoha", "Koyuki",
  "Saori", "Sakiko", "Sakurako", "Sachiko", "Sachiyo", "Satoko", "Satomi",
  "Shiori", "Shizuko", "Shino", "Shiho", "Shihoko", "Junka",
  "Junko", "Suzue", "Suzuka", "Suzune", "Sumie", "Seiko", "Setsuko",
  "Takako", "Chiaki", "Chieko", "Chiemi", "Chikako", "Chisako", "Chinatsu",
  "Chihiro", "Tsukasa", "Tsubaki", "Tomoe", "Tomomi", "Nao", "Naoko",
  "Natsue", "Natsuki", "Natsumi", "Nanao", "Nanako", "Nahoko", "Nahomi",
  "Namiko", "Nene", "Nozomi", "Nobuko", "Noriko", "Hanako", "Haruno",
  "Harumi", "Hikari", "Hisae", "Hidemi", "Hinako", "Hinatsu", "Himika",
  "Hiroe", "Hiromi", "Fūko", "Fumie", "Hotaru", "Honoka", "Masa", "Mai",
  "Maika", "Mao", "Maki", "Masako", "Masumi", "Machiko", "Mahiro", "Maho",
  "Mie", "Mio", "Mika", "Miki", "Mikiko", "Misato", "Mutsumi", "Megu",
  "Moe", "Moemi", "Momoe", "Yasue", "Yasuko", "Yui", "Yuika", "Yuki",
  "Yōko", "Yoshie", "Rie", "Rio", "Rikako", "Riko", "Ritsuko",
  "Riho", "Runa", "Reiko", "Reira", "Rena", "Wakako", "Wakaba",
];
