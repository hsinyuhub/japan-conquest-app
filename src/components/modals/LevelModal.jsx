import { X } from 'lucide-react';
import { useState } from 'react';
import { visitLevels, themes } from '../../data/prefectures';

const LevelModal = ({ prefectureName, currentLevel, selectedTheme = 'prefecture', themeData, onClose, onSave }) => {
  const [selectedLevel, setSelectedLevel] = useState(currentLevel);
  const [selectedSpots, setSelectedSpots] = useState(new Set());

  // 根據主題選擇對應的等級系統
  const currentTheme = themes[selectedTheme] || themes.prefecture;
  const levelOptions = selectedTheme === 'prefecture' ? visitLevels.prefecture : visitLevels.other;

  // 獲取該都道府縣在當前主題的景點
  const getPrefectureSpots = () => {
    if (!themeData || selectedTheme === 'prefecture') return [];

    return themeData.filter(spot => {
      // 處理景點資料中的都道府縣格式（如「岩手県」）
      const spotPrefecture = spot.prefecture?.replace('県', '').replace('府', '').replace('都', '').replace('道', '');
      // 處理地圖中的都道府縣格式（如「岩手」）
      const targetPrefecture = prefectureName.replace('縣', '').replace('府', '').replace('都', '').replace('道', '');

      return spotPrefecture === targetPrefecture;
    });
  };

  const prefectureSpots = getPrefectureSpots();

  const handleSave = () => {
    if (selectedTheme === 'prefecture') {
      onSave(prefectureName, selectedLevel);
    } else {
      // 對於其他主題，傳遞選中的景點資訊
      onSave(prefectureName, selectedLevel, selectedSpots);
    }
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4 modal-backdrop">
      <div className="bg-white rounded-lg w-full max-w-md animate-fade-in">
        <div className="flex items-center justify-between p-6 border-b">
          <h2 className="text-lg font-semibold">
            {currentTheme.emoji} {currentTheme.name} - {prefectureName}
          </h2>
          <button
            onClick={onClose}
            className="p-1 hover:bg-gray-100 rounded-full transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
        
        <div className="p-6">
          {selectedTheme === 'prefecture' ? (
            <>
              <p className="text-gray-600 mb-4">
                請選擇您在{prefectureName}的{currentTheme.name}造訪等級：
              </p>

              <div className="space-y-3">
                {Object.entries(levelOptions).map(([levelKey, level]) => (
              <button
                key={levelKey}
                onClick={() => setSelectedLevel(levelKey === 'null' ? null : levelKey)}
                className={`w-full p-4 text-left rounded-lg border-2 transition-colors ${
                  selectedLevel === (levelKey === 'null' ? null : levelKey)
                    ? 'border-blue-500 bg-blue-50'
                    : 'border-gray-200 hover:border-gray-300 hover:bg-gray-50'
                }`}
              >
                <div className="flex items-center space-x-3">
                  <div className={`w-4 h-4 rounded ${level.color}`}></div>
                  <div className="flex-1">
                    <div className="font-medium">{level.name}</div>
                    <div className="text-sm text-gray-600">{level.points} 分</div>
                  </div>
                  {selectedLevel === (levelKey === 'null' ? null : levelKey) && (
                    <div className="text-blue-600">✓</div>
                  )}
                </div>
              </button>
            ))}
            </div>
            </>
          ) : (
            <>
              <p className="text-gray-600 mb-4">
                請選擇您在{prefectureName}造訪過的{currentTheme.name}景點：
              </p>

              {prefectureSpots.length > 0 ? (
                <div className="space-y-3 max-h-64 overflow-y-auto">
                  {prefectureSpots.map((spot) => (
                    <button
                      key={spot.id}
                      onClick={() => {
                        const newSpots = new Set(selectedSpots);
                        if (newSpots.has(spot.id)) {
                          newSpots.delete(spot.id);
                        } else {
                          newSpots.add(spot.id);
                        }
                        setSelectedSpots(newSpots);
                      }}
                      className={`w-full p-3 text-left rounded-lg border-2 transition-colors ${
                        selectedSpots.has(spot.id)
                          ? 'border-blue-500 bg-blue-50'
                          : 'border-gray-200 hover:border-gray-300 hover:bg-gray-50'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <div>
                          <div className="font-medium text-sm">{spot.name}</div>
                          {spot.city && (
                            <div className="text-xs text-gray-500">{spot.city}</div>
                          )}
                        </div>
                        {selectedSpots.has(spot.id) && (
                          <div className="text-blue-600">✓</div>
                        )}
                      </div>
                    </button>
                  ))}
                </div>
              ) : (
                <div className="text-center py-8 text-gray-500">
                  {prefectureName}沒有{currentTheme.name}景點資料
                </div>
              )}
            </>
          )}
        </div>
        
        <div className="p-6 border-t bg-gray-50 rounded-b-lg flex space-x-3">
          <button
            onClick={onClose}
            className="flex-1 px-4 py-2 bg-gray-200 hover:bg-gray-300 text-gray-700 rounded-lg font-medium transition-colors"
          >
            取消
          </button>
          <button
            onClick={handleSave}
            className="flex-1 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-medium transition-colors"
          >
            確定
          </button>
        </div>
      </div>
    </div>
  );
};

export default LevelModal;