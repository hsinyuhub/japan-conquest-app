import { Plus, MapPin, Award, TrendingUp } from 'lucide-react';
import { 
  calculateTotalPoints, 
  calculateVisitedCount, 
  calculateConquestRate, 
  calculateLevel,
  calculateEarnedAchievements 
} from '../utils/calculations';

const Dashboard = ({ 
  trips, 
  prefectures, 
  achievements, 
  userStatus, 
  setShowNewTripModal, 
  setCurrentPage 
}) => {
  const totalPoints = calculateTotalPoints(prefectures);
  const visitedCount = calculateVisitedCount(prefectures);
  const conquestRate = calculateConquestRate(prefectures);
  const { level, title } = calculateLevel(totalPoints);
  const earnedAchievements = calculateEarnedAchievements(achievements);

  const stats = [
    {
      title: '旅行次數',
      value: trips.length,
      icon: MapPin,
      color: 'bg-blue-500',
      onClick: () => setCurrentPage('trips')
    },
    {
      title: '制霸率',
      value: `${conquestRate}%`,
      icon: TrendingUp,
      color: 'bg-green-500',
      onClick: () => setCurrentPage('conquest')
    },
    {
      title: '等級',
      value: `Lv.${level}`,
      icon: Award,
      color: 'bg-purple-500',
      onClick: () => setCurrentPage('profile')
    },
    {
      title: '成就',
      value: `${earnedAchievements}/60`,
      icon: Award,
      color: 'bg-yellow-500',
      onClick: () => setCurrentPage('profile')
    }
  ];

  const recentTrips = trips.slice(-3).reverse();

  return (
    <div className="max-w-4xl mx-auto p-4 space-y-6">
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-xl p-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold mb-2">歡迎回來！</h1>
            <p className="text-blue-100 mb-4">{userStatus}</p>
            <div className="flex items-center space-x-4 text-sm">
              <span>已造訪 {visitedCount}/47 個都道府縣</span>
              <span>•</span>
              <span>{title}</span>
            </div>
          </div>
          <div className="text-6xl opacity-80">🗾</div>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {stats.map(({ title, value, icon: Icon, color, onClick }) => (
          <div
            key={title}
            onClick={onClick}
            className="bg-white rounded-lg p-4 shadow-sm border hover:shadow-md transition-shadow cursor-pointer"
          >
            <div className="flex items-center justify-between mb-2">
              <div className={`${color} p-2 rounded-lg`}>
                <Icon className="w-4 h-4 text-white" />
              </div>
            </div>
            <div className="space-y-1">
              <p className="text-2xl font-bold text-gray-900">{value}</p>
              <p className="text-sm text-gray-600">{title}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Quick Actions */}
      <div className="bg-white rounded-lg p-6 shadow-sm border">
        <h2 className="text-lg font-semibold mb-4">快速操作</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <button
            onClick={() => setShowNewTripModal(true)}
            className="flex items-center space-x-3 p-4 bg-blue-50 hover:bg-blue-100 rounded-lg transition-colors"
          >
            <Plus className="w-5 h-5 text-blue-600" />
            <span className="font-medium text-blue-700">新增旅行計畫</span>
          </button>
          
          <button
            onClick={() => setCurrentPage('conquest')}
            className="flex items-center space-x-3 p-4 bg-green-50 hover:bg-green-100 rounded-lg transition-colors"
          >
            <MapPin className="w-5 h-5 text-green-600" />
            <span className="font-medium text-green-700">更新制霸進度</span>
          </button>
          
          <button
            onClick={() => setCurrentPage('profile')}
            className="flex items-center space-x-3 p-4 bg-purple-50 hover:bg-purple-100 rounded-lg transition-colors"
          >
            <Award className="w-5 h-5 text-purple-600" />
            <span className="font-medium text-purple-700">查看成就</span>
          </button>
        </div>
      </div>

      {/* Recent Trips */}
      {recentTrips.length > 0 && (
        <div className="bg-white rounded-lg p-6 shadow-sm border">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold">最近的旅行</h2>
            <button
              onClick={() => setCurrentPage('trips')}
              className="text-blue-600 hover:text-blue-700 text-sm font-medium"
            >
              查看全部
            </button>
          </div>
          
          <div className="space-y-3">
            {recentTrips.map((trip) => (
              <div key={trip.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                <div>
                  <h3 className="font-medium text-gray-900">{trip.name}</h3>
                  <p className="text-sm text-gray-600">
                    {trip.days.length} 天行程 • {new Date(trip.createdAt).toLocaleDateString('zh-TW')}
                  </p>
                </div>
                <MapPin className="w-5 h-5 text-gray-400" />
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Empty State */}
      {trips.length === 0 && (
        <div className="bg-white rounded-lg p-8 shadow-sm border text-center">
          <div className="text-6xl mb-4">✈️</div>
          <h3 className="text-lg font-semibold mb-2">開始您的日本制霸之旅</h3>
          <p className="text-gray-600 mb-4">建立第一個旅行計畫，記錄您的日本冒險！</p>
          <button
            onClick={() => setShowNewTripModal(true)}
            className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg font-medium transition-colors"
          >
            新增旅行計畫
          </button>
        </div>
      )}
    </div>
  );
};

export default Dashboard;