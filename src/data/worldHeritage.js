// 日本世界遺產資料
export const worldHeritageData = [
  // 文化遺產 (21個)
  {
    id: 1,
    name: '法隆寺地區的佛教古跡',
    type: 'cultural',
    prefecture: '奈良縣',
    year: 1993,
    visited: false,
    region: 'kansai'
  },
  {
    id: 2,
    name: '姬路城',
    type: 'cultural',
    prefecture: '兵庫縣',
    year: 1993,
    visited: false,
    region: 'kansai'
  },
  {
    id: 3,
    name: '古京都遺址',
    type: 'cultural',
    prefecture: '京都府',
    year: 1994,
    visited: false,
    region: 'kansai'
  },
  {
    id: 4,
    name: '白川鄉和五箇山歷史村落',
    type: 'cultural',
    prefecture: '岐阜縣',
    year: 1995,
    visited: false,
    region: 'chubu'
  },
  {
    id: 5,
    name: '廣島和平紀念公園',
    type: 'cultural',
    prefecture: '廣島縣',
    year: 1996,
    visited: false,
    region: 'chugoku'
  },
  {
    id: 6,
    name: '嚴島神社',
    type: 'cultural',
    prefecture: '廣島縣',
    year: 1996,
    visited: false,
    region: 'chugoku'
  },
  {
    id: 7,
    name: '古奈良的歷史遺跡',
    type: 'cultural',
    prefecture: '奈良縣',
    year: 1998,
    visited: false,
    region: 'kansai'
  },
  {
    id: 8,
    name: '日光神社和廟宇',
    type: 'cultural',
    prefecture: '栃木縣',
    year: 1999,
    visited: false,
    region: 'kanto'
  },
  {
    id: 9,
    name: '琉球王國時期的遺蹟',
    type: 'cultural',
    prefecture: '沖繩縣',
    year: 2000,
    visited: false,
    region: 'kyushu'
  },
  {
    id: 10,
    name: '紀伊山地的聖地與參拜道',
    type: 'cultural',
    prefecture: '和歌山縣',
    year: 2004,
    visited: false,
    region: 'kansai'
  },
  {
    id: 11,
    name: '石見銀山遺跡',
    type: 'cultural',
    prefecture: '島根縣',
    year: 2007,
    visited: false,
    region: 'chugoku'
  },
  {
    id: 12,
    name: '平泉',
    type: 'cultural',
    prefecture: '岩手縣',
    year: 2011,
    visited: false,
    region: 'tohoku'
  },
  {
    id: 13,
    name: '富士山',
    type: 'cultural',
    prefecture: '靜岡縣',
    year: 2013,
    visited: false,
    region: 'chubu'
  },
  {
    id: 14,
    name: '富岡製絲廠',
    type: 'cultural',
    prefecture: '群馬縣',
    year: 2014,
    visited: false,
    region: 'kanto'
  },
  {
    id: 15,
    name: '明治工業革命遺蹟',
    type: 'cultural',
    prefecture: '福岡縣',
    year: 2015,
    visited: false,
    region: 'kyushu'
  },
  {
    id: 16,
    name: '勒·柯比意的建築作品',
    type: 'cultural',
    prefecture: '東京都',
    year: 2016,
    visited: false,
    region: 'kanto'
  },
  {
    id: 17,
    name: '宗像·沖之島',
    type: 'cultural',
    prefecture: '福岡縣',
    year: 2017,
    visited: false,
    region: 'kyushu'
  },
  {
    id: 18,
    name: '長崎地區隱藏的基督教遺址',
    type: 'cultural',
    prefecture: '長崎縣',
    year: 2018,
    visited: false,
    region: 'kyushu'
  },
  {
    id: 19,
    name: '百舌鳥·古市古墳群',
    type: 'cultural',
    prefecture: '大阪府',
    year: 2019,
    visited: false,
    region: 'kansai'
  },
  {
    id: 20,
    name: '北海道·北東北繩文遺跡群',
    type: 'cultural',
    prefecture: '北海道',
    year: 2021,
    visited: false,
    region: 'hokkaido'
  },
  {
    id: 21,
    name: '佐渡金山',
    type: 'cultural',
    prefecture: '新潟縣',
    year: 2023,
    visited: false,
    region: 'chubu'
  },

  // 自然遺產 (5個)
  {
    id: 22,
    name: '屋久島',
    type: 'natural',
    prefecture: '鹿兒島縣',
    year: 1993,
    visited: false,
    region: 'kyushu'
  },
  {
    id: 23,
    name: '白神山地',
    type: 'natural',
    prefecture: '青森縣',
    year: 1993,
    visited: false,
    region: 'tohoku'
  },
  {
    id: 24,
    name: '知床',
    type: 'natural',
    prefecture: '北海道',
    year: 2005,
    visited: false,
    region: 'hokkaido'
  },
  {
    id: 25,
    name: '小笠原諸島',
    type: 'natural',
    prefecture: '東京都',
    year: 2011,
    visited: false,
    region: 'kanto'
  },
  {
    id: 26,
    name: '奄美大島、德之島、沖繩島北部及西表島',
    type: 'natural',
    prefecture: '鹿兒島縣',
    year: 2021,
    visited: false,
    region: 'kyushu'
  }
];

// 按類型分類
export const culturalHeritage = worldHeritageData.filter(site => site.type === 'cultural');
export const naturalHeritage = worldHeritageData.filter(site => site.type === 'natural');

// 按地區分類
export const heritageByRegion = {
  hokkaido: worldHeritageData.filter(site => site.region === 'hokkaido'),
  tohoku: worldHeritageData.filter(site => site.region === 'tohoku'),
  kanto: worldHeritageData.filter(site => site.region === 'kanto'),
  chubu: worldHeritageData.filter(site => site.region === 'chubu'),
  kansai: worldHeritageData.filter(site => site.region === 'kansai'),
  chugoku: worldHeritageData.filter(site => site.region === 'chugoku'),
  shikoku: worldHeritageData.filter(site => site.region === 'shikoku'),
  kyushu: worldHeritageData.filter(site => site.region === 'kyushu')
};

// 統計資料
export const heritageStats = {
  total: worldHeritageData.length,
  cultural: culturalHeritage.length,
  natural: naturalHeritage.length
};