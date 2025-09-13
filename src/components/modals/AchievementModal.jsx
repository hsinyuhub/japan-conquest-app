import { useEffect } from 'react';
import { X, Crown, Lock } from 'lucide-react';
import PropTypes from 'prop-types';
import { getAchievementsByCategory, calculateVisitedCount } from '../../utils/calculations';
import { achievementCategories } from '../../data/achievements';

const AchievementModal = ({ category, achievements, prefectures, worldHeritage, sakuraData, autumnData, shrineData, hotspringData, onClose }) => {
  const categoryAchievements = getAchievementsByCategory(category, achievements);
  const categoryInfo = achievementCategories.find(cat => cat.name === category);
  const earnedCount = categoryAchievements.filter(a => a.earned).length;

  // 獲取主題背景色類別（與制霸地圖一致）
  const getThemeBackgroundClass = (themeName) => {
    const themeBackgroundMap = {
      '都道府縣': 'bg-japanese-100 border-japanese-200',
      '櫻花': 'bg-pink-100 border-pink-200',
      '紅葉': 'bg-orange-100 border-orange-200',
      '神社': 'bg-red-100 border-red-200',
      '溫泉': 'bg-cyan-100 border-cyan-200',
      '世界遺產': 'bg-emerald-100 border-emerald-200'
    };
    return themeBackgroundMap[themeName] || 'bg-yellow-50 border-yellow-200';
  };

  // 獲取主題皇冠圖示顏色（與制霸地圖一致）
  const getThemeCrownColor = (themeName) => {
    const themeCrownColorMap = {
      '都道府縣': 'bg-japanese-700',
      '櫻花': 'bg-pink-700',
      '紅葉': 'bg-orange-700',
      '神社': 'bg-red-700',
      '溫泉': 'bg-cyan-700',
      '世界遺產': 'bg-emerald-700'
    };
    return themeCrownColorMap[themeName] || 'bg-yellow-500';
  };

  // 獲取主題進度條顏色（與制霸地圖一致）
  const getThemeProgressColor = (themeName) => {
    const themeProgressColorMap = {
      '都道府縣': 'bg-japanese-500',
      '櫻花': 'bg-pink-500',
      '紅葉': 'bg-orange-500',
      '神社': 'bg-red-500',
      '溫泉': 'bg-cyan-500',
      '世界遺產': 'bg-emerald-500'
    };
    return themeProgressColorMap[themeName] || 'bg-yellow-500';
  };
  const progress = Math.round((earnedCount / categoryAchievements.length) * 100);
  

  // 阻止背景滾動
  useEffect(() => {
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    
    return () => {
      document.body.style.overflow = originalOverflow;
    };
  }, []);

  // Sort achievements: unearned first, earned last
  const sortedAchievements = [...categoryAchievements].sort((a, b) => {
    if (a.earned === b.earned) {
      return a.id - b.id; // Keep original order for same status
    }
    return a.earned ? 1 : -1; // Unearned first
  });

  // Progress circle component
  const ProgressCircle = () => {
    const radius = 50;
    const circumference = 2 * Math.PI * radius;
    const strokeDashoffset = circumference - (progress / 100) * circumference;

    // Color based on earned count with japanese blue theme
    const getProgressColor = () => {
      // 如果沒有任何成就，返回灰色
      if (earnedCount === 0) return "#e5e7eb";
      
      // 根據成就類別選擇主題色彩（與制霸地圖一致）
      const colorMap = {
        '都道府縣': {
          10: "#1e40af", // japanese-700
          7: "#2563eb",  // japanese-600
          5: "#3b82f6",  // japanese-500
          3: "#60a5fa",  // japanese-400
          1: "#93c5fd"   // japanese-300
        },
        '櫻花': {
          10: "#be185d", // pink-700
          7: "#db2777",  // pink-600
          5: "#ec4899",  // pink-500
          3: "#f472b6",  // pink-400
          1: "#f9a8d4"   // pink-300
        },
        '紅葉': {
          10: "#c2410c", // orange-700
          7: "#ea580c",  // orange-600
          5: "#f97316",  // orange-500
          3: "#fb923c",  // orange-400
          1: "#fdba74"   // orange-300
        },
        '神社': {
          10: "#b91c1c", // red-700
          7: "#dc2626",  // red-600
          5: "#ef4444",  // red-500
          3: "#f87171",  // red-400
          1: "#fca5a5"   // red-300
        },
        '溫泉': {
          10: "#0e7490", // cyan-700
          7: "#0891b2",  // cyan-600
          5: "#06b6d4",  // cyan-500
          3: "#22d3ee",  // cyan-400
          1: "#67e8f9"   // cyan-300
        },
        '世界遺產': {
          10: "#047857", // emerald-700
          7: "#059669",  // emerald-600
          5: "#10b981",  // emerald-500
          3: "#34d399",  // emerald-400
          1: "#6ee7b7"   // emerald-300
        }
      };

      const colors = colorMap[categoryInfo?.name];
      if (!colors) return "#e5e7eb"; // 預設灰色

      if (earnedCount === 10) return colors[10];
      if (earnedCount >= 7) return colors[7];
      if (earnedCount >= 5) return colors[5];
      if (earnedCount >= 3) return colors[3];
      if (earnedCount >= 1) return colors[1];
      return "#e5e7eb";
    };

    return (
      <div className="relative w-32 h-32">
        <svg className="w-full h-full transform -rotate-90" viewBox="0 0 120 120">
          <circle
            cx="60"
            cy="60"
            r={radius}
            stroke="#e5e7eb"
            strokeWidth="8"
            fill="none"
          />
          {earnedCount > 0 && (
            <circle
              cx="60"
              cy="60"
              r={radius}
              stroke={getProgressColor()}
              strokeWidth="8"
              fill="none"
              strokeLinecap="round"
              strokeDasharray={circumference}
              strokeDashoffset={strokeDashoffset}
              className="achievement-progress transition-all duration-500"
            />
          )}
        </svg>
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="text-4xl">{categoryInfo?.icon}</span>
        </div>
      </div>
    );
  };

  return (
    <div 
      className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4 modal-backdrop"
      onClick={(e) => {
        if (e.target === e.currentTarget) {
          onClose();
        }
      }}
      style={{ overscrollBehavior: 'contain' }}
    >
      <div 
        className="bg-white rounded-lg w-full max-w-2xl max-h-[90vh] overflow-hidden animate-fade-in"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between p-4 border-b">
          <h2 className="text-lg font-semibold text-gray-900">成就詳情</h2>
          <button
            onClick={onClose}
            className="p-1 hover:bg-gray-100 rounded-full transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
        
        <div className="p-6 overflow-y-auto custom-scrollbar" style={{ maxHeight: 'calc(90vh - 160px)' }}>
          {/* Progress Section */}
          <div className="flex flex-col items-center mb-8">
            <ProgressCircle />
            <div className="mt-4 text-center">
              <h3 className="text-lg font-semibold text-gray-800 mb-2">{category}</h3>
              <div className="text-base text-gray-600">
                {earnedCount}/{categoryAchievements.length}
              </div>
            </div>
          </div>

          {/* Achievements List */}
          <div className="space-y-3">
            <div className="flex items-center justify-between mb-4">
              <h4 className="text-lg font-semibold text-gray-900">成就列表</h4>
              <span className="text-sm text-gray-500 bg-gray-100 px-3 py-1 rounded-full">
                {categoryAchievements.length} 個成就
              </span>
            </div>
            
            {sortedAchievements.map((achievement) => {
              // 使用新的 currentCount 和 targetCount 屬性來顯示進度
              const getProgressDisplay = () => {
                // 如果成就已獲得，顯示滿值
                if (achievement.earned) {
                  if (achievement.type === 'count') {
                    return `${achievement.requirement}/${achievement.requirement}`;
                  } else if (achievement.type === 'region') {
                    const regionCounts = {
                      'tohoku': 6,
                      'kanto': 7, 
                      'chubu': 9,
                      'kansai': 7,
                      'chugoku': 5,
                      'shikoku': 4,
                      'kyushu': 7
                    };
                    const regionTotal = regionCounts[achievement.requirement] || 1;
                    return `${regionTotal}/${regionTotal}`;
                  } else if (achievement.type === 'special') {
                    if (achievement.requirement === '自然遺產全制霸') {
                      return `5/5`;
                    } else if (achievement.requirement === '文化遺產全制霸') {
                      return `21/21`;
                    }
                  }
                }
                
                // 未獲得的成就：使用新的屬性或後備邏輯
                if (achievement.currentCount !== undefined && achievement.targetCount !== undefined) {
                  return `${achievement.currentCount}/${achievement.targetCount}`;
                }
                
                // 後備邏輯（保持原有的計算方式）
                const total = achievement.requirement;
                if (achievement.type === 'count') {
                  let currentCount = 0;
                  if (category === '都道府縣') {
                    const visitedCount = prefectures ? calculateVisitedCount(prefectures) : 0;
                    if (total === 1) return visitedCount >= 1 ? '1/1' : '0/1';
                    if (total === 24) return `${Math.min(visitedCount, 24)}/24`;
                    if (total === 47) return `${visitedCount}/47`;
                    currentCount = Math.min(visitedCount, total);
                  } else {
                    currentCount = Math.round(total * achievement.progress / 100);
                  }
                  return `${currentCount}/${total}`;
                } else if (achievement.type === 'region') {
                  const regionCounts = {
                    'tohoku': 6,
                    'kanto': 7, 
                    'chubu': 9,
                    'kansai': 7,
                    'chugoku': 5,
                    'shikoku': 4,
                    'kyushu': 7
                  };
                  const regionTotal = regionCounts[total] || 1;
                  const currentCount = Math.round(regionTotal * achievement.progress / 100);
                  return `${currentCount}/${regionTotal}`;
                } else if (achievement.type === 'special') {
                  // 世界遺產特殊成就
                  if (achievement.requirement === '自然遺產全制霸') {
                    return `${achievement.currentCount || 0}/5`;
                  } else if (achievement.requirement === '文化遺產全制霸') {
                    return `${achievement.currentCount || 0}/21`;
                  }
                }
                return '0/1';
              };

              return (
                <div key={achievement.id} className={`p-4 rounded-lg border transition-all duration-200 min-h-[120px] ${
                  achievement.earned 
                    ? getThemeBackgroundClass(categoryInfo?.name)
                    : 'bg-gray-50 border-gray-200'
                }`}>
                  <div className="flex items-start space-x-4 h-full">
                    {/* 左側狀態圖示 */}
                    <div className="flex-shrink-0 mt-1">
                      {achievement.earned ? (
                        <div className={`w-8 h-8 ${getThemeCrownColor(categoryInfo?.name)} rounded-full flex items-center justify-center`}>
                          <Crown className="w-5 h-5 text-white" fill="currentColor" />
                        </div>
                      ) : (
                        <div className="w-8 h-8 bg-gray-200 rounded-full flex items-center justify-center">
                          <Lock className="w-4 h-4 text-gray-400" />
                        </div>
                      )}
                    </div>
                    
                    {/* 右側內容 */}
                    <div className="flex-1 min-w-0 flex flex-col justify-between h-full">
                      <div>
                        {/* 成就標題 */}
                        <div className="mb-2">
                          <h4 className={`text-sm font-semibold leading-relaxed ${
                            achievement.earned ? 'text-gray-900' : 'text-gray-700'
                          }`}>
                            {achievement.name}
                          </h4>
                        </div>
                        
                        {/* 已達成日期 */}
                        {achievement.earned && achievement.unlockedDate && (
                          <div className="mb-3">
                            <span className="text-xs text-gray-500">
                              達成日期：{achievement.unlockedDate}
                            </span>
                          </div>
                        )}
                      </div>
                      
                      {/* 進度條 - 固定在底部 */}
                      <div className="flex items-center justify-between mt-auto">
                        <div className="w-40 mr-3">
                          <div className="w-full bg-gray-200 rounded-full h-2.5 overflow-hidden">
                            <div
                              className={`h-full rounded-full transition-all duration-700 ease-out ${
                                achievement.progress > 0
                                  ? achievement.earned 
                                    ? getThemeProgressColor(categoryInfo?.name)
                                    : 'bg-gray-400'
                                  : 'bg-gray-200'
                              }`}
                              style={{ 
                                width: achievement.earned ? '100%' : achievement.progress > 0 ? `${achievement.progress}%` : '0%'
                              }}
                            ></div>
                          </div>
                        </div>
                        <div className="flex items-center">
                          <span className="text-xs font-medium text-gray-600">
                            {getProgressDisplay()}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
        
      </div>
    </div>
  );
};

AchievementModal.propTypes = {
  category: PropTypes.string.isRequired,
  achievements: PropTypes.array.isRequired,
  prefectures: PropTypes.object,
  worldHeritage: PropTypes.array,
  sakuraData: PropTypes.array,
  autumnData: PropTypes.array,
  shrineData: PropTypes.array,
  hotspringData: PropTypes.array,
  onClose: PropTypes.func.isRequired,
};

export default AchievementModal;