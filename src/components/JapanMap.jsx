import { regions } from '../data/prefectures';

const JapanMap = ({ prefectures, selectedTheme, onPrefectureClick }) => {
  // 調整格子大小並整體右移 - 縮小格子範圍，整個地圖右移
  const prefecturePositions = {
    // 第一行：北海道（右上角）
    '北海道': { x: 450, y: 10, width: 80, height: 40 }, // 特殊地區兩倍寬度，往上移一些

    // 第二行：青森（藍色，右側）
    '青森': { x: 450, y: 60, width: 80, height: 35 }, // 特殊地區兩倍寬度，調整位置

    // 第三行：秋田、岩手（藍色，右側兩個）
    '秋田': { x: 450, y: 95, width: 40, height: 35 },
    '岩手': { x: 490, y: 95, width: 40, height: 35 },

    // 第四行：山形、宮城（藍色，右側兩個）
    '山形': { x: 450, y: 130, width: 40, height: 35 },
    '宮城': { x: 490, y: 130, width: 40, height: 35 },

    // 第五行：石川、富山、新潟、福島（黃色+藍色）
    '石川': { x: 330, y: 165, width: 40, height: 35 }, // 富山左邊
    '富山': { x: 370, y: 165, width: 40, height: 35 }, // 新潟左邊
    '新潟': { x: 410, y: 165, width: 40, height: 35 }, // 福島左邊
    '福島': { x: 450, y: 165, width: 80, height: 35 }, // 特殊地區兩倍寬度

    // 第六行：福井、岐阜、長野、群馬、栃木
    '福井': { x: 330, y: 200, width: 40, height: 35 }, // 石川下面
    '岐阜': { x: 370, y: 200, width: 40, height: 70 }, // 長野左邊，高度等於群馬+埼玉
    '長野': { x: 410, y: 200, width: 40, height: 70 }, // 新潟下面，高度等於群馬+埼玉
    '群馬': { x: 450, y: 200, width: 40, height: 35 },
    '栃木': { x: 490, y: 200, width: 40, height: 35 },

    // 第七行：島根、鳥取、兵庫、京都、滋賀、埼玉、茨城
    '島根': { x: 170, y: 235, width: 40, height: 35 }, // 鳥取左邊
    '鳥取': { x: 210, y: 235, width: 40, height: 35 }, // 兵庫左邊
    '兵庫': { x: 250, y: 235, width: 40, height: 35 }, // 京都左邊
    '京都': { x: 290, y: 235, width: 40, height: 35 }, // 滋賀左邊
    '滋賀': { x: 330, y: 235, width: 40, height: 35 }, // 福井下面
    '埼玉': { x: 450, y: 235, width: 40, height: 35 }, // 群馬下方
    '茨城': { x: 490, y: 235, width: 40, height: 35 }, // 栃木下方

    // 第八行：廣島、岡山、大阪、奈良、三重、愛知、山梨、東京、千葉
    '廣島': { x: 170, y: 270, width: 40, height: 35 }, // 岡山左邊
    '岡山': { x: 210, y: 270, width: 40, height: 35 }, // 大阪左邊
    '大阪': { x: 250, y: 270, width: 40, height: 35 }, // 奈良左邊
    '奈良': { x: 290, y: 270, width: 40, height: 35 }, // 京都下面
    '三重': { x: 330, y: 270, width: 40, height: 35 }, // 滋賀下面
    '愛知': { x: 370, y: 270, width: 40, height: 35 }, // 山梨左邊
    '山梨': { x: 410, y: 270, width: 40, height: 35 }, // 東京左邊
    '東京': { x: 450, y: 270, width: 40, height: 35 }, // 山梨右邊
    '千葉': { x: 490, y: 270, width: 40, height: 35 }, // 東京右邊

    // 第九行：和歌山、静岡、神奈川
    '和歌山': { x: 250, y: 305, width: 80, height: 35 }, // 大阪奈良下面，特殊地區兩倍寬度
    '静岡': { x: 410, y: 305, width: 40, height: 35 }, // 神奈川左邊
    '神奈川': { x: 450, y: 305, width: 40, height: 35 }, // 静岡右邊

    // 中國地區：山口
    '山口': { x: 130, y: 235, width: 40, height: 70 }, // 跨越兩行高度，緊靠島根和廣島

    // 九州地區（更新座標位置）
    '佐賀': { x: 0, y: 235, width: 40, height: 35 }, // 福岡左邊
    '福岡': { x: 40, y: 235, width: 40, height: 35 }, // 大分左邊
    '大分': { x: 80, y: 235, width: 40, height: 35 }, // 與山口分開
    '長崎': { x: 0, y: 270, width: 40, height: 35 }, // 熊本左邊
    '熊本': { x: 40, y: 270, width: 40, height: 35 }, // 福岡下面
    '宮崎': { x: 80, y: 270, width: 40, height: 70 }, // 大分正下方，高度等於山梨+靜岡（跨兩行）
    '鹿児島': { x: 0, y: 305, width: 80, height: 35 }, // 長崎和熊本下方，特殊地區兩倍寬度

    // 四國地區（岡山廣島下方）
    '愛媛': { x: 170, y: 340, width: 40, height: 30 },
    '香川': { x: 210, y: 340, width: 40, height: 30 },
    '高知': { x: 170, y: 370, width: 40, height: 30 },
    '德島': { x: 210, y: 370, width: 40, height: 30 },

    // 沖繩
    '沖繩': { x: 20, y: 370, width: 40, height: 30 }
  };

  // 獲取都道府縣的造訪狀態和顏色（與專案風格一致）
  const getPrefectureStyle = (prefectureName) => {
    // 找到對應的都道府縣資料
    let prefecture = null;
    Object.values(prefectures).forEach(regionPrefectures => {
      const found = regionPrefectures.find(p => p.name === prefectureName);
      if (found) prefecture = found;
    });

    if (!prefecture) {
      return {
        fill: '#f9fafb',
        stroke: '#e5e7eb',
        strokeWidth: 1.5,
        opacity: 0.8
      };
    }

    // 根據造訪狀態設置顏色
    if (!prefecture.visited) {
      return {
        fill: '#ffffff',
        stroke: '#d1d5db',
        strokeWidth: 1.5,
        opacity: 1
      };
    }

    // 根據等級設置顏色（都道府縣主題）- 使用日系藍色系
    if (selectedTheme === 'prefecture') {
      const levelColors = {
        0: '#ffffff',     // 未去過
        1: '#f0f8ff',     // 短期旅遊 - 日系藍50
        2: '#cce7ff',     // 多次旅遊 - 日系藍200
        3: '#66c2ff',     // 深度旅遊 - 日系藍400
        4: '#0080cc',     // 非常熟悉 - 日系藍600
        5: '#00264d'      // 長期居住 - 日系藍900
      };
      return {
        fill: levelColors[prefecture.level] || '#ffffff',
        stroke: '#0080cc',
        strokeWidth: 2,
        opacity: 1
      };
    }

    // 其他主題統一用主題色（與專案統一）
    const themeColors = {
      sakura: '#fce7f3',     // 櫻花粉
      autumn: '#fed7aa',     // 紅葉橙
      shrine: '#fecaca',     // 神社紅
      hotspring: '#cffafe', // 溫泉青
      heritage: '#d1fae5'    // 世界遺產綠
    };

    const themeStrokes = {
      sakura: '#ec4899',     // 櫻花粉邊框
      autumn: '#f97316',     // 紅葉橙邊框
      shrine: '#ef4444',     // 神社紅邊框
      hotspring: '#06b6d4',  // 溫泉青邊框
      heritage: '#10b981'    // 世界遺產綠邊框
    };

    return {
      fill: themeColors[selectedTheme] || '#f0f8ff',
      stroke: themeStrokes[selectedTheme] || '#0080cc',
      strokeWidth: 2,
      opacity: 1
    };
  };

  const handlePrefectureClick = (prefectureName) => {
    if (onPrefectureClick) {
      onPrefectureClick(prefectureName);
    }
  };

  return (
    <div className="bg-white rounded-2xl p-6">
      <h3 className="text-lg font-semibold text-neutral-900 mb-4">日本地圖</h3>
      <div className="flex justify-center">
        <svg
          viewBox="10 0 540 490"
          className="w-full h-auto max-w-4xl"
          style={{ minHeight: '500px' }}
        >

          {Object.entries(prefecturePositions).map(([name, pos]) => {
            const style = getPrefectureStyle(name);
            return (
              <g key={name}>
                {/* 都道府縣區域 */}
                <rect
                  x={pos.x}
                  y={pos.y}
                  width={pos.width}
                  height={pos.height}
                  fill={style.fill}
                  stroke={style.stroke}
                  strokeWidth={style.strokeWidth}
                  opacity={style.opacity}
                  rx={3}
                  className="hover:opacity-75 cursor-pointer transition-all duration-200 hover:stroke-2"
                  onClick={() => handlePrefectureClick(name)}
                />

                {/* 都道府縣名稱 */}
                <text
                  x={pos.x + pos.width / 2}
                  y={pos.y + pos.height / 2}
                  textAnchor="middle"
                  dominantBaseline="middle"
                  className="font-semibold pointer-events-none select-none"
                  fill="#1f2937"
                  style={{
                    fontSize: '10px' // 統一字體大小為更小的10px
                  }}
                >
                  {name}
                </text>
              </g>
            );
          })}
        </svg>
      </div>

      {/* 地圖說明 */}
      <div className="mt-4 text-center">
        <p className="text-sm text-gray-600">
          點擊都道府縣可設定造訪等級
        </p>
        {selectedTheme === 'prefecture' && (
          <div className="mt-2 flex justify-center">
            <div className="text-xs text-gray-500">
              顏色深淺代表不同造訪等級
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default JapanMap;