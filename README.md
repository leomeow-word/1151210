# 劉育丞｜Personal Portfolio

GitHub Pages 個人履歷與作品集網站。現階段採純前端展示，不需要伺服器或資料庫即可瀏覽。

## 網站頁面
- `index.html`：首頁、個人介紹、精選作品、聯絡導引
- `resume.html`：工作經驗、教育背景、職涯方向
- `projects.html`：專案作品與分類篩選
- `skills.html`：技術能力與持續學習項目

## 專案結構
- `css/`：網站樣式與響應式樣式
- `js/data/`：前端展示資料（目前為 mock data）
- `js/services/`：資料存取介面，未來可替換為 API
- `js/main.js`：畫面呈現與互動
- `assets/`：圖片與影片
- `projects/`：各專案的獨立說明與資源
- `docs/`：架構與未來資料庫設計文件

## 本機預覽
直接以瀏覽器開啟 `index.html` 即可。也可使用 VS Code Live Server。

## 更新流程
修改後執行：
```bash
git status
git add .
git commit -m "更新個人作品集"
git push
```

## 注意
履歷中尚未確認的任職公司、日期、學歷細節、量化成果及聯絡方式先保留待補，不自行推測。網站不會在前端存放密碼、API Secret 或資料庫管理金鑰。
