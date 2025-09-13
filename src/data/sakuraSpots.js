// 日本櫻名所精選 - Cherry Blossom Famous Spots in Japan
// Based on Japan Cherry Blossom Association's selections and other authoritative sources

const sakuraSpots = [
  // 北海道 - Hokkaido
  {
    id: 1,
    name: "二十間桜並木",
    nameEn: "Nijukken Sakura Namiki Road",
    prefecture: "北海道",
    city: "新ひだか町",
    region: "hokkaido",
    visited: false
  },
  {
    id: 2,
    name: "松前公園",
    nameEn: "Matsumae Park",
    prefecture: "北海道",
    city: "松前町",
    region: "hokkaido",
    visited: false
  },

  // 東北 - Tohoku
  {
    id: 3,
    name: "芦野公園",
    nameEn: "Ashino Park",
    prefecture: "青森県",
    city: "五所川原市",
    region: "tohoku",
    visited: false
  },
  {
    id: 4,
    name: "弘前公園",
    nameEn: "Hirosaki Park",
    prefecture: "青森県",
    city: "弘前市",
    region: "tohoku",
    visited: false
  },
  {
    id: 5,
    name: "高松公園",
    nameEn: "Takamatsu Park",
    prefecture: "岩手県",
    city: "盛岡市",
    region: "tohoku",
    visited: false
  },
  {
    id: 6,
    name: "北上展勝地",
    nameEn: "Kitakami Tenshochi",
    prefecture: "岩手県",
    city: "北上市",
    region: "tohoku",
    visited: false
  },
  {
    id: 7,
    name: "船岡城址公園",
    nameEn: "Funaoka Castle Ruins Park",
    prefecture: "宮城県",
    city: "柴田町",
    region: "tohoku",
    visited: false
  },
  {
    id: 8,
    name: "角館武家屋敷",
    nameEn: "Kakunodate Samurai District",
    prefecture: "秋田県",
    city: "仙北市",
    region: "tohoku",
    visited: false
  },
  {
    id: 9,
    name: "千秋公園",
    nameEn: "Senshu Park",
    prefecture: "秋田県",
    city: "秋田市",
    region: "tohoku",
    visited: false
  },
  {
    id: 10,
    name: "真人公園",
    nameEn: "Mato Park",
    prefecture: "秋田県",
    city: "横手市",
    region: "tohoku",
    visited: false
  },
  {
    id: 11,
    name: "鶴岡公園",
    nameEn: "Tsuruoka Park",
    prefecture: "山形県",
    city: "鶴岡市",
    region: "tohoku",
    visited: false
  },
  {
    id: 12,
    name: "烏帽子山公園",
    nameEn: "Eboshiyama Park",
    prefecture: "山形県",
    city: "南陽市",
    region: "tohoku",
    visited: false
  },
  {
    id: 13,
    name: "三春滝桜",
    nameEn: "Miharu Takizakura",
    prefecture: "福島県",
    city: "三春町",
    region: "tohoku",
    visited: false
  },
  {
    id: 14,
    name: "霞ヶ城公園",
    nameEn: "Kasumigajo Park",
    prefecture: "福島県",
    city: "二本松市",
    region: "tohoku",
    visited: false
  },
  {
    id: 15,
    name: "鶴ヶ城公園",
    nameEn: "Tsurugajo Castle Park",
    prefecture: "福島県",
    city: "会津若松市",
    region: "tohoku",
    visited: false
  },

  // 関東 - Kanto
  {
    id: 16,
    name: "日立市かみね公園",
    nameEn: "Hitachi Kamine Park",
    prefecture: "茨城県",
    city: "日立市",
    region: "kanto",
    visited: false
  },
  {
    id: 17,
    name: "偕楽園",
    nameEn: "Kairakuen Garden",
    prefecture: "茨城県",
    city: "水戸市",
    region: "kanto",
    visited: false
  },
  {
    id: 18,
    name: "太平山県立自然公園",
    nameEn: "Ohirasan Prefectural Natural Park",
    prefecture: "栃木県",
    city: "栃木市",
    region: "kanto",
    visited: false
  },
  {
    id: 19,
    name: "日光街道桜並木",
    nameEn: "Nikko Kaido Cherry Tree Avenue",
    prefecture: "栃木県",
    city: "宇都宮市",
    region: "kanto",
    visited: false
  },
  {
    id: 20,
    name: "赤城南面千本桜",
    nameEn: "Akagi Nanmen Senbon Zakura",
    prefecture: "群馬県",
    city: "前橋市",
    region: "kanto",
    visited: false
  },
  {
    id: 21,
    name: "大宮公園",
    nameEn: "Omiya Park",
    prefecture: "埼玉県",
    city: "さいたま市",
    region: "kanto",
    visited: false
  },
  {
    id: 22,
    name: "熊谷桜堤",
    nameEn: "Kumagaya Sakura Tsutsumi",
    prefecture: "埼玉県",
    city: "熊谷市",
    region: "kanto",
    visited: false
  },
  {
    id: 23,
    name: "茂原公園",
    nameEn: "Mobara Park",
    prefecture: "千葉県",
    city: "茂原市",
    region: "kanto",
    visited: false
  },
  {
    id: 24,
    name: "泉自然公園",
    nameEn: "Izumi Natural Park",
    prefecture: "千葉県",
    city: "千葉市",
    region: "kanto",
    visited: false
  },
  {
    id: 25,
    name: "上野恩賜公園",
    nameEn: "Ueno Park",
    prefecture: "東京都",
    city: "台東区",
    region: "kanto",
    visited: false
  },
  {
    id: 26,
    name: "新宿御苑",
    nameEn: "Shinjuku Gyoen",
    prefecture: "東京都",
    city: "新宿区",
    region: "kanto",
    visited: false
  },
  {
    id: 27,
    name: "千鳥ヶ淵",
    nameEn: "Chidorigafuchi",
    prefecture: "東京都",
    city: "千代田区",
    region: "kanto",
    visited: false
  },
  {
    id: 28,
    name: "隅田公園",
    nameEn: "Sumida Park",
    prefecture: "東京都",
    city: "台東区",
    region: "kanto",
    visited: false
  },
  {
    id: 29,
    name: "井の頭恩賜公園",
    nameEn: "Inokashira Park",
    prefecture: "東京都",
    city: "武蔵野市",
    region: "kanto",
    visited: false
  },
  {
    id: 30,
    name: "小田原城址公園",
    nameEn: "Odawara Castle Park",
    prefecture: "神奈川県",
    city: "小田原市",
    region: "kanto",
    visited: false
  },
  {
    id: 31,
    name: "三ツ池公園",
    nameEn: "Mitsuike Park",
    prefecture: "神奈川県",
    city: "横浜市",
    region: "kanto",
    visited: false
  },

  // 中部 - Chubu
  {
    id: 32,
    name: "高田公園",
    nameEn: "Takada Park",
    prefecture: "新潟県",
    city: "上越市",
    region: "chubu",
    visited: false
  },
  {
    id: 33,
    name: "村松公園",
    nameEn: "Muramatsu Park",
    prefecture: "新潟県",
    city: "五泉市",
    region: "chubu",
    visited: false
  },
  {
    id: 34,
    name: "高岡古城公園",
    nameEn: "Takaoka Castle Park",
    prefecture: "富山県",
    city: "高岡市",
    region: "chubu",
    visited: false
  },
  {
    id: 35,
    name: "兼六園",
    nameEn: "Kenrokuen Garden",
    prefecture: "石川県",
    city: "金沢市",
    region: "chubu",
    visited: false
  },
  {
    id: 36,
    name: "足羽川桜並木",
    nameEn: "Asuwa River Cherry Blossom Road",
    prefecture: "福井県",
    city: "福井市",
    region: "chubu",
    visited: false
  },
  {
    id: 37,
    name: "大法師公園",
    nameEn: "Daihoshi Park",
    prefecture: "山梨県",
    city: "富士川町",
    region: "chubu",
    visited: false
  },
  {
    id: 38,
    name: "懐古園",
    nameEn: "Kaikoen Garden",
    prefecture: "長野県",
    city: "小諸市",
    region: "chubu",
    visited: false
  },
  {
    id: 39,
    name: "高遠城址公園",
    nameEn: "Takato Castle Site Park",
    prefecture: "長野県",
    city: "伊那市",
    region: "chubu",
    visited: false
  },
  {
    id: 40,
    name: "臥龍公園",
    nameEn: "Garyu Park",
    prefecture: "長野県",
    city: "須坂市",
    region: "chubu",
    visited: false
  },
  {
    id: 41,
    name: "霞間ヶ渓",
    nameEn: "Kasumagadani",
    prefecture: "岐阜県",
    city: "池田町",
    region: "chubu",
    visited: false
  },
  {
    id: 42,
    name: "根尾谷淡墨桜",
    nameEn: "Neodani Usuzumi Zakura",
    prefecture: "岐阜県",
    city: "本巣市",
    region: "chubu",
    visited: false
  },
  {
    id: 43,
    name: "新境川堤",
    nameEn: "Shinkyo River Bank",
    prefecture: "岐阜県",
    city: "各務原市",
    region: "chubu",
    visited: false
  },
  {
    id: 44,
    name: "冨士霊園",
    nameEn: "Fuji Reien",
    prefecture: "静岡県",
    city: "小山町",
    region: "chubu",
    visited: false
  },
  {
    id: 45,
    name: "静岡市駿府城公園",
    nameEn: "Sunpu Castle Park",
    prefecture: "静岡県",
    city: "静岡市",
    region: "chubu",
    visited: false
  },
  {
    id: 46,
    name: "鶴舞公園",
    nameEn: "Tsurumai Park",
    prefecture: "愛知県",
    city: "名古屋市",
    region: "chubu",
    visited: false
  },
  {
    id: 47,
    name: "山崎川四季の道",
    nameEn: "Yamazaki River Shiki no Michi",
    prefecture: "愛知県",
    city: "名古屋市",
    region: "chubu",
    visited: false
  },

  // 関西 - Kansai
  {
    id: 48,
    name: "三多気",
    nameEn: "Mitaki",
    prefecture: "三重県",
    city: "津市",
    region: "kansai",
    visited: false
  },
  {
    id: 49,
    name: "宮川堤",
    nameEn: "Miyagawa Bank",
    prefecture: "三重県",
    city: "伊勢市",
    region: "kansai",
    visited: false
  },
  {
    id: 50,
    name: "豊公園",
    nameEn: "Houkoen Park",
    prefecture: "滋賀県",
    city: "長浜市",
    region: "kansai",
    visited: false
  },
  {
    id: 51,
    name: "海津大崎",
    nameEn: "Kaizu Osaki",
    prefecture: "滋賀県",
    city: "高島市",
    region: "kansai",
    visited: false
  },
  {
    id: 52,
    name: "嵐山",
    nameEn: "Arashiyama",
    prefecture: "京都府",
    city: "京都市",
    region: "kansai",
    visited: false
  },
  {
    id: 53,
    name: "醍醐寺",
    nameEn: "Daigoji Temple",
    prefecture: "京都府",
    city: "京都市",
    region: "kansai",
    visited: false
  },
  {
    id: 54,
    name: "円山公園",
    nameEn: "Maruyama Park",
    prefecture: "京都府",
    city: "京都市",
    region: "kansai",
    visited: false
  },
  {
    id: 55,
    name: "哲学の道",
    nameEn: "Philosopher's Path",
    prefecture: "京都府",
    city: "京都市",
    region: "kansai",
    visited: false
  },
  {
    id: 56,
    name: "笠置山自然公園",
    nameEn: "Kasagiyama Natural Park",
    prefecture: "京都府",
    city: "笠置町",
    region: "kansai",
    visited: false
  },
  {
    id: 57,
    name: "大阪城公園",
    nameEn: "Osaka Castle Park",
    prefecture: "大阪府",
    city: "大阪市",
    region: "kansai",
    visited: false
  },
  {
    id: 58,
    name: "万博記念公園",
    nameEn: "Expo '70 Commemorative Park",
    prefecture: "大阪府",
    city: "吹田市",
    region: "kansai",
    visited: false
  },
  {
    id: 59,
    name: "造幣局桜の通り抜け",
    nameEn: "Japan Mint Sakura-no-Toorinuke",
    prefecture: "大阪府",
    city: "大阪市",
    region: "kansai",
    visited: false
  },
  {
    id: 60,
    name: "夙川河川敷緑地",
    nameEn: "Shukugawa Riverside Green Space",
    prefecture: "兵庫県",
    city: "西宮市",
    region: "kansai",
    visited: false
  },
  {
    id: 61,
    name: "姫路城",
    nameEn: "Himeji Castle",
    prefecture: "兵庫県",
    city: "姫路市",
    region: "kansai",
    visited: false
  },
  {
    id: 62,
    name: "明石公園",
    nameEn: "Akashi Park",
    prefecture: "兵庫県",
    city: "明石市",
    region: "kansai",
    visited: false
  },
  {
    id: 63,
    name: "奈良公園",
    nameEn: "Nara Park",
    prefecture: "奈良県",
    city: "奈良市",
    region: "kansai",
    visited: false
  },
  {
    id: 64,
    name: "郡山城跡",
    nameEn: "Koriyama Castle Ruins",
    prefecture: "奈良県",
    city: "大和郡山市",
    region: "kansai",
    visited: false
  },
  {
    id: 65,
    name: "吉野山",
    nameEn: "Mount Yoshino",
    prefecture: "奈良県",
    city: "吉野町",
    region: "kansai",
    visited: false
  },
  {
    id: 66,
    name: "根来寺",
    nameEn: "Negoroji Temple",
    prefecture: "和歌山県",
    city: "岩出市",
    region: "kansai",
    visited: false
  },
  {
    id: 67,
    name: "紀三井寺",
    nameEn: "Kimiidera Temple",
    prefecture: "和歌山県",
    city: "和歌山市",
    region: "kansai",
    visited: false
  },

  // 中国 - Chugoku
  {
    id: 68,
    name: "鳥取城跡・久松公園",
    nameEn: "Tottori Castle Ruins & Kyusho Park",
    prefecture: "鳥取県",
    city: "鳥取市",
    region: "chugoku",
    visited: false
  },
  {
    id: 69,
    name: "打吹公園",
    nameEn: "Utsubuki Park",
    prefecture: "鳥取県",
    city: "倉吉市",
    region: "chugoku",
    visited: false
  },
  {
    id: 70,
    name: "松江城山公園",
    nameEn: "Matsue Shiroyama Park",
    prefecture: "島根県",
    city: "松江市",
    region: "chugoku",
    visited: false
  },
  {
    id: 71,
    name: "斐伊川堤防桜並木",
    nameEn: "Hii River Bank Cherry Blossom Avenue",
    prefecture: "島根県",
    city: "雲南市",
    region: "chugoku",
    visited: false
  },
  {
    id: 72,
    name: "津山城（鶴山公園）",
    nameEn: "Tsuyama Castle (Kakuzan Park)",
    prefecture: "岡山県",
    city: "津山市",
    region: "chugoku",
    visited: false
  },
  {
    id: 73,
    name: "岡山後楽園",
    nameEn: "Okayama Korakuen Garden",
    prefecture: "岡山県",
    city: "岡山市",
    region: "chugoku",
    visited: false
  },
  {
    id: 74,
    name: "千光寺公園",
    nameEn: "Senkoji Park",
    prefecture: "広島県",
    city: "尾道市",
    region: "chugoku",
    visited: false
  },
  {
    id: 75,
    name: "上野公園",
    nameEn: "Ueno Park",
    prefecture: "広島県",
    city: "庄原市",
    region: "chugoku",
    visited: false
  },
  {
    id: 76,
    name: "平和記念公園",
    nameEn: "Peace Memorial Park",
    prefecture: "広島県",
    city: "広島市",
    region: "chugoku",
    visited: false
  },
  {
    id: 77,
    name: "錦帯橋",
    nameEn: "Kintaikyo Bridge",
    prefecture: "山口県",
    city: "岩国市",
    region: "chugoku",
    visited: false
  },

  // 四国 - Shikoku
  {
    id: 78,
    name: "西部公園",
    nameEn: "Seibu Park",
    prefecture: "徳島県",
    city: "徳島市",
    region: "shikoku",
    visited: false
  },
  {
    id: 79,
    name: "琴弾公園",
    nameEn: "Kotohiki Park",
    prefecture: "香川県",
    city: "観音寺市",
    region: "shikoku",
    visited: false
  },
  {
    id: 80,
    name: "栗林公園",
    nameEn: "Ritsurin Garden",
    prefecture: "香川県",
    city: "高松市",
    region: "shikoku",
    visited: false
  },
  {
    id: 81,
    name: "松山城",
    nameEn: "Matsuyama Castle",
    prefecture: "愛媛県",
    city: "松山市",
    region: "shikoku",
    visited: false
  },
  {
    id: 82,
    name: "牧野公園",
    nameEn: "Makino Park",
    prefecture: "高知県",
    city: "佐川町",
    region: "shikoku",
    visited: false
  },

  // 九州 - Kyushu
  {
    id: 83,
    name: "小倉城",
    nameEn: "Kokura Castle",
    prefecture: "福岡県",
    city: "北九州市",
    region: "kyushu",
    visited: false
  },
  {
    id: 84,
    name: "西公園",
    nameEn: "Nishi Park",
    prefecture: "福岡県",
    city: "福岡市",
    region: "kyushu",
    visited: false
  },
  {
    id: 85,
    name: "秋月城跡",
    nameEn: "Akizuki Castle Ruins",
    prefecture: "福岡県",
    city: "朝倉市",
    region: "kyushu",
    visited: false
  },
  {
    id: 86,
    name: "唐津城",
    nameEn: "Karatsu Castle",
    prefecture: "佐賀県",
    city: "唐津市",
    region: "kyushu",
    visited: false
  },
  {
    id: 87,
    name: "大村公園",
    nameEn: "Omura Park",
    prefecture: "長崎県",
    city: "大村市",
    region: "kyushu",
    visited: false
  },
  {
    id: 88,
    name: "立岡自然公園",
    nameEn: "Tatsuoka Natural Park",
    prefecture: "熊本県",
    city: "宇土市",
    region: "kyushu",
    visited: false
  },
  {
    id: 89,
    name: "熊本城",
    nameEn: "Kumamoto Castle",
    prefecture: "熊本県",
    city: "熊本市",
    region: "kyushu",
    visited: false
  },
  {
    id: 90,
    name: "岡城跡",
    nameEn: "Oka Castle Ruins",
    prefecture: "大分県",
    city: "竹田市",
    region: "kyushu",
    visited: false
  },
  {
    id: 91,
    name: "西都原古墳群",
    nameEn: "Saitobaru Burial Mounds",
    prefecture: "宮崎県",
    city: "西都市",
    region: "kyushu",
    visited: false
  },
  {
    id: 92,
    name: "母智丘公園",
    nameEn: "Bochigaoka Park",
    prefecture: "宮崎県",
    city: "都城市",
    region: "kyushu",
    visited: false
  },
  {
    id: 93,
    name: "忠元公園",
    nameEn: "Tadamoto Park",
    prefecture: "鹿児島県",
    city: "伊佐市",
    region: "kyushu",
    visited: false
  },
  {
    id: 94,
    name: "鹿児島県霧島神宮",
    nameEn: "Kirishima Shrine",
    prefecture: "鹿児島県",
    city: "霧島市",
    region: "kyushu",
    visited: false
  },
  {
    id: 95,
    name: "丸山公園",
    nameEn: "Maruyama Park",
    prefecture: "鹿児島県",
    city: "鹿児島市",
    region: "kyushu",
    visited: false
  },

  // 沖縄 - Okinawa
  {
    id: 96,
    name: "名護城公園",
    nameEn: "Nago Castle Park",
    prefecture: "沖縄県",
    city: "名護市",
    region: "kyushu",
    visited: false
  },
  {
    id: 97,
    name: "八重瀬公園",
    nameEn: "Yaese Park",
    prefecture: "沖縄県",
    city: "八重瀬町",
    region: "kyushu",
    visited: false
  },
  {
    id: 98,
    name: "与儀公園",
    nameEn: "Yogi Park",
    prefecture: "沖縄県",
    city: "那覇市",
    region: "kyushu",
    visited: false
  },

  // 追加の有名な桜名所
  {
    id: 99,
    name: "六義園",
    nameEn: "Rikugien Garden",
    prefecture: "東京都",
    city: "文京区",
    region: "kanto",
    visited: false
  },
  {
    id: 100,
    name: "代々木公園",
    nameEn: "Yoyogi Park",
    prefecture: "東京都",
    city: "渋谷区",
    region: "kanto",
    visited: false
  }
];

// 地域別の桜の特色や見頃時期の情報
export const sakuraSeasons = {
  okinawa: { peak: "1月下旬〜2月上旬", variety: "ヒカンザクラ" },
  kyushu: { peak: "3月下旬〜4月上旬", variety: "ソメイヨシノ" },
  shikoku: { peak: "3月下旬〜4月上旬", variety: "ソメイヨシノ" },
  chugoku: { peak: "4月上旬", variety: "ソメイヨシノ" },
  kansai: { peak: "4月上旬", variety: "ソメイヨシノ" },
  chubu: { peak: "4月上旬〜中旬", variety: "ソメイヨシノ" },
  kanto: { peak: "3月下旬〜4月上旬", variety: "ソメイヨシノ" },
  tohoku: { peak: "4月中旬〜下旬", variety: "ソメイヨシノ" },
  hokkaido: { peak: "4月下旬〜5月上旬", variety: "エゾヤマザクラ" }
};

// 桜名所のカテゴリ分類
export const sakuraCategories = {
  castle: "城・城跡",
  park: "公園",
  temple: "寺社",
  river: "河川敷",
  mountain: "山・自然",
  garden: "庭園"
};

export default sakuraSpots;