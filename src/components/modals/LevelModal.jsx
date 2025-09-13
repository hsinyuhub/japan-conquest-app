import { X } from 'lucide-react';
import { useState } from 'react';
import { prefectureVisitLevels } from '../../data/prefectures';

const LevelModal = ({ prefectureName, currentLevel, onClose, onSave }) => {
  const [selectedLevel, setSelectedLevel] = useState(currentLevel);

  const handleSave = () => {
    onSave(prefectureName, selectedLevel);
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4 modal-backdrop">
      <div className="bg-white rounded-lg w-full max-w-md animate-fade-in">
        <div className="flex items-center justify-between p-6 border-b">
          <h2 className="text-lg font-semibold">設定造訪等級 - {prefectureName}</h2>
          <button
            onClick={onClose}
            className="p-1 hover:bg-gray-100 rounded-full transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
        
        <div className="p-6">
          <p className="text-gray-600 mb-4">請選擇您在{prefectureName}的造訪等級：</p>
          
          <div className="space-y-3">
            {Object.entries(prefectureVisitLevels).map(([levelKey, level]) => (
              <button
                key={levelKey}
                onClick={() => setSelectedLevel(levelKey === 'null' ? null : levelKey)}
                className={`w-full p-4 text-left rounded-lg border-2 transition-colors ${
                  selectedLevel === (levelKey === 'null' ? null : levelKey)
                    ? 'border-blue-500 bg-blue-50'
                    : 'border-gray-200 hover:border-gray-300 hover:bg-gray-50'
                }`}
              >
                <div className="flex items-center space-x-3">
                  <div className={`w-4 h-4 rounded ${level.color}`}></div>
                  <div className="flex-1">
                    <div className="font-medium">{level.name}</div>
                    <div className="text-sm text-gray-600">{level.points} 分</div>
                  </div>
                  {selectedLevel === (levelKey === 'null' ? null : levelKey) && (
                    <div className="text-blue-600">✓</div>
                  )}
                </div>
              </button>
            ))}
          </div>
        </div>
        
        <div className="p-6 border-t bg-gray-50 rounded-b-lg flex space-x-3">
          <button
            onClick={onClose}
            className="flex-1 px-4 py-2 bg-gray-200 hover:bg-gray-300 text-gray-700 rounded-lg font-medium transition-colors"
          >
            取消
          </button>
          <button
            onClick={handleSave}
            className="flex-1 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-medium transition-colors"
          >
            確定
          </button>
        </div>
      </div>
    </div>
  );
};

export default LevelModal;