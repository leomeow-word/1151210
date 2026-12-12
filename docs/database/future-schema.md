# 未來資料庫草案（目前不建立、不連線）

這份文件只定義未來可能使用的資料關係，現階段網站仍由 JavaScript 靜態資料展示。欄位與關聯需在真正導入後端前再確認。

## 建議資料表

### profile
- id (PK)
- display_name
- english_name
- headline
- introduction
- contact_email（需本人確認後才公開）
- created_at
- updated_at

### experiences
- id (PK)
- profile_id (FK → profile.id)
- organization
- role_title
- employment_type
- start_date
- end_date
- summary
- sort_order

### experience_highlights
- id (PK)
- experience_id (FK → experiences.id)
- content
- sort_order

### projects
- id (PK)
- profile_id (FK → profile.id)
- title
- category
- status
- summary
- description
- repository_url
- demo_url
- sort_order
- is_featured

### project_media
- id (PK)
- project_id (FK → projects.id)
- media_type
- file_path
- alt_text
- sort_order

### skills
- id (PK)
- name
- category
- proficiency_note
- sort_order

### project_skills
- project_id (PK, FK → projects.id)
- skill_id (PK, FK → skills.id)

## 關聯
- profile 1:N experiences
- experiences 1:N experience_highlights
- profile 1:N projects
- projects 1:N project_media
- projects N:M skills（透過 project_skills）

## 安全與公開原則
- 公開履歷資料與私人帳務／個資資料不可混用。
- 前端不保存資料庫密碼、服務角色金鑰或私密 API Key。
- 若未來需要管理介面，必須由後端驗證管理者身分及寫入權限。
- 公開網站只回傳允許公開的欄位。
