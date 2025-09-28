import { prefectures, prefectureVisitLevels } from '../data/prefectures';
import { achievements } from '../data/achievements';

// Calculate total points from prefecture visits and theme visits
export function calculateTotalPoints(prefecturesData = prefectures, themeData = {}) {
  let totalPoints = 0;
  
  // Calculate prefecture points
  Object.values(prefecturesData).forEach(regionPrefectures => {
    regionPrefectures.forEach(prefecture => {
      if (prefecture.visited && prefecture.level) {
        totalPoints += prefectureVisitLevels[prefecture.level]?.points || 0;
      }
    });
  });
  
  // Calculate theme points (each visited theme spot = 2 points)
  if (themeData.sakura) {
    totalPoints += themeData.sakura.filter(item => item.visited).length * 2;
  }
  if (themeData.autumn) {
    totalPoints += themeData.autumn.filter(item => item.visited).length * 2;
  }
  if (themeData.shrine) {
    totalPoints += themeData.shrine.filter(item => item.visited).length * 2;
  }
  if (themeData.hotspring) {
    totalPoints += themeData.hotspring.filter(item => item.visited).length * 2;
  }
  if (themeData.heritage) {
    totalPoints += themeData.heritage.filter(item => item.visited).length * 2; // World heritage = 2 points each
  }
  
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
  if (totalPoints >= 1001) return { 
    level: 6, 
    title: '制霸之神', 
    range: [1001, '∞'], 
    progress: 100, 
    pointsToNext: 0,
    nextLevelTarget: null
  };
  if (totalPoints >= 601) return { 
    level: 5, 
    title: '賢者', 
    range: [601, 1000], 
    progress: Math.round(((totalPoints - 601) / (1000 - 601)) * 100),
    pointsToNext: 1001 - totalPoints,
    nextLevelTarget: 1001
  };
  if (totalPoints >= 301) return { 
    level: 4, 
    title: '達人', 
    range: [301, 600], 
    progress: Math.round(((totalPoints - 301) / (600 - 301)) * 100),
    pointsToNext: 601 - totalPoints,
    nextLevelTarget: 601
  };
  if (totalPoints >= 151) return { 
    level: 3, 
    title: '經驗者', 
    range: [151, 300], 
    progress: Math.round(((totalPoints - 151) / (300 - 151)) * 100),
    pointsToNext: 301 - totalPoints,
    nextLevelTarget: 301
  };
  if (totalPoints >= 51) return { 
    level: 2, 
    title: '冒險者', 
    range: [51, 150], 
    progress: Math.round(((totalPoints - 51) / (150 - 51)) * 100),
    pointsToNext: 151 - totalPoints,
    nextLevelTarget: 151
  };
  return { 
    level: 1, 
    title: '初心者', 
    range: [0, 50], 
    progress: Math.round((totalPoints / 50) * 100),
    pointsToNext: 51 - totalPoints,
    nextLevelTarget: 51
  };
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

// Update achievement progress based on prefecture data and theme data
export function updateAchievementProgress(achievementsData, prefecturesData, themeData = {}) {
  const visitedCount = calculateVisitedCount(prefecturesData);
  const regionalProgress = calculateRegionalProgress(prefecturesData);
  
  // Calculate theme visit counts
  const sakuraVisited = themeData.sakura ? themeData.sakura.filter(item => item.visited).length : 0;
  const autumnVisited = themeData.autumn ? themeData.autumn.filter(item => item.visited).length : 0;
  const shrineVisited = themeData.shrine ? themeData.shrine.filter(item => item.visited).length : 0;
  const hotspringVisited = themeData.hotspring ? themeData.hotspring.filter(item => item.visited).length : 0;
  const heritageVisited = themeData.heritage ? themeData.heritage.filter(item => item.visited).length : 0;
  
  // Calculate heritage specific counts
  const naturalHeritageVisited = themeData.heritage ? 
    themeData.heritage.filter(item => item.visited && item.type === 'natural').length : 0;
  const culturalHeritageVisited = themeData.heritage ? 
    themeData.heritage.filter(item => item.visited && item.type === 'cultural').length : 0;
  
  return achievementsData.map(achievement => {
    if (achievement.category === '都道府縣' && achievement.type === 'count') {
      const progress = Math.min(100, Math.round((visitedCount / achievement.requirement) * 100));
      const earned = visitedCount >= achievement.requirement;
      
      return {
        ...achievement,
        progress,
        earned: earned,
        unlockedDate: earned && !achievement.earned ? new Date().toLocaleDateString('zh-TW').replace(/\//g, '.') : (earned ? achievement.unlockedDate : null),
        currentCount: visitedCount,
        targetCount: achievement.requirement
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
          earned: earned,
          unlockedDate: earned && !achievement.earned ? new Date().toLocaleDateString('zh-TW').replace(/\//g, '.') : (earned ? achievement.unlockedDate : null),
          currentCount: regionData.visited,
          targetCount: regionData.total
        };
      }
    }
    
    // Handle theme-based achievements
    if (achievement.category === '櫻花' && achievement.type === 'count') {
      const progress = Math.min(100, Math.round((sakuraVisited / achievement.requirement) * 100));
      const earned = sakuraVisited >= achievement.requirement;

      return {
        ...achievement,
        progress,
        earned,
        unlockedDate: earned && !achievement.earned ? new Date().toLocaleDateString('zh-TW').replace(/\//g, '.') : achievement.unlockedDate,
        currentCount: sakuraVisited,
        targetCount: achievement.requirement
      };
    }

    if (achievement.category === '紅葉' && achievement.type === 'count') {
      const progress = Math.min(100, Math.round((autumnVisited / achievement.requirement) * 100));
      const earned = autumnVisited >= achievement.requirement;

      return {
        ...achievement,
        progress,
        earned,
        unlockedDate: earned && !achievement.earned ? new Date().toLocaleDateString('zh-TW').replace(/\//g, '.') : achievement.unlockedDate,
        currentCount: autumnVisited,
        targetCount: achievement.requirement
      };
    }

    if (achievement.category === '神社' && achievement.type === 'count') {
      const progress = Math.min(100, Math.round((shrineVisited / achievement.requirement) * 100));
      const earned = shrineVisited >= achievement.requirement;

      return {
        ...achievement,
        progress,
        earned,
        unlockedDate: earned && !achievement.earned ? new Date().toLocaleDateString('zh-TW').replace(/\//g, '.') : achievement.unlockedDate,
        currentCount: shrineVisited,
        targetCount: achievement.requirement
      };
    }

    if (achievement.category === '溫泉' && achievement.type === 'count') {
      const progress = Math.min(100, Math.round((hotspringVisited / achievement.requirement) * 100));
      const earned = hotspringVisited >= achievement.requirement;

      return {
        ...achievement,
        progress,
        earned,
        unlockedDate: earned && !achievement.earned ? new Date().toLocaleDateString('zh-TW').replace(/\//g, '.') : achievement.unlockedDate,
        currentCount: hotspringVisited,
        targetCount: achievement.requirement
      };
    }
    
    if (achievement.category === '世界遺產' && achievement.type === 'count') {
      const progress = Math.min(100, Math.round((heritageVisited / achievement.requirement) * 100));
      const earned = heritageVisited >= achievement.requirement;
      
      return {
        ...achievement,
        progress,
        earned,
        unlockedDate: earned && !achievement.earned ? new Date().toLocaleDateString('zh-TW').replace(/\//g, '.') : (earned ? achievement.unlockedDate : null),
        currentCount: heritageVisited,
        targetCount: achievement.requirement
      };
    }
    
    // Handle special heritage achievements
    if (achievement.category === '世界遺產' && achievement.type === 'special') {
      let progress, earned, currentCount, targetCount;
      
      if (achievement.requirement === '自然遺產全制霸') {
        const naturalHeritageTotal = themeData.heritage ? 
          themeData.heritage.filter(item => item.type === 'natural').length : 5;
        progress = Math.min(100, Math.round((naturalHeritageVisited / naturalHeritageTotal) * 100));
        earned = naturalHeritageVisited >= naturalHeritageTotal;
        currentCount = naturalHeritageVisited;
        targetCount = naturalHeritageTotal;
      } else if (achievement.requirement === '文化遺產全制霸') {
        const culturalHeritageTotal = themeData.heritage ? 
          themeData.heritage.filter(item => item.type === 'cultural').length : 21;
        progress = Math.min(100, Math.round((culturalHeritageVisited / culturalHeritageTotal) * 100));
        earned = culturalHeritageVisited >= culturalHeritageTotal;
        currentCount = culturalHeritageVisited;
        targetCount = culturalHeritageTotal;
      }
      
      return {
        ...achievement,
        progress,
        earned,
        unlockedDate: earned && !achievement.earned ? new Date().toLocaleDateString('zh-TW').replace(/\//g, '.') : (earned ? achievement.unlockedDate : null),
        currentCount,
        targetCount
      };
    }
    
    return achievement;
  });
}

// Calculate theme progress for display in dashboard
// Calculate theme progress with visited/total/percentage format
export function calculateThemeProgress(themeKey, prefecturesData = prefectures, allThemeData = {}) {
  if (themeKey === 'prefecture') {
    const visited = calculateVisitedCount(prefecturesData);
    const total = 47;
    return {
      visited,
      total,
      percentage: Math.round((visited / total) * 100)
    };
  }
  
  // For other themes, use the provided theme data
  const themeData = allThemeData[themeKey] || [];
  const visited = themeData.filter(item => item.visited).length;
  const total = themeData.length;
  
  return {
    visited,
    total,
    percentage: total > 0 ? Math.round((visited / total) * 100) : 0
  };
}

// Legacy function for backward compatibility
export function calculateOldThemeProgress(prefecturesData = prefectures, selectedTheme = 'prefecture', themeData = null) {
  if (selectedTheme === 'prefecture') {
    return calculateVisitedCount(prefecturesData);
  }
  
  // For other themes, calculate based on actual visited status in theme data
  if (themeData) {
    return themeData.filter(item => item.visited).length;
  }
  
  // Fallback: return 0 if no theme data provided
  return 0;
}