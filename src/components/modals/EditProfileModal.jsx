import React, { useState, useEffect } from 'react';
import { X, User, MessageSquare, Smile } from 'lucide-react';

// 預設大頭照選項 - 使用動物 emoji
const avatarOptions = [
    { emoji: '👤', name: 'default' },
    { emoji: '🐶', name: 'dog' },
    { emoji: '🐱', name: 'cat' },
    { emoji: '🐰', name: 'rabbit' },
    { emoji: '🐻', name: 'bear' },
    { emoji: '🐼', name: 'panda' },
    { emoji: '🐸', name: 'frog' },
    { emoji: '🐵', name: 'monkey' },
    { emoji: '🐺', name: 'wolf' },
    { emoji: '🦊', name: 'fox' },
    { emoji: '🐯', name: 'tiger' },
    { emoji: '🦁', name: 'lion' },
    { emoji: '🐮', name: 'cow' },
    { emoji: '🐷', name: 'pig' },
    { emoji: '🐨', name: 'koala' },
    { emoji: '🐹', name: 'hamster' },
    { emoji: '🐭', name: 'mouse' },
    { emoji: '🦝', name: 'raccoon' },
    { emoji: '🐧', name: 'penguin' },
    { emoji: '🦌', name: 'deer' },
    { emoji: '🐔', name: 'chicken' }
  ];

const EditProfileModal = ({ userName, userStatus, userAvatar, onClose, onSave }) => {
  const [name, setName] = useState(userName);
  const [status, setStatus] = useState(userStatus);
  const [avatar, setAvatar] = useState(userAvatar);

  // 阻止背景滾動
  useEffect(() => {
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, []);

  // 根據名稱獲取動物 emoji
  const getAvatarEmoji = (avatarName) => {
    const option = avatarOptions.find(opt => opt.name === avatarName);
    return option ? option.emoji : '👤';
  };


  const handleSubmit = (e) => {
    e.preventDefault();
    onSave({
      name: name.trim(),
      status: status.trim(),
      avatar: avatar
    });
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4 modal-backdrop">
      <div className="bg-white rounded-lg w-full max-w-md max-h-[90vh] overflow-y-auto animate-fade-in">
        <div className="flex items-center justify-between p-6 border-b sticky top-0 bg-white rounded-t-lg">
          <h2 className="text-lg font-semibold">編輯個人資料</h2>
          <button
            onClick={onClose}
            className="p-1 hover:bg-gray-100 rounded-full transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
        
        <form onSubmit={handleSubmit} className="p-6 space-y-6">
          {/* 使用者名稱 */}
          <div>
            <label className="flex items-center text-sm font-medium text-gray-700 mb-2">
              <User className="w-4 h-4 mr-2" />
              使用者名稱
            </label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="輸入你的名稱..."
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              maxLength={20}
            />
            <p className="text-xs text-gray-500 mt-1">
              {name.length}/20 字元
            </p>
          </div>

          {/* 個人狀態 */}
          <div>
            <label className="flex items-center text-sm font-medium text-gray-700 mb-2">
              <MessageSquare className="w-4 h-4 mr-2" />
              個人狀態
            </label>
            <input
              type="text"
              value={status}
              onChange={(e) => setStatus(e.target.value)}
              placeholder="輸入你的狀態資訊..."
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              maxLength={30}
            />
            <p className="text-xs text-gray-500 mt-1">
              {status.length}/30 字元
            </p>
          </div>

          {/* 大頭照選擇 */}
          <div>
            <label className="flex items-center text-sm font-medium text-gray-700 mb-2">
              <Smile className="w-4 h-4 mr-2" />
              大頭照
            </label>
            

            {/* 大頭照選項 */}
            <div className="grid grid-cols-6 gap-2">
              {avatarOptions.map((option, index) => {
                const isSelected = avatar === option.name;
                return (
                  <button
                    key={index}
                    type="button"
                    onClick={() => setAvatar(option.name)}
                    className={`w-10 h-10 rounded-full flex items-center justify-center transition-all text-lg ${
                      isSelected
                        ? 'bg-japanese-200'
                        : 'bg-gray-100 hover:bg-gray-200 hover:scale-105'
                    }`}
                  >
                    {option.emoji}
                  </button>
                );
              })}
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
            className="flex-1 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-medium transition-colors"
          >
            保存
          </button>
        </div>
      </div>
    </div>
  );
};

export default EditProfileModal;