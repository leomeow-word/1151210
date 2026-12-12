/* 資料存取層：目前讀取本機 mock data。未來可在此替換為 fetch(API)，頁面不直接依賴資料來源。 */
(function () {
  const ready = () => ({
    profile: window.PORTFOLIO_PROFILE || {},
    experiences: window.PORTFOLIO_EXPERIENCE || [],
    projects: window.PORTFOLIO_PROJECTS || []
  });
  window.PortfolioDataService = {
    async getProfile() { return ready().profile; },
    async getExperiences() { return ready().experiences; },
    async getProjects() { return ready().projects; },
    async getSkills() {
      return [
        { title:"前端開發｜學習與實作", items:["HTML","CSS","JavaScript","RWD 響應式網頁","DOM 操作"] },
        { title:"開發工具｜使用中", items:["Git","GitHub","VS Code","瀏覽器開發者工具"] },
        { title:"軟體與資料概念｜持續學習", items:["資料結構","演算法與 Big-O","API 串接概念","資料庫與關聯設計"] },
        { title:"工程實務｜工作經驗", items:["電動摺疊門","系統櫃製造","CNC 加工","客戶需求溝通"] }
      ];
    }
  };
})();