// 日本神社100選 - 100 Selected Japanese Shrines
// Based on historically significant Shinto shrines across all 47 prefectures
// Includes major shrines, ichinomiya (first shrines), and culturally important sites

const shrineSpots = [
  // 北海道 - Hokkaido
  {
    id: 1,
    name: "北海道神宮",
    nameEn: "Hokkaido Shrine",
    prefecture: "北海道",
    city: "札幌市",
    region: "hokkaido",
    visited: false,
    type: "官幣大社",
    deity: "大国魂神・大己貴神・少彦名神・明治天皇"
  },
  {
    id: 2,
    name: "函館八幡宮",
    nameEn: "Hakodate Hachimangu",
    prefecture: "北海道",
    city: "函館市",
    region: "hokkaido",
    visited: false,
    type: "八幡宮",
    deity: "八幡大神"
  },

  // 東北 - Tohoku
  {
    id: 3,
    name: "岩木山神社",
    nameEn: "Iwakiyama Shrine",
    prefecture: "青森県",
    city: "弘前市",
    region: "tohoku",
    visited: false,
    type: "国幣小社",
    deity: "顕国魂神・多都比姫神・宇賀能売神・大山祇神・坂上刈田麿命"
  },
  {
    id: 4,
    name: "善知鳥神社",
    nameEn: "Utou Shrine",
    prefecture: "青森県",
    city: "青森市",
    region: "tohoku",
    visited: false,
    type: "県社",
    deity: "宗像三女神"
  },
  {
    id: 5,
    name: "盛岡八幡宮",
    nameEn: "Morioka Hachimangu",
    prefecture: "岩手県",
    city: "盛岡市",
    region: "tohoku",
    visited: false,
    type: "県社",
    deity: "品陀和気命"
  },
  {
    id: 6,
    name: "駒形神社",
    nameEn: "Komagata Shrine",
    prefecture: "岩手県",
    city: "奥州市",
    region: "tohoku",
    visited: false,
    type: "陸中国一宮",
    deity: "駒形大神"
  },
  {
    id: 7,
    name: "塩竈神社",
    nameEn: "Shiogama Shrine",
    prefecture: "宮城県",
    city: "塩竈市",
    region: "tohoku",
    visited: false,
    type: "陸奥国一宮",
    deity: "塩土老翁神・武甕槌神・経津主神"
  },
  {
    id: 8,
    name: "古四王神社",
    nameEn: "Koshiou Shrine",
    prefecture: "秋田県",
    city: "秋田市",
    region: "tohoku",
    visited: false,
    type: "出羽国一宮",
    deity: "保食神"
  },
  {
    id: 9,
    name: "彌彦神社",
    nameEn: "Yahiko Shrine",
    prefecture: "新潟県",
    city: "弥彦村",
    region: "tohoku",
    visited: false,
    type: "越後国一宮",
    deity: "天香山命"
  },
  {
    id: 10,
    name: "出羽三山神社",
    nameEn: "Dewa Sanzan Shrine",
    prefecture: "山形県",
    city: "鶴岡市",
    region: "tohoku",
    visited: false,
    type: "国幣小社",
    deity: "伊氐波神・稲倉魂命・大山祇神・大己貴命・少彦名命"
  },
  {
    id: 11,
    name: "都々古別神社",
    nameEn: "Tsutsukowake Shrine",
    prefecture: "福島県",
    city: "棚倉町",
    region: "tohoku",
    visited: false,
    type: "陸奥国一宮",
    deity: "味耜高彦根命"
  },

  // 関東 - Kanto
  {
    id: 12,
    name: "鹿島神宮",
    nameEn: "Kashima Shrine",
    prefecture: "茨城県",
    city: "鹿嶋市",
    region: "kanto",
    visited: false,
    type: "常陸国一宮",
    deity: "武甕槌大神"
  },
  {
    id: 13,
    name: "袋田の滝神社",
    nameEn: "Fukuroda Falls Shrine",
    prefecture: "茨城県",
    city: "大子町",
    region: "kanto",
    visited: false,
    type: "郷社",
    deity: "水神"
  },
  {
    id: 14,
    name: "日光東照宮",
    nameEn: "Nikko Toshogu",
    prefecture: "栃木県",
    city: "日光市",
    region: "kanto",
    visited: false,
    type: "霊廟",
    deity: "徳川家康"
  },
  {
    id: 15,
    name: "日光二荒山神社",
    nameEn: "Nikko Futarasan Shrine",
    prefecture: "栃木県",
    city: "日光市",
    region: "kanto",
    visited: false,
    type: "下野国一宮",
    deity: "大己貴命・田心姫命・味耜高彦根命"
  },
  {
    id: 16,
    name: "榛名神社",
    nameEn: "Haruna Shrine",
    prefecture: "群馬県",
    city: "高崎市",
    region: "kanto",
    visited: false,
    type: "国幣中社",
    deity: "火産霊神・埴山姫神"
  },
  {
    id: 17,
    name: "貫前神社",
    nameEn: "Nukisaki Shrine",
    prefecture: "群馬県",
    city: "富岡市",
    region: "kanto",
    visited: false,
    type: "上野国一宮",
    deity: "経津主神・姫大神"
  },
  {
    id: 18,
    name: "武蔵一宮氷川神社",
    nameEn: "Musashi Ichinomiya Hikawa Shrine",
    prefecture: "埼玉県",
    city: "さいたま市",
    region: "kanto",
    visited: false,
    type: "武蔵国一宮",
    deity: "須佐之男命・稲田姫命・大己貴命"
  },
  {
    id: 19,
    name: "三峯神社",
    nameEn: "Mitsumine Shrine",
    prefecture: "埼玉県",
    city: "秩父市",
    region: "kanto",
    visited: false,
    type: "県社",
    deity: "伊弉諾尊・伊弉册尊"
  },
  {
    id: 20,
    name: "秩父神社",
    nameEn: "Chichibu Shrine",
    prefecture: "埼玉県",
    city: "秩父市",
    region: "kanto",
    visited: false,
    type: "県社",
    deity: "八意思兼命・知知夫彦命・天之御中主神・秩父宮雍仁親王"
  },
  {
    id: 21,
    name: "香取神宮",
    nameEn: "Katori Shrine",
    prefecture: "千葉県",
    city: "香取市",
    region: "kanto",
    visited: false,
    type: "下総国一宮",
    deity: "経津主大神"
  },
  {
    id: 22,
    name: "安房神社",
    nameEn: "Awa Shrine",
    prefecture: "千葉県",
    city: "館山市",
    region: "kanto",
    visited: false,
    type: "安房国一宮",
    deity: "天太玉命"
  },
  {
    id: 23,
    name: "明治神宮",
    nameEn: "Meiji Shrine",
    prefecture: "東京都",
    city: "渋谷区",
    region: "kanto",
    visited: false,
    type: "府社",
    deity: "明治天皇・昭憲皇太后"
  },
  {
    id: 24,
    name: "靖國神社",
    nameEn: "Yasukuni Shrine",
    prefecture: "東京都",
    city: "千代田区",
    region: "kanto",
    visited: false,
    type: "別格官幣社",
    deity: "護国英霊"
  },
  {
    id: 25,
    name: "神田神社",
    nameEn: "Kanda Shrine",
    prefecture: "東京都",
    city: "千代田区",
    region: "kanto",
    visited: false,
    type: "府社",
    deity: "大己貴命・少彦名命・平将門命"
  },
  {
    id: 26,
    name: "大國魂神社",
    nameEn: "Ookunitama Shrine",
    prefecture: "東京都",
    city: "府中市",
    region: "kanto",
    visited: false,
    type: "武蔵国総社",
    deity: "大國魂大神"
  },
  {
    id: 27,
    name: "東京大神宮",
    nameEn: "Tokyo Daijingu",
    prefecture: "東京都",
    city: "千代田区",
    region: "kanto",
    visited: false,
    type: "府社",
    deity: "天照皇大神・豊受大神・倭比売命"
  },
  {
    id: 28,
    name: "寒川神社",
    nameEn: "Samukawa Shrine",
    prefecture: "神奈川県",
    city: "寒川町",
    region: "kanto",
    visited: false,
    type: "相模国一宮",
    deity: "寒川比古命・寒川比女命"
  },
  {
    id: 29,
    name: "鶴岡八幡宮",
    nameEn: "Tsurugaoka Hachimangu",
    prefecture: "神奈川県",
    city: "鎌倉市",
    region: "kanto",
    visited: false,
    type: "国幣中社",
    deity: "応神天皇・比売神・神功皇后"
  },

  // 中部 - Chubu
  {
    id: 30,
    name: "居多神社",
    nameEn: "Keta Shrine",
    prefecture: "新潟県",
    city: "上越市",
    region: "chubu",
    visited: false,
    type: "越後国一宮",
    deity: "大国主命・奴奈川姫命・建御名方命"
  },
  {
    id: 31,
    name: "雄山神社",
    nameEn: "Oyama Shrine",
    prefecture: "富山県",
    city: "立山町",
    region: "chubu",
    visited: false,
    type: "越中国一宮",
    deity: "伊邪那岐神・天手力雄神"
  },
  {
    id: 32,
    name: "射水神社",
    nameEn: "Imizu Shrine",
    prefecture: "富山県",
    city: "高岡市",
    region: "chubu",
    visited: false,
    type: "越中国一宮",
    deity: "二上神"
  },
  {
    id: 33,
    name: "気多大社",
    nameEn: "Keta Taisha",
    prefecture: "石川県",
    city: "羽咋市",
    region: "chubu",
    visited: false,
    type: "能登国一宮",
    deity: "大己貴命"
  },
  {
    id: 34,
    name: "白山比咩神社",
    nameEn: "Shirayama Hime Shrine",
    prefecture: "石川県",
    city: "白山市",
    region: "chubu",
    visited: false,
    type: "加賀国一宮",
    deity: "白山比咩大神・伊邪那岐尊・伊邪那美尊"
  },
  {
    id: 35,
    name: "氣比神宮",
    nameEn: "Kehi Shrine",
    prefecture: "福井県",
    city: "敦賀市",
    region: "chubu",
    visited: false,
    type: "越前国一宮",
    deity: "伊奢沙別命"
  },
  {
    id: 36,
    name: "若狭彦神社",
    nameEn: "Wakasahiko Shrine",
    prefecture: "福井県",
    city: "小浜市",
    region: "chubu",
    visited: false,
    type: "若狭国一宮",
    deity: "彦火火出見尊"
  },
  {
    id: 37,
    name: "浅間神社",
    nameEn: "Asama Shrine",
    prefecture: "山梨県",
    city: "笛吹市",
    region: "chubu",
    visited: false,
    type: "甲斐国一宮",
    deity: "木花開耶姫命"
  },
  {
    id: 38,
    name: "富士山本宮浅間大社",
    nameEn: "Fujisan Hongū Sengen Taisha",
    prefecture: "静岡県",
    city: "富士宮市",
    region: "chubu",
    visited: false,
    type: "駿河国一宮",
    deity: "木花之佐久夜毘売命"
  },
  {
    id: 39,
    name: "諏訪大社上社本宮",
    nameEn: "Suwa Taisha Kamisha Honmiya",
    prefecture: "長野県",
    city: "諏訪市",
    region: "chubu",
    visited: false,
    type: "信濃国一宮",
    deity: "建御名方神・八坂刀売神"
  },
  {
    id: 40,
    name: "諏訪大社下社春宮",
    nameEn: "Suwa Taisha Shimosha Harumiya",
    prefecture: "長野県",
    city: "下諏訪町",
    region: "chubu",
    visited: false,
    type: "信濃国一宮",
    deity: "建御名方神・八坂刀売神"
  },
  {
    id: 41,
    name: "水無神社",
    nameEn: "Minashi Shrine",
    prefecture: "岐阜県",
    city: "高山市",
    region: "chubu",
    visited: false,
    type: "飛騨国一宮",
    deity: "御歳大神"
  },
  {
    id: 42,
    name: "南宮大社",
    nameEn: "Nangu Taisha",
    prefecture: "岐阜県",
    city: "垂井町",
    region: "chubu",
    visited: false,
    type: "美濃国一宮",
    deity: "金山彦命"
  },
  {
    id: 43,
    name: "小國神社",
    nameEn: "Okuni Shrine",
    prefecture: "静岡県",
    city: "森町",
    region: "chubu",
    visited: false,
    type: "遠江国一宮",
    deity: "大己貴命"
  },
  {
    id: 44,
    name: "三嶋大社",
    nameEn: "Mishima Taisha",
    prefecture: "静岡県",
    city: "三島市",
    region: "chubu",
    visited: false,
    type: "伊豆国一宮",
    deity: "大山祇命・事代主神"
  },
  {
    id: 45,
    name: "熱田神宮",
    nameEn: "Atsuta Shrine",
    prefecture: "愛知県",
    city: "名古屋市",
    region: "chubu",
    visited: false,
    type: "尾張国一宮",
    deity: "熱田大神"
  },
  {
    id: 46,
    name: "砥鹿神社",
    nameEn: "Toga Shrine",
    prefecture: "愛知県",
    city: "豊川市",
    region: "chubu",
    visited: false,
    type: "三河国一宮",
    deity: "大己貴命"
  },

  // 関西 - Kansai
  {
    id: 47,
    name: "伊勢神宮（内宮）",
    nameEn: "Ise Shrine (Naiku)",
    prefecture: "三重県",
    city: "伊勢市",
    region: "kansai",
    visited: false,
    type: "神宮",
    deity: "天照大御神"
  },
  {
    id: 48,
    name: "伊勢神宮（外宮）",
    nameEn: "Ise Shrine (Geku)",
    prefecture: "三重県",
    city: "伊勢市",
    region: "kansai",
    visited: false,
    type: "神宮",
    deity: "豊受大御神"
  },
  {
    id: 49,
    name: "椿大神社",
    nameEn: "Tsubaki Ōkami Shrine",
    prefecture: "三重県",
    city: "鈴鹿市",
    region: "kansai",
    visited: false,
    type: "伊勢国一宮",
    deity: "猿田彦大神"
  },
  {
    id: 50,
    name: "建部大社",
    nameEn: "Takebe Taisha",
    prefecture: "滋賀県",
    city: "大津市",
    region: "kansai",
    visited: false,
    type: "近江国一宮",
    deity: "日本武尊・大己貴命"
  },
  {
    id: 51,
    name: "多賀大社",
    nameEn: "Taga Taisha",
    prefecture: "滋賀県",
    city: "多賀町",
    region: "kansai",
    visited: false,
    type: "近江国一宮",
    deity: "伊邪那岐命・伊邪那美命"
  },
  {
    id: 52,
    name: "上賀茂神社",
    nameEn: "Kamigamo Shrine",
    prefecture: "京都府",
    city: "京都市",
    region: "kansai",
    visited: false,
    type: "山城国一宮",
    deity: "賀茂別雷大神"
  },
  {
    id: 53,
    name: "下鴨神社",
    nameEn: "Shimogamo Shrine",
    prefecture: "京都府",
    city: "京都市",
    region: "kansai",
    visited: false,
    type: "山城国一宮",
    deity: "賀茂建角身命・玉依媛命"
  },
  {
    id: 54,
    name: "伏見稲荷大社",
    nameEn: "Fushimi Inari Taisha",
    prefecture: "京都府",
    city: "京都市",
    region: "kansai",
    visited: false,
    type: "官幣大社",
    deity: "宇迦之御魂大神・佐田彦大神・大宮能売大神・田中大神・四大神"
  },
  {
    id: 55,
    name: "八坂神社",
    nameEn: "Yasaka Shrine",
    prefecture: "京都府",
    city: "京都市",
    region: "kansai",
    visited: false,
    type: "官幣大社",
    deity: "素戔嗚尊・櫛稲田姫命・八柱御子神"
  },
  {
    id: 56,
    name: "平安神宮",
    nameEn: "Heian Shrine",
    prefecture: "京都府",
    city: "京都市",
    region: "kansai",
    visited: false,
    type: "官幣大社",
    deity: "桓武天皇・孝明天皇"
  },
  {
    id: 57,
    name: "住吉大社",
    nameEn: "Sumiyoshi Taisha",
    prefecture: "大阪府",
    city: "大阪市",
    region: "kansai",
    visited: false,
    type: "摂津国一宮",
    deity: "底筒男命・中筒男命・表筒男命・神功皇后"
  },
  {
    id: 58,
    name: "天満宮",
    nameEn: "Tenmangu",
    prefecture: "大阪府",
    city: "大阪市",
    region: "kansai",
    visited: false,
    type: "官幣中社",
    deity: "菅原道真"
  },
  {
    id: 59,
    name: "坐摩神社",
    nameEn: "Ikasuri Shrine",
    prefecture: "大阪府",
    city: "大阪市",
    region: "kansai",
    visited: false,
    type: "摂津国一宮",
    deity: "生井神・福井神・綱長井神・波比祇神・阿須波神"
  },
  {
    id: 60,
    name: "枚岡神社",
    nameEn: "Hiraoka Shrine",
    prefecture: "大阪府",
    city: "東大阪市",
    region: "kansai",
    visited: false,
    type: "河内国一宮",
    deity: "天児屋根命・比売御神・武甕槌命・斎主命"
  },
  {
    id: 61,
    name: "廣田神社",
    nameEn: "Hirota Shrine",
    prefecture: "兵庫県",
    city: "西宮市",
    region: "kansai",
    visited: false,
    type: "摂津国一宮",
    deity: "撞賢木厳之御魂天疎向津媛命"
  },
  {
    id: 62,
    name: "生田神社",
    nameEn: "Ikuta Shrine",
    prefecture: "兵庫県",
    city: "神戸市",
    region: "kansai",
    visited: false,
    type: "官幣中社",
    deity: "稚日女尊"
  },
  {
    id: 63,
    name: "伊弉諾神宮",
    nameEn: "Izanagi Shrine",
    prefecture: "兵庫県",
    city: "淡路市",
    region: "kansai",
    visited: false,
    type: "淡路国一宮",
    deity: "伊弉諾尊・伊弉冉尊"
  },
  {
    id: 64,
    name: "大神神社",
    nameEn: "Ōmiwa Shrine",
    prefecture: "奈良県",
    city: "桜井市",
    region: "kansai",
    visited: false,
    type: "大和国一宮",
    deity: "大物主大神"
  },
  {
    id: 65,
    name: "石上神宮",
    nameEn: "Isonokami Shrine",
    prefecture: "奈良県",
    city: "天理市",
    region: "kansai",
    visited: false,
    type: "官幣大社",
    deity: "布都御魂大神・布留御魂大神・布都斯魂大神"
  },
  {
    id: 66,
    name: "春日大社",
    nameEn: "Kasuga Taisha",
    prefecture: "奈良県",
    city: "奈良市",
    region: "kansai",
    visited: false,
    type: "官幣大社",
    deity: "武甕槌命・経津主命・天児屋根命・比売神"
  },
  {
    id: 67,
    name: "橿原神宮",
    nameEn: "Kashihara Shrine",
    prefecture: "奈良県",
    city: "橿原市",
    region: "kansai",
    visited: false,
    type: "官幣大社",
    deity: "神武天皇・媛蹈鞴五十鈴媛命"
  },
  {
    id: 68,
    name: "日前神宮・國懸神宮",
    nameEn: "Hinokuma & Kunikakasu Shrine",
    prefecture: "和歌山県",
    city: "和歌山市",
    region: "kansai",
    visited: false,
    type: "紀伊国一宮",
    deity: "日前大神・國懸大神"
  },
  {
    id: 69,
    name: "熊野本宮大社",
    nameEn: "Kumano Hongū Taisha",
    prefecture: "和歌山県",
    city: "田辺市",
    region: "kansai",
    visited: false,
    type: "官幣大社",
    deity: "家都美御子大神"
  },
  {
    id: 70,
    name: "熊野速玉大社",
    nameEn: "Kumano Hayatama Taisha",
    prefecture: "和歌山県",
    city: "新宮市",
    region: "kansai",
    visited: false,
    type: "官幣大社",
    deity: "熊野速玉大神・熊野夫須美大神"
  },

  // 中国 - Chugoku
  {
    id: 71,
    name: "宇倍神社",
    nameEn: "Ube Shrine",
    prefecture: "鳥取県",
    city: "鳥取市",
    region: "chugoku",
    visited: false,
    type: "因幡国一宮",
    deity: "武内宿禰命"
  },
  {
    id: 72,
    name: "倭文神社",
    nameEn: "Shitori Shrine",
    prefecture: "鳥取県",
    city: "湯梨浜町",
    region: "chugoku",
    visited: false,
    type: "伯耆国一宮",
    deity: "建葉槌命"
  },
  {
    id: 73,
    name: "出雲大社",
    nameEn: "Izumo Taisha",
    prefecture: "島根県",
    city: "出雲市",
    region: "chugoku",
    visited: false,
    type: "出雲国一宮",
    deity: "大国主大神"
  },
  {
    id: 74,
    name: "水若酢神社",
    nameEn: "Mizuwakasu Shrine",
    prefecture: "島根県",
    city: "隠岐の島町",
    region: "chugoku",
    visited: false,
    type: "隠岐国一宮",
    deity: "水若酢命"
  },
  {
    id: 75,
    name: "吉備津神社",
    nameEn: "Kibitsu Shrine",
    prefecture: "岡山県",
    city: "岡山市",
    region: "chugoku",
    visited: false,
    type: "備中国一宮",
    deity: "大吉備津彦命"
  },
  {
    id: 76,
    name: "吉備津彦神社",
    nameEn: "Kibitsuhiko Shrine",
    prefecture: "岡山県",
    city: "岡山市",
    region: "chugoku",
    visited: false,
    type: "備前国一宮",
    deity: "吉備津彦命"
  },
  {
    id: 77,
    name: "中山神社",
    nameEn: "Nakayama Shrine",
    prefecture: "岡山県",
    city: "津山市",
    region: "chugoku",
    visited: false,
    type: "美作国一宮",
    deity: "鏡作神"
  },
  {
    id: 78,
    name: "嚴島神社",
    nameEn: "Itsukushima Shrine",
    prefecture: "広島県",
    city: "廿日市市",
    region: "chugoku",
    visited: false,
    type: "安芸国一宮",
    deity: "市杵島姫命・田心姫命・湍津姫命"
  },
  {
    id: 79,
    name: "素盞嗚神社",
    nameEn: "Susanoo Shrine",
    prefecture: "広島県",
    city: "府中市",
    region: "chugoku",
    visited: false,
    type: "備後国一宮",
    deity: "素盞嗚尊"
  },
  {
    id: 80,
    name: "住吉神社",
    nameEn: "Sumiyoshi Shrine",
    prefecture: "山口県",
    city: "下関市",
    region: "chugoku",
    visited: false,
    type: "長門国一宮",
    deity: "住吉三神"
  },
  {
    id: 81,
    name: "玉祖神社",
    nameEn: "Tamanooya Shrine",
    prefecture: "山口県",
    city: "防府市",
    region: "chugoku",
    visited: false,
    type: "周防国一宮",
    deity: "玉祖命"
  },

  // 四国 - Shikoku
  {
    id: 82,
    name: "大麻比古神社",
    nameEn: "Ōasahiko Shrine",
    prefecture: "徳島県",
    city: "鳴門市",
    region: "shikoku",
    visited: false,
    type: "阿波国一宮",
    deity: "大麻比古大神・猿田彦大神"
  },
  {
    id: 83,
    name: "田村神社",
    nameEn: "Tamura Shrine",
    prefecture: "香川県",
    city: "高松市",
    region: "shikoku",
    visited: false,
    type: "讃岐国一宮",
    deity: "倭迹迹日百襲姫命・五十狭芹彦命・猿田彦大神・天隠山命・高倉下命"
  },
  {
    id: 84,
    name: "金刀比羅宮",
    nameEn: "Kotohira-gu",
    prefecture: "香川県",
    city: "琴平町",
    region: "shikoku",
    visited: false,
    type: "国幣中社",
    deity: "大物主神・崇徳天皇"
  },
  {
    id: 85,
    name: "大山祇神社",
    nameEn: "Ōyamazumi Shrine",
    prefecture: "愛媛県",
    city: "今治市",
    region: "shikoku",
    visited: false,
    type: "伊予国一宮",
    deity: "大山積神"
  },
  {
    id: 86,
    name: "伊佐爾波神社",
    nameEn: "Isaniwa Shrine",
    prefecture: "愛媛県",
    city: "松山市",
    region: "shikoku",
    visited: false,
    type: "伊予国一宮",
    deity: "仲哀天皇・神功皇后・応神天皇・三柱姫大神"
  },
  {
    id: 87,
    name: "土佐神社",
    nameEn: "Tosa Shrine",
    prefecture: "高知県",
    city: "高知市",
    region: "shikoku",
    visited: false,
    type: "土佐国一宮",
    deity: "味鋤高彦根神・一言主神"
  },

  // 九州 - Kyushu
  {
    id: 88,
    name: "住吉神社",
    nameEn: "Sumiyoshi Shrine",
    prefecture: "福岡県",
    city: "福岡市",
    region: "kyushu",
    visited: false,
    type: "筑前国一宮",
    deity: "住吉三神・神功皇后"
  },
  {
    id: 89,
    name: "筥崎宮",
    nameEn: "Hakozaki-gu",
    prefecture: "福岡県",
    city: "福岡市",
    region: "kyushu",
    visited: false,
    type: "筑前国一宮",
    deity: "応神天皇・神功皇后・玉依姫命"
  },
  {
    id: 90,
    name: "高良大社",
    nameEn: "Kōra Taisha",
    prefecture: "福岡県",
    city: "久留米市",
    region: "kyushu",
    visited: false,
    type: "筑後国一宮",
    deity: "高良玉垂命・八幡大神・住吉大神"
  },
  {
    id: 91,
    name: "與止日女神社",
    nameEn: "Yodohime Shrine",
    prefecture: "佐賀県",
    city: "佐賀市",
    region: "kyushu",
    visited: false,
    type: "肥前国一宮",
    deity: "與止日女命"
  },
  {
    id: 92,
    name: "千栗八幡宮",
    nameEn: "Chikuri Hachimangu",
    prefecture: "佐賀県",
    city: "みやき町",
    region: "kyushu",
    visited: false,
    type: "肥前国一宮",
    deity: "応神天皇・神功皇后・玉依姫命"
  },
  {
    id: 93,
    name: "諏訪神社",
    nameEn: "Suwa Shrine",
    prefecture: "長崎県",
    city: "長崎市",
    region: "kyushu",
    visited: false,
    type: "肥前国一宮",
    deity: "諏訪大神・森崎大神・住吉大神"
  },
  {
    id: 94,
    name: "海神神社",
    nameEn: "Kaijin Shrine",
    prefecture: "長崎県",
    city: "対馬市",
    region: "kyushu",
    visited: false,
    type: "対馬国一宮",
    deity: "豊玉毘売命"
  },
  {
    id: 95,
    name: "阿蘇神社",
    nameEn: "Aso Shrine",
    prefecture: "熊本県",
    city: "阿蘇市",
    region: "kyushu",
    visited: false,
    type: "肥後国一宮",
    deity: "健磐龍命"
  },
  {
    id: 96,
    name: "宇佐神宮",
    nameEn: "Usa Shrine",
    prefecture: "大分県",
    city: "宇佐市",
    region: "kyushu",
    visited: false,
    type: "豊前国一宮",
    deity: "八幡大神・比売大神・神功皇后"
  },
  {
    id: 97,
    name: "西寒多神社",
    nameEn: "Sasamuta Shrine",
    prefecture: "大分県",
    city: "大分市",
    region: "kyushu",
    visited: false,
    type: "豊後国一宮",
    deity: "西寒多大神"
  },
  {
    id: 98,
    name: "都農神社",
    nameEn: "Tsuno Shrine",
    prefecture: "宮崎県",
    city: "都農町",
    region: "kyushu",
    visited: false,
    type: "日向国一宮",
    deity: "木花佐久夜毘売命"
  },
  {
    id: 99,
    name: "鹿児島神宮",
    nameEn: "Kagoshima Shrine",
    prefecture: "鹿児島県",
    city: "霧島市",
    region: "kyushu",
    visited: false,
    type: "大隅国一宮",
    deity: "天津日高彦火火出見尊・豊玉毘売命"
  },
  {
    id: 100,
    name: "波上宮",
    nameEn: "Naminoue-gu",
    prefecture: "沖縄県",
    city: "那覇市",
    region: "kyushu",
    visited: false,
    type: "琉球国一宮",
    deity: "伊弉冉尊・速玉男尊・事解男尊"
  }
];

// 神社の分類情報
export const shrineCategories = {
  jingu: "神宮", // Imperial shrines
  taisha: "大社", // Great shrines
  ichinomiya: "一宮", // First shrines of provinces
  kanpeitaisha: "官幣大社", // Great government shrines
  kokuhei: "国幣社", // Provincial shrines
  fusha: "府社", // Prefectural shrines
  kensha: "県社", // County shrines
  gosha: "郷社", // Village shrines
  hachimangu: "八幡宮", // Hachiman shrines
  inari: "稲荷", // Inari shrines
  tenmangu: "天満宮", // Tenmangu shrines
  kasuga: "春日", // Kasuga shrines
  sumiyoshi: "住吉", // Sumiyoshi shrines
  suwa: "諏訪" // Suwa shrines
};

// 神社参拝の作法・マナー情報
export const shrineEtiquette = {
  purification: "手水舎で身を清める",
  bow: "二拝二拍手一拝",
  offering: "賽銭を静かに入れる",
  prayer: "心静かに祈願する",
  respect: "神聖な場所として敬意を払う"
};

// 地域別の特色
export const shrineRegionalFeatures = {
  hokkaido: { characteristic: "開拓・発展の祈願", seasonalEvent: "雪祭り・冬祭り" },
  tohoku: { characteristic: "山岳信仰・自然崇拝", seasonalEvent: "例大祭・雪祭り" },
  kanto: { characteristic: "都市部の神社・歴史ある古社", seasonalEvent: "神田祭・三社祭" },
  chubu: { characteristic: "富士山信仰・山岳信仰", seasonalEvent: "御柱祭・山開き" },
  kansai: { characteristic: "古都の神社・皇室ゆかり", seasonalEvent: "葵祭・祇園祭" },
  chugoku: { characteristic: "瀬戸内海の島々・水の神", seasonalEvent: "管絃祭・秋祭り" },
  shikoku: { characteristic: "四国遍路・海の神", seasonalEvent: "こんぴら祭・秋祭り" },
  kyushu: { characteristic: "八幡信仰・海の神", seasonalEvent: "放生会・秋祭り" }
};

export default shrineSpots;