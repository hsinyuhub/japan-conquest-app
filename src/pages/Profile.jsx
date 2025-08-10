import { Edit2, Share, MessageCircle, Award, Settings } from 'lucide-react';
import { 
  calculateTotalPoints, 
  calculateVisitedCount, 
  calculateConquestRate, 
  calculateLevel,
  calculateEarnedAchievements,
  getAchievementsByCategory
} from '../utils/calculations';
import { achievementCategories } from '../data/achievements';

const Profile = ({
  prefectures,
  achievements,
  userStatus,
  achievementFilter,
  setAchievementFilter,
  openEditProfileModal,
  showAchievementDetail,
  shareProfile,
  giveFeedback
}) => {
  const totalPoints = calculateTotalPoints(prefectures);
  const visitedCount = calculateVisitedCount(prefectures);
  const conquestRate = calculateConquestRate(prefectures);
  const { level, title } = calculateLevel(totalPoints);
  const earnedAchievements = calculateEarnedAchievements(achievements);



  const CircularProgress = ({ progress }) => {
    const radius = 35;
    const circumference = 2 * Math.PI * radius;
    const strokeDashoffset = circumference - (progress / 100) * circumference;

    // Dynamic color based on progress
    const getProgressColor = () => {
      if (progress === 100) return "#10b981"; // green-500
      if (progress >= 75) return "#3b82f6"; // blue-500  
      if (progress >= 50) return "#f59e0b"; // amber-500
      if (progress >= 25) return "#ef4444"; // red-500
      return "#6b7280"; // gray-500
    };

    return (
      <div className="relative w-20 h-20">
        <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
          <circle
            cx="50"
            cy="50"
            r={radius}
            stroke="#e5e7eb"
            strokeWidth="6"
            fill="none"
          />
          <circle
            cx="50"
            cy="50"
            r={radius}
            stroke={getProgressColor()}
            strokeWidth="6"
            fill="none"
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={strokeDashoffset}
            className="achievement-progress transition-all duration-500"
          />
        </svg>
        {progress > 0 && (
          <div className="absolute inset-0 flex items-center justify-center">
            <span className="text-xs font-bold text-gray-600">
              {Math.round(progress)}%
            </span>
          </div>
        )}
      </div>
    );
  };

  return (
    <div className="max-w-4xl mx-auto p-4 space-y-6">
      {/* User Info Card */}
      <div className="bg-white rounded-lg p-6 shadow-sm border">
        <div className="flex items-center space-x-4 mb-4">
          <div className="w-20 h-20 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center text-3xl">
            🗾
          </div>
          <div className="flex-1">
            <h1 className="text-2xl font-bold text-gray-900">日本制霸者</h1>
            <div className="flex items-center space-x-2 mt-1">
              <span className="text-gray-600">{title}</span>
              <span className="bg-blue-100 text-blue-800 px-2 py-1 rounded-full text-xs font-medium">
                Lv.{level}
              </span>
            </div>
            <div className="mt-3">
              <p className="text-sm text-gray-600 italic">"{userStatus}"</p>
            </div>
          </div>
        </div>

        {/* Experience Bar */}
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-sm font-medium">Lv.{level}</span>
            <span className="text-sm text-gray-600">{totalPoints} 分</span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-3">
            <div
              className="bg-gradient-to-r from-blue-500 to-purple-600 h-3 rounded-full transition-all duration-500"
              style={{ width: `${Math.min(100, (totalPoints % 20) * 5)}%` }}
            ></div>
          </div>
        </div>
      </div>

      {/* Main Statistics Card */}
      <div className="bg-white rounded-lg p-6 shadow-sm border">
        <h2 className="text-lg font-semibold mb-4">主要統計</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="text-center">
            <div className="text-2xl font-bold text-blue-600">{visitedCount}</div>
            <div className="text-sm text-gray-600">已造訪都道府縣</div>
          </div>
          
          <div className="text-center">
            <div className="text-2xl font-bold text-green-600">{conquestRate}%</div>
            <div className="text-sm text-gray-600">制霸率</div>
          </div>
          
          <div className="text-center">
            <div className="text-2xl font-bold text-purple-600">Lv.{level}</div>
            <div className="text-sm text-gray-600">等級</div>
          </div>
          
          <div className="text-center">
            <div className="text-2xl font-bold text-yellow-600">{earnedAchievements}</div>
            <div className="text-sm text-gray-600">已獲得成就</div>
          </div>
        </div>
      </div>

      {/* My Achievements Card */}
      <div className="bg-white rounded-lg p-6 shadow-sm border">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-lg font-semibold">我的成就</h2>
          <select
            value={achievementFilter}
            onChange={(e) => setAchievementFilter(e.target.value)}
            className="px-3 py-1 border border-gray-300 rounded-md text-sm"
          >
            <option value="all">全部</option>
            <option value="earned">已獲得</option>
            <option value="unearned">未獲得</option>
          </select>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6">
          {achievementCategories.map((category) => {
            const categoryAchievements = getAchievementsByCategory(category.name, achievements);
            const earnedCount = categoryAchievements.filter(a => a.earned).length;
            const progress = (earnedCount / categoryAchievements.length) * 100;

            return (
              <div
                key={category.name}
                onClick={() => showAchievementDetail(category.name)}
                className="flex flex-col items-center p-3 hover:bg-gray-50 rounded-lg cursor-pointer transition-colors"
              >
                <div className="relative mb-3">
                  <CircularProgress progress={progress} />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="text-2xl">{category.icon}</span>
                  </div>
                </div>
                <div className="text-center">
                  <div className="font-medium text-gray-900 text-sm mb-1">{category.name}</div>
                  <div className="text-xs text-gray-600">
                    {earnedCount}/{category.count}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>


      {/* Settings */}
      <div className="space-y-4">
        <h2 className="text-lg font-semibold text-gray-900">設定</h2>
        <div className="space-y-2">
          <button 
            onClick={openEditProfileModal}
            className="flex items-center space-x-3 w-full text-left p-4 bg-white hover:bg-gray-50 rounded-lg shadow-sm border transition-colors"
          >
            <Edit2 className="w-5 h-5 text-gray-500" />
            <span className="text-gray-700">編輯個人資料</span>
          </button>
          
          <button 
            onClick={shareProfile}
            className="flex items-center space-x-3 w-full text-left p-4 bg-white hover:bg-gray-50 rounded-lg shadow-sm border transition-colors"
          >
            <Share className="w-5 h-5 text-gray-500" />
            <span className="text-gray-700">分享我的成就</span>
          </button>
          
          <button 
            onClick={giveFeedback}
            className="flex items-center space-x-3 w-full text-left p-4 bg-white hover:bg-gray-50 rounded-lg shadow-sm border transition-colors"
          >
            <MessageCircle className="w-5 h-5 text-gray-500" />
            <span className="text-gray-700">給我們回饋</span>
          </button>
          
          <button className="flex items-center space-x-3 w-full text-left p-4 bg-white hover:bg-gray-50 rounded-lg shadow-sm border transition-colors">
            <Settings className="w-5 h-5 text-gray-500" />
            <span className="text-gray-700">設定</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default Profile;