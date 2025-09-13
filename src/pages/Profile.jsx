import React from 'react';
import { Edit2, Share, MessageCircle, Settings, Target, Star, Trophy, Leaf, Home, Droplets, Castle, BookOpen, RotateCcw } from 'lucide-react';
import { GlobeAltIcon, BuildingLibraryIcon } from '@heroicons/react/24/outline';
import CherryBlossomIcon from '../components/icons/CherryBlossomIcon';
import { 
  calculateTotalPoints, 
  calculateVisitedCount, 
  calculateLevel,
  calculateEarnedAchievements,
  getAchievementsByCategory
} from '../utils/calculations';
import { achievementCategories } from '../data/achievements';

const Profile = ({
  prefectures,
  achievements,
  userStatus,
  userName,
  userAvatar,
  openEditProfileModal,
  showAchievementDetail,
  shareProfile,
  giveFeedback,
  openUserGuideModal,
  openResetDataModal,
  worldHeritage,
  sakuraData,
  autumnData,
  shrineData,
  hotspringData
}) => {
  const themeDataForCalc = {
    sakura: sakuraData,
    autumn: autumnData,
    shrine: shrineData,
    hotspring: hotspringData,
    heritage: worldHeritage
  };
  const totalPoints = calculateTotalPoints(prefectures, themeDataForCalc);
  const visitedCount = calculateVisitedCount(prefectures);
  const levelInfo = calculateLevel(totalPoints);
  const { level, title, progress, pointsToNext, nextLevelTarget } = levelInfo;
  const earnedAchievements = calculateEarnedAchievements(achievements);

  // 圖示映射
  const getIconComponent = (iconName) => {
    const iconMap = {
      'building-library': BuildingLibraryIcon,
      'sparkles': CherryBlossomIcon,
      'leaf': Leaf,
      'home': Home,
      'droplets': Droplets,
      'castle': Castle
    };
    return iconMap[iconName];
  };

  // 大頭照動物 emoji 映射
  const getAvatarEmoji = (avatarName) => {
    const avatarEmojiMap = {
      'default': '👤',
      'dog': '🐶',
      'cat': '🐱',
      'rabbit': '🐰',
      'bear': '🐻',
      'panda': '🐼',
      'frog': '🐸',
      'monkey': '🐵',
      'wolf': '🐺',
      'fox': '🦊',
      'tiger': '🐯',
      'lion': '🦁',
      'cow': '🐮',
      'pig': '🐷',
      'koala': '🐨',
      'hamster': '🐹',
      'mouse': '🐭',
      'raccoon': '🦝',
      'penguin': '🐧',
      'deer': '🦌',
      'chicken': '🐔',
      // 向後相容舊的圖示名稱
      'map': '🐶',
      'target': '🐱',
      'mountain': '🐻',
      'waves': '🐸',
      'camera': '🐵',
      'plane': '🦊',
      'backpack': '🐺',
      'train': '🐯',
      'drama': '🐼',
      'palette': '🐨',
      'users': '🐹',
      'heart': '🐭',
      'coffee': '🦝',
      'utensils': '🐧',
      'gamepad': '🦌',
      'music': '🐔',
      'book': '🐰',
      'crown': '🦁',
      'gift': '🐮',
      'user': '🐷'
    };
    return avatarEmojiMap[avatarName] || '👤';
  };

  const CircularProgress = ({ earnedCount, categoryName }) => {
    const radius = 35;
    const circumference = 2 * Math.PI * radius;
    const progress = (earnedCount / 10) * 100;
    const strokeDashoffset = circumference - (progress / 100) * circumference;

    // Color based on category and earned count
    const getProgressColor = () => {
      // 如果沒有任何成就，返回灰色
      if (earnedCount === 0) return "#e5e7eb";
      
      // 根據成就類別選擇主題色彩
      const colorMap = {
        '都道府縣': {
          10: "#1e40af", // 日系藍
          7: "#2563eb",
          5: "#3b82f6", 
          3: "#60a5fa",
          1: "#93c5fd"
        },
        '櫻花': {
          10: "#be185d", // 櫻花粉
          7: "#db2777",
          5: "#ec4899",
          3: "#f472b6",
          1: "#f9a8d4"
        },
        '紅葉': {
          10: "#c2410c", // 紅葉橙
          7: "#ea580c",
          5: "#f97316",
          3: "#fb923c", 
          1: "#fdba74"
        },
        '神社': {
          10: "#b91c1c", // 神社紅
          7: "#dc2626",
          5: "#ef4444",
          3: "#f87171",
          1: "#fca5a5"
        },
        '溫泉': {
          10: "#0d9488", // 溫泉青
          7: "#14b8a6", 
          5: "#20d9cc",
          3: "#5eead4",
          1: "#99f6e4"
        },
        '世界遺產': {
          10: "#059669", // 世界遺產翠綠
          7: "#10b981",
          5: "#34d399", 
          3: "#6ee7b7",
          1: "#a7f3d0"
        }
      };

      const colors = colorMap[categoryName];
      if (!colors) return "#e5e7eb"; // 預設灰色

      if (earnedCount === 10) return colors[10];
      if (earnedCount >= 7) return colors[7];
      if (earnedCount >= 5) return colors[5];
      if (earnedCount >= 3) return colors[3];
      if (earnedCount >= 1) return colors[1];
      return "#e5e7eb";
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
          {earnedCount > 0 && (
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
          )}
        </svg>
      </div>
    );
  };

  return (
    <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-10 py-6 space-y-6">
      {/* User Info Card */}
      <div className="bg-white rounded-2xl p-6">
        <div className="text-center space-y-4 mb-6">
          {/* 大頭貼 */}
          <div className="flex justify-center">
            <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center text-5xl">
              {getAvatarEmoji(userAvatar)}
            </div>
          </div>
          
          {/* 旅人等級 */}
          <div className="flex items-center justify-center space-x-2">
            <span className="text-lg font-semibold text-neutral-700">Lv.{level}</span>
            <span className="bg-japanese-100 text-japanese-700 px-3 py-1 rounded-full text-sm font-medium border border-japanese-300">
              {title}
            </span>
          </div>
          
          {/* 等級進度條 */}
          <div className="space-y-2 max-w-sm mx-auto">
            <div className="w-full bg-neutral-200 rounded-full h-2">
              <div
                className="bg-japanese-600 h-2 rounded-full transition-all duration-500"
                style={{ width: `${progress}%` }}
              ></div>
            </div>
            <div className="text-xs text-neutral-600">
              {nextLevelTarget ? (
                <>距離下一等級還需<span className="text-neutral-900 font-medium">{pointsToNext.toLocaleString()}</span>分</>
              ) : '已達最高等級'}
            </div>
          </div>
          
          {/* 使用者名稱 */}
          <div>
            <h1 className="text-2xl font-bold text-neutral-900">
              {userName || '新用戶'}
            </h1>
          </div>
          
          {/* 自訂狀態 */}
          <div>
            <p className="text-sm text-neutral-600">
              {userStatus || '還沒設定個人狀態'}
            </p>
          </div>
        </div>

        {/* Dashboard Cards */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {/* 旅人等級 */}
          <div className="bg-blue-50 rounded-xl p-3">
            <div className="flex items-center gap-2 mb-2">
              <Target className="w-4 h-4 text-blue-600" />
              <h3 className="text-xs font-medium text-blue-700">旅人等級</h3>
            </div>
            <div className="text-lg font-bold text-blue-900 mb-1">
              Lv.{level}
            </div>
            <div className="text-xs text-blue-600">{title}</div>
          </div>

          {/* 總積分 */}
          <div className="bg-green-50 rounded-xl p-3">
            <div className="flex items-center gap-2 mb-2">
              <Star className="w-4 h-4 text-green-600" />
              <h3 className="text-xs font-medium text-green-700">總積分</h3>
            </div>
            <div className="text-lg font-bold text-green-900 mb-1">
              {totalPoints.toLocaleString()}
            </div>
            <div className="text-xs text-green-600">累積積分</div>
          </div>

          {/* 都道府縣 */}
          <div className="bg-orange-50 rounded-xl p-3">
            <div className="flex items-center gap-2 mb-2">
              <GlobeAltIcon className="w-4 h-4 text-orange-600" />
              <h3 className="text-xs font-medium text-orange-700">都道府縣</h3>
            </div>
            <div className="text-lg font-bold text-orange-900 mb-1">
              {visitedCount}<span className="text-sm font-normal text-orange-600">/47</span>
            </div>
            <div className="text-xs text-orange-600">{Math.round((visitedCount/47)*100)}% 完成</div>
          </div>

          {/* 已獲得成就 */}
          <div className="bg-purple-50 rounded-xl p-3">
            <div className="flex items-center gap-2 mb-2">
              <Trophy className="w-4 h-4 text-purple-600" />
              <h3 className="text-xs font-medium text-purple-700">已獲得成就</h3>
            </div>
            <div className="text-lg font-bold text-purple-900 mb-1">
              {earnedAchievements}<span className="text-sm font-normal text-purple-600">/60</span>
            </div>
            <div className="text-xs text-purple-600">{Math.round((earnedAchievements/60)*100)}% 完成</div>
          </div>
        </div>
      </div>

      {/* My Achievements Card */}
      <div className="bg-white rounded-2xl p-6">
        <div className="mb-6">
          <h2 className="text-xl font-bold text-neutral-900">我的成就</h2>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-6 gap-4 md:gap-6">
          {achievementCategories.map((category) => {
            const categoryAchievements = getAchievementsByCategory(category.name, achievements);
            const earnedCount = categoryAchievements.filter(a => a.earned).length;

            return (
              <div
                key={category.name}
                onClick={() => showAchievementDetail(category.name)}
                className="flex flex-col items-center p-3 hover:bg-gray-50 rounded-lg cursor-pointer transition-colors"
              >
                <div className="relative mb-3">
                  <CircularProgress earnedCount={earnedCount} categoryName={category.name} />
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
      <div className="bg-white rounded-2xl p-6">
        <div className="mb-6">
          <h2 className="text-xl font-bold text-neutral-900">設定</h2>
        </div>
        <div className="space-y-3">
          <button 
            onClick={openEditProfileModal}
            className="flex items-center space-x-3 w-full text-left p-4 bg-neutral-50 hover:bg-neutral-100 rounded-lg transition-colors"
          >
            <Edit2 className="w-5 h-5 text-neutral-600" />
            <span className="text-neutral-700 font-medium">編輯個人資料</span>
          </button>
          
          <button 
            onClick={shareProfile}
            className="flex items-center space-x-3 w-full text-left p-4 bg-neutral-50 hover:bg-neutral-100 rounded-lg transition-colors"
          >
            <Share className="w-5 h-5 text-neutral-600" />
            <span className="text-neutral-700 font-medium">分享我的成就</span>
          </button>
          
          <button 
            onClick={giveFeedback}
            className="flex items-center space-x-3 w-full text-left p-4 bg-neutral-50 hover:bg-neutral-100 rounded-lg transition-colors"
          >
            <MessageCircle className="w-5 h-5 text-neutral-600" />
            <span className="text-neutral-700 font-medium">給我們回饋</span>
          </button>
          
          <button 
            onClick={openUserGuideModal}
            className="flex items-center space-x-3 w-full text-left p-4 bg-neutral-50 hover:bg-neutral-100 rounded-lg transition-colors"
          >
            <BookOpen className="w-5 h-5 text-neutral-600" />
            <span className="text-neutral-700 font-medium">使用指南</span>
          </button>
          
          <button 
            onClick={openResetDataModal}
            className="flex items-center space-x-3 w-full text-left p-4 bg-neutral-50 hover:bg-neutral-100 rounded-lg transition-colors"
          >
            <RotateCcw className="w-5 h-5 text-red-600" />
            <span className="text-red-700 font-medium">重置資料</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default Profile;