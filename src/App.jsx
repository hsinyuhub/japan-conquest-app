import { useState, useEffect } from 'react';
import { prefectures as initialPrefectures } from './data/prefectures';
import { achievements as initialAchievements } from './data/achievements';
import useLocalStorage from './hooks/useLocalStorage';
import { updateAchievementProgress, calculateVisitedCount } from './utils/calculations';

// Components
import Navigation from './components/layout/Navigation';
import Dashboard from './pages/Dashboard';
import TravelRecords from './pages/TravelRecords';
import ConquestMap from './pages/ConquestMap';
import Profile from './pages/Profile';

// Modals
import NewTripModal from './components/modals/NewTripModal';
import NewDayModal from './components/modals/NewDayModal';
import NewActivityModal from './components/modals/NewActivityModal';
import LevelModal from './components/modals/LevelModal';
import AchievementModal from './components/modals/AchievementModal';
import TravelRecordModal from './components/modals/TravelRecordModal';

function App() {
  // State management with localStorage
  const [currentPage, setCurrentPage] = useState('dashboard');
  const [prefectures, setPrefectures] = useLocalStorage('prefectures', initialPrefectures);
  const [achievements, setAchievements] = useLocalStorage('achievements', initialAchievements);
  const [trips, setTrips] = useLocalStorage('travelTrips', []);
  const [travelRecords, setTravelRecords] = useLocalStorage('travelRecords', []);
  const [userStatus, setUserStatus] = useLocalStorage('userStatus', '人孔蓋收集中🔥');

  // UI State
  const [activeTrip, setActiveTrip] = useState(null);
  const [selectedDay, setSelectedDay] = useState(null);
  const [selectedPrefecture, setSelectedPrefecture] = useState(null);
  const [selectedRegion, setSelectedRegion] = useState('all');
  const [selectedTheme, setSelectedTheme] = useState('prefecture');
  const [achievementFilter, setAchievementFilter] = useState('all');
  const [selectedAchievementCategory, setSelectedAchievementCategory] = useState(null);
  const [editingRecordIndex, setEditingRecordIndex] = useState(null);
  const [isEditingStatus, setIsEditingStatus] = useState(false);

  // Modal states
  const [showNewTripModal, setShowNewTripModal] = useState(false);
  const [showNewDayModal, setShowNewDayModal] = useState(false);
  const [showNewActivityModal, setShowNewActivityModal] = useState(false);
  const [showLevelModal, setShowLevelModal] = useState(false);
  const [showAchievementDetail, setShowAchievementDetail] = useState(false);
  const [showNewRecordModal, setShowNewRecordModal] = useState(false);

  // Update achievements when prefectures data changes
  useEffect(() => {
    const updatedAchievements = updateAchievementProgress(achievements, prefectures);
    if (JSON.stringify(updatedAchievements) !== JSON.stringify(achievements)) {
      setAchievements(updatedAchievements);
    }
  }, [prefectures, achievements, setAchievements]);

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

  // Trip management functions
  const createTrip = (tripName) => {
    const newTrip = {
      id: Date.now().toString(),
      name: tripName,
      days: [],
      createdAt: new Date().toISOString()
    };
    setTrips([...trips, newTrip]);
    setActiveTrip(newTrip.id);
    setShowNewTripModal(false);
  };

  const deleteTrip = (tripId) => {
    setTrips(trips.filter(trip => trip.id !== tripId));
    if (activeTrip === tripId) {
      setActiveTrip(null);
    }
  };

  const addDay = (dayTitle) => {
    if (!activeTrip) return;
    
    const newTrips = trips.map(trip => {
      if (trip.id === activeTrip) {
        const newDay = {
          id: Date.now().toString(),
          title: dayTitle,
          activities: []
        };
        return { ...trip, days: [...trip.days, newDay] };
      }
      return trip;
    });
    
    setTrips(newTrips);
    setShowNewDayModal(false);
  };

  const addActivity = (name, time, notes) => {
    if (!activeTrip || selectedDay === null) return;
    
    const newTrips = trips.map(trip => {
      if (trip.id === activeTrip) {
        const newDays = trip.days.map((day, index) => {
          if (index === selectedDay) {
            const newActivity = {
              id: Date.now().toString(),
              name,
              time,
              notes
            };
            return { ...day, activities: [...day.activities, newActivity] };
          }
          return day;
        });
        return { ...trip, days: newDays };
      }
      return trip;
    });
    
    setTrips(newTrips);
    setShowNewActivityModal(false);
  };

  // Travel records management
  const saveRecord = (recordData) => {
    if (editingRecordIndex !== null) {
      const newRecords = [...travelRecords];
      newRecords[editingRecordIndex] = {
        ...recordData,
        createdAt: travelRecords[editingRecordIndex].createdAt
      };
      setTravelRecords(newRecords);
    } else {
      const newRecord = {
        ...recordData,
        createdAt: new Date().toISOString()
      };
      setTravelRecords([...travelRecords, newRecord]);
    }
    setShowNewRecordModal(false);
    setEditingRecordIndex(null);
  };

  const editRecord = (index) => {
    setEditingRecordIndex(index);
    setShowNewRecordModal(true);
  };

  const deleteRecord = (index) => {
    setTravelRecords(travelRecords.filter((_, i) => i !== index));
  };

  // Status management
  const toggleEditStatus = () => {
    setIsEditingStatus(!isEditingStatus);
  };

  const updateUserStatus = (newStatus) => {
    setUserStatus(newStatus);
    setIsEditingStatus(false);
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

  return (
    <div className="min-h-screen bg-gray-50">
      <Navigation 
        currentPage={currentPage} 
        setCurrentPage={setCurrentPage} 
      />
      
      <main className="pb-16 md:pb-0">
        {currentPage === 'dashboard' && (
          <Dashboard 
            trips={trips}
            prefectures={prefectures}
            achievements={achievements}
            userStatus={userStatus}
            setShowNewTripModal={setShowNewTripModal}
            setCurrentPage={setCurrentPage}
          />
        )}
        
        {currentPage === 'trips' && (
          <TravelRecords 
            travelRecords={travelRecords}
            editRecord={editRecord}
            deleteRecord={deleteRecord}
            setShowNewRecordModal={setShowNewRecordModal}
          />
        )}
        
        {currentPage === 'conquest' && (
          <ConquestMap 
            prefectures={prefectures}
            selectedRegion={selectedRegion}
            setSelectedRegion={setSelectedRegion}
            selectedTheme={selectedTheme}
            setSelectedTheme={setSelectedTheme}
            openLevelModal={openLevelModal}
          />
        )}
        
        {currentPage === 'profile' && (
          <Profile 
            prefectures={prefectures}
            achievements={achievements}
            userStatus={userStatus}
            isEditingStatus={isEditingStatus}
            achievementFilter={achievementFilter}
            setAchievementFilter={setAchievementFilter}
            toggleEditStatus={toggleEditStatus}
            updateUserStatus={updateUserStatus}
            showAchievementDetail={handleShowAchievementDetail}
            shareProfile={shareProfile}
            giveFeedback={giveFeedback}
          />
        )}
      </main>

      {/* Modals */}
      {showNewTripModal && (
        <NewTripModal 
          onClose={() => setShowNewTripModal(false)}
          onSave={createTrip}
        />
      )}

      {showNewDayModal && (
        <NewDayModal 
          onClose={() => setShowNewDayModal(false)}
          onSave={addDay}
        />
      )}

      {showNewActivityModal && (
        <NewActivityModal 
          onClose={() => setShowNewActivityModal(false)}
          onSave={addActivity}
        />
      )}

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
          onClose={() => {
            setShowAchievementDetail(false);
            setSelectedAchievementCategory(null);
          }}
        />
      )}

      {showNewRecordModal && (
        <TravelRecordModal 
          record={editingRecordIndex !== null ? travelRecords[editingRecordIndex] : null}
          onClose={() => {
            setShowNewRecordModal(false);
            setEditingRecordIndex(null);
          }}
          onSave={saveRecord}
        />
      )}
    </div>
  );
}

export default App;