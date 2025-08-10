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
  isEditingStatus,
  achievementFilter,
  setAchievementFilter,
  toggleEditStatus,
  updateUserStatus,
  showAchievementDetail,
  shareProfile,
  giveFeedback
}) => {
  const totalPoints = calculateTotalPoints(prefectures);
  const visitedCount = calculateVisitedCount(prefectures);
  const conquestRate = calculateConquestRate(prefectures);
  const { level, title } = calculateLevel(totalPoints);
  const earnedAchievements = calculateEarnedAchievements(achievements);

  const handleStatusSubmit = (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    const newStatus = formData.get('status');
    updateUserStatus(newStatus);
  };


  const CircularProgress = ({ progress, category }) => {
    const radius = 40;
    const circumference = 2 * Math.PI * radius;
    const strokeDashoffset = circumference - (progress / 100) * circumference;

    return (
      <div className="relative w-24 h-24">
        <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
          <circle
            cx="50"
            cy="50"
            r={radius}
            stroke="#e5e7eb"
            strokeWidth="8"
            fill="none"
          />
          <circle
            cx="50"
            cy="50"
            r={radius}
            stroke="#3b82f6"
            strokeWidth="8"
            fill="none"
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={strokeDashoffset}
            className="achievement-progress"
          />
        </svg>
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center">
            <div className="text-lg font-bold">{category.icon}</div>
            <div className="text-xs font-medium">{Math.round(progress)}%</div>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="max-w-4xl mx-auto p-4 space-y-6">
      {/* User Info Card */}
      <div className="bg-white rounded-lg p-6 shadow-sm border">
        <div className="flex items-start justify-between mb-4">
          <div className="flex items-center space-x-4">
            <div className="w-20 h-20 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center text-3xl">
              🗾
            </div>
            <div>
              <h1 className="text-2xl font-bold text-gray-900">日本制霸者</h1>
              <p className="text-gray-600">{title}</p>
              
              {isEditingStatus ? (
                <form onSubmit={handleStatusSubmit} className="mt-2">
                  <div className="flex items-center space-x-2">
                    <input
                      name="status"
                      type="text"
                      defaultValue={userStatus}
                      className="px-3 py-1 border border-gray-300 rounded-md text-sm"
                      placeholder="輸入您的狀態..."
                      autoFocus
                    />
                    <button
                      type="submit"
                      className="px-3 py-1 bg-blue-600 text-white text-sm rounded-md hover:bg-blue-700"
                    >
                      保存
                    </button>
                    <button
                      type="button"
                      onClick={toggleEditStatus}
                      className="px-3 py-1 bg-gray-200 text-gray-700 text-sm rounded-md hover:bg-gray-300"
                    >
                      取消
                    </button>
                  </div>
                </form>
              ) : (
                <div className="flex items-center space-x-2 mt-2">
                  <span className="text-sm text-gray-600">{userStatus}</span>
                  <button
                    onClick={toggleEditStatus}
                    className="p-1 text-gray-400 hover:text-gray-600"
                  >
                    <Edit2 className="w-3 h-3" />
                  </button>
                </div>
              )}
            </div>
          </div>
          
          <div className="flex items-center space-x-2">
            <button
              onClick={shareProfile}
              className="p-2 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
            >
              <Share className="w-5 h-5" />
            </button>
            <button
              onClick={giveFeedback}
              className="p-2 text-gray-400 hover:text-green-600 hover:bg-green-50 rounded-lg transition-colors"
            >
              <MessageCircle className="w-5 h-5" />
            </button>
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

      {/* Achievement System Card */}
      <div className="bg-white rounded-lg p-6 shadow-sm border">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-lg font-semibold">成就系統</h2>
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

        <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
          {achievementCategories.map((category) => {
            const categoryAchievements = getAchievementsByCategory(category.name, achievements);
            const earnedCount = categoryAchievements.filter(a => a.earned).length;
            const progress = (earnedCount / categoryAchievements.length) * 100;

            return (
              <div
                key={category.name}
                onClick={() => showAchievementDetail(category.name)}
                className="flex flex-col items-center p-4 hover:bg-gray-50 rounded-lg cursor-pointer transition-colors"
              >
                <CircularProgress progress={progress} category={category} />
                <div className="text-center mt-3">
                  <div className="font-medium text-gray-900">{category.name}</div>
                  <div className="text-sm text-gray-600">
                    {earnedCount}/{category.count}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Recent Achievements */}
      <div className="bg-white rounded-lg p-6 shadow-sm border">
        <h2 className="text-lg font-semibold mb-4">最近獲得的成就</h2>
        
        {achievements
          .filter(achievement => achievement.earned && achievement.unlockedDate)
          .sort((a, b) => new Date(b.unlockedDate.replace(/\./g, '/')) - new Date(a.unlockedDate.replace(/\./g, '/')))
          .slice(0, 5)
          .map((achievement) => (
            <div key={achievement.id} className="flex items-center space-x-4 p-3 bg-gray-50 rounded-lg mb-3 last:mb-0">
              <div className="w-10 h-10 bg-yellow-100 rounded-full flex items-center justify-center">
                <Award className="w-5 h-5 text-yellow-600" />
              </div>
              <div className="flex-1">
                <div className="font-medium text-gray-900">{achievement.name}</div>
                <div className="text-sm text-gray-600">{achievement.description}</div>
              </div>
              <div className="text-xs text-gray-500">
                {achievement.unlockedDate}
              </div>
            </div>
          ))}

        {achievements.filter(a => a.earned).length === 0 && (
          <div className="text-center py-8">
            <Award className="w-12 h-12 text-gray-300 mx-auto mb-4" />
            <p className="text-gray-500">還沒有獲得任何成就</p>
            <p className="text-sm text-gray-400 mt-1">開始您的日本制霸之旅來解鎖成就吧！</p>
          </div>
        )}
      </div>

      {/* Settings */}
      <div className="space-y-4">
        <h2 className="text-lg font-semibold text-gray-900">設定</h2>
        <div className="space-y-2">
          <button 
            onClick={toggleEditStatus}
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