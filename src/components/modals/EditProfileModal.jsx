import { useState } from 'react';
import { X } from 'lucide-react';

const EditProfileModal = ({ userStatus, onClose, onSave }) => {
  const [status, setStatus] = useState(userStatus);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (status.trim()) {
      onSave(status.trim());
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4 modal-backdrop">
      <div className="bg-white rounded-lg w-full max-w-md animate-fade-in">
        <div className="flex items-center justify-between p-6 border-b">
          <h2 className="text-lg font-semibold">編輯個人資料</h2>
          <button
            onClick={onClose}
            className="p-1 hover:bg-gray-100 rounded-full transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
        
        <form onSubmit={handleSubmit} className="p-6">
          <div className="mb-6">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              個人狀態
            </label>
            <input
              type="text"
              value={status}
              onChange={(e) => setStatus(e.target.value)}
              placeholder="輸入您的個人狀態..."
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              autoFocus
              maxLength={50}
            />
            <p className="text-xs text-gray-500 mt-1">
              {status.length}/50 字元
            </p>
          </div>

          <div className="mb-4">
            <h3 className="text-sm font-medium text-gray-700 mb-2">狀態建議</h3>
            <div className="flex flex-wrap gap-2">
              {[
                '世界遺產探索中🏯',
                '櫻花季追櫻中🌸',
                '溫泉巡禮愛好者♨️',
                '神社參拜中⛩️',
                '美食獵人🍜',
                '日本制霸進行中🗾'
              ].map((suggestion, index) => (
                <button
                  key={index}
                  type="button"
                  onClick={() => setStatus(suggestion)}
                  className="px-3 py-1 bg-gray-100 hover:bg-gray-200 text-sm rounded-full transition-colors"
                >
                  {suggestion}
                </button>
              ))}
            </div>
          </div>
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
            disabled={!status.trim()}
            className="flex-1 px-4 py-2 bg-blue-600 hover:bg-blue-700 disabled:bg-gray-300 disabled:cursor-not-allowed text-white rounded-lg font-medium transition-colors"
          >
            保存
          </button>
        </div>
      </div>
    </div>
  );
};

export default EditProfileModal;