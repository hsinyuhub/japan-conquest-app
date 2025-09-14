import { useEffect } from 'react';
import { X, Map, Trophy, Star, User, BookOpen } from 'lucide-react';
import PropTypes from 'prop-types';

const UserGuideModal = ({ onClose }) => {
  // 阻止背景滾動
  useEffect(() => {
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    
    return () => {
      document.body.style.overflow = originalOverflow;
    };
  }, []);

  return (
    <div 
      className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4 modal-backdrop"
      onClick={(e) => {
        if (e.target === e.currentTarget) {
          onClose();
        }
      }}
      style={{ overscrollBehavior: 'contain' }}
    >
      <div 
        className="bg-white rounded-lg w-full max-w-2xl max-h-[90vh] overflow-hidden animate-fade-in"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between p-4 border-b">
          <div className="flex items-center space-x-2">
            <BookOpen className="w-5 h-5 text-japanese-600" />
            <h2 className="text-lg font-semibold text-neutral-900">使用指南</h2>
          </div>
          <button
            onClick={onClose}
            className="p-1 hover:bg-neutral-100 rounded-full transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
        
        <div className="p-6 overflow-y-auto custom-scrollbar" style={{ maxHeight: 'calc(90vh - 80px)' }}>
          
          {/* 快速開始 */}
          <div className="mb-8">
            <div className="flex items-center space-x-2 mb-4">
              <Star className="w-5 h-5 text-japanese-600" />
              <h3 className="text-lg font-bold text-neutral-900">快速開始</h3>
            </div>
            <ul className="space-y-2 text-sm text-neutral-700">
              <li className="flex items-start space-x-2">
                <span className="text-japanese-600 font-bold mt-0.5">•</span>
                <span>歡迎來到日本制霸 App！這是一款幫助你記錄和追蹤日本旅行經歷的應用程式</span>
              </li>
              <li className="flex items-start space-x-2">
                <span className="text-japanese-600 font-bold mt-0.5">•</span>
                <span>你可以記錄造訪過的都道府縣、景點，並解鎖各種成就</span>
              </li>
              <li className="flex items-start space-x-2">
                <span className="text-japanese-600 font-bold mt-0.5">•</span>
                <span>應用包含兩個主要頁面：制霸地圖 和 個人檔案</span>
              </li>
            </ul>
          </div>

          {/* 制霸地圖功能 */}
          <div className="mb-8">
            <div className="flex items-center space-x-2 mb-4">
              <Map className="w-5 h-5 text-japanese-600" />
              <h3 className="text-lg font-bold text-neutral-900">制霸地圖功能</h3>
            </div>
            <ul className="space-y-2 text-sm text-neutral-700">
              <li className="flex items-start space-x-2">
                <span className="text-japanese-600 font-bold mt-0.5">•</span>
                <span><strong>制霸進度：</strong>查看你的總積分和各主題制霸進度</span>
              </li>
              <li className="flex items-start space-x-2">
                <span className="text-japanese-600 font-bold mt-0.5">•</span>
                <span><strong>主題選擇：</strong>切換不同主題（都道府縣、櫻花、紅葉、神社、溫泉、世界遺產）</span>
              </li>
              <li className="flex items-start space-x-2">
                <span className="text-japanese-600 font-bold mt-0.5">•</span>
                <span><strong>地區篩選：</strong>選擇特定地區來查看該區域的景點</span>
              </li>
              <li className="flex items-start space-x-2">
                <span className="text-japanese-600 font-bold mt-0.5">•</span>
                <span><strong>造訪等級：</strong>了解不同造訪等級的分數規則</span>
              </li>
              <li className="flex items-start space-x-2">
                <span className="text-japanese-600 font-bold mt-0.5">•</span>
                <span><strong>景點記錄：</strong>點擊都道府縣可設定造訪等級，點擊主題景點可標記為已造訪</span>
              </li>
            </ul>
          </div>


          {/* 個人檔案功能 */}
          <div className="mb-8">
            <div className="flex items-center space-x-2 mb-4">
              <User className="w-5 h-5 text-japanese-600" />
              <h3 className="text-lg font-bold text-neutral-900">個人檔案功能</h3>
            </div>
            <ul className="space-y-2 text-sm text-neutral-700">
              <li className="flex items-start space-x-2">
                <span className="text-japanese-600 font-bold mt-0.5">•</span>
                <span><strong>用戶資訊：</strong>檢視你的大頭貼、等級、進度條和個人狀態</span>
              </li>
              <li className="flex items-start space-x-2">
                <span className="text-japanese-600 font-bold mt-0.5">•</span>
                <span><strong>統計資料：</strong>查看旅人等級、總積分、都道府縣制霸數和已獲得成就數</span>
              </li>
              <li className="flex items-start space-x-2">
                <span className="text-japanese-600 font-bold mt-0.5">•</span>
                <span><strong>成就系統：</strong>點擊成就類別可查看詳細進度和解鎖條件</span>
              </li>
              <li className="flex items-start space-x-2">
                <span className="text-japanese-600 font-bold mt-0.5">•</span>
                <span><strong>個人設定：</strong>編輯個人資料、分享成就、查看使用指南等</span>
              </li>
            </ul>
          </div>

          {/* 成就系統 */}
          <div className="mb-8">
            <div className="flex items-center space-x-2 mb-4">
              <Trophy className="w-5 h-5 text-japanese-600" />
              <h3 className="text-lg font-bold text-neutral-900">成就系統</h3>
            </div>
            <ul className="space-y-2 text-sm text-neutral-700">
              <li className="flex items-start space-x-2">
                <span className="text-japanese-600 font-bold mt-0.5">•</span>
                <span><strong>成就類別：</strong>共有6個類別（都道府縣、櫻花、紅葉、神社、溫泉、世界遺產）</span>
              </li>
              <li className="flex items-start space-x-2">
                <span className="text-japanese-600 font-bold mt-0.5">•</span>
                <span><strong>總計58個成就：</strong>都道府縣、櫻花、紅葉、神社、溫泉各10個成就，世界遺產8個成就</span>
              </li>
              <li className="flex items-start space-x-2">
                <span className="text-japanese-600 font-bold mt-0.5">•</span>
                <span><strong>自動解鎖：</strong>當你達到成就條件時，系統會自動解鎖對應成就</span>
              </li>
              <li className="flex items-start space-x-2">
                <span className="text-japanese-600 font-bold mt-0.5">•</span>
                <span><strong>進度追蹤：</strong>可隨時查看每個成就的完成進度</span>
              </li>
            </ul>
          </div>

          {/* 等級系統 */}
          <div className="mb-8">
            <div className="flex items-center space-x-2 mb-4">
              <Star className="w-5 h-5 text-japanese-600" />
              <h3 className="text-lg font-bold text-neutral-900">等級系統</h3>
            </div>
            <ul className="space-y-2 text-sm text-neutral-700">
              <li className="flex items-start space-x-2">
                <span className="text-japanese-600 font-bold mt-0.5">•</span>
                <span><strong>6個等級階段：</strong></span>
              </li>
              <li className="flex items-start space-x-2 ml-4">
                <span className="text-japanese-600 font-bold mt-0.5">-</span>
                <span><strong>Lv.1 初心者：</strong>0-50分</span>
              </li>
              <li className="flex items-start space-x-2 ml-4">
                <span className="text-japanese-600 font-bold mt-0.5">-</span>
                <span><strong>Lv.2 冒險者：</strong>51-150分</span>
              </li>
              <li className="flex items-start space-x-2 ml-4">
                <span className="text-japanese-600 font-bold mt-0.5">-</span>
                <span><strong>Lv.3 經驗者：</strong>151-300分</span>
              </li>
              <li className="flex items-start space-x-2 ml-4">
                <span className="text-japanese-600 font-bold mt-0.5">-</span>
                <span><strong>Lv.4 達人：</strong>301-600分</span>
              </li>
              <li className="flex items-start space-x-2 ml-4">
                <span className="text-japanese-600 font-bold mt-0.5">-</span>
                <span><strong>Lv.5 賢者：</strong>601-1000分</span>
              </li>
              <li className="flex items-start space-x-2 ml-4">
                <span className="text-japanese-600 font-bold mt-0.5">-</span>
                <span><strong>Lv.6 制霸之神：</strong>1001分以上</span>
              </li>
              <li className="flex items-start space-x-2">
                <span className="text-japanese-600 font-bold mt-0.5">•</span>
                <span><strong>積分累積：</strong>透過造訪都道府縣和景點來累積積分提升等級</span>
              </li>
              <li className="flex items-start space-x-2">
                <span className="text-japanese-600 font-bold mt-0.5">•</span>
                <span><strong>分數規則：</strong>都道府縣造訪等級0-4分（未去過0分、路過1分、一日遊2分、住宿3分、長期居住4分），所有主題景點（櫻花、紅葉、神社、溫泉、世界遺產）每個2分</span>
              </li>
            </ul>
          </div>

          {/* 使用提示 */}
          <div className="mb-8">
            <div className="flex items-center space-x-2 mb-4">
              <BookOpen className="w-5 h-5 text-japanese-600" />
              <h3 className="text-lg font-bold text-neutral-900">使用提示</h3>
            </div>
            <ul className="space-y-2 text-sm text-neutral-700">
              <li className="flex items-start space-x-2">
                <span className="text-japanese-600 font-bold mt-0.5">•</span>
                <span><strong>資料儲存：</strong>所有資料儲存在瀏覽器本地，清除瀏覽器資料會遺失進度</span>
              </li>
              <li className="flex items-start space-x-2">
                <span className="text-japanese-600 font-bold mt-0.5">•</span>
                <span><strong>離線使用：</strong>應用支援完全離線使用，無需網路連接</span>
              </li>
              <li className="flex items-start space-x-2">
                <span className="text-japanese-600 font-bold mt-0.5">•</span>
                <span><strong>響應式設計：</strong>應用適用於電腦和手機，會自動調整最佳顯示效果</span>
              </li>
              <li className="flex items-start space-x-2">
                <span className="text-japanese-600 font-bold mt-0.5">•</span>
                <span><strong>定期備份：</strong>建議定期截圖或記錄你的進度以防資料遺失</span>
              </li>
            </ul>
          </div>

          {/* 結尾 */}
          <div className="bg-japanese-50 p-4 rounded-lg">
            <p className="text-sm text-neutral-700 text-center">
              🎌 <strong>祝你日本制霸之旅順利！</strong> 🎌
              <br />
              如有任何問題或建議，歡迎透過「提供意見回饋」功能聯繫我們。
            </p>
          </div>

        </div>
      </div>
    </div>
  );
};

UserGuideModal.propTypes = {
  onClose: PropTypes.func.isRequired,
};

export default UserGuideModal;