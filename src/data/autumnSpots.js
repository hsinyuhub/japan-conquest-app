// 日本紅葉名所100選 - 100 Famous Autumn Foliage Spots in Japan
// Based on the official "日本紅葉名所100選" selection

const autumnSpots = [
  // 北海道・東北 - Hokkaido & Tohoku (1-17)
  {
    id: 1,
    name: "大雪山",
    nameEn: "Daisetsuzan",
    prefecture: "北海道",
    city: "上川町",
    region: "hokkaido",
    visited: false
  },
  {
    id: 2,
    name: "卯原內珊瑚草群生地",
    nameEn: "Ubaranai Coral Grass Habitat",
    prefecture: "北海道",
    city: "網走市",
    region: "hokkaido",
    visited: false
  },
  {
    id: 3,
    name: "阿寒",
    nameEn: "Akan",
    prefecture: "北海道",
    city: "釧路市",
    region: "hokkaido",
    visited: false
  },
  {
    id: 4,
    name: "定山渓",
    nameEn: "Jozankei",
    prefecture: "北海道",
    city: "札幌市",
    region: "hokkaido",
    visited: false
  },
  {
    id: 5,
    name: "地獄谷",
    nameEn: "Jigokudani",
    prefecture: "北海道",
    city: "登別市",
    region: "hokkaido",
    visited: false
  },
  {
    id: 6,
    name: "大沼",
    nameEn: "Onuma",
    prefecture: "北海道",
    city: "七飯町",
    region: "hokkaido",
    visited: false
  },
  {
    id: 7,
    name: "白神山地",
    nameEn: "Shirakami Sanchi",
    prefecture: "青森県",
    city: "西目屋村",
    region: "tohoku",
    visited: false
  },
  {
    id: 8,
    name: "奥入瀬渓流",
    nameEn: "Oirase Stream",
    prefecture: "青森県",
    city: "十和田市",
    region: "tohoku",
    visited: false
  },
  {
    id: 9,
    name: "久慈渓流",
    nameEn: "Kuji Valley",
    prefecture: "岩手県",
    city: "久慈市",
    region: "tohoku",
    visited: false
  },
  {
    id: 10,
    name: "八幡平",
    nameEn: "Hachimantai",
    prefecture: "岩手県",
    city: "八幡平市",
    region: "tohoku",
    visited: false
  },
  {
    id: 11,
    name: "鳴子峡",
    nameEn: "Naruko Gorge",
    prefecture: "宮城県",
    city: "大崎市",
    region: "tohoku",
    visited: false
  },
  {
    id: 12,
    name: "田沢湖抱返り県立自然公園",
    nameEn: "Lake Tazawa Dakigaeri Prefectural Natural Park",
    prefecture: "秋田県",
    city: "仙北市",
    region: "tohoku",
    visited: false
  },
  {
    id: 13,
    name: "蔵王連峰",
    nameEn: "Zao Mountain Range",
    prefecture: "山形県",
    city: "山形市",
    region: "tohoku",
    visited: false
  },
  {
    id: 14,
    name: "磐梯吾妻スカイライン",
    nameEn: "Bandai-Azuma Skyline",
    prefecture: "福島県",
    city: "福島市",
    region: "tohoku",
    visited: false
  },
  {
    id: 15,
    name: "秋の宮温泉郷・鬼首エコロード",
    nameEn: "Akinomiya Onsen & Onikobe Eco Road",
    prefecture: "秋田県",
    city: "湯沢市",
    region: "tohoku",
    visited: false
  },
  {
    id: 16,
    name: "赤芝峡",
    nameEn: "Akashiba Gorge",
    prefecture: "山形県",
    city: "小国町",
    region: "tohoku",
    visited: false
  },
  {
    id: 17,
    name: "裏磐梯",
    nameEn: "Urabandai",
    prefecture: "福島県",
    city: "北塩原村",
    region: "tohoku",
    visited: false
  },

  // 関東・甲信越 - Kanto & Koshinetsu (18-40)
  {
    id: 18,
    name: "日光",
    nameEn: "Nikko",
    prefecture: "栃木県",
    city: "日光市",
    region: "kanto",
    visited: false
  },
  {
    id: 19,
    name: "榛名山・榛名湖",
    nameEn: "Mount Haruna & Lake Haruna",
    prefecture: "群馬県",
    city: "高崎市",
    region: "kanto",
    visited: false
  },
  {
    id: 20,
    name: "長瀞",
    nameEn: "Nagatoro",
    prefecture: "埼玉県",
    city: "長瀞町",
    region: "kanto",
    visited: false
  },
  {
    id: 21,
    name: "養老渓谷",
    nameEn: "Yoro Valley",
    prefecture: "千葉県",
    city: "市原市",
    region: "kanto",
    visited: false
  },
  {
    id: 22,
    name: "昭和記念公園",
    nameEn: "Showa Kinen Park",
    prefecture: "東京都",
    city: "立川市",
    region: "kanto",
    visited: false
  },
  {
    id: 23,
    name: "奥多摩",
    nameEn: "Okutama",
    prefecture: "東京都",
    city: "奥多摩町",
    region: "kanto",
    visited: false
  },
  {
    id: 24,
    name: "高尾山",
    nameEn: "Mount Takao",
    prefecture: "東京都",
    city: "八王子市",
    region: "kanto",
    visited: false
  },
  {
    id: 25,
    name: "箱根",
    nameEn: "Hakone",
    prefecture: "神奈川県",
    city: "箱根町",
    region: "kanto",
    visited: false
  },
  {
    id: 26,
    name: "大山阿夫利神社",
    nameEn: "Oyama Afuri Shrine",
    prefecture: "神奈川県",
    city: "伊勢原市",
    region: "kanto",
    visited: false
  },
  {
    id: 27,
    name: "奥只見",
    nameEn: "Okutadami",
    prefecture: "新潟県",
    city: "魚沼市",
    region: "chubu",
    visited: false
  },
  {
    id: 28,
    name: "妙高高原",
    nameEn: "Myoko Kogen",
    prefecture: "新潟県",
    city: "妙高市",
    region: "chubu",
    visited: false
  },
  {
    id: 29,
    name: "妙義山",
    nameEn: "Mount Myogi",
    prefecture: "群馬県",
    city: "富岡市",
    region: "kanto",
    visited: false
  },
  {
    id: 30,
    name: "昇仙峡",
    nameEn: "Shosenkyo Gorge",
    prefecture: "山梨県",
    city: "甲府市",
    region: "chubu",
    visited: false
  },
  {
    id: 31,
    name: "千畳敷カール",
    nameEn: "Senjojiki Cirque",
    prefecture: "長野県",
    city: "駒ヶ根市",
    region: "chubu",
    visited: false
  },
  {
    id: 32,
    name: "天竜峡",
    nameEn: "Tenryu Gorge",
    prefecture: "長野県",
    city: "飯田市",
    region: "chubu",
    visited: false
  },
  {
    id: 33,
    name: "袋田の滝",
    nameEn: "Fukuroda Falls",
    prefecture: "茨城県",
    city: "大子町",
    region: "kanto",
    visited: false
  },
  {
    id: 34,
    name: "前宮山",
    nameEn: "Maemiyayama",
    prefecture: "茨城県",
    city: "城里町",
    region: "kanto",
    visited: false
  },
  {
    id: 35,
    name: "太平山",
    nameEn: "Mount Taihei",
    prefecture: "栃木県",
    city: "栃木市",
    region: "kanto",
    visited: false
  },
  {
    id: 36,
    name: "塩原",
    nameEn: "Shiobara",
    prefecture: "栃木県",
    city: "那須塩原市",
    region: "kanto",
    visited: false
  },
  {
    id: 37,
    name: "中津峡",
    nameEn: "Nakatsu Gorge",
    prefecture: "埼玉県",
    city: "秩父市",
    region: "kanto",
    visited: false
  },
  {
    id: 38,
    name: "清津峡",
    nameEn: "Kiyotsu Gorge",
    prefecture: "新潟県",
    city: "十日町市",
    region: "chubu",
    visited: false
  },
  {
    id: 39,
    name: "河口湖",
    nameEn: "Lake Kawaguchi",
    prefecture: "山梨県",
    city: "富士河口湖町",
    region: "chubu",
    visited: false
  },
  {
    id: 40,
    name: "戸隠高原",
    nameEn: "Togakushi Kogen",
    prefecture: "長野県",
    city: "長野市",
    region: "chubu",
    visited: false
  },

  // 中部 - Chubu (41-54)
  {
    id: 41,
    name: "有峰湖",
    nameEn: "Lake Arimine",
    prefecture: "富山県",
    city: "富山市",
    region: "chubu",
    visited: false
  },
  {
    id: 42,
    name: "黒部峡谷",
    nameEn: "Kurobe Gorge",
    prefecture: "富山県",
    city: "黒部市",
    region: "chubu",
    visited: false
  },
  {
    id: 43,
    name: "白山スーパー林道",
    nameEn: "Hakusan Super Forest Road",
    prefecture: "石川県",
    city: "白山市",
    region: "chubu",
    visited: false
  },
  {
    id: 44,
    name: "九頭竜湖",
    nameEn: "Lake Kuzuryu",
    prefecture: "福井県",
    city: "大野市",
    region: "chubu",
    visited: false
  },
  {
    id: 45,
    name: "大矢田もみじ谷",
    nameEn: "Oyata Maple Valley",
    prefecture: "岐阜県",
    city: "美濃市",
    region: "chubu",
    visited: false
  },
  {
    id: 46,
    name: "寸又峡",
    nameEn: "Sumatakyo Gorge",
    prefecture: "静岡県",
    city: "川根本町",
    region: "chubu",
    visited: false
  },
  {
    id: 47,
    name: "天城",
    nameEn: "Amagi",
    prefecture: "静岡県",
    city: "伊豆市",
    region: "chubu",
    visited: false
  },
  {
    id: 48,
    name: "香嵐渓",
    nameEn: "Korankei",
    prefecture: "愛知県",
    city: "豊田市",
    region: "chubu",
    visited: false
  },
  {
    id: 49,
    name: "香落渓",
    nameEn: "Kaochi Valley",
    prefecture: "三重県",
    city: "名張市",
    region: "kansai",
    visited: false
  },
  {
    id: 50,
    name: "那谷寺",
    nameEn: "Natadera Temple",
    prefecture: "石川県",
    city: "小松市",
    region: "chubu",
    visited: false
  },
  {
    id: 51,
    name: "万徳寺",
    nameEn: "Mantokuji Temple",
    prefecture: "福井県",
    city: "小浜市",
    region: "chubu",
    visited: false
  },
  {
    id: 52,
    name: "曽木公園",
    nameEn: "Sogi Park",
    prefecture: "岐阜県",
    city: "土岐市",
    region: "chubu",
    visited: false
  },
  {
    id: 53,
    name: "岩屋堂公園",
    nameEn: "Iwayado Park",
    prefecture: "愛知県",
    city: "瀬戸市",
    region: "chubu",
    visited: false
  },
  {
    id: 54,
    name: "伊勢神宮内宮神苑",
    nameEn: "Ise Grand Shrine Inner Shrine Garden",
    prefecture: "三重県",
    city: "伊勢市",
    region: "kansai",
    visited: false
  },

  // 関西 - Kansai (55-72)
  {
    id: 55,
    name: "永観堂",
    nameEn: "Eikando Temple",
    prefecture: "京都府",
    city: "京都市",
    region: "kansai",
    visited: false
  },
  {
    id: 56,
    name: "東福寺",
    nameEn: "Tofukuji Temple",
    prefecture: "京都府",
    city: "京都市",
    region: "kansai",
    visited: false
  },
  {
    id: 57,
    name: "清水寺",
    nameEn: "Kiyomizu-dera Temple",
    prefecture: "京都府",
    city: "京都市",
    region: "kansai",
    visited: false
  },
  {
    id: 58,
    name: "嵐山",
    nameEn: "Arashiyama",
    prefecture: "京都府",
    city: "京都市",
    region: "kansai",
    visited: false
  },
  {
    id: 59,
    name: "高台寺",
    nameEn: "Kodaiji Temple",
    prefecture: "京都府",
    city: "京都市",
    region: "kansai",
    visited: false
  },
  {
    id: 60,
    name: "光明寺",
    nameEn: "Komyoji Temple",
    prefecture: "京都府",
    city: "長岡京市",
    region: "kansai",
    visited: false
  },
  {
    id: 61,
    name: "神護寺",
    nameEn: "Jingoji Temple",
    prefecture: "京都府",
    city: "京都市",
    region: "kansai",
    visited: false
  },
  {
    id: 62,
    name: "瑠璃光院",
    nameEn: "Rurikoin Temple",
    prefecture: "京都府",
    city: "京都市",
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
    name: "談山神社",
    nameEn: "Tanzan Shrine",
    prefecture: "奈良県",
    city: "桜井市",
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
    name: "箕面公園",
    nameEn: "Minoo Park",
    prefecture: "大阪府",
    city: "箕面市",
    region: "kansai",
    visited: false
  },
  {
    id: 67,
    name: "大阪城公園",
    nameEn: "Osaka Castle Park",
    prefecture: "大阪府",
    city: "大阪市",
    region: "kansai",
    visited: false
  },
  {
    id: 68,
    name: "六甲山",
    nameEn: "Mount Rokko",
    prefecture: "兵庫県",
    city: "神戸市",
    region: "kansai",
    visited: false
  },
  {
    id: 69,
    name: "書写山円教寺",
    nameEn: "Shoshazan Engyoji Temple",
    prefecture: "兵庫県",
    city: "姫路市",
    region: "kansai",
    visited: false
  },
  {
    id: 70,
    name: "好古園",
    nameEn: "Kokoen Garden",
    prefecture: "兵庫県",
    city: "姫路市",
    region: "kansai",
    visited: false
  },
  {
    id: 71,
    name: "高野山",
    nameEn: "Mount Koya",
    prefecture: "和歌山県",
    city: "高野町",
    region: "kansai",
    visited: false
  },
  {
    id: 72,
    name: "根来寺",
    nameEn: "Negoroji Temple",
    prefecture: "和歌山県",
    city: "岩出市",
    region: "kansai",
    visited: false
  },

  // 中国 - Chugoku (73-87)
  {
    id: 73,
    name: "大山",
    nameEn: "Mount Daisen",
    prefecture: "鳥取県",
    city: "大山町",
    region: "chugoku",
    visited: false
  },
  {
    id: 74,
    name: "三徳山",
    nameEn: "Mount Mitoku",
    prefecture: "鳥取県",
    city: "三朝町",
    region: "chugoku",
    visited: false
  },
  {
    id: 75,
    name: "鰐淵寺",
    nameEn: "Gakuenji Temple",
    prefecture: "島根県",
    city: "出雲市",
    region: "chugoku",
    visited: false
  },
  {
    id: 76,
    name: "立久恵峡",
    nameEn: "Tachikue Gorge",
    prefecture: "島根県",
    city: "出雲市",
    region: "chugoku",
    visited: false
  },
  {
    id: 77,
    name: "奥津渓",
    nameEn: "Okutsu Valley",
    prefecture: "岡山県",
    city: "鏡野町",
    region: "chugoku",
    visited: false
  },
  {
    id: 78,
    name: "奥津温泉",
    nameEn: "Okutsu Onsen",
    prefecture: "岡山県",
    city: "鏡野町",
    region: "chugoku",
    visited: false
  },
  {
    id: 79,
    name: "吉備津神社",
    nameEn: "Kibitsu Shrine",
    prefecture: "岡山県",
    city: "岡山市",
    region: "chugoku",
    visited: false
  },
  {
    id: 80,
    name: "帝釈峡",
    nameEn: "Taishaku Gorge",
    prefecture: "広島県",
    city: "神石高原町",
    region: "chugoku",
    visited: false
  },
  {
    id: 81,
    name: "三段峡",
    nameEn: "Sandankyo Gorge",
    prefecture: "広島県",
    city: "安芸太田町",
    region: "chugoku",
    visited: false
  },
  {
    id: 82,
    name: "宮島・紅葉谷公園",
    nameEn: "Miyajima Momijidani Park",
    prefecture: "広島県",
    city: "廿日市市",
    region: "chugoku",
    visited: false
  },
  {
    id: 83,
    name: "佛通寺",
    nameEn: "Buttsuji Temple",
    prefecture: "広島県",
    city: "三原市",
    region: "chugoku",
    visited: false
  },
  {
    id: 84,
    name: "寂地峡",
    nameEn: "Jakuchi Gorge",
    prefecture: "山口県",
    city: "岩国市",
    region: "chugoku",
    visited: false
  },
  {
    id: 85,
    name: "長門峡",
    nameEn: "Chomon Gorge",
    prefecture: "山口県",
    city: "萩市",
    region: "chugoku",
    visited: false
  },
  {
    id: 86,
    name: "毛利氏庭園",
    nameEn: "Mori Family Garden",
    prefecture: "山口県",
    city: "防府市",
    region: "chugoku",
    visited: false
  },
  {
    id: 87,
    name: "岩国城・錦帯橋",
    nameEn: "Iwakuni Castle & Kintaikyo Bridge",
    prefecture: "山口県",
    city: "岩国市",
    region: "chugoku",
    visited: false
  },

  // 四国 - Shikoku (88-92)
  {
    id: 88,
    name: "祖谷渓",
    nameEn: "Iya Valley",
    prefecture: "徳島県",
    city: "三好市",
    region: "shikoku",
    visited: false
  },
  {
    id: 89,
    name: "大歩危・小歩危",
    nameEn: "Oboke & Koboke Gorges",
    prefecture: "徳島県",
    city: "三好市",
    region: "shikoku",
    visited: false
  },
  {
    id: 90,
    name: "寒霞渓",
    nameEn: "Kankakei Gorge",
    prefecture: "香川県",
    city: "小豆島町",
    region: "shikoku",
    visited: false
  },
  {
    id: 91,
    name: "面河渓",
    nameEn: "Omogo Valley",
    prefecture: "愛媛県",
    city: "久万高原町",
    region: "shikoku",
    visited: false
  },
  {
    id: 92,
    name: "中津渓谷",
    nameEn: "Nakatsu Valley",
    prefecture: "高知県",
    city: "仁淀川町",
    region: "shikoku",
    visited: false
  },

  // 九州 - Kyushu (93-100)
  {
    id: 93,
    name: "秋月城跡",
    nameEn: "Akizuki Castle Ruins",
    prefecture: "福岡県",
    city: "朝倉市",
    region: "kyushu",
    visited: false
  },
  {
    id: 94,
    name: "雷山千如寺大悲王院",
    nameEn: "Raizan Sennyoji Daihioin Temple",
    prefecture: "福岡県",
    city: "糸島市",
    region: "kyushu",
    visited: false
  },
  {
    id: 95,
    name: "環境芸術の森",
    nameEn: "Environmental Art Forest",
    prefecture: "佐賀県",
    city: "唐津市",
    region: "kyushu",
    visited: false
  },
  {
    id: 96,
    name: "九年庵",
    nameEn: "Kyunenan Garden",
    prefecture: "佐賀県",
    city: "神埼市",
    region: "kyushu",
    visited: false
  },
  {
    id: 97,
    name: "雲仙",
    nameEn: "Unzen",
    prefecture: "長崎県",
    city: "雲仙市",
    region: "kyushu",
    visited: false
  },
  {
    id: 98,
    name: "蘇陽峡",
    nameEn: "Soyokyo Gorge",
    prefecture: "熊本県",
    city: "山都町",
    region: "kyushu",
    visited: false
  },
  {
    id: 99,
    name: "深耶馬溪",
    nameEn: "Shin-Yabakei",
    prefecture: "大分県",
    city: "中津市",
    region: "kyushu",
    visited: false
  },
  {
    id: 100,
    name: "椎葉村",
    nameEn: "Shiiba Village",
    prefecture: "宮崎県",
    city: "椎葉村",
    region: "kyushu",
    visited: false
  }
];

// 地域別の紅葉の特色や見頃時期の情報
export const autumnSeasons = {
  hokkaido: { peak: "9月中旬〜10月中旬", variety: "カエデ・シラカバ" },
  tohoku: { peak: "10月上旬〜11月上旬", variety: "カエデ・ブナ" },
  kanto: { peak: "11月中旬〜12月上旬", variety: "カエデ・イチョウ" },
  chubu: { peak: "10月中旬〜11月中旬", variety: "カエデ・ナナカマド" },
  kansai: { peak: "11月中旬〜12月上旬", variety: "カエデ・イチョウ" },
  chugoku: { peak: "11月上旬〜下旬", variety: "カエデ・モミジ" },
  shikoku: { peak: "11月上旬〜下旬", variety: "カエデ・ツタ" },
  kyushu: { peak: "11月中旬〜12月上旬", variety: "カエデ・イチョウ" }
};

// 紅葉名所のカテゴリ分類
export const autumnCategories = {
  temple: "寺社",
  mountain: "山・高原",
  valley: "渓谷",
  park: "公園",
  castle: "城・城跡",
  onsen: "温泉地",
  lake: "湖・池",
  forest: "森林・自然",
  garden: "庭園"
};

// 紅葉の種類と特徴
export const foliageTypes = {
  maple: { name: "カエデ・モミジ", color: "赤", season: "11月" },
  ginkgo: { name: "イチョウ", color: "黄", season: "11月中旬" },
  beech: { name: "ブナ", color: "黄金", season: "10月中旬" },
  birch: { name: "シラカバ", color: "黄", season: "10月上旬" },
  nanakamado: { name: "ナナカマド", color: "赤", season: "10月上旬" },
  tsuta: { name: "ツタ", color: "赤", season: "11月" }
};

export default autumnSpots;