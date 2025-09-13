// 日本温泉100選 - Top 100 Hot Springs in Japan
// Based on authoritative rankings and famous onsen destinations

const hotspringSpots = [
  // 北海道 - Hokkaido
  {
    id: 1,
    name: "登別温泉",
    nameEn: "Noboribetsu Onsen",
    prefecture: "北海道",
    city: "登別市",
    region: "hokkaido",
    visited: false,
    type: "硫黄泉",
    features: ["地獄谷", "9種類の泉質"]
  },
  {
    id: 2,
    name: "洞爺湖温泉",
    nameEn: "Lake Toya Onsen",
    prefecture: "北海道",
    city: "洞爺湖町",
    region: "hokkaido",
    visited: false,
    type: "ナトリウム・カルシウム-硫酸塩・塩化物泉",
    features: ["湖畔温泉", "花火大会"]
  },
  {
    id: 3,
    name: "定山渓温泉",
    nameEn: "Jozankei Onsen",
    prefecture: "北海道",
    city: "札幌市",
    region: "hokkaido",
    visited: false,
    type: "ナトリウム塩化物泉",
    features: ["紅葉の名所", "札幌の奥座敷"]
  },
  {
    id: 4,
    name: "湯の川温泉",
    nameEn: "Yunokawa Onsen",
    prefecture: "北海道",
    city: "函館市",
    region: "hokkaido",
    visited: false,
    type: "ナトリウム・カルシウム-塩化物泉",
    features: ["函館空港近く", "海岸沿い"]
  },
  {
    id: 5,
    name: "層雲峡温泉",
    nameEn: "Sounkyo Onsen",
    prefecture: "北海道",
    city: "上川町",
    region: "hokkaido",
    visited: false,
    type: "単純硫黄泉",
    features: ["峡谷美", "氷瀑まつり"]
  },

  // 東北 - Tohoku
  {
    id: 6,
    name: "酸ヶ湯温泉",
    nameEn: "Sukayu Onsen",
    prefecture: "青森県",
    city: "青森市",
    region: "tohoku",
    visited: false,
    type: "酸性硫黄泉",
    features: ["混浴千人風呂", "豪雪地帯"]
  },
  {
    id: 7,
    name: "奥入瀬渓流温泉",
    nameEn: "Oirase Keiryu Onsen",
    prefecture: "青森県",
    city: "十和田市",
    region: "tohoku",
    visited: false,
    type: "単純泉",
    features: ["渓流沿い", "紅葉の名所"]
  },
  {
    id: 8,
    name: "花巻温泉",
    nameEn: "Hanamaki Onsen",
    prefecture: "岩手県",
    city: "花巻市",
    region: "tohoku",
    visited: false,
    type: "単純温泉",
    features: ["宮沢賢治ゆかりの地", "バラ園"]
  },
  {
    id: 9,
    name: "鳴子温泉",
    nameEn: "Naruko Onsen",
    prefecture: "宮城県",
    city: "大崎市",
    region: "tohoku",
    visited: false,
    type: "含硫黄-ナトリウム-硫酸塩・塩化物泉",
    features: ["こけし発祥の地", "紅葉の名所"]
  },
  {
    id: 10,
    name: "秋保温泉",
    nameEn: "Akiu Onsen",
    prefecture: "宮城県",
    city: "仙台市",
    region: "tohoku",
    visited: false,
    type: "ナトリウム・カルシウム-硫酸塩泉",
    features: ["仙台の奥座敷", "磊々峡"]
  },
  {
    id: 11,
    name: "乳頭温泉郷",
    nameEn: "Nyuto Onsen",
    prefecture: "秋田県",
    city: "仙北市",
    region: "tohoku",
    visited: false,
    type: "含硫黄-ナトリウム-炭酸水素塩泉",
    features: ["秘湯", "ブナ林"]
  },
  {
    id: 12,
    name: "玉川温泉",
    nameEn: "Tamagawa Onsen",
    prefecture: "秋田県",
    city: "仙北市",
    region: "tohoku",
    visited: false,
    type: "酸性含硫黄-ナトリウム-塩化物泉",
    features: ["強酸性", "湯治場"]
  },
  {
    id: 13,
    name: "銀山温泉",
    nameEn: "Ginzan Onsen",
    prefecture: "山形県",
    city: "尾花沢市",
    region: "tohoku",
    visited: false,
    type: "ナトリウム-塩化物・硫酸塩泉",
    features: ["大正ロマン", "雪景色"]
  },
  {
    id: 14,
    name: "蔵王温泉",
    nameEn: "Zao Onsen",
    prefecture: "山形県",
    city: "山形市",
    region: "tohoku",
    visited: false,
    type: "酸性硫黄泉",
    features: ["スキー場", "樹氷"]
  },
  {
    id: 15,
    name: "飯坂温泉",
    nameEn: "Iizaka Onsen",
    prefecture: "福島県",
    city: "福島市",
    region: "tohoku",
    visited: false,
    type: "単純温泉",
    features: ["奥州三名湯", "歴史ある温泉街"]
  },

  // 関東 - Kanto
  {
    id: 16,
    name: "草津温泉",
    nameEn: "Kusatsu Onsen",
    prefecture: "群馬県",
    city: "草津町",
    region: "kanto",
    visited: false,
    type: "酸性泉",
    features: ["湯畑", "湯もみ"]
  },
  {
    id: 17,
    name: "伊香保温泉",
    nameEn: "Ikaho Onsen",
    prefecture: "群馬県",
    city: "渋川市",
    region: "kanto",
    visited: false,
    type: "硫酸塩泉",
    features: ["石段街", "黄金の湯・白銀の湯"]
  },
  {
    id: 18,
    name: "四万温泉",
    nameEn: "Shima Onsen",
    prefecture: "群馬県",
    city: "中之条町",
    region: "kanto",
    visited: false,
    type: "ナトリウム・カルシウム-塩化物硫酸塩泉",
    features: ["四万の病を治す", "千と千尋の神隠しのモデル"]
  },
  {
    id: 19,
    name: "鬼怒川温泉",
    nameEn: "Kinugawa Onsen",
    prefecture: "栃木県",
    city: "日光市",
    region: "kanto",
    visited: false,
    type: "アルカリ性単純温泉",
    features: ["関東の奥座敷", "ライン下り"]
  },
  {
    id: 20,
    name: "那須温泉",
    nameEn: "Nasu Onsen",
    prefecture: "栃木県",
    city: "那須町",
    region: "kanto",
    visited: false,
    type: "硫黄泉",
    features: ["那須岳", "皇室ゆかりの地"]
  },
  {
    id: 21,
    name: "箱根湯本温泉",
    nameEn: "Hakone Yumoto Onsen",
    prefecture: "神奈川県",
    city: "箱根町",
    region: "kanto",
    visited: false,
    type: "単純温泉",
    features: ["箱根の玄関口", "芦ノ湖"]
  },
  {
    id: 22,
    name: "湯河原温泉",
    nameEn: "Yugawara Onsen",
    prefecture: "神奈川県",
    city: "湯河原町",
    region: "kanto",
    visited: false,
    type: "ナトリウム・カルシウム-塩化物・硫酸塩泉",
    features: ["万葉集に詠まれた", "梅の名所"]
  },

  // 中部 - Chubu
  {
    id: 23,
    name: "熱海温泉",
    nameEn: "Atami Onsen",
    prefecture: "静岡県",
    city: "熱海市",
    region: "chubu",
    visited: false,
    type: "塩化物泉",
    features: ["温泉リゾート", "梅園"]
  },
  {
    id: 24,
    name: "伊豆長岡温泉",
    nameEn: "Izu Nagaoka Onsen",
    prefecture: "静岡県",
    city: "伊豆の国市",
    region: "chubu",
    visited: false,
    type: "アルカリ性単純温泉",
    features: ["源氏山", "韮山反射炉"]
  },
  {
    id: 25,
    name: "修善寺温泉",
    nameEn: "Shuzenji Onsen",
    prefecture: "静岡県",
    city: "伊豆市",
    region: "chubu",
    visited: false,
    type: "アルカリ性単純温泉",
    features: ["竹林の小径", "文学の湯"]
  },
  {
    id: 26,
    name: "石和温泉",
    nameEn: "Isawa Onsen",
    prefecture: "山梨県",
    city: "笛吹市",
    region: "chubu",
    visited: false,
    type: "アルカリ性単純温泉",
    features: ["ぶどう畑", "ワイナリー"]
  },
  {
    id: 27,
    name: "河口湖温泉",
    nameEn: "Kawaguchi-ko Onsen",
    prefecture: "山梨県",
    city: "富士河口湖町",
    region: "chubu",
    visited: false,
    type: "カルシウム・ナトリウム-硫酸塩・塩化物泉",
    features: ["富士山の眺望", "河口湖"]
  },
  {
    id: 28,
    name: "上諏訪温泉",
    nameEn: "Kami-Suwa Onsen",
    prefecture: "長野県",
    city: "諏訪市",
    region: "chubu",
    visited: false,
    type: "単純温泉",
    features: ["諏訪湖畔", "間欠泉"]
  },
  {
    id: 29,
    name: "白骨温泉",
    nameEn: "Shirahone Onsen",
    prefecture: "長野県",
    city: "松本市",
    region: "chubu",
    visited: false,
    type: "含硫黄-カルシウム・マグネシウム-炭酸水素塩泉",
    features: ["乳白色の湯", "上高地への玄関口"]
  },
  {
    id: 30,
    name: "別所温泉",
    nameEn: "Bessho Onsen",
    prefecture: "長野県",
    city: "上田市",
    region: "chubu",
    visited: false,
    type: "単純硫黄泉",
    features: ["信州の鎌倉", "古刹"]
  },
  {
    id: 31,
    name: "下呂温泉",
    nameEn: "Gero Onsen",
    prefecture: "岐阜県",
    city: "下呂市",
    region: "chubu",
    visited: false,
    type: "アルカリ性単純温泉",
    features: ["日本三名泉", "美肌の湯"]
  },
  {
    id: 32,
    name: "奥飛騨温泉郷",
    nameEn: "Oku-Hida Onsen",
    prefecture: "岐阜県",
    city: "高山市",
    region: "chubu",
    visited: false,
    type: "単純温泉",
    features: ["露天風呂数日本一", "北アルプス"]
  },
  {
    id: 33,
    name: "山代温泉",
    nameEn: "Yamashiro Onsen",
    prefecture: "石川県",
    city: "加賀市",
    region: "chubu",
    visited: false,
    type: "ナトリウム・カルシウム-硫酸塩・塩化物泉",
    features: ["古総湯", "魯山人ゆかりの地"]
  },
  {
    id: 34,
    name: "山中温泉",
    nameEn: "Yamanaka Onsen",
    prefecture: "石川県",
    city: "加賀市",
    region: "chubu",
    visited: false,
    type: "ナトリウム・カルシウム-硫酸塩・塩化物泉",
    features: ["鶴仙渓", "こおろぎ橋"]
  },
  {
    id: 35,
    name: "和倉温泉",
    nameEn: "Wakura Onsen",
    prefecture: "石川県",
    city: "七尾市",
    region: "chubu",
    visited: false,
    type: "ナトリウム・カルシウム-塩化物泉",
    features: ["海の温泉", "能登半島"]
  },

  // 関西 - Kansai
  {
    id: 36,
    name: "有馬温泉",
    nameEn: "Arima Onsen",
    prefecture: "兵庫県",
    city: "神戸市",
    region: "kansai",
    visited: false,
    type: "含鉄-ナトリウム-塩化物強塩泉",
    features: ["金泉・銀泉", "日本三古湯"]
  },
  {
    id: 37,
    name: "城崎温泉",
    nameEn: "Kinosaki Onsen",
    prefecture: "兵庫県",
    city: "豊岡市",
    region: "kansai",
    visited: false,
    type: "ナトリウム・カルシウム-塩化物泉",
    features: ["七つの外湯", "浴衣でそぞろ歩き"]
  },
  {
    id: 38,
    name: "白浜温泉",
    nameEn: "Shirahama Onsen",
    prefecture: "和歌山県",
    city: "白浜町",
    region: "kansai",
    visited: false,
    type: "ナトリウム-塩化物泉",
    features: ["白良浜", "崎の湯"]
  },
  {
    id: 39,
    name: "湯の峰温泉",
    nameEn: "Yunomine Onsen",
    prefecture: "和歌山県",
    city: "田辺市",
    region: "kansai",
    visited: false,
    type: "含硫黄-ナトリウム-炭酸水素塩・塩化物泉",
    features: ["つぼ湯", "世界遺産の温泉"]
  },
  {
    id: 40,
    name: "十津川温泉",
    nameEn: "Totsukawa Onsen",
    prefecture: "奈良県",
    city: "十津川村",
    region: "kansai",
    visited: false,
    type: "ナトリウム-炭酸水素塩・塩化物泉",
    features: ["日本一大きな村", "源泉かけ流し"]
  },

  // 中国 - Chugoku
  {
    id: 41,
    name: "皆生温泉",
    nameEn: "Kaike Onsen",
    prefecture: "鳥取県",
    city: "米子市",
    region: "chugoku",
    visited: false,
    type: "ナトリウム・カルシウム-塩化物泉",
    features: ["海辺の温泉", "大山の眺望"]
  },
  {
    id: 42,
    name: "三朝温泉",
    nameEn: "Misasa Onsen",
    prefecture: "鳥取県",
    city: "三朝町",
    region: "chugoku",
    visited: false,
    type: "放射能泉",
    features: ["ラドン含有量世界有数", "河原風呂"]
  },
  {
    id: 43,
    name: "玉造温泉",
    nameEn: "Tamatsukuri Onsen",
    prefecture: "島根県",
    city: "松江市",
    region: "chugoku",
    visited: false,
    type: "ナトリウム・カルシウム-硫酸塩・塩化物泉",
    features: ["美肌の湯", "出雲神話"]
  },
  {
    id: 44,
    name: "温泉津温泉",
    nameEn: "Yunotsu Onsen",
    prefecture: "島根県",
    city: "大田市",
    region: "chugoku",
    visited: false,
    type: "含土類-食塩泉",
    features: ["世界遺産の町", "石見銀山"]
  },
  {
    id: 45,
    name: "湯原温泉",
    nameEn: "Yubara Onsen",
    prefecture: "岡山県",
    city: "真庭市",
    region: "chugoku",
    visited: false,
    type: "アルカリ性単純温泉",
    features: ["砂湯", "露天風呂番付西の横綱"]
  },
  {
    id: 46,
    name: "湯郷温泉",
    nameEn: "Yunogo Onsen",
    prefecture: "岡山県",
    city: "美作市",
    region: "chugoku",
    visited: false,
    type: "ナトリウム・カルシウム-塩化物泉",
    features: ["美作三湯", "鷺が発見"]
  },
  {
    id: 47,
    name: "湯田温泉",
    nameEn: "Yuda Onsen",
    prefecture: "山口県",
    city: "山口市",
    region: "chugoku",
    visited: false,
    type: "アルカリ性単純温泉",
    features: ["白狐の伝説", "美肌の湯"]
  },

  // 四国 - Shikoku
  {
    id: 48,
    name: "道後温泉",
    nameEn: "Dogo Onsen",
    prefecture: "愛媛県",
    city: "松山市",
    region: "shikoku",
    visited: false,
    type: "アルカリ性単純温泉",
    features: ["道後温泉本館", "日本三古湯"]
  },
  {
    id: 49,
    name: "こんぴら温泉",
    nameEn: "Konpira Onsen",
    prefecture: "香川県",
    city: "琴平町",
    region: "shikoku",
    visited: false,
    type: "ナトリウム-塩化物泉",
    features: ["金刀比羅宮", "讃岐富士の眺望"]
  },
  {
    id: 50,
    name: "祖谷温泉",
    nameEn: "Iya Onsen",
    prefecture: "徳島県",
    city: "三好市",
    region: "shikoku",
    visited: false,
    type: "単純硫黄泉",
    features: ["日本三大秘境", "かずら橋"]
  },

  // 九州・沖縄 - Kyushu & Okinawa
  {
    id: 51,
    name: "別府温泉",
    nameEn: "Beppu Onsen",
    prefecture: "大分県",
    city: "別府市",
    region: "kyushu",
    visited: false,
    type: "単純温泉",
    features: ["地獄めぐり", "源泉数日本一"]
  },
  {
    id: 52,
    name: "由布院温泉",
    nameEn: "Yufuin Onsen",
    prefecture: "大分県",
    city: "由布市",
    region: "kyushu",
    visited: false,
    type: "単純温泉",
    features: ["由布岳", "おしゃれな温泉街"]
  },
  {
    id: 53,
    name: "黒川温泉",
    nameEn: "Kurokawa Onsen",
    prefecture: "熊本県",
    city: "南小国町",
    region: "kyushu",
    visited: false,
    type: "ナトリウム-塩化物・硫酸塩泉",
    features: ["入湯手形", "里山の秘湯"]
  },
  {
    id: 54,
    name: "指宿温泉",
    nameEn: "Ibusuki Onsen",
    prefecture: "鹿児島県",
    city: "指宿市",
    region: "kyushu",
    visited: false,
    type: "ナトリウム-塩化物泉",
    features: ["砂むし風呂", "薩摩半島"]
  },
  {
    id: 55,
    name: "霧島温泉",
    nameEn: "Kirishima Onsen",
    prefecture: "鹿児島県",
    city: "霧島市",
    region: "kyushu",
    visited: false,
    type: "酸性硫黄泉",
    features: ["霧島連山", "坂本龍馬新婚旅行の地"]
  },
  {
    id: 56,
    name: "嬉野温泉",
    nameEn: "Ureshino Onsen",
    prefecture: "佐賀県",
    city: "嬉野市",
    region: "kyushu",
    visited: false,
    type: "ナトリウム-炭酸水素塩・塩化物泉",
    features: ["美肌の湯", "日本茶の産地"]
  },
  {
    id: 57,
    name: "武雄温泉",
    nameEn: "Takeo Onsen",
    prefecture: "佐賀県",
    city: "武雄市",
    region: "kyushu",
    visited: false,
    type: "弱アルカリ性単純温泉",
    features: ["楼門", "宮本武蔵ゆかりの地"]
  },
  {
    id: 58,
    name: "雲仙温泉",
    nameEn: "Unzen Onsen",
    prefecture: "長崎県",
    city: "雲仙市",
    region: "kyushu",
    visited: false,
    type: "酸性硫黄泉",
    features: ["雲仙地獄", "国立公園"]
  },
  {
    id: 59,
    name: "小浜温泉",
    nameEn: "Obama Onsen",
    prefecture: "長崎県",
    city: "雲仙市",
    region: "kyushu",
    visited: false,
    type: "ナトリウム-塩化物泉",
    features: ["橘湾の眺望", "足湯"]
  },
  {
    id: 60,
    name: "原鶴温泉",
    nameEn: "Harazuru Onsen",
    prefecture: "福岡県",
    city: "朝倉市",
    region: "kyushu",
    visited: false,
    type: "アルカリ性単純温泉",
    features: ["美肌の湯", "筑後川"]
  },

  // 追加の名湯 (61-100)
  {
    id: 61,
    name: "万座温泉",
    nameEn: "Manza Onsen",
    prefecture: "群馬県",
    city: "嬬恋村",
    region: "kanto",
    visited: false,
    type: "酸性硫黄泉",
    features: ["標高1800m", "白濁の湯"]
  },
  {
    id: 62,
    name: "水上温泉",
    nameEn: "Minakami Onsen",
    prefecture: "群馬県",
    city: "みなかみ町",
    region: "kanto",
    visited: false,
    type: "単純温泉",
    features: ["利根川", "アウトドア"]
  },
  {
    id: 63,
    name: "老神温泉",
    nameEn: "Oigami Onsen",
    prefecture: "群馬県",
    city: "沼田市",
    region: "kanto",
    visited: false,
    type: "単純硫黄泉",
    features: ["赤城山", "朱塗りの橋"]
  },
  {
    id: 64,
    name: "塩原温泉",
    nameEn: "Shiobara Onsen",
    prefecture: "栃木県",
    city: "那須塩原市",
    region: "kanto",
    visited: false,
    type: "塩化物泉",
    features: ["11の温泉地", "渓谷美"]
  },
  {
    id: 65,
    name: "湯西川温泉",
    nameEn: "Yunishigawa Onsen",
    prefecture: "栃木県",
    city: "日光市",
    region: "kanto",
    visited: false,
    type: "アルカリ性単純温泉",
    features: ["平家の落人", "かまくら祭り"]
  },
  {
    id: 66,
    name: "強羅温泉",
    nameEn: "Gora Onsen",
    prefecture: "神奈川県",
    city: "箱根町",
    region: "kanto",
    visited: false,
    type: "単純温泉",
    features: ["箱根登山鉄道", "美術館"]
  },
  {
    id: 67,
    name: "土肥温泉",
    nameEn: "Toi Onsen",
    prefecture: "静岡県",
    city: "伊豆市",
    region: "chubu",
    visited: false,
    type: "単純温泉",
    features: ["駿河湾", "土肥金山"]
  },
  {
    id: 68,
    name: "稲取温泉",
    nameEn: "Inatori Onsen",
    prefecture: "静岡県",
    city: "東伊豆町",
    region: "chubu",
    visited: false,
    type: "ナトリウム・カルシウム-塩化物泉",
    features: ["雛のつるし飾り", "金目鯛"]
  },
  {
    id: 69,
    name: "堂ヶ島温泉",
    nameEn: "Dogashima Onsen",
    prefecture: "静岡県",
    city: "西伊豆町",
    region: "chubu",
    visited: false,
    type: "単純温泉",
    features: ["洞窟めぐり", "夕陽の名所"]
  },
  {
    id: 70,
    name: "浅間温泉",
    nameEn: "Asama Onsen",
    prefecture: "長野県",
    city: "松本市",
    region: "chubu",
    visited: false,
    type: "アルカリ性単純温泉",
    features: ["松本城", "美ヶ原高原"]
  },
  {
    id: 71,
    name: "野沢温泉",
    nameEn: "Nozawa Onsen",
    prefecture: "長野県",
    city: "野沢温泉村",
    region: "chubu",
    visited: false,
    type: "含硫黄-ナトリウム・カルシウム-硫酸塩泉",
    features: ["13の外湯", "スキー場"]
  },
  {
    id: 72,
    name: "渋温泉",
    nameEn: "Shibu Onsen",
    prefecture: "長野県",
    city: "山ノ内町",
    region: "chubu",
    visited: false,
    type: "ナトリウム・カルシウム-硫酸塩・塩化物泉",
    features: ["9つの外湯", "地獄谷野猿公苑"]
  },
  {
    id: 73,
    name: "湯田中温泉",
    nameEn: "Yudanaka Onsen",
    prefecture: "長野県",
    city: "山ノ内町",
    region: "chubu",
    visited: false,
    type: "ナトリウム・カルシウム-硫酸塩・塩化物泉",
    features: ["スノーモンキー", "レトロな街並み"]
  },
  {
    id: 74,
    name: "平湯温泉",
    nameEn: "Hirayu Onsen",
    prefecture: "岐阜県",
    city: "高山市",
    region: "chubu",
    visited: false,
    type: "単純温泉",
    features: ["奥飛騨の玄関口", "上高地への拠点"]
  },
  {
    id: 75,
    name: "福地温泉",
    nameEn: "Fukuji Onsen",
    prefecture: "岐阜県",
    city: "高山市",
    region: "chubu",
    visited: false,
    type: "単純温泉",
    features: ["秘湯", "昔話の里"]
  },
  {
    id: 76,
    name: "新平湯温泉",
    nameEn: "Shin-Hirayu Onsen",
    prefecture: "岐阜県",
    city: "高山市",
    region: "chubu",
    visited: false,
    type: "単純温泉",
    features: ["焼岳の眺望", "タルマかねこおりの湯"]
  },
  {
    id: 77,
    name: "栃尾又温泉",
    nameEn: "Tochiomata Onsen",
    prefecture: "新潟県",
    city: "魚沼市",
    region: "chubu",
    visited: false,
    type: "放射能泉",
    features: ["子宝の湯", "ぬるめの湯"]
  },
  {
    id: 78,
    name: "岩室温泉",
    nameEn: "Iwamuro Onsen",
    prefecture: "新潟県",
    city: "新潟市",
    region: "chubu",
    visited: false,
    type: "ナトリウム・カルシウム-塩化物泉",
    features: ["越後の奥座敷", "弥彦神社"]
  },
  {
    id: 79,
    name: "月岡温泉",
    nameEn: "Tsukioka Onsen",
    prefecture: "新潟県",
    city: "新発田市",
    region: "chubu",
    visited: false,
    type: "含硫黄-ナトリウム-塩化物泉",
    features: ["エメラルドグリーンの湯", "美肌の湯"]
  },
  {
    id: 80,
    name: "宇奈月温泉",
    nameEn: "Unazuki Onsen",
    prefecture: "富山県",
    city: "黒部市",
    region: "chubu",
    visited: false,
    type: "単純温泉",
    features: ["黒部峡谷", "トロッコ電車"]
  },
  {
    id: 81,
    name: "粟津温泉",
    nameEn: "Awazu Onsen",
    prefecture: "石川県",
    city: "小松市",
    region: "chubu",
    visited: false,
    type: "ナトリウム・カルシウム-硫酸塩・塩化物泉",
    features: ["開湯1300年", "法師旅館"]
  },
  {
    id: 82,
    name: "片山津温泉",
    nameEn: "Katayamazu Onsen",
    prefecture: "石川県",
    city: "加賀市",
    region: "chubu",
    visited: false,
    type: "ナトリウム・カルシウム-塩化物泉",
    features: ["柴山潟", "総湯"]
  },
  {
    id: 83,
    name: "芦原温泉",
    nameEn: "Awara Onsen",
    prefecture: "福井県",
    city: "あわら市",
    region: "chubu",
    visited: false,
    type: "ナトリウム・カルシウム-塩化物泉",
    features: ["関西の奥座敷", "あわら湯のまち駅"]
  },
  {
    id: 84,
    name: "洲本温泉",
    nameEn: "Sumoto Onsen",
    prefecture: "兵庫県",
    city: "洲本市",
    region: "kansai",
    visited: false,
    type: "単純温泉",
    features: ["淡路島", "洲本城"]
  },
  {
    id: 85,
    name: "南淡路温泉",
    nameEn: "Minami-Awaji Onsen",
    prefecture: "兵庫県",
    city: "南あわじ市",
    region: "kansai",
    visited: false,
    type: "ナトリウム-塩化物・炭酸水素塩泉",
    features: ["鳴門海峡", "渦潮"]
  },
  {
    id: 86,
    name: "龍神温泉",
    nameEn: "Ryujin Onsen",
    prefecture: "和歌山県",
    city: "田辺市",
    region: "kansai",
    visited: false,
    type: "ナトリウム-炭酸水素塩泉",
    features: ["美人の湯", "高野龍神国定公園"]
  },
  {
    id: 87,
    name: "奥津温泉",
    nameEn: "Okutsu Onsen",
    prefecture: "岡山県",
    city: "鏡野町",
    region: "chugoku",
    visited: false,
    type: "単純温泉",
    features: ["美作三湯", "洗濯岩"]
  },
  {
    id: 88,
    name: "長門湯本温泉",
    nameEn: "Nagato Yumoto Onsen",
    prefecture: "山口県",
    city: "長門市",
    region: "chugoku",
    visited: false,
    type: "アルカリ性単純温泉",
    features: ["音信川", "大寧寺"]
  },
  {
    id: 89,
    name: "俵山温泉",
    nameEn: "Tawarayama Onsen",
    prefecture: "山口県",
    city: "長門市",
    region: "chugoku",
    visited: false,
    type: "アルカリ性単純温泉",
    features: ["湯治場", "町の湯"]
  },
  {
    id: 90,
    name: "塩江温泉",
    nameEn: "Shionoe Onsen",
    prefecture: "香川県",
    city: "高松市",
    region: "shikoku",
    visited: false,
    type: "単純弱放射能泉",
    features: ["讃岐の奥座敷", "ホタルの里"]
  },
  {
    id: 91,
    name: "あしずり温泉",
    nameEn: "Ashizuri Onsen",
    prefecture: "高知県",
    city: "土佐清水市",
    region: "shikoku",
    visited: false,
    type: "ナトリウム-塩化物・炭酸水素塩泉",
    features: ["足摺岬", "太平洋の絶景"]
  },
  {
    id: 92,
    name: "筑後川温泉",
    nameEn: "Chikugogawa Onsen",
    prefecture: "福岡県",
    city: "うきは市",
    region: "kyushu",
    visited: false,
    type: "単純温泉",
    features: ["筑後川", "鮎料理"]
  },
  {
    id: 93,
    name: "二日市温泉",
    nameEn: "Futsukaichi Onsen",
    prefecture: "福岡県",
    city: "筑紫野市",
    region: "kyushu",
    visited: false,
    type: "単純温泉",
    features: ["万葉の湯", "太宰府天満宮"]
  },
  {
    id: 94,
    name: "古湯温泉",
    nameEn: "Furuyu Onsen",
    prefecture: "佐賀県",
    city: "佐賀市",
    region: "kyushu",
    visited: false,
    type: "単純温泉",
    features: ["ぬる湯", "背振山"]
  },
  {
    id: 95,
    name: "平戸温泉",
    nameEn: "Hirado Onsen",
    prefecture: "長崎県",
    city: "平戸市",
    region: "kyushu",
    visited: false,
    type: "ナトリウム-塩化物泉",
    features: ["平戸城", "キリシタン"]
  },
  {
    id: 96,
    name: "人吉温泉",
    nameEn: "Hitoyoshi Onsen",
    prefecture: "熊本県",
    city: "人吉市",
    region: "kyushu",
    visited: false,
    type: "単純温泉",
    features: ["球磨川", "人吉城"]
  },
  {
    id: 97,
    name: "杖立温泉",
    nameEn: "Tsuetate Onsen",
    prefecture: "熊本県",
    city: "小国町",
    region: "kyushu",
    visited: false,
    type: "単純温泉",
    features: ["鯉のぼり祭り", "蒸し湯"]
  },
  {
    id: 98,
    name: "妙見温泉",
    nameEn: "Myoken Onsen",
    prefecture: "鹿児島県",
    city: "霧島市",
    region: "kyushu",
    visited: false,
    type: "単純温泉",
    features: ["天降川", "秘湯の雰囲気"]
  },
  {
    id: 99,
    name: "吹上温泉",
    nameEn: "Fukiage Onsen",
    prefecture: "鹿児島県",
    city: "日置市",
    region: "kyushu",
    visited: false,
    type: "ナトリウム-塩化物泉",
    features: ["砂丘", "野湯"]
  },
  {
    id: 100,
    name: "白浜温泉",
    nameEn: "Shirahama Onsen",
    prefecture: "沖縄県",
    city: "伊平屋村",
    region: "kyushu",
    visited: false,
    type: "ナトリウム-塩化物泉",
    features: ["離島の温泉", "珊瑚礁"]
  }
];

// 温泉の泉質別分類
export const hotspringTypes = {
  simple: "単純温泉",
  chloride: "塩化物泉", 
  sulfate: "硫酸塩泉",
  carbonate: "炭酸水素塩泉",
  sulfur: "硫黄泉",
  acidic: "酸性泉",
  iron: "含鉄泉",
  radioactive: "放射能泉",
  carbonated: "二酸化炭素泉"
};

// 温泉の効能別分類
export const hotspringEffects = {
  beauty: "美肌効果",
  healing: "療養効果", 
  relaxation: "リラクゼーション",
  health: "健康増進",
  recovery: "疲労回復"
};

// 地域別温泉の特色
export const regionalFeatures = {
  hokkaido: { 
    feature: "豊富な湯量と多彩な泉質", 
    season: "雪景色の露天風呂",
    famous: "登別、洞爺湖、定山渓"
  },
  tohoku: { 
    feature: "秘湯と湯治場の文化", 
    season: "紅葉と雪見風呂",
    famous: "銀山、乳頭、蔵王"
  },
  kanto: { 
    feature: "都心からアクセス良好", 
    season: "四季折々の自然",
    famous: "草津、箱根、伊香保"
  },
  chubu: { 
    feature: "山岳地帯の名湯", 
    season: "アルプスの絶景",
    famous: "下呂、白骨、上諏訪"
  },
  kansai: { 
    feature: "歴史ある古湯", 
    season: "歴史と文化",
    famous: "有馬、城崎、白浜"
  },
  chugoku: { 
    feature: "美肌の湯が多い", 
    season: "瀬戸内海の眺望",
    famous: "三朝、玉造、湯原"
  },
  shikoku: { 
    feature: "四国遍路と温泉", 
    season: "お遍路の疲れを癒す",
    famous: "道後、祖谷、こんぴら"
  },
  kyushu: { 
    feature: "火山の恵み豊富", 
    season: "温暖な気候",
    famous: "別府、黒川、指宿"
  }
};

export default hotspringSpots;