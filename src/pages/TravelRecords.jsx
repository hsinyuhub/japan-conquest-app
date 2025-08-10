import { Plus, MapPin, Calendar, Edit2, Trash2 } from 'lucide-react';
import { calculateDaysDifference, formatDate } from '../utils/calculations';

const TravelRecords = ({ 
  travelRecords, 
  editRecord, 
  deleteRecord, 
  setShowNewRecordModal 
}) => {
  const handleDelete = (index) => {
    if (window.confirm('確定要刪除這筆旅行記錄嗎？')) {
      deleteRecord(index);
    }
  };

  return (
    <div className="max-w-4xl mx-auto p-4 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">旅行記錄</h1>
          <p className="text-gray-600 mt-1">管理您的日本旅行經歷</p>
        </div>
        <button
          onClick={() => setShowNewRecordModal(true)}
          className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg flex items-center space-x-2 transition-colors"
        >
          <Plus className="w-4 h-4" />
          <span>新增記錄</span>
        </button>
      </div>

      {/* Travel Records List */}
      {travelRecords.length > 0 ? (
        <div className="space-y-4">
          {travelRecords.map((record, index) => (
            <div key={index} className="bg-white rounded-lg p-6 shadow-sm border">
              <div className="flex items-start justify-between mb-4">
                <div className="flex-1">
                  <div className="flex items-center space-x-2 mb-2">
                    <MapPin className="w-5 h-5 text-blue-600" />
                    <div className="flex flex-wrap gap-2">
                      {record.locations.map((location, locationIndex) => (
                        <span
                          key={locationIndex}
                          className="bg-blue-100 text-blue-800 px-2 py-1 rounded-full text-sm"
                        >
                          {location}
                        </span>
                      ))}
                    </div>
                  </div>
                  
                  <div className="flex items-center space-x-4 text-sm text-gray-600">
                    <div className="flex items-center space-x-1">
                      <Calendar className="w-4 h-4" />
                      <span>
                        {formatDate(record.startDate)} - {formatDate(record.endDate)}
                      </span>
                    </div>
                    <span>
                      {calculateDaysDifference(record.startDate, record.endDate)} 天
                    </span>
                  </div>
                </div>
                
                <div className="flex items-center space-x-2">
                  <button
                    onClick={() => editRecord(index)}
                    className="p-2 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                  >
                    <Edit2 className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => handleDelete(index)}
                    className="p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
              
              <div className="text-sm text-gray-500">
                記錄時間：{formatDate(record.createdAt)}
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="bg-white rounded-lg p-8 shadow-sm border text-center">
          <div className="text-6xl mb-4">📝</div>
          <h3 className="text-lg font-semibold mb-2">還沒有旅行記錄</h3>
          <p className="text-gray-600 mb-4">開始記錄您的日本旅行經歷吧！</p>
          <button
            onClick={() => setShowNewRecordModal(true)}
            className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg font-medium transition-colors"
          >
            新增第一筆記錄
          </button>
        </div>
      )}

      {/* Statistics */}
      {travelRecords.length > 0 && (
        <div className="bg-white rounded-lg p-6 shadow-sm border">
          <h2 className="text-lg font-semibold mb-4">統計資訊</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="text-center">
              <div className="text-2xl font-bold text-blue-600">{travelRecords.length}</div>
              <div className="text-sm text-gray-600">總旅行次數</div>
            </div>
            
            <div className="text-center">
              <div className="text-2xl font-bold text-green-600">
                {travelRecords.reduce((total, record) => 
                  total + calculateDaysDifference(record.startDate, record.endDate), 0
                )}
              </div>
              <div className="text-sm text-gray-600">總旅行天數</div>
            </div>
            
            <div className="text-center">
              <div className="text-2xl font-bold text-purple-600">
                {new Set(travelRecords.flatMap(record => record.locations)).size}
              </div>
              <div className="text-sm text-gray-600">造訪地點</div>
            </div>
            
            <div className="text-center">
              <div className="text-2xl font-bold text-orange-600">
                {travelRecords.length > 0 ? 
                  new Date().getFullYear() - new Date(travelRecords[0].createdAt).getFullYear() + 1 : 0
                }
              </div>
              <div className="text-sm text-gray-600">旅行年數</div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default TravelRecords;