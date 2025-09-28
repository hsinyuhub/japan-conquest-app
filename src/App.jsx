import { useState, useEffect } from 'react';
import { prefectures as initialPrefectures } from './data/prefectures';
import { achievements as initialAchievements } from './data/achievements';
import { worldHeritageData } from './data/worldHeritage';
import sakuraSpots from './data/sakuraSpots';
import autumnSpots from './data/autumnSpots';
import shrineSpots from './data/shrineSpots';
import hotspringSpots from './data/hotspringSpots';
import useLocalStorage from './hooks/useLocalStorage';
import { updateAchievementProgress } from './utils/calculations';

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
  // Create fresh initial data for first-time users
  const createFreshPrefectures = () => {
    const fresh = {};
    Object.keys(initialPrefectures).forEach(regionKey => {
      fresh[regionKey] = initialPrefectures[regionKey].map(prefecture => ({
        ...prefecture,
        visited: false,
        level: null
      }));
    });
    return fresh;
  };

  const createFreshAchievements = () => {
    return initialAchievements.map(achievement => ({
      ...achievement,
      earned: false,
      progress: 0,
      unlockedDate: null,
      currentCount: 0,
      targetCount: achievement.requirement || 0
    }));
  };

  const createFreshThemeData = (originalData) => {
    return originalData.map(item => ({
      ...item,
      visited: false
    }));
  };

  // State management with localStorage
  const [currentPage, setCurrentPage] = useState('map');
  const [prefectures, setPrefectures] = useLocalStorage('prefectures', createFreshPrefectures());
  const [achievements, setAchievements] = useLocalStorage('achievements', createFreshAchievements());
  const [userStatus, setUserStatus] = useLocalStorage('userStatus', '');
  const [userName, setUserName] = useLocalStorage('userName', '');
  const [userAvatar, setUserAvatar] = useLocalStorage('userAvatar', 'default');
  
  // Theme spots state management
  const [worldHeritage, setWorldHeritage] = useLocalStorage('worldHeritage', createFreshThemeData(worldHeritageData));
  const [sakuraData, setSakuraData] = useLocalStorage('sakuraData', createFreshThemeData(sakuraSpots));
  const [autumnData, setAutumnData] = useLocalStorage('autumnData', createFreshThemeData(autumnSpots));
  const [shrineData, setShrineData] = useLocalStorage('shrineData', createFreshThemeData(shrineSpots));
  const [hotspringData, setHotspringData] = useLocalStorage('hotspringData', createFreshThemeData(hotspringSpots));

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

    // Force update shrine data to fix Yahiko Shrine region issue
    const yahikoInTohoku = shrineData.find(shrine =>
      shrine.name === '彌彦神社' && shrine.region === 'tohoku'
    );
    if (yahikoInTohoku) {
      console.log('Clearing localStorage shrine data to fix region issue...');
      localStorage.removeItem('shrineData');
      setShrineData(createFreshThemeData(shrineSpots));
    }

  // eslint-disable-next-line react-hooks/exhaustive-deps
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
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [prefectures, sakuraData, autumnData, shrineData, hotspringData, worldHeritage]);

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

  const openLevelModal = (prefectureName, theme = 'prefecture') => {
    setSelectedPrefecture(prefectureName);
    setSelectedTheme(theme);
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


  const giveFeedback = () => {
    window.open('https://docs.google.com/forms/d/e/1FAIpQLSc2jLzeMKW1kMtHrtqui6s3SmBtOo8IgD9Uj2dE47X5MOmHAA/viewform', '_blank');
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
          selectedTheme={selectedTheme}
          themeData={(() => {
            switch(selectedTheme) {
              case 'heritage': return worldHeritage;
              case 'sakura': return sakuraData;
              case 'autumn': return autumnData;
              case 'shrine': return shrineData;
              case 'hotspring': return hotspringData;
              default: return null;
            }
          })()}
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