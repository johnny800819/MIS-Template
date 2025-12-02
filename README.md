# MIS 管理系統

一個基於 Vue 3 + TypeScript + Pinia + Element Plus 的現代化管理資訊系統 (MIS)。

## ✨ 特色功能

- 🚀 **Vue 3** - 使用 Composition API 和 `<script setup>` 語法
- 💪 **TypeScript** - 完整的類型安全支援
- 🎨 **Element Plus** - 豐富的 UI 組件庫
- 📦 **Pinia** - 輕量級狀態管理
- 🛣️ **Vue Router** - 路由管理與守衛
- 🎯 **ESLint + Prettier** - 程式碼品質與格式化
- 📱 **響應式設計** - 支援桌面與行動裝置
- 🔐 **權限控制** - 路由守衛與權限管理

## 📦 技術棧

### 核心框架
- Vue 3.5.13
- TypeScript 5.7.2
- Vite / Vue CLI 5.0.8

### UI 框架
- Element Plus (最新版)
- SCSS

### 狀態管理
- Pinia 2.3.0

### HTTP 請求
- Axios 1.7.9

### 開發工具
- ESLint 8.57.1
- Prettier 3.4.2
- Sass 1.83.0

## 🚀 快速開始

### 環境要求

- Node.js >= 18.0.0
- npm >= 9.0.0

### 安裝依賴

\`\`\`bash
npm install
\`\`\`

### 開發模式

\`\`\`bash
npm run serve
\`\`\`

應用程式將運行在 http://localhost:8080/

### 生產建置

\`\`\`bash
npm run build
\`\`\`

建置檔案將輸出到 `dist/` 目錄。

### 程式碼檢查

\`\`\`bash
# ESLint 檢查
npm run lint

# Prettier 格式化
npm run format

# Prettier 檢查
npm run format:check
\`\`\`

## 📁 專案結構

\`\`\`
src/
├── api/                    # API 請求封裝
│   ├── index.ts           # API 統一導出
│   └── modules/           # API 模組
│       └── auth.ts        # 認證相關 API
├── assets/                # 靜態資源
│   ├── images/           # 圖片
│   ├── styles/           # 樣式
│   │   ├── variables.scss # SCSS 變數
│   │   └── global.scss    # 全域樣式
│   └── icons/            # 圖標
├── components/            # 組件
│   ├── common/           # 通用組件
│   └── layout/           # 佈局組件
│       ├── Header.vue    # 頂部導航
│       ├── Sidebar.vue   # 側邊欄
│       └── MainLayout.vue # 主佈局
├── composables/          # Vue 3 組合式函數
├── directives/           # 自定義指令
├── guards/               # 路由守衛
│   └── auth.guard.ts    # 認證守衛
├── models/               # TypeScript 類型定義
│   ├── user.ts          # 使用者相關類型
│   └── common.ts        # 通用類型
├── router/               # 路由配置
│   └── index.ts
├── store/                # Pinia 狀態管理
│   ├── index.ts         # Pinia 實例
│   └── modules/         # Store 模組
│       └── user.ts      # 使用者 Store
├── utils/                # 工具函數
│   ├── request.ts       # Axios 封裝
│   └── storage.ts       # LocalStorage 封裝
├── views/                # 頁面組件
│   ├── auth/            # 認證頁面
│   │   └── Login.vue    # 登入頁
│   ├── dashboard/       # 儀表板
│   │   └── Dashboard.vue
│   └── error/           # 錯誤頁面
│       ├── 404.vue
│       └── 403.vue
├── App.vue              # 根組件
└── main.ts              # 入口文件
\`\`\`

## 🔑 核心功能

### 1. 使用者認證

- 登入/登出功能
- Token 管理
- 路由守衛
- 權限控制

### 2. 佈局系統

- 響應式側邊欄
- 頂部導航
- 使用者下拉選單
- 麵包屑導航 (待實作)

### 3. 狀態管理

使用 Pinia 進行狀態管理:

\`\`\`typescript
import { useUserStore } from '@/store/modules/user'

const userStore = useUserStore()

// 登入
userStore.login(token, userInfo)

// 登出
userStore.logout()

// 獲取使用者資訊
console.log(userStore.username)
\`\`\`

### 4. API 請求

使用封裝的 Axios 實例:

\`\`\`typescript
import request from '@/utils/request'

// GET 請求
const data = await request({
  url: '/api/users',
  method: 'get',
})

// POST 請求
const result = await request({
  url: '/api/login',
  method: 'post',
  data: { username, password },
})
\`\`\`

### 5. LocalStorage 管理

\`\`\`typescript
import storage from '@/utils/storage'

// 儲存
storage.set('key', value)

// 讀取
const value = storage.get<Type>('key')

// 移除
storage.remove('key')

// 清空
storage.clear()
\`\`\`

## 🎨 樣式系統

### SCSS 變數

專案使用 SCSS 變數系統,定義在 `src/assets/styles/variables.scss`:

- 顏色系統 (primary, success, warning, danger)
- 間距系統 (xs, sm, md, lg, xl)
- 字體大小
- 圓角、陰影

### 全域樣式

全域樣式定義在 `src/assets/styles/global.scss`,包含:

- CSS Reset
- 滾動條美化
- 工具類 (flex, text-center, ellipsis)

## 🔧 環境變數

### 開發環境 (`.env.development`)

\`\`\`env
VUE_APP_API_BASE_URL=http://localhost:3000/api
NODE_ENV=development
\`\`\`

### 生產環境 (`.env.production`)

\`\`\`env
VUE_APP_API_BASE_URL=https://api.example.com/api
NODE_ENV=production
\`\`\`

## 📝 開發規範

### 程式碼風格

- 使用 ESLint + Prettier 進行程式碼檢查和格式化
- 使用 TypeScript 嚴格模式
- 組件使用 `<script setup>` 語法
- 使用 Composition API

### 命名規範

- 組件名稱: PascalCase (例如: `UserProfile.vue`)
- 檔案名稱: kebab-case (例如: `user-profile.ts`)
- 變數/函數: camelCase (例如: `getUserInfo`)
- 常數: UPPER_SNAKE_CASE (例如: `API_BASE_URL`)

### Git 提交規範

建議使用 Conventional Commits:

\`\`\`
feat: 新增功能
fix: 修復 bug
docs: 文件更新
style: 程式碼格式調整
refactor: 重構
test: 測試相關
chore: 建置/工具相關
\`\`\`

## 🚀 部署

### 建置

\`\`\`bash
npm run build
\`\`\`

### 預覽

\`\`\`bash
# 使用 serve 預覽建置結果
npm install -g serve
serve -s dist
\`\`\`

### Nginx 配置範例

\`\`\`nginx
server {
    listen 80;
    server_name your-domain.com;
    root /path/to/dist;
    index index.html;

    location / {
        try_files $uri $uri/ /index.html;
    }

    location /api {
        proxy_pass http://your-api-server;
    }
}
\`\`\`

## 📄 授權

MIT License

## 👥 貢獻

歡迎提交 Issue 和 Pull Request!

## 📞 聯絡方式

如有問題,請聯絡專案維護者。
