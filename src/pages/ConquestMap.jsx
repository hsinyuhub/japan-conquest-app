import { useState } from 'react';
import { regions, visitLevels } from '../data/prefectures';
import { calculateTotalPoints, calculateThemeProgress } from '../utils/calculations';
import JapanMap from '../components/JapanMap';

const ConquestMap = ({
  prefectures,
  selectedRegion,
  setSelectedRegion,
  selectedTheme,
  setSelectedTheme,
  openLevelModal,
  onUpdateThemeSpot,
  worldHeritage,
  sakuraData,
  autumnData,
  shrineData,
  hotspringData
}) => {
  // 追蹤被點擊的項目
  const [clickedItems, setClickedItems] = useState(new Set());

  // 顯示模式：地圖或列表
  const [viewMode, setViewMode] = useState('map');

  // 滑動手勢狀態
  const [touchStart, setTouchStart] = useState(null);
  const [touchEnd, setTouchEnd] = useState(null);

  // 最小滑動距離（像素）
  const minSwipeDistance = 50;

  // 處理觸摸開始
  const handleTouchStart = (e) => {
    setTouchEnd(null);
    setTouchStart(e.targetTouches[0].clientX);
  };

  // 處理觸摸移動
  const handleTouchMove = (e) => {
    setTouchEnd(e.targetTouches[0].clientX);
  };

  // 處理觸摸結束
  const handleTouchEnd = () => {
    if (!touchStart || !touchEnd) return;

    const distance = touchStart - touchEnd;
    const isLeftSwipe = distance > minSwipeDistance;
    const isRightSwipe = distance < -minSwipeDistance;

    if (isLeftSwipe && viewMode === 'map') {
      // 向左滑動：從地圖切換到列表
      setViewMode('list');
    } else if (isRightSwipe && viewMode === 'list') {
      // 向右滑動：從列表切換到地圖
      setViewMode('map');
    }
  };

  // 處理點擊效果
  const handleItemClick = (itemId, callback) => {
    // 立即添加到點擊狀態（觸發縮小動畫）
    setClickedItems(prev => new Set([...prev, itemId]));
    
    // 執行回調函數
    callback();
    
    // 100ms後移除點擊狀態（更快速回復原大小）
    setTimeout(() => {
      setClickedItems(prev => {
        const newSet = new Set(prev);
        newSet.delete(itemId);
        return newSet;
      });
    }, 100);
  };

  // 計算總分和制霸統計
  const totalPoints = calculateTotalPoints(prefectures, {
    heritage: worldHeritage,
    sakura: sakuraData,
    autumn: autumnData,
    shrine: shrineData,
    hotspring: hotspringData
  });
  

  // 主題選擇配置
  const themeOptions = [
    { key: 'prefecture', name: '都道府縣', emoji: '🗾', 
      selectedStyle: 'bg-japanese-100 text-japanese-700',
      progressStyle: 'bg-japanese-500',
      cardStyle: 'bg-japanese-50' },
    { key: 'sakura', name: '櫻花', emoji: '🌸', 
      selectedStyle: 'bg-pink-100 text-pink-700',
      progressStyle: 'bg-pink-500',
      cardStyle: 'bg-pink-50' },
    { key: 'autumn', name: '紅葉', emoji: '🍁', 
      selectedStyle: 'bg-orange-100 text-orange-700',
      progressStyle: 'bg-orange-500',
      cardStyle: 'bg-orange-50' },
    { key: 'shrine', name: '神社', emoji: '⛩️', 
      selectedStyle: 'bg-red-100 text-red-700',
      progressStyle: 'bg-red-500',
      cardStyle: 'bg-red-50' },
    { key: 'hotspring', name: '溫泉', emoji: '♨️', 
      selectedStyle: 'bg-cyan-100 text-cyan-700',
      progressStyle: 'bg-cyan-500',
      cardStyle: 'bg-cyan-50' },
    { key: 'heritage', name: '世界遺產', emoji: '🏛️', 
      selectedStyle: 'bg-emerald-100 text-emerald-700',
      progressStyle: 'bg-emerald-500',
      cardStyle: 'bg-emerald-50' }
  ];

  // 根據主題獲取資料
  const getThemeData = (theme) => {
    switch (theme) {
      case 'heritage': return worldHeritage;
      case 'sakura': return sakuraData;
      case 'autumn': return autumnData;
      case 'shrine': return shrineData;
      case 'hotspring': return hotspringData;
      default: return [];
    }
  };

  // 按地區分組顯示內容
  const renderRegionContent = () => {
    if (selectedTheme === 'prefecture') {
      return renderPrefecturesByRegion();
    } else {
      return renderThemeSpotsByRegion();
    }
  };

  // 都道府縣地區分塊顯示
  const renderPrefecturesByRegion = () => {
    const regionOrder = ['hokkaido', 'tohoku', 'kanto', 'chubu', 'kansai', 'chugoku', 'shikoku', 'kyushu'];
    const regionStyles = {
      hokkaido: { bg: 'bg-gray-50', dot: 'bg-japanese-500', text: 'text-gray-800' },
      tohoku: { bg: 'bg-gray-50', dot: 'bg-japanese-500', text: 'text-gray-800' },
      kanto: { bg: 'bg-gray-50', dot: 'bg-japanese-500', text: 'text-gray-800' },
      chubu: { bg: 'bg-gray-50', dot: 'bg-japanese-500', text: 'text-gray-800' },
      kansai: { bg: 'bg-gray-50', dot: 'bg-japanese-500', text: 'text-gray-800' },
      chugoku: { bg: 'bg-gray-50', dot: 'bg-japanese-500', text: 'text-gray-800' },
      shikoku: { bg: 'bg-gray-50', dot: 'bg-japanese-500', text: 'text-gray-800' },
      kyushu: { bg: 'bg-gray-50', dot: 'bg-japanese-500', text: 'text-gray-800' }
    };

    if (selectedRegion !== 'all') {
      // 顯示特定地區
      const regionPrefectures = prefectures[selectedRegion] || [];
      const regionName = regions[selectedRegion];
      const styles = regionStyles[selectedRegion];
      
      return (
        <div className="space-y-6">
          <div className={`${styles.bg} rounded-xl p-6`}>
            <div className="flex items-center gap-3 mb-4">
              <div className={`w-4 h-4 ${styles.dot} rounded-full`}></div>
              <h3 className={`text-xl font-semibold ${styles.text}`}>{regionName}</h3>
              <span className="text-sm text-gray-600">
                {regionPrefectures.filter(p => p.visited).length}/{regionPrefectures.length} 已造訪
              </span>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-2 gap-3">
              {regionPrefectures.map((prefecture) => renderPrefectureCard(prefecture))}
            </div>
          </div>
        </div>
      );
    }

    // 顯示所有地區分塊
    return (
      <div className="space-y-6">
        {regionOrder.map(regionKey => {
          const regionPrefectures = prefectures[regionKey] || [];
          const regionName = regions[regionKey];
          const styles = regionStyles[regionKey];
          const visitedCount = regionPrefectures.filter(p => p.visited).length;
          
          return (
            <div key={regionKey} className={`${styles.bg} rounded-xl p-6`}>
              <div className="flex items-center gap-3 mb-4">
                <div className={`w-4 h-4 ${styles.dot} rounded-full`}></div>
                <h3 className={`text-xl font-semibold ${styles.text}`}>{regionName}</h3>
                <span className="text-sm text-gray-600">
                  {visitedCount}/{regionPrefectures.length} 已造訪
                </span>
              </div>
              <div className={`grid ${getGridCols(regionPrefectures.length)} gap-3`}>
                {regionPrefectures.map((prefecture) => renderPrefectureCard(prefecture))}
              </div>
            </div>
          );
        })}
      </div>
    );
  };

  // 主題景點地區分塊顯示
  const renderThemeSpotsByRegion = () => {
    const themeData = getThemeData(selectedTheme);
    const regionOrder = ['hokkaido', 'tohoku', 'kanto', 'chubu', 'kansai', 'chugoku', 'shikoku', 'kyushu'];
    
    // 根據主題獲取對應的圓點顏色
    const getDotColor = (theme) => {
      switch (theme) {
        case 'prefecture': return 'bg-japanese-500';
        case 'sakura': return 'bg-pink-500';
        case 'autumn': return 'bg-orange-500';
        case 'shrine': return 'bg-red-500';
        case 'hotspring': return 'bg-cyan-500';
        case 'heritage': return 'bg-emerald-500';
        default: return 'bg-blue-500';
      }
    };
    
    const dotColor = getDotColor(selectedTheme);
    const regionStyles = {
      hokkaido: { bg: 'bg-gray-50', dot: dotColor, text: 'text-gray-800' },
      tohoku: { bg: 'bg-gray-50', dot: dotColor, text: 'text-gray-800' },
      kanto: { bg: 'bg-gray-50', dot: dotColor, text: 'text-gray-800' },
      chubu: { bg: 'bg-gray-50', dot: dotColor, text: 'text-gray-800' },
      kansai: { bg: 'bg-gray-50', dot: dotColor, text: 'text-gray-800' },
      chugoku: { bg: 'bg-gray-50', dot: dotColor, text: 'text-gray-800' },
      shikoku: { bg: 'bg-gray-50', dot: dotColor, text: 'text-gray-800' },
      kyushu: { bg: 'bg-gray-50', dot: dotColor, text: 'text-gray-800' }
    };

    if (selectedRegion !== 'all') {
      // 顯示特定地區的景點
      const regionSpots = themeData.filter(spot => spot.region === selectedRegion);
      const regionName = regions[selectedRegion];
      const styles = regionStyles[selectedRegion];
      
      return (
        <div className="space-y-6">
          <div className={`${styles.bg} rounded-xl p-6`}>
            <div className="flex items-center gap-3 mb-4">
              <div className={`w-4 h-4 ${styles.dot} rounded-full`}></div>
              <h3 className={`text-xl font-semibold ${styles.text}`}>{regionName}</h3>
              <span className="text-sm text-gray-600">
                {regionSpots.filter(s => s.visited).length}/{regionSpots.length} 已造訪
              </span>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {regionSpots.map((spot) => renderThemeSpotCard(spot))}
            </div>
          </div>
        </div>
      );
    }

    // 按地區分組顯示所有景點
    return (
      <div className="space-y-6">
        {regionOrder.map(regionKey => {
          const regionSpots = themeData.filter(spot => spot.region === regionKey);
          if (regionSpots.length === 0) return null;
          
          const regionName = regions[regionKey];
          const styles = regionStyles[regionKey];
          const visitedCount = regionSpots.filter(s => s.visited).length;
          
          return (
            <div key={regionKey} className={`${styles.bg} rounded-xl p-6`}>
              <div className="flex items-center gap-3 mb-4">
                <div className={`w-4 h-4 ${styles.dot} rounded-full`}></div>
                <h3 className={`text-xl font-semibold ${styles.text}`}>{regionName}</h3>
                <span className="text-sm text-gray-600">
                  {visitedCount}/{regionSpots.length} 已造訪
                </span>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {regionSpots.map((spot) => renderThemeSpotCard(spot))}
              </div>
            </div>
          );
        })}
      </div>
    );
  };

  // 都道府縣卡片
  const renderPrefectureCard = (prefecture) => {
    const levelInfo = visitLevels.prefecture[prefecture.level] || visitLevels.prefecture[null];
    const isClicked = clickedItems.has(prefecture.name);
    
    return (
      <button
        key={prefecture.name}
        onClick={() => handleItemClick(prefecture.name, () => openLevelModal(prefecture.name, selectedTheme))}
        className={`p-4 rounded-xl transition-all duration-150 md:hover:scale-102 md:hover:z-10 relative text-left ${
          isClicked ? 'scale-95' : 'scale-100'
        } ${
          prefecture.visited
            ? `${levelInfo.color}`
            : 'bg-white'
        }`}
      >
        <div className="flex items-center">
          <div className="flex-1">
            <div className="font-semibold text-gray-900">
              {prefecture.name}
            </div>
          </div>
        </div>
      </button>
    );
  };

  // 主題景點卡片
  const renderThemeSpotCard = (spot) => {
    const themeConfig = themeOptions.find(t => t.key === selectedTheme);
    const spotId = `${selectedTheme}_${spot.name}`;
    const isClicked = clickedItems.has(spotId);
    
    return (
      <button
        key={spot.id}
        onClick={() => handleItemClick(spotId, () => onUpdateThemeSpot(selectedTheme, spot.id, !spot.visited))}
        className={`p-4 rounded-xl transition-all duration-150 md:hover:scale-102 md:hover:z-10 relative text-left ${
          isClicked ? 'scale-95' : 'scale-100'
        } ${
          spot.visited
            ? themeConfig.selectedStyle
            : 'bg-white'
        }`}
      >
        <div className="flex items-center">
          <div className="flex-1">
            <div className="font-semibold text-gray-900">
              {spot.name}
            </div>
            <div className="text-sm text-gray-600">
              {spot.address || spot.prefecture}
            </div>
          </div>
        </div>
      </button>
    );
  };

  // 響應式網格列數
  const getGridCols = () => {
    // 統一使用2列佈局，確保所有地區寬度一致
    return 'grid-cols-2 md:grid-cols-2';
  };

  return (
    <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-10 py-6 space-y-6">
      {/* 主要統計資訊 */}
      <div className="bg-white rounded-2xl p-6 space-y-6">
        <div>
          <h2 className="text-lg font-semibold text-neutral-900 mb-4">制霸儀表板</h2>
          <div className="flex justify-center">
            <div className="bg-japanese-50 rounded-xl p-6 w-full max-w-md">
              <div className="flex items-center justify-between">
                <span className="text-lg font-medium text-neutral-600">總積分</span>
                <span className="text-3xl font-bold text-japanese-700">{totalPoints.toLocaleString()}</span>
              </div>
            </div>
          </div>
        </div>

        {/* 各主題制霸進度 */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {themeOptions.map(theme => {
            const progress = calculateThemeProgress(theme.key, prefectures, {
              heritage: worldHeritage,
              sakura: sakuraData,
              autumn: autumnData,
              shrine: shrineData,
              hotspring: hotspringData
            });
            
            return (
              <div key={theme.key} className={`${theme.cardStyle} rounded-xl p-4`}>
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-lg">{theme.emoji}</span>
                  <span className="text-sm font-medium text-neutral-700">{theme.name}</span>
                </div>
                <div className="space-y-2">
                  <div className="flex justify-between text-xs text-neutral-600">
                    <span>{progress.visited}/{progress.total}</span>
                    <span>{Math.round(progress.percentage)}%</span>
                  </div>
                  <div className="w-full bg-neutral-200 rounded-full h-1.5">
                    <div 
                      className={`h-1.5 rounded-full ${theme.progressStyle} transition-all duration-500`}
                      style={{ width: `${progress.percentage}%` }}
                    ></div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>


      {/* 制霸主題選擇 */}
      <div className="bg-white rounded-2xl p-6">
        <h3 className="text-lg font-semibold text-neutral-900 mb-4">制霸主題</h3>
        <div className="grid grid-cols-3 md:grid-cols-6 gap-3">
          {themeOptions.map(theme => (
            <button
              key={theme.key}
              onClick={() => setSelectedTheme(theme.key)}
              className={`p-3 rounded-xl text-center transition-colors ${
                selectedTheme === theme.key
                  ? theme.selectedStyle
                  : 'bg-gray-50 hover:bg-gray-100 text-gray-700'
              }`}
            >
              <div className="text-lg mb-1">{theme.emoji}</div>
              <div className="text-xs font-medium leading-tight">{theme.name}</div>
            </button>
          ))}
        </div>
      </div>

      {/* 地區篩選 */}
      <div className="bg-white rounded-2xl p-6">
        <h3 className="text-lg font-semibold text-neutral-900 mb-4">地區篩選</h3>
        <div className="grid grid-cols-3 md:flex md:justify-between gap-2">
          {Object.entries(regions).map(([key, name]) => (
            <button
              key={key}
              onClick={() => setSelectedRegion(key)}
              className={`px-3 py-2 rounded-full text-sm font-medium transition-colors text-center md:flex-1 ${
                selectedRegion === key
                  ? 'bg-japanese-600 text-white'
                  : 'bg-neutral-100 hover:bg-neutral-200 text-neutral-700'
              }`}
            >
              {name}
            </button>
          ))}
        </div>
      </div>

      {/* 造訪等級說明 */}
      {selectedTheme === 'prefecture' && (
        <div className="bg-white rounded-2xl p-6">
          <h3 className="text-lg font-semibold text-neutral-900 mb-4">造訪等級</h3>
          <div className="grid grid-cols-3 md:flex md:flex-wrap md:gap-6 gap-y-3 gap-x-2">
            {Object.entries(visitLevels.prefecture).map(([key, level]) => (
              <div key={key} className="flex items-center gap-2 justify-start">
                <div className={`w-4 h-4 rounded ${level.color} flex-shrink-0`}></div>
                <span className="text-xs font-medium text-left whitespace-nowrap">
                  {level.name}<span className="text-gray-500 text-xs">({level.points}分)</span>
                </span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 其他主題等級說明 */}
      {selectedTheme !== 'prefecture' && (
        <div className="bg-white rounded-2xl p-6">
          <h3 className="text-lg font-semibold text-neutral-900 mb-4">造訪等級</h3>
          <div className="grid grid-cols-2 md:flex md:gap-6 gap-y-3 gap-x-4">
            <div className="flex items-center gap-2 justify-start">
              <div className="w-4 h-4 rounded bg-gray-200 flex-shrink-0"></div>
              <span className="text-xs font-medium text-left whitespace-nowrap">
                未去過<span className="text-gray-500 text-xs">(0分)</span>
              </span>
            </div>
            <div className="flex items-center gap-2 justify-start">
              <div className={`w-4 h-4 rounded flex-shrink-0 ${
                themeOptions.find(t => t.key === selectedTheme)?.selectedStyle || 'bg-blue-200'
              }`}></div>
              <span className="text-xs font-medium text-left whitespace-nowrap">
                已造訪<span className="text-gray-500 text-xs">(2分)</span>
              </span>
            </div>
          </div>
        </div>
      )}

      {/* 都道府縣主題的檢視模式選擇 */}
      {selectedTheme === 'prefecture' && (
        <div>
          {/* 檢視模式切換控制器 */}
          <div className="bg-white rounded-2xl p-6 mb-6">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-lg font-semibold text-neutral-900">日本地圖</h3>
                <p className="text-xs text-gray-500 mt-1 md:hidden">左右滑動可切換檢視</p>
              </div>
              <div className="flex bg-gray-100 rounded-lg p-1">
                <button
                  onClick={() => setViewMode('map')}
                  className={`px-4 py-2 text-sm font-medium rounded-md transition-colors ${
                    viewMode === 'map'
                      ? 'bg-white text-gray-900 shadow-sm'
                      : 'text-gray-500 hover:text-gray-700'
                  }`}
                >
                  地圖
                </button>
                <button
                  onClick={() => setViewMode('list')}
                  className={`px-4 py-2 text-sm font-medium rounded-md transition-colors ${
                    viewMode === 'list'
                      ? 'bg-white text-gray-900 shadow-sm'
                      : 'text-gray-500 hover:text-gray-700'
                  }`}
                >
                  列表
                </button>
              </div>
            </div>
          </div>

          {/* 根據選擇的模式顯示內容 */}
          <div
            onTouchStart={handleTouchStart}
            onTouchMove={handleTouchMove}
            onTouchEnd={handleTouchEnd}
            className="relative select-none"
          >
            {viewMode === 'map' ? (
              <JapanMap
                prefectures={prefectures}
                selectedTheme={selectedTheme}
                selectedRegion={selectedRegion}
                onPrefectureClick={openLevelModal}
              />
            ) : (
              <div>
                {renderRegionContent()}
              </div>
            )}
          </div>
        </div>
      )}

      {/* 其他主題的內容區域 */}
      {selectedTheme !== 'prefecture' && (
        <div>
          {renderRegionContent()}
        </div>
      )}
    </div>
  );
};

export default ConquestMap;