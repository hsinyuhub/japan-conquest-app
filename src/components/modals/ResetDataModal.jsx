import React from 'react';
import { Trash2, AlertTriangle } from 'lucide-react';

const ResetDataModal = ({ onClose, onConfirm }) => {
  // 防止背景滾動
  React.useEffect(() => {
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, []);

  const handleBackdropClick = (e) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  return (
    <div 
      className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50"
      onClick={handleBackdropClick}
    >
      <div className="bg-white rounded-2xl p-6 max-w-md w-full mx-4 space-y-6">
        {/* 標題區域 */}
        <div className="text-center space-y-4">
          <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto">
            <AlertTriangle className="w-8 h-8 text-red-600" />
          </div>
          <div>
            <h2 className="text-xl font-bold text-gray-900 mb-2">重置所有資料</h2>
            <p className="text-sm text-gray-600 leading-relaxed">
              這個操作將會永久刪除你的所有制霸紀錄、個人資料和成就進度，並將應用程式重置為初始狀態。
            </p>
          </div>
        </div>

        {/* 警告內容 */}
        <div className="bg-red-50 border border-red-200 rounded-lg p-4 space-y-2">
          <div className="flex items-center gap-2 text-red-800">
            <Trash2 className="w-4 h-4" />
            <span className="font-medium text-sm">將會清除的資料：</span>
          </div>
          <ul className="text-sm text-red-700 space-y-1 ml-6">
            <li>• 所有都道府縣造訪紀錄</li>
            <li>• 櫻花、紅葉、神社、溫泉景點紀錄</li>
            <li>• 世界遺產造訪紀錄</li>
            <li>• 個人資料設定（姓名、狀態、大頭照）</li>
            <li>• 所有已解鎖的成就</li>
          </ul>
        </div>

        {/* 確認文字 */}
        <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-3">
          <p className="text-sm text-yellow-800 font-medium text-center">
            ⚠️ 此操作無法復原，請謹慎考慮
          </p>
        </div>

        {/* 按鈕區域 */}
        <div className="flex gap-3">
          <button
            onClick={onClose}
            className="flex-1 px-4 py-3 border border-gray-300 text-gray-700 rounded-lg font-medium hover:bg-gray-50 transition-colors"
          >
            取消
          </button>
          <button
            onClick={onConfirm}
            className="flex-1 px-4 py-3 bg-red-600 text-white rounded-lg font-medium hover:bg-red-700 transition-colors"
          >
            確定重置
          </button>
        </div>
      </div>
    </div>
  );
};

export default ResetDataModal;