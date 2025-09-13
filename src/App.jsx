import { useState, useEffect } from 'react';
import { prefectures as initialPrefectures } from './data/prefectures';
import { achievements as initialAchievements } from './data/achievements';
import { worldHeritageData } from './data/worldHeritage';
import sakuraSpots from './data/sakuraSpots';
import autumnSpots from './data/autumnSpots';
import shrineSpots from './data/shrineSpots';
import hotspringSpots from './data/hotspringSpots';
import useLocalStorage from './hooks/useLocalStorage';
import { updateAchievementProgress, calculateVisitedCount } from './utils/calculations';

// Components
import Navigation from './components/layout/Navigation';
import ConquestMap from './pages/ConquestMap';
import Profile from './pages/Profile';

// Modals
import LevelModal from './components/modals/LevelModal';
import AchievementModal from './components/modals/AchievementModal';
import EditProfileModal from './components/modals/EditProfileModal';
import UserGuideModal from './components/modals/UserGuideModal';
import ResetDataModal from './components/modals/ResetDataModal';

function App() {
  // State management with localStorage
  const [currentPage, setCurrentPage] = useState('map');
  const [prefectures, setPrefectures] = useLocalStorage('prefectures', initialPrefectures);
  const [achievements, setAchievements] = useLocalStorage('achievements', initialAchievements);
  const [userStatus, setUserStatus] = useLocalStorage('userStatus', '世界遺產探索中🏯');
  const [userName, setUserName] = useLocalStorage('userName', 'Alice Li');
  const [userAvatar, setUserAvatar] = useLocalStorage('userAvatar', 'default');
  
  // Theme spots state management
  const [worldHeritage, setWorldHeritage] = useLocalStorage('worldHeritage', worldHeritageData);
  const [sakuraData, setSakuraData] = useLocalStorage('sakuraData', sakuraSpots);
  const [autumnData, setAutumnData] = useLocalStorage('autumnData', autumnSpots);
  const [shrineData, setShrineData] = useLocalStorage('shrineData', shrineSpots);
  const [hotspringData, setHotspringData] = useLocalStorage('hotspringData', hotspringSpots);

  // UI State
  const [selectedPrefecture, setSelectedPrefecture] = useState(null);
  const [selectedRegion, setSelectedRegion] = useState('all');
  const [selectedTheme, setSelectedTheme] = useState('prefecture');
  const [selectedAchievementCategory, setSelectedAchievementCategory] = useState(null);

  // Modal states
  const [showLevelModal, setShowLevelModal] = useState(false);
  const [showAchievementDetail, setShowAchievementDetail] = useState(false);
  const [showEditProfileModal, setShowEditProfileModal] = useState(false);
  const [showUserGuideModal, setShowUserGuideModal] = useState(false);
  const [showResetDataModal, setShowResetDataModal] = useState(false);

  // Force update achievements structure (temporary)
  useEffect(() => {
    // Check if we need to update achievement structure
    const worldHeritageCount = achievements.filter(a => a.category === '世界遺產').length;
    if (worldHeritageCount !== 8) {
      console.log('Updating achievement structure...');
      setAchievements(initialAchievements);
    }
  }, []);

  // Update achievements when prefectures or theme data changes
  useEffect(() => {
    const themeDataForAchievements = {
      sakura: sakuraData,
      autumn: autumnData,
      shrine: shrineData,
      hotspring: hotspringData,
      heritage: worldHeritage
    };
    const updatedAchievements = updateAchievementProgress(achievements, prefectures, themeDataForAchievements);
    if (JSON.stringify(updatedAchievements) !== JSON.stringify(achievements)) {
      setAchievements(updatedAchievements);
    }
  }, [prefectures, achievements, sakuraData, autumnData, shrineData, hotspringData, worldHeritage, setAchievements]);

  // Prefecture management functions
  const updatePrefectureLevel = (prefectureName, level) => {
    const newPrefectures = { ...prefectures };
    
    Object.keys(newPrefectures).forEach(regionKey => {
      const prefecture = newPrefectures[regionKey].find(p => p.name === prefectureName);
      if (prefecture) {
        prefecture.visited = level !== null;
        prefecture.level = level;
      }
    });
    
    setPrefectures(newPrefectures);
    setShowLevelModal(false);
    setSelectedPrefecture(null);
  };

  const openLevelModal = (prefectureName) => {
    setSelectedPrefecture(prefectureName);
    setShowLevelModal(true);
  };

  // Theme spot management functions
  const updateThemeSpot = (themeType, spotId, visited) => {
    switch (themeType) {
      case 'heritage':
        setWorldHeritage(prev => prev.map(site => 
          site.id === spotId ? { ...site, visited } : site
        ));
        break;
      case 'sakura':
        setSakuraData(prev => prev.map(spot => 
          spot.id === spotId ? { ...spot, visited } : spot
        ));
        break;
      case 'autumn':
        setAutumnData(prev => prev.map(spot => 
          spot.id === spotId ? { ...spot, visited } : spot
        ));
        break;
      case 'shrine':
        setShrineData(prev => prev.map(spot => 
          spot.id === spotId ? { ...spot, visited } : spot
        ));
        break;
      case 'hotspring':
        setHotspringData(prev => prev.map(spot => 
          spot.id === spotId ? { ...spot, visited } : spot
        ));
        break;
      default:
        break;
    }
  };



  // Profile management
  const updateUserProfile = (newProfile) => {
    if (newProfile.name !== undefined) setUserName(newProfile.name);
    if (newProfile.status !== undefined) setUserStatus(newProfile.status);
    if (newProfile.avatar !== undefined) setUserAvatar(newProfile.avatar);
    setShowEditProfileModal(false);
  };

  const openEditProfileModal = () => {
    setShowEditProfileModal(true);
  };

  // Achievement management
  const handleShowAchievementDetail = (category) => {
    setSelectedAchievementCategory(category);
    setShowAchievementDetail(true);
  };

  // Share functionality
  const shareProfile = async () => {
    const shareText = `我在日本制霸 App 中已經造訪了 ${calculateVisitedCount(prefectures)} 個都道府縣！快來一起挑戰吧！`;
    
    if (navigator.share) {
      try {
        await navigator.share({
          title: '日本制霸進度分享',
          text: shareText,
          url: window.location.href
        });
      } catch (error) {
        console.log('分享取消或失敗');
      }
    } else {
      try {
        await navigator.clipboard.writeText(shareText);
        alert('已複製分享內容到剪貼簿！');
      } catch (error) {
        alert(shareText);
      }
    }
  };

  const giveFeedback = () => {
    window.location.href = 'mailto:feedback@japanconquest.app?subject=日本制霸App意見回饋';
  };

  const openUserGuideModal = () => {
    setShowUserGuideModal(true);
  };

  // Reset data functionality
  const openResetDataModal = () => {
    setShowResetDataModal(true);
  };

  const resetAllData = () => {
    console.log('開始重置所有資料...');
    
    // Clear all localStorage data
    localStorage.removeItem('prefectures');
    localStorage.removeItem('achievements');
    localStorage.removeItem('userStatus');
    localStorage.removeItem('userName');
    localStorage.removeItem('userAvatar');
    localStorage.removeItem('worldHeritage');
    localStorage.removeItem('sakuraData');
    localStorage.removeItem('autumnData');
    localStorage.removeItem('shrineData');
    localStorage.removeItem('hotspringData');
    
    console.log('localStorage 已清除');
    
    // Create completely fresh data with all unvisited
    const freshPrefectures = {};
    Object.keys(initialPrefectures).forEach(regionKey => {
      freshPrefectures[regionKey] = initialPrefectures[regionKey].map(prefecture => ({
        ...prefecture,
        visited: false,
        level: null
      }));
    });

    const freshWorldHeritage = worldHeritageData.map(site => ({
      ...site,
      visited: false
    }));

    const freshSakuraData = sakuraSpots.map(spot => ({
      ...spot,
      visited: false
    }));

    const freshAutumnData = autumnSpots.map(spot => ({
      ...spot,
      visited: false
    }));

    const freshShrineData = shrineSpots.map(spot => ({
      ...spot,
      visited: false
    }));

    const freshHotspringData = hotspringSpots.map(spot => ({
      ...spot,
      visited: false
    }));
    
    // Reset achievements to fresh state (all unearned)
    const freshAchievements = initialAchievements.map(achievement => ({
      ...achievement,
      earned: false,
      progress: 0,
      unlockedDate: null,
      currentCount: 0,
      targetCount: achievement.requirement || 0
    }));
    
    // Reset all data to completely fresh state
    console.log('設置新的狀態值...');
    setPrefectures(freshPrefectures);
    setAchievements(freshAchievements);
    setUserStatus('');
    setUserName('');
    setUserAvatar('default');
    console.log('個人資料已重置為空值');
    setWorldHeritage(freshWorldHeritage);
    setSakuraData(freshSakuraData);
    setAutumnData(freshAutumnData);
    setShrineData(freshShrineData);
    setHotspringData(freshHotspringData);
    
    // Close modal
    setShowResetDataModal(false);
    
    // Optional: Show confirmation message
    alert('所有資料已成功重置！應用程式已回復為全新狀態。');
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navigation 
        currentPage={currentPage} 
        setCurrentPage={setCurrentPage}
      />
      
      <main className="pb-16 md:pb-0">
        
        {currentPage === 'map' && (
          <ConquestMap 
            prefectures={prefectures}
            selectedRegion={selectedRegion}
            setSelectedRegion={setSelectedRegion}
            selectedTheme={selectedTheme}
            setSelectedTheme={setSelectedTheme}
            openLevelModal={openLevelModal}
            onUpdateThemeSpot={updateThemeSpot}
            worldHeritage={worldHeritage}
            sakuraData={sakuraData}
            autumnData={autumnData}
            shrineData={shrineData}
            hotspringData={hotspringData}
          />
        )}
        
        {currentPage === 'profile' && (
          <Profile 
            prefectures={prefectures}
            achievements={achievements}
            userStatus={userStatus}
            userName={userName}
            userAvatar={userAvatar}
            openEditProfileModal={openEditProfileModal}
            showAchievementDetail={handleShowAchievementDetail}
            shareProfile={shareProfile}
            giveFeedback={giveFeedback}
            openUserGuideModal={openUserGuideModal}
            openResetDataModal={openResetDataModal}
            worldHeritage={worldHeritage}
            sakuraData={sakuraData}
            autumnData={autumnData}
            shrineData={shrineData}
            hotspringData={hotspringData}
          />
        )}
      </main>

      {/* Modals */}

      {showLevelModal && selectedPrefecture && (
        <LevelModal 
          prefectureName={selectedPrefecture}
          currentLevel={(() => {
            for (const region of Object.values(prefectures)) {
              const prefecture = region.find(p => p.name === selectedPrefecture);
              if (prefecture) return prefecture.level;
            }
            return null;
          })()}
          onClose={() => {
            setShowLevelModal(false);
            setSelectedPrefecture(null);
          }}
          onSave={updatePrefectureLevel}
        />
      )}

      {showAchievementDetail && selectedAchievementCategory && (
        <AchievementModal 
          category={selectedAchievementCategory}
          achievements={achievements}
          prefectures={prefectures}
          worldHeritage={worldHeritage}
          sakuraData={sakuraData}
          autumnData={autumnData}
          shrineData={shrineData}
          hotspringData={hotspringData}
          onClose={() => {
            setShowAchievementDetail(false);
            setSelectedAchievementCategory(null);
          }}
        />
      )}


      {showEditProfileModal && (
        <EditProfileModal 
          userName={userName}
          userStatus={userStatus}
          userAvatar={userAvatar}
          onClose={() => setShowEditProfileModal(false)}
          onSave={updateUserProfile}
        />
      )}


      {showUserGuideModal && (
        <UserGuideModal 
          onClose={() => setShowUserGuideModal(false)}
        />
      )}

      {showResetDataModal && (
        <ResetDataModal 
          onClose={() => setShowResetDataModal(false)}
          onConfirm={resetAllData}
        />
      )}
    </div>
  );
}

export default App;