import { prefectures, visitLevels } from '../data/prefectures';
import { achievements } from '../data/achievements';

// Calculate total points from prefecture visits
export function calculateTotalPoints(prefecturesData = prefectures) {
  let totalPoints = 0;
  Object.values(prefecturesData).forEach(regionPrefectures => {
    regionPrefectures.forEach(prefecture => {
      if (prefecture.visited && prefecture.level) {
        totalPoints += visitLevels[prefecture.level]?.points || 0;
      }
    });
  });
  return totalPoints;
}

// Calculate total visited prefectures count
export function calculateVisitedCount(prefecturesData = prefectures) {
  let visitedCount = 0;
  Object.values(prefecturesData).forEach(regionPrefectures => {
    regionPrefectures.forEach(prefecture => {
      if (prefecture.visited) {
        visitedCount++;
      }
    });
  });
  return visitedCount;
}

// Calculate conquest percentage
export function calculateConquestRate(prefecturesData = prefectures) {
  const visitedCount = calculateVisitedCount(prefecturesData);
  return Math.round((visitedCount / 47) * 100);
}

// Calculate user level based on points
export function calculateLevel(totalPoints) {
  if (totalPoints >= 150) return { level: 50, title: '日本制霸王' };
  if (totalPoints >= 120) return { level: 40, title: '制霸大師' };
  if (totalPoints >= 100) return { level: 35, title: '旅行專家' };
  if (totalPoints >= 80) return { level: 30, title: '冒險家' };
  if (totalPoints >= 60) return { level: 25, title: '探險者' };
  if (totalPoints >= 40) return { level: 20, title: '旅行者' };
  if (totalPoints >= 25) return { level: 15, title: '遊客' };
  if (totalPoints >= 15) return { level: 10, title: '觀光客' };
  if (totalPoints >= 8) return { level: 5, title: '初心者' };
  return { level: 1, title: '新手' };
}

// Calculate earned achievements count
export function calculateEarnedAchievements(achievementsData = achievements) {
  return achievementsData.filter(achievement => achievement.earned).length;
}

// Get achievements by category
export function getAchievementsByCategory(category, achievementsData = achievements) {
  return achievementsData.filter(achievement => achievement.category === category);
}

// Calculate regional conquest rates
export function calculateRegionalProgress(prefecturesData = prefectures) {
  const regions = {};
  
  Object.entries(prefecturesData).forEach(([regionKey, regionPrefectures]) => {
    const totalPrefectures = regionPrefectures.length;
    const visitedPrefectures = regionPrefectures.filter(p => p.visited).length;
    const completionRate = Math.round((visitedPrefectures / totalPrefectures) * 100);
    
    regions[regionKey] = {
      total: totalPrefectures,
      visited: visitedPrefectures,
      completion: completionRate,
      region: regionPrefectures[0]?.region || regionKey
    };
  });
  
  return regions;
}

// Calculate date difference in days
export function calculateDaysDifference(startDate, endDate) {
  const start = new Date(startDate);
  const end = new Date(endDate);
  const timeDifference = end.getTime() - start.getTime();
  return Math.ceil(timeDifference / (1000 * 3600 * 24)) + 1;
}

// Format date for display
export function formatDate(dateString) {
  const date = new Date(dateString);
  return date.toLocaleDateString('zh-TW', {
    year: 'numeric',
    month: '2-digit',
    day: '2-digit'
  });
}

// Update achievement progress based on prefecture data
export function updateAchievementProgress(achievementsData, prefecturesData) {
  const visitedCount = calculateVisitedCount(prefecturesData);
  const regionalProgress = calculateRegionalProgress(prefecturesData);
  
  return achievementsData.map(achievement => {
    if (achievement.category === '都道府縣' && achievement.type === 'count') {
      const progress = Math.min(100, Math.round((visitedCount / achievement.requirement) * 100));
      const earned = visitedCount >= achievement.requirement;
      
      return {
        ...achievement,
        progress,
        earned: earned || achievement.earned,
        unlockedDate: earned && !achievement.earned ? new Date().toLocaleDateString('zh-TW').replace(/\//g, '.') : achievement.unlockedDate
      };
    }
    
    if (achievement.category === '都道府縣' && achievement.type === 'region') {
      const regionData = regionalProgress[achievement.requirement];
      if (regionData) {
        const progress = regionData.completion;
        const earned = progress === 100;
        
        return {
          ...achievement,
          progress,
          earned: earned || achievement.earned,
          unlockedDate: earned && !achievement.earned ? new Date().toLocaleDateString('zh-TW').replace(/\//g, '.') : achievement.unlockedDate
        };
      }
    }
    
    return achievement;
  });
}