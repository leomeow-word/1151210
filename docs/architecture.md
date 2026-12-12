# 網站架構與資料流

## 目前範圍
本版是純前端展示網站，GitHub Pages 只負責提供靜態 HTML、CSS、JavaScript 與媒體檔案。沒有登入、伺服器端運算或資料庫連線。

## 分層責任
1. **Presentation（頁面）**：根目錄 HTML 負責語意結構與頁面容器。
2. **Style（樣式）**：`css/style.css` 管理共用視覺；`css/responsive.css` 管理不同螢幕尺寸。
3. **Data（展示資料）**：`js/data/` 放置個人資料、經歷與專案資料。現階段是公開在瀏覽器的 mock data。
4. **Service（資料存取）**：`js/services/data-service.js` 提供統一方法，頁面不直接讀取資料檔的全域變數。
5. **Application（互動）**：`js/main.js` 負責導覽、資料渲染與作品篩選。

## 資料流
HTML page → main.js → PortfolioDataService → js/data/*.js → 回傳資料 → main.js 渲染到頁面。

## 未來後端分層（尚未實作）
Browser UI → API client/service → Backend API → business logic → repository/data access → Database。

前端只呼叫公開 API，不直接連資料庫。資料庫帳密、私密 API Key、權限驗證與資料寫入必須放在後端。導入真實 API 時，優先替換 data-service.js 的實作，盡量維持頁面渲染介面不變。

## 新增專案方式
在 `js/data/projects.js` 的 `PORTFOLIO_PROJECTS` 陣列新增一筆資料。圖片放入 `assets/images/projects/`，影片放入 `assets/videos/projects/`。每個作品可再於 `projects/software/` 或 `projects/engineering/` 建立獨立說明。
