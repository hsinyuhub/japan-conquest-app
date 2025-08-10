import { useState } from 'react';
import { X, Plus, Trash2 } from 'lucide-react';
import { calculateDaysDifference } from '../../utils/calculations';

const TravelRecordModal = ({ record, onClose, onSave }) => {
  const [locations, setLocations] = useState(record?.locations || ['']);
  const [startDate, setStartDate] = useState(record?.startDate || '');
  const [endDate, setEndDate] = useState(record?.endDate || '');

  const handleLocationChange = (index, value) => {
    const newLocations = [...locations];
    newLocations[index] = value;
    setLocations(newLocations);
  };

  const addLocation = () => {
    setLocations([...locations, '']);
  };

  const removeLocation = (index) => {
    if (locations.length > 1) {
      setLocations(locations.filter((_, i) => i !== index));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    const filteredLocations = locations.filter(loc => loc.trim() !== '');
    
    if (filteredLocations.length === 0) {
      alert('請至少輸入一個地點');
      return;
    }
    
    if (!startDate || !endDate) {
      alert('請輸入開始和結束日期');
      return;
    }
    
    if (new Date(startDate) > new Date(endDate)) {
      alert('開始日期不能晚於結束日期');
      return;
    }

    const days = calculateDaysDifference(startDate, endDate);
    
    onSave({
      locations: filteredLocations,
      startDate,
      endDate,
      days
    });
  };

  const getDaysDifference = () => {
    if (startDate && endDate) {
      return calculateDaysDifference(startDate, endDate);
    }
    return 0;
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4 modal-backdrop">
      <div className="bg-white rounded-lg w-full max-w-md animate-fade-in">
        <div className="flex items-center justify-between p-6 border-b">
          <h2 className="text-lg font-semibold">
            {record ? '編輯旅行記錄' : '新增旅行記錄'}
          </h2>
          <button
            onClick={onClose}
            className="p-1 hover:bg-gray-100 rounded-full transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
        
        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          {/* Locations */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              造訪地點
            </label>
            {locations.map((location, index) => (
              <div key={index} className="flex items-center space-x-2 mb-2">
                <input
                  type="text"
                  value={location}
                  onChange={(e) => handleLocationChange(index, e.target.value)}
                  placeholder="輸入都道府縣名稱"
                  className="flex-1 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  required={index === 0}
                />
                {locations.length > 1 && (
                  <button
                    type="button"
                    onClick={() => removeLocation(index)}
                    className="p-2 text-red-600 hover:bg-red-50 rounded-md transition-colors"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                )}
              </div>
            ))}
            <button
              type="button"
              onClick={addLocation}
              className="flex items-center space-x-2 text-blue-600 hover:text-blue-700 text-sm font-medium"
            >
              <Plus className="w-4 h-4" />
              <span>新增地點</span>
            </button>
          </div>

          {/* Date Range */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                開始日期
              </label>
              <input
                type="date"
                value={startDate}
                onChange={(e) => setStartDate(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                required
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                結束日期
              </label>
              <input
                type="date"
                value={endDate}
                onChange={(e) => setEndDate(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                required
              />
            </div>
          </div>

          {/* Days Calculation */}
          {startDate && endDate && (
            <div className="p-3 bg-blue-50 rounded-md">
              <p className="text-sm text-blue-700">
                總共 {getDaysDifference()} 天的旅程
              </p>
            </div>
          )}
        </form>
        
        <div className="flex space-x-3 p-6 border-t bg-gray-50 rounded-b-lg">
          <button
            onClick={onClose}
            className="flex-1 px-4 py-2 bg-gray-200 hover:bg-gray-300 text-gray-700 rounded-lg font-medium transition-colors"
          >
            取消
          </button>
          <button
            onClick={handleSubmit}
            className="flex-1 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-medium transition-colors"
          >
            {record ? '更新' : '新增'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default TravelRecordModal;