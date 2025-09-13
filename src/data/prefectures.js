export const prefectures = {
  hokkaido: [
    { name: '北海道', visited: true, level: 'longstay', region: '北海道' }
  ],
  tohoku: [
    { name: '青森', visited: true, level: 'stay', region: '東北' },
    { name: '岩手', visited: false, level: null, region: '東北' },
    { name: '宮城', visited: true, level: 'stay', region: '東北' },
    { name: '秋田', visited: true, level: 'stay', region: '東北' },
    { name: '山形', visited: true, level: 'stay', region: '東北' },
    { name: '福島', visited: true, level: 'stay', region: '東北' }
  ],
  kanto: [
    { name: '茨城', visited: false, level: null, region: '關東' },
    { name: '栃木', visited: true, level: 'stay', region: '關東' },
    { name: '群馬', visited: true, level: 'stay', region: '關東' },
    { name: '埼玉', visited: true, level: 'stay', region: '關東' },
    { name: '千葉', visited: true, level: 'daytrip', region: '關東' },
    { name: '東京', visited: true, level: 'longstay', region: '關東' },
    { name: '神奈川', visited: true, level: 'daytrip', region: '關東' }
  ],
  chubu: [
    { name: '新潟', visited: true, level: 'stay', region: '中部' },
    { name: '富山', visited: false, level: null, region: '中部' },
    { name: '石川', visited: false, level: null, region: '中部' },
    { name: '福井', visited: false, level: null, region: '中部' },
    { name: '山梨', visited: false, level: null, region: '中部' },
    { name: '長野', visited: false, level: null, region: '中部' },
    { name: '岐阜', visited: false, level: null, region: '中部' },
    { name: '静岡', visited: false, level: null, region: '中部' },
    { name: '愛知', visited: false, level: null, region: '中部' }
  ],
  kansai: [
    { name: '三重', visited: false, level: null, region: '近畿' },
    { name: '滋賀', visited: false, level: null, region: '近畿' },
    { name: '京都', visited: false, level: null, region: '近畿' },
    { name: '大阪', visited: false, level: null, region: '近畿' },
    { name: '兵庫', visited: false, level: null, region: '近畿' },
    { name: '奈良', visited: false, level: null, region: '近畿' },
    { name: '和歌山', visited: false, level: null, region: '近畿' }
  ],
  chugoku: [
    { name: '鳥取', visited: false, level: null, region: '中國' },
    { name: '島根', visited: false, level: null, region: '中國' },
    { name: '岡山', visited: false, level: null, region: '中國' },
    { name: '廣島', visited: false, level: null, region: '中國' },
    { name: '山口', visited: false, level: null, region: '中國' }
  ],
  shikoku: [
    { name: '徳島', visited: false, level: null, region: '四國' },
    { name: '香川', visited: false, level: null, region: '四國' },
    { name: '愛媛', visited: false, level: null, region: '四國' },
    { name: '高知', visited: false, level: null, region: '四國' }
  ],
  kyushu: [
    { name: '福岡', visited: false, level: null, region: '九州' },
    { name: '佐賀', visited: false, level: null, region: '九州' },
    { name: '長崎', visited: false, level: null, region: '九州' },
    { name: '熊本', visited: false, level: null, region: '九州' },
    { name: '大分', visited: false, level: null, region: '九州' },
    { name: '宮崎', visited: false, level: null, region: '九州' },
    { name: '鹿兒島', visited: false, level: null, region: '九州' },
    { name: '沖繩', visited: false, level: null, region: '九州' }
  ]
};

export const regions = {
  all: '全部',
  hokkaido: '北海道',
  tohoku: '東北',
  kanto: '關東',
  chubu: '中部',
  kansai: '近畿',
  chugoku: '中國',
  shikoku: '四國',
  kyushu: '九州'
};

export const visitLevels = {
  prefecture: {
    null: { name: '未去過', points: 0, color: 'bg-gray-200', emoji: '❌' },
    passed: { name: '路過', points: 1, color: 'bg-yellow-200', emoji: '🚶‍♀️' },
    daytrip: { name: '一日遊', points: 2, color: 'bg-blue-200', emoji: '🎒' },
    stay: { name: '住宿', points: 3, color: 'bg-green-200', emoji: '🏨' },
    longstay: { name: '長期居住', points: 4, color: 'bg-purple-200', emoji: '🏠' }
  },
  other: {
    null: { name: '未去過', points: 0, color: 'bg-gray-200' },
    visited: { name: '已造訪', points: 2, color: 'bg-blue-200' }
  }
};

// 保持向後相容性
export const prefectureVisitLevels = visitLevels.prefecture;

export const themes = {
  prefecture: { name: '都道府縣', emoji: '🗾' },
  sakura: { name: '櫻花', emoji: '🌸' },
  autumn: { name: '紅葉', emoji: '🍁' },
  shrine: { name: '神社', emoji: '⛩️' },
  hotspring: { name: '溫泉', emoji: '♨️' },
  heritage: { name: '世界遺產', emoji: '🏯' }
};