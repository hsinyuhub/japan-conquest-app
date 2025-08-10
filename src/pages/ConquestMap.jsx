import { regions, visitLevels, themes } from '../data/prefectures';
import { calculateRegionalProgress } from '../utils/calculations';

const ConquestMap = ({
  prefectures,
  selectedRegion,
  setSelectedRegion,
  selectedTheme,
  setSelectedTheme,
  openLevelModal
}) => {
  const regionalProgress = calculateRegionalProgress(prefectures);
  
  // Get filtered prefectures based on selected region
  const getFilteredPrefectures = () => {
    if (selectedRegion === 'all') {
      return Object.values(prefectures).flat();
    }
    return prefectures[selectedRegion] || [];
  };

  const filteredPrefectures = getFilteredPrefectures();
  
  // Calculate overall statistics
  const totalVisited = Object.values(prefectures).flat().filter(p => p.visited).length;
  const conquestRate = Math.round((totalVisited / 47) * 100);

  return (
    <div className="max-w-6xl mx-auto p-4 space-y-6">
      {/* Header */}
      <div className="text-center">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">制霸地圖</h1>
        <p className="text-gray-600">追蹤您的日本都道府縣制霸進度</p>
      </div>

      {/* Stats */}
      <div className="bg-gradient-to-r from-green-500 to-blue-500 text-white rounded-xl p-6 text-center">
        <div className="grid grid-cols-3 gap-4">
          <div>
            <div className="text-3xl font-bold">{totalVisited}</div>
            <div className="text-green-100">已造訪</div>
          </div>
          <div>
            <div className="text-3xl font-bold">{47 - totalVisited}</div>
            <div className="text-green-100">未造訪</div>
          </div>
          <div>
            <div className="text-3xl font-bold">{conquestRate}%</div>
            <div className="text-green-100">完成度</div>
          </div>
        </div>
      </div>

      {/* Theme Selection */}
      <div className="bg-white rounded-lg p-6 shadow-sm border">
        <h2 className="text-lg font-semibold mb-4">主題選擇</h2>
        <div className="grid grid-cols-3 md:grid-cols-6 gap-2">
          {Object.entries(themes).map(([key, theme]) => (
            <button
              key={key}
              onClick={() => setSelectedTheme(key)}
              className={`p-3 rounded-lg text-center transition-colors ${
                selectedTheme === key
                  ? 'bg-blue-100 text-blue-700 border-2 border-blue-200'
                  : 'bg-gray-50 hover:bg-gray-100 border-2 border-transparent'
              }`}
            >
              <div className="text-2xl mb-1">{theme.emoji}</div>
              <div className="text-xs font-medium">{theme.name}</div>
            </button>
          ))}
        </div>
      </div>

      {/* Region Filters */}
      <div className="bg-white rounded-lg p-6 shadow-sm border">
        <h2 className="text-lg font-semibold mb-4">地區篩選</h2>
        <div className="flex flex-wrap gap-2">
          {Object.entries(regions).map(([key, name]) => (
            <button
              key={key}
              onClick={() => setSelectedRegion(key)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                selectedRegion === key
                  ? 'bg-blue-600 text-white'
                  : 'bg-gray-100 hover:bg-gray-200 text-gray-700'
              }`}
            >
              {name}
              {key !== 'all' && regionalProgress[key] && (
                <span className="ml-1">({regionalProgress[key].completion}%)</span>
              )}
            </button>
          ))}
        </div>
      </div>

      {/* Visit Level Legend */}
      <div className="bg-white rounded-lg p-6 shadow-sm border">
        <h2 className="text-lg font-semibold mb-4">造訪等級</h2>
        <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
          {Object.entries(visitLevels).map(([key, level]) => (
            <div key={key} className="flex items-center space-x-2">
              <div className={`w-4 h-4 rounded ${level.color}`}></div>
              <span className="text-sm">{level.emoji} {level.name}</span>
              <span className="text-xs text-gray-500">({level.points}分)</span>
            </div>
          ))}
        </div>
      </div>

      {/* Prefecture Grid */}
      <div className="bg-white rounded-lg p-6 shadow-sm border">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-lg font-semibold">
            {selectedRegion === 'all' ? '全部都道府縣' : regions[selectedRegion]}
          </h2>
          <span className="text-sm text-gray-600">
            {filteredPrefectures.filter(p => p.visited).length} / {filteredPrefectures.length} 已造訪
          </span>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-3">
          {filteredPrefectures.map((prefecture) => {
            const levelInfo = visitLevels[prefecture.level] || visitLevels[null];
            
            return (
              <button
                key={prefecture.name}
                onClick={() => openLevelModal(prefecture.name)}
                className={`p-4 rounded-lg border-2 transition-all hover:scale-105 ${
                  prefecture.visited
                    ? `${levelInfo.color} border-gray-300`
                    : 'bg-gray-100 border-gray-200 hover:border-gray-300'
                }`}
              >
                <div className="text-2xl mb-2">
                  {selectedTheme === 'prefecture' && '🏛️'}
                  {selectedTheme === 'sakura' && '🌸'}
                  {selectedTheme === 'autumn' && '🍁'}
                  {selectedTheme === 'shrine' && '⛩️'}
                  {selectedTheme === 'hotspring' && '♨️'}
                  {selectedTheme === 'heritage' && '🏯'}
                </div>
                
                <div className="text-sm font-medium text-gray-900 mb-1">
                  {prefecture.name}
                </div>
                
                <div className="text-xs text-gray-600">
                  {prefecture.visited ? levelInfo.name : '未造訪'}
                </div>
                
                {prefecture.visited && (
                  <div className="text-xs text-gray-500 mt-1">
                    {levelInfo.emoji} {levelInfo.points}分
                  </div>
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Regional Progress */}
      {selectedRegion === 'all' && (
        <div className="bg-white rounded-lg p-6 shadow-sm border">
          <h2 className="text-lg font-semibold mb-4">地區進度</h2>
          <div className="space-y-4">
            {Object.entries(regionalProgress).map(([regionKey, progress]) => (
              <div key={regionKey}>
                <div className="flex items-center justify-between mb-2">
                  <span className="font-medium">{progress.region}</span>
                  <span className="text-sm text-gray-600">
                    {progress.visited}/{progress.total} ({progress.completion}%)
                  </span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div
                    className={`h-2 rounded-full transition-all duration-500 ${
                      progress.completion === 100 ? 'bg-green-500' : 
                      progress.completion >= 50 ? 'bg-blue-500' : 'bg-gray-400'
                    }`}
                    style={{ width: `${progress.completion}%` }}
                  ></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default ConquestMap;