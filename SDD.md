# MIS Template - 規格驅動開發文件 (SDD)

## 1. 專案概述 (Project Overview)

### 1.1 專案目標
建立一個現代化、標準化且易於擴展的 **Vue 3 管理系統範本 (MIS Template)**。此範本旨在作為團隊開發新專案的標準起點，並提供 Vue 3 生態系 (Composition API, Pinia, TypeScript) 的最佳實踐參考。

### 1.2 適用對象
- **前端開發人員**: 學習 Vue 3 架構與 TypeScript 整合應用。
- **專案經理**: 了解系統功能邊界與開發規範。
- **系統架構師**: 評估技術選型與擴展性。

---

## 2. 系統架構 (System Architecture)

### 2.1 技術棧 (Tech Stack)
| 類別 | 技術/工具 | 版本/備註 |
| :--- | :--- | :--- |
| **核心框架** | Vue 3 | 3.5.13 (Composition API + `<script setup>`) |
| **程式語言** | TypeScript | 5.7.2 (Strict Mode) |
| **建置工具** | Vue CLI / Webpack | 5.0.8 |
| **狀態管理** | Pinia | 2.3.0 (Setup Store Pattern) |
| **路由管理** | Vue Router | 4.5.0 |
| **UI 組件庫** | Element Plus | Latest |
| **HTTP 客戶端** | Axios | 1.7.9 |
| **CSS 預處理** | SCSS | Dart Sass |
| **程式碼規範** | ESLint + Prettier | Airbnb Base / TypeScript Recommended |

### 2.2 目錄結構規範
```
src/
├── api/          # API 介面層 (按模組分類, e.g., user.ts)
├── assets/       # 靜態資源 (Images, Styles, Icons)
├── components/   # 通用組件 (Layout, Common Widgets)
├── guards/       # 路由守衛 (Authentication, Permission)
├── models/       # TypeScript 類型定義 (Interfaces, Types)
├── router/       # 路由配置 (Routes, Lazy Loading)
├── store/        # Pinia 狀態管理 (Stores)
├── utils/        # 工具函數 (Request, Storage, Formatters)
└── views/        # 頁面視圖 (按功能模組分類, e.g., auth, system)
```

---

## 3. 功能規格 (Functional Specifications)

### 3.1 認證模組 (Authentication)
*   **登入功能**:
    *   支援帳號/密碼驗證。
    *   **記住我 (Remember Me)**: 支援 LocalStorage (永久) 與 SessionStorage (會話) 切換。
    *   **表單驗證**: 必填欄位檢查、格式驗證。
    *   **狀態檢查**: 登入時自動檢查帳號狀態，停用帳號禁止登入。
    *   **自動跳轉**: 登入成功後跳轉至首頁或原訪問頁面 (Redirect)。
*   **權限控制**:
    *   **全域路由守衛**: `auth.guard.ts` 攔截未授權訪問。
    *   **白名單機制**: 允許特定頁面 (如 `/login`, `/404`) 免登入訪問。
    *   **Token 管理**: Axios Interceptor 自動注入 Authorization Header。
    *   **錯誤處理**: 自動處理 401 (未授權) 與 403 (禁止訪問) 狀態。

### 3.2 使用者管理 (User Management)
*   **列表展示**:
    *   顯示核心欄位: ID, 帳號, 角色, 狀態。
    *   支援分頁 (Pagination) 與關鍵字搜尋 (Search)。
*   **詳細資訊**:
    *   提供 Dialog 視窗顯示完整資料 (含 Email, 建立時間, 修改時間)。
*   **CRUD 操作**:
    *   **新增/編輯**: 支援表單驗證與自動更新修改時間 (`updatedAt`)。
    *   **修改密碼**: 管理員可重置使用者密碼 (含二次確認)。
    *   **狀態管理**: 支援 Switch 開關快速啟用/停用帳號。
    *   **刪除**: 支援防呆確認對話框。

### 3.3 佈局與介面 (Layout & UI)
*   **MainLayout**: Header + Sidebar + Content 經典佈局。
*   **Header**: 系統標題、側邊欄切換、使用者選單 (登出)。
*   **Sidebar**: 多層級選單、路由連動、響應式折疊。
*   **Dashboard**: 統計卡片、活動時間軸、快速操作入口。
*   **錯誤頁面**: 404 (Not Found) 與 403 (Forbidden) 頁面。

---

## 4. 資料模型 (Data Models)

### 4.1 使用者 (User)
```typescript
interface User {
  id: number;
  username: string;
  email: string;
  avatar?: string;
  role: string;        // 'admin' | 'user'
  status?: string;     // 'active' | 'inactive'
  createdAt?: string;  // ISO 8601 Date String
  updatedAt?: string;  // ISO 8601 Date String
}
```

### 4.2 登入表單 (LoginForm)
```typescript
interface LoginForm {
  username: string;
  password: string;
  remember: boolean;   // true: LocalStorage, false: SessionStorage
}
```

---

## 5. UI/UX 設計規範

### 5.1 色彩系統 (Color System)
*   **Primary**: `#409EFF` (Element Plus Blue) - 用於主要按鈕、連結、選取狀態。
*   **Success**: `#67C23A` - 用於啟用狀態、成功提示。
*   **Warning**: `#E6A23C` - 用於修改密碼、警告提示。
*   **Danger**: `#F56C6C` - 用於刪除、停用狀態、錯誤提示。
*   **Info**: `#909399` - 用於次要資訊、停用標籤。
*   **Background**: `#F5F7FA` (Page), `#FFFFFF` (Card/Container).

### 5.2 互動體驗 (Interaction)
*   **Loading**: 所有非同步請求 (API) 必須顯示 Loading 狀態 (Table Loading 或 Button Loading)。
*   **Feedback**: 操作結果需透過 `ElMessage` (Toast) 給予即時反饋。
*   **Transition**: 路由切換與組件顯示需包含平滑過渡動畫。

---

## 6. 開發標準 (Development Standards)

### 6.1 程式碼規範
*   **Linter**: 嚴格遵守 ESLint 與 Prettier 設定。
*   **Naming Convention**:
    *   Components: `PascalCase` (e.g., `UserManagement.vue`)
    *   Functions/Variables: `camelCase` (e.g., `fetchUserData`)
    *   Constants: `UPPER_SNAKE_CASE` (e.g., `MAX_RETRY_COUNT`)
*   **TypeScript**: 啟用 Strict Mode，避免使用 `any`，善用 Interface 定義。

### 6.2 版本控制
*   **Commit Message**: 遵循 Conventional Commits (feat, fix, docs, style, refactor, chore)。
*   **Branching**: 建議採用 Git Flow 或 GitHub Flow (Main/Develop/Feature)。

---

## 7. 未來擴展 (Future Roadmap)
- [ ] **測試**: 整合 Vitest (Unit Test) 與 Cypress (E2E Test)。
- [ ] **權限**: 實作基於角色的動態路由 (RBAC)。
- [ ] **國際化**: 整合 vue-i18n 支援多語系。
- [ ] **主題**: 支援 Dark Mode 切換。
