
const JapanMap = ({ prefectures, selectedTheme, selectedRegion, onPrefectureClick }) => {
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
    '鹿兒島': { x: 0, y: 305, width: 80, height: 35 }, // 長崎和熊本下方，特殊地區兩倍寬度

    // 四國地區（岡山廣島下方）
    '愛媛': { x: 170, y: 340, width: 40, height: 30 },
    '香川': { x: 210, y: 340, width: 40, height: 30 },
    '高知': { x: 170, y: 370, width: 40, height: 30 },
    '徳島': { x: 210, y: 370, width: 40, height: 30 },

    // 沖繩
    '沖繩': { x: 0, y: 370, width: 40, height: 30 }
  };

  // 獲取都道府縣的造訪狀態和顏色（與專案風格一致）
  const getPrefectureStyle = (prefectureName) => {
    // 找到對應的都道府縣資料
    let prefecture = null;
    Object.values(prefectures).forEach(regionPrefectures => {
      const found = regionPrefectures.find(p => p.name === prefectureName);
      if (found) prefecture = found;
    });

    // 如果找不到資料，統一使用白色背景灰色邊框
    if (!prefecture) {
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
        null: '#ffffff',      // 未去過
        'passed': '#fef08a',  // 路過 - 黃色200 (與造訪等級說明一致)
        'daytrip': '#bfdbfe', // 一日遊 - 藍色200
        'stay': '#bbf7d0',    // 住宿 - 綠色200
        'longstay': '#e9d5ff' // 長期居住 - 紫色200
      };
      return {
        fill: levelColors[prefecture.level] || '#ffffff',
        stroke: '#d1d5db',
        strokeWidth: 1.5,
        opacity: 1
      };
    }

    // 其他主題：目前暫時都顯示為未造訪狀態（白色）
    // TODO: 未來如果要支援其他主題的造訪狀態，需要檢查對應的主題資料
    return {
      fill: '#ffffff',
      stroke: '#d1d5db',
      strokeWidth: 1.5,
      opacity: 1
    };
  };

  const handlePrefectureClick = (prefectureName) => {
    if (onPrefectureClick) {
      onPrefectureClick(prefectureName, selectedTheme);
    }
  };

  // 根據選擇的地區篩選要顯示的都道府縣
  const getVisiblePrefectures = () => {
    if (!selectedRegion || selectedRegion === 'all') {
      return Object.keys(prefecturePositions);
    }

    // 根據地區篩選都道府縣
    const regionPrefectures = [];

    // 直接使用 selectedRegion 作為 key 來獲取對應地區的都道府縣
    if (prefectures[selectedRegion]) {
      regionPrefectures.push(...prefectures[selectedRegion].map(p => p.name));
    }

    return regionPrefectures;
  };

  const visiblePrefectures = getVisiblePrefectures();

  // 計算選定地區的邊界框和 viewBox
  const calculateRegionViewBox = (isDesktop = false) => {
    if (!selectedRegion || selectedRegion === 'all' || visiblePrefectures.length === 0) {
      // 手機版：在正方形中顯示地圖，進一步縮小下方留白
      return isDesktop ? "0 0 540 400" : "0 10 530 420"; // 手機版：進一步縮小下方留白
    }

    // 計算所有可見都道府縣的邊界
    let minX = Infinity, minY = Infinity, maxX = -Infinity, maxY = -Infinity;

    visiblePrefectures.forEach(name => {
      const pos = prefecturePositions[name];
      if (pos) {
        minX = Math.min(minX, pos.x);
        minY = Math.min(minY, pos.y);
        maxX = Math.max(maxX, pos.x + pos.width);
        maxY = Math.max(maxY, pos.y + pos.height);
      }
    });

    if (isDesktop) {
      // 電腦版：統一地區大小，設定固定的 viewBox 尺寸
      const centerX = (minX + maxX) / 2;
      const centerY = (minY + maxY) / 2;
      const fixedWidth = 200;  // 固定寬度
      const fixedHeight = 200; // 增加固定高度，避免被遮住

      return `${centerX - fixedWidth/2} ${centerY - fixedHeight/2} ${fixedWidth} ${fixedHeight}`;
    } else {
      // 手機版：置中並大幅縮小上下留白
      const horizontalPadding = 30; // 增加水平留白確保置中
      const verticalPadding = 2; // 進一步縮小垂直留白
      const viewBoxX = minX - horizontalPadding;
      const viewBoxY = minY - verticalPadding;
      const viewBoxWidth = maxX - minX + (horizontalPadding * 2);
      const viewBoxHeight = maxY - minY + (verticalPadding * 2);

      return `${viewBoxX} ${viewBoxY} ${viewBoxWidth} ${viewBoxHeight}`;
    }
  };

  return (
    <div>
      <div className="flex justify-center">
        {/* 電腦版 SVG */}
        <svg
          viewBox={calculateRegionViewBox(true)}
          className="hidden md:block w-full h-auto max-w-6xl"
          style={{ height: selectedRegion && selectedRegion !== 'all' ? '350px' : '700px' }}
        >
          {Object.entries(prefecturePositions)
            .filter(([name]) => visiblePrefectures.includes(name))
            .map(([name, pos]) => {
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
                    fontSize: '10px'
                  }}
                >
                  {name}
                </text>
              </g>
            );
          })}
        </svg>

        {/* 手機版 SVG */}
        <svg
          viewBox={calculateRegionViewBox(false)}
          className="md:hidden"
          style={{
            height: '100vw',  // 使用視窗寬度作為高度，確保正方形
            width: '100vw',   // 視窗寬度
            maxHeight: '600px',  // 最大高度限制
            maxWidth: '600px',   // 最大寬度限制
            margin: '0 auto',  // 置中
            display: 'block'   // 確保置中生效
          }}
        >

          {Object.entries(prefecturePositions)
            .filter(([name]) => visiblePrefectures.includes(name))
            .map(([name, pos]) => {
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
                  className="cursor-pointer transition-all duration-200"
                  onClick={() => handlePrefectureClick(name)}
                />
                {/* 手機版增大點擊區域 */}
                <rect
                  x={pos.x - 2}
                  y={pos.y - 2}
                  width={pos.width + 4}
                  height={pos.height + 4}
                  fill="transparent"
                  className="md:hidden cursor-pointer"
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
                    fontSize: '12px' // 手機版增大字體
                  }}
                >
                  {name}
                </text>
              </g>
            );
          })}
        </svg>
      </div>
    </div>
  );
};

export default JapanMap;