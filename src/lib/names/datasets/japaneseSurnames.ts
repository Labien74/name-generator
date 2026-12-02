// Japanese surnames from shuheilocale/japanese-personal-name-dataset.
//
//   https://github.com/shuheilocale/japanese-personal-name-dataset
//   MIT License, Copyright (c) 2022 shuheilocale
//
// Same source and licence as the Japanese given names in japaneseNames.ts.
// The upstream file carries an estimated number of bearers per surname and is
// sorted by it, so these are the 250 most common Japanese surnames rather than
// an arbitrary slice.
//
// Why: the CC0 dataset gave Japan 112 surnames. Romaji is normalised from the
// upstream wapuro style to Hepburn with macrons (satou -> Satō), as for the
// given names. One exception is handled by hand: "inoue" is i-no-u-e, not a
// long o, so it stays Inoue rather than becoming Inōe.
export const japaneseSurnames: string[] = [
  "Satō", "Suzuki", "Takahashi", "Tanaka", "Itō", "Watanabe", "Yamamoto",
  "Nakamura", "Kobayashi", "Katō", "Yoshida", "Yamada", "Sasaki",
  "Yamaguchi", "Matsumoto", "Inoue", "Kimura", "Hayashi", "Saitō",
  "Shimizu", "Yamazaki", "Mori", "Ikeda", "Hashimoto", "Abe", "Ishikawa",
  "Yamashita", "Nakajima", "Ishii", "Ogawa", "Maeda", "Okada", "Hasegawa",
  "Fujita", "Gotō", "Kondō", "Murakami", "Endō", "Aoki", "Sakamoto",
  "Fukuda", "Ōta", "Nishimura", "Fujii", "Okamoto", "Fujiwara", "Kaneko",
  "Miura", "Nakano", "Nakagawa", "Harada", "Matsuda", "Takeuchi", "Ono",
  "Tamura", "Nakayama", "Wada", "Ishida", "Morita", "Ueda", "Hara",
  "Uchida", "Shibata", "Sakai", "Miyazaki", "Yokoyama", "Takagi", "Andō",
  "Miyamoto", "Ōno", "Kojima", "Kudō", "Taniguchi", "Imai", "Takada",
  "Masuda", "Maruyama", "Sugiyama", "Murata", "Ōtsuka", "Arai", "Fujimoto",
  "Koyama", "Hirano", "Kōno", "Ueno", "Takeda", "Noguchi", "Matsui",
  "Chiba", "Sugawara", "Iwasaki", "Kubo", "Kinoshita", "Sano", "Nomura",
  "Matsuo", "Kikuchi", "Sugimoto", "Ichikawa", "Furukawa", "Ōnishi",
  "Shimada", "Mizuno", "Sakurai", "Watabe", "Takano", "Yoshikawa",
  "Yamauchi", "Nishida", "Iida", "Komatsu", "Nishikawa", "Kitamura",
  "Yasuda", "Igarashi", "Kawaguchi", "Hirata", "Seki", "Nakada", "Kubota",
  "Higashi", "Hattori", "Iwata", "Kawasaki", "Tsuchiya", "Fukushima",
  "Honda", "Higuchi", "Tsuji", "Akiyama", "Taguchi", "Nagai", "Yamanaka",
  "Nakanishi", "Yoshimura", "Kawakami", "Matsuoka", "Hamada", "Ōhashi",
  "Ishihara", "Baba", "Morimoto", "Yano", "Matsushita", "Asano", "Hoshino",
  "Yoshioka", "Ōkubo", "Koike", "Noda", "Araki", "Matsūra", "Kumagai",
  "Ōtani", "Naitō", "Kuroda", "Ozaki", "Mochizuki", "Kawamura", "Nagata",
  "Matsumura", "Hori", "Tanabe", "Sugano", "Ōshima", "Hirai", "Nishiyama",
  "Hayakawa", "Kurihara", "Hirose", "Yokota", "Ishibashi", "Iwamoto",
  "Hagiwara", "Katayama", "Sekiguchi", "Miyata", "Ōishi", "Honma",
  "Takayama", "Sudō", "Yoshino", "Okazaki", "Oda", "Kamata", "Uehara",
  "Shinohara", "Konishi", "Matsubara", "Fukui", "Koga", "Ōmori", "Narita",
  "Koizumi", "Minami", "Okumura", "Uchiyama", "Miyake", "Kuwabara",
  "Sawada", "Oka", "Kawashima", "Kataoka", "Tomita", "Okuda", "Yagi",
  "Sugiura", "Matsunaga", "Kitagawa", "Ozawa", "Sekine", "Hirayama",
  "Makino", "Kawai", "Shiroishi", "Imamura", "Terada", "Aoyama", "Nakao",
  "Ogura", "Shibuya", "Uemura", "Onodera", "Ōyama", "Okamura", "Sakaguchi",
  "Adachi", "Tada", "Amano", "Nemoto", "Sakuma", "Toyoda", "Murayama",
  "Tsunoda", "Iizuka", "Tajima", "Nishi", "Mutō", "Miyashita", "Shirai",
  "Tsukamoto", "Kodama", "Sakata", "Enomoto", "Mizutani", "Kamiya",
  "Ohara", "Ogasawara", "Okabe",
];
