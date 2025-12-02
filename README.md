# MIS Template (Vue 3 + TypeScript)

![Vue 3](https://img.shields.io/badge/Vue-3.5.13-4FC08D?style=flat-square&logo=vue.js)
![TypeScript](https://img.shields.io/badge/TypeScript-5.7.2-3178C6?style=flat-square&logo=typescript)
![Pinia](https://img.shields.io/badge/Pinia-2.3.0-FFD11B?style=flat-square&logo=pinia)
![Element Plus](https://img.shields.io/badge/Element%20Plus-Latest-409EFF?style=flat-square&logo=element)

一個現代化、標準化且易於擴展的管理資訊系統 (MIS) 範本。本專案整合了 Vue 3 生態系的最佳實踐，旨在作為團隊開發新專案的穩固起點。

> 📘 **詳細規格與架構文件**
>
> 關於系統架構、功能規格、資料模型與開發規範的完整說明，請務必參閱 **[規格驅動開發文件 (SDD)](./SDD.md)**。

---

## ✨ 核心特色 (Key Features)

*   **現代化架構**: 採用 Vue 3 Composition API 與 `<script setup>` 語法，搭配 TypeScript 嚴格模式。
*   **完整認證流程**: 包含登入、Token 管理、路由守衛、權限攔截與「記住我」功能。
*   **使用者管理範本**: 內建完整的 CRUD 範例，包含列表分頁、搜尋、詳細資訊視圖、狀態切換與密碼修改。
*   **Mock API 模擬**: 內建 API 模擬層，無需後端即可完整體驗所有功能 (支援延遲模擬)。
*   **企業級 UI**: 整合 Element Plus 組件庫，提供美觀且一致的使用者介面。
*   **開發規範**: 預設配置 ESLint + Prettier，確保程式碼品質與風格一致。

## 🚀 快速開始 (Getting Started)

### 環境要求
*   Node.js >= 18.0.0
*   npm >= 9.0.0

### 安裝與執行

```bash
# 1. 安裝專案依賴
npm install

# 2. 啟動開發伺服器 (Development Server)
npm run serve
```

啟動後，請訪問 `http://localhost:8080/`。
*   **預設帳號**: `admin`
*   **預設密碼**: `123456`

### 常用指令

| 指令 | 說明 |
| :--- | :--- |
| `npm run serve` | 啟動開發伺服器 (Hot Reload) |
| `npm run build` | 建置生產環境版本 (Minified) |
| `npm run lint` | 執行 ESLint 程式碼檢查 |
| `npm run format` | 執行 Prettier 程式碼格式化 |

---

## 📁 專案結構 (Project Structure)

```
src/
├── api/            # API 介面層 (包含 Mock 邏輯)
│   └── modules/    # 按功能模組分類 (e.g., user.ts)
├── assets/         # 靜態資源 (Images, Styles)
├── components/     # 通用組件 (Layout, Widgets)
├── guards/         # 路由守衛 (Authentication)
├── models/         # TypeScript 類型定義 (Interfaces)
├── router/         # 路由配置 (Vue Router)
├── store/          # 狀態管理 (Pinia Stores)
├── utils/          # 工具函數 (Axios, Storage)
└── views/          # 頁面視圖
    ├── auth/       # 認證相關頁面 (Login)
    ├── dashboard/  # 儀表板頁面
    └── system/     # 系統管理頁面 (User Management)
```

## 🛠️ Mock API 說明

本專案目前使用前端模擬資料 (Mock Data) 來模擬後端行為。
*   **位置**: `src/api/modules/*.ts`
*   **機制**: 使用 `setTimeout` 模擬網路延遲，資料暫存於記憶體中 (重新整理後重置)。
*   **切換**: 未來串接真實 API 時，僅需替換 API 模組中的實作，無需修改 View 層程式碼。

---

## 📄 授權 (License)

本專案僅供學習使用。
