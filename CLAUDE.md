# CLAUDE.md - 日本制霸 App 開發指南

此文件為 Claude AI 助理提供專案開發的核心資訊和規範。

## 🚀 常用的 Bash 指令

### 開發指令
```bash
# 安裝依賴
npm install

# 啟動開發服務器（預設 localhost:3000）
npm run dev

# 建置生產版本
npm run build

# 預覽建置結果
npm run preview

# 程式碼檢查
npm run lint

# 自動修復 lint 錯誤
npm run lint:fix
```

### Git 工作流程
```bash
# 建立新功能分支
git checkout -b feature/功能名稱

# 提交變更
git add .
git commit -m "type: 簡潔的提交訊息"

# 推送到遠端
git push -u origin feature/功能名稱
```

### 專案檢查
```bash
# 檢查專案結構
find src -type f -name "*.jsx" | sort

# 查看依賴
npm list --depth=0

# 檢查未使用的依賴
npx depcheck
```

## 📁 核心文件與函式

### 主要組件結構
```
src/
├── App.jsx                     # 主應用組件，狀態管理中心
├── main.jsx                    # React 應用進入點
├── components/
│   ├── layout/Navigation.jsx   # 主導航組件
│   └── modals/                 # 各種彈窗組件
├── pages/                      # 主要頁面組件
├── hooks/useLocalStorage.js    # localStorage 管理
├── data/                       # 靜態資料定義
└── utils/calculations.js       # 計算工具函數
```

### 核心函數說明

#### `src/utils/calculations.js`
- `calculateTotalPoints(prefectures)` - 計算總分數
- `calculateVisitedCount(prefectures)` - 計算已造訪都道府縣數量
- `calculateConquestRate(prefectures)` - 計算制霸百分比
- `calculateLevel(totalPoints)` - 根據分數計算等級
- `updateAchievementProgress(achievements, prefectures)` - 更新成就進度

#### `src/hooks/useLocalStorage.js`
- 提供 localStorage 的 React Hook 接口
- 自動處理 JSON 序列化/反序列化
- 錯誤處理機制

#### `src/data/`
- `prefectures.js` - 47個都道府縣資料，按地區分類
- `achievements.js` - 60個成就定義，包含6個類別

### 重要狀態管理
App.jsx 中的主要狀態：
- `prefectures` - 都道府縣造訪狀態
- `achievements` - 成就解鎖狀態  
- `trips` - 旅行計畫資料
- `travelRecords` - 旅行記錄
- `userStatus` - 用戶自定義狀態

## 🎨 程式碼風格指南

### React 組件規範
```jsx
// 1. 使用函數組件和 Hooks
const ComponentName = ({ prop1, prop2, onAction }) => {
  // 2. 狀態在頂部
  const [state, setState] = useState(initialValue);
  
  // 3. 副作用
  useEffect(() => {
    // effect logic
  }, [dependencies]);
  
  // 4. 事件處理函數
  const handleAction = () => {
    // handler logic
  };
  
  // 5. 條件渲染邏輯
  if (loading) return <LoadingSpinner />;
  
  // 6. JSX 返回
  return (
    <div className="container">
      {/* content */}
    </div>
  );
};
```

### CSS 類名規範
```jsx
// 使用 Tailwind CSS 實用類
<div className="flex items-center justify-between p-4 bg-white rounded-lg shadow-sm border">
  
// 響應式設計
<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">

// 狀態相關樣式
<button className={`px-4 py-2 rounded-lg transition-colors ${
  active ? 'bg-blue-600 text-white' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
}`}>
```

### 命名規範
- **組件**: PascalCase (`Dashboard`, `TravelRecords`)
- **函數**: camelCase (`calculateLevel`, `handleSubmit`)  
- **常數**: UPPER_SNAKE_CASE (`VISIT_LEVELS`, `ACHIEVEMENT_TYPES`)
- **檔案**: PascalCase for components, camelCase for utilities

### Import 順序
```jsx
// 1. React 相關
import { useState, useEffect } from 'react';

// 2. 第三方套件
import { MapPin, Calendar } from 'lucide-react';

// 3. 專案內部 - 工具函數
import { calculateLevel } from '../utils/calculations';

// 4. 專案內部 - 組件
import Modal from './Modal';
```

## 🧪 測試指令

### Lint 檢查
```bash
# 檢查程式碼品質
npm run lint

# 自動修復可修復的問題
npm run lint:fix

# 檢查特定檔案
npx eslint src/App.jsx
```

### 手動測試清單
在開發過程中，請確認以下功能正常：

#### 基本導航
- [ ] 底部導航切換正常（手機版）
- [ ] 頂部導航切換正常（桌面版）
- [ ] 頁面狀態保持正確

#### 都道府縣功能
- [ ] 點擊都道府縣可開啟等級設定彈窗
- [ ] 造訪等級更新後統計資料正確更新
- [ ] 地區篩選功能正常
- [ ] 主題切換功能正常

#### 資料持久化
- [ ] 重新整理頁面資料不丟失
- [ ] 清除 localStorage 後資料重置
- [ ] 跨瀏覽器頁籤資料同步

#### 成就系統
- [ ] 成就解鎖邏輯正確
- [ ] 進度計算準確
- [ ] 成就詳情頁顯示正常

## 📋 專案開發規範

### 分支命名規則
```bash
# 新功能
feature/功能名稱
feature/achievement-system
feature/travel-records

# 錯誤修復
fix/錯誤描述
fix/prefecture-level-update
fix/modal-close-issue

# 程式碼重構
refactor/重構範圍
refactor/calculation-utils
refactor/modal-components

# 文件更新
docs/文件類型
docs/readme-update
docs/api-documentation
```

### 提交訊息規範
```bash
# 格式：type: 簡潔描述

# 功能新增
feat: 新增都道府縣制霸進度追蹤
feat: 實作成就系統彈窗

# 錯誤修復  
fix: 修復 localStorage 資料遺失問題
fix: 修正成就進度計算錯誤

# 程式碼重構
refactor: 重構計算工具函數
refactor: 優化組件結構

# 樣式調整
style: 調整響應式設計
style: 優化彈窗動畫效果

# 文件更新
docs: 更新開發指南
docs: 新增 API 文件

# 測試相關
test: 新增組件測試
test: 修復測試案例

# 建置相關
build: 更新 Vite 設定
build: 優化打包配置
```

### Pull Request 規範
1. **標題格式**: `[類型] 簡潔描述`
2. **內容包含**:
   - 變更摘要
   - 測試步驟
   - 相關 issue 連結
   - 螢幕截圖（UI 變更時）

### Code Review 檢查點
- [ ] 程式碼符合專案風格指南
- [ ] 無 console.log 等除錯程式碼
- [ ] 組件可重複使用性
- [ ] 錯誤處理適當
- [ ] 效能考量（避免不必要的重新渲染）

## ⚙️ 開發環境設定

### 必要軟體版本
- **Node.js**: >= 16.0.0
- **npm**: >= 8.0.0
- **瀏覽器**: 支援 ES6+ 語法

### 推薦 VS Code 擴充套件
```json
{
  "recommendations": [
    "bradlc.vscode-tailwindcss",
    "esbenp.prettier-vscode", 
    "dbaeumer.vscode-eslint",
    "ms-vscode.vscode-typescript-next",
    "formulahendry.auto-rename-tag",
    "christian-kohler.path-intellisense"
  ]
}
```

### VS Code 設定建議
```json
{
  "editor.formatOnSave": true,
  "editor.defaultFormatter": "esbenp.prettier-vscode",
  "eslint.autoFixOnSave": true,
  "emmet.includeLanguages": {
    "javascript": "javascriptreact"
  }
}
```

### 環境變數
目前專案不需要環境變數，所有設定都在程式碼中。

## ⚠️ 專案特殊行為與警告

### localStorage 依賴性
**重要**: 此專案完全依賴 localStorage 儲存資料
- 無後端 API 連接
- 清除瀏覽器資料會遺失所有進度
- 隱私瀏覽模式可能限制 localStorage 使用

### 資料結構變更注意事項
變更以下檔案時需特別小心：
- `src/data/prefectures.js` - 影響所有制霸邏輯
- `src/data/achievements.js` - 影響成就系統
- `src/utils/calculations.js` - 影響所有統計計算

### 已知限制
1. **瀏覽器相容性**: 需要支援 ES6+ 和 localStorage
2. **資料備份**: 無自動雲端備份機制
3. **離線使用**: 完全支援離線使用，但無同步功能
4. **效能**: 大量資料時可能需要優化渲染

### PostCSS 警告
專案啟動時可能出現以下警告，這是正常現象：
```
Warning: Module type of postcss.config.js is not specified
```
可在 `package.json` 加入 `"type": "module"` 解決，但可能影響其他設定。

### 建置注意事項
- 確保所有 import 路徑正確
- Tailwind CSS 需要正確設定 content 路徑
- 生產建置前確認沒有 console.log 除錯程式碼

### 測試時的常見問題
1. **模態彈窗**: 確認點擊背景可正確關閉
2. **響應式設計**: 在不同螢幕尺寸下測試
3. **資料持久化**: 重新整理頁面確認資料保持
4. **效能**: 注意是否有記憶體洩漏或無限渲染

---

## 📞 開發支援

遇到問題時，請檢查：
1. 瀏覽器開發者工具的 Console
2. 網路請求（雖然此專案無 API 請求）
3. localStorage 內容是否正確
4. React Developer Tools 組件狀態

此文件會隨專案發展持續更新。