import { X, Award, Lock } from 'lucide-react';
import { getAchievementsByCategory } from '../../utils/calculations';
import { rarityColors } from '../../data/achievements';

const AchievementModal = ({ category, achievements, onClose }) => {
  const categoryAchievements = getAchievementsByCategory(category, achievements);

  const getRarityColor = (rarity) => {
    return rarityColors[rarity] || 'bg-gray-200 text-gray-800';
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4 modal-backdrop">
      <div className="bg-white rounded-lg w-full max-w-2xl max-h-[80vh] overflow-hidden animate-fade-in">
        <div className="flex items-center justify-between p-6 border-b">
          <h2 className="text-lg font-semibold">{category} 成就</h2>
          <button
            onClick={onClose}
            className="p-1 hover:bg-gray-100 rounded-full transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
        
        <div className="p-6 overflow-y-auto custom-scrollbar">
          <div className="grid gap-4">
            {categoryAchievements.map((achievement) => (
              <div
                key={achievement.id}
                className={`p-4 rounded-lg border-2 transition-all ${
                  achievement.earned
                    ? 'border-green-200 bg-green-50'
                    : 'border-gray-200 bg-gray-50'
                }`}
              >
                <div className="flex items-start justify-between mb-3">
                  <div className="flex items-center space-x-3">
                    <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                      achievement.earned ? 'bg-yellow-100' : 'bg-gray-200'
                    }`}>
                      {achievement.earned ? (
                        <Award className="w-5 h-5 text-yellow-600" />
                      ) : (
                        <Lock className="w-5 h-5 text-gray-500" />
                      )}
                    </div>
                    
                    <div>
                      <h3 className={`font-semibold ${
                        achievement.earned ? 'text-gray-900' : 'text-gray-500'
                      }`}>
                        {achievement.name}
                      </h3>
                      <p className={`text-sm ${
                        achievement.earned ? 'text-gray-600' : 'text-gray-400'
                      }`}>
                        {achievement.description}
                      </p>
                    </div>
                  </div>
                  
                  <div className="flex flex-col items-end space-y-2">
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                      getRarityColor(achievement.rarity)
                    }`}>
                      {achievement.rarity}
                    </span>
                    
                    {achievement.earned && achievement.unlockedDate && (
                      <span className="text-xs text-green-600">
                        {achievement.unlockedDate}
                      </span>
                    )}
                  </div>
                </div>
                
                {!achievement.earned && achievement.progress > 0 && (
                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-gray-600">進度</span>
                      <span className="text-gray-600">{achievement.progress}%</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div
                        className="bg-blue-500 h-2 rounded-full transition-all duration-500"
                        style={{ width: `${achievement.progress}%` }}
                      ></div>
                    </div>
                  </div>
                )}
                
                {achievement.type === 'count' && (
                  <div className="mt-2 text-xs text-gray-500">
                    需要達成：{achievement.requirement} 次
                  </div>
                )}
                
                {achievement.type === 'region' && (
                  <div className="mt-2 text-xs text-gray-500">
                    需要完成：{achievement.requirement} 地區制霸
                  </div>
                )}
                
                {achievement.type === 'location' && (
                  <div className="mt-2 text-xs text-gray-500">
                    需要造訪：{achievement.requirement}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
        
        <div className="p-6 border-t bg-gray-50 rounded-b-lg">
          <div className="flex items-center justify-between text-sm text-gray-600">
            <span>
              已獲得：{categoryAchievements.filter(a => a.earned).length} / {categoryAchievements.length}
            </span>
            <span>
              完成度：{Math.round((categoryAchievements.filter(a => a.earned).length / categoryAchievements.length) * 100)}%
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AchievementModal;