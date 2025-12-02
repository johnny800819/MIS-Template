import { createRouter, createWebHistory, RouteRecordRaw } from 'vue-router'
import { setupAuthGuard } from '@/guards/auth.guard'
import MainLayout from '@/components/layout/MainLayout.vue'

/**
 * 路由配置
 * 定義應用程式的所有路由規則
 */
const routes: Array<RouteRecordRaw> = [
  {
    path: '/login',
    name: 'Login',
    // 使用動態導入 (Lazy Loading) 提高效能
    component: () => import('@/views/auth/LoginPage.vue'),
    meta: { title: '登入' },
  },
  {
    path: '/',
    component: MainLayout, // 使用 MainLayout 作為父組件,實現統一的佈局(Header + Sidebar)
    redirect: '/dashboard', // 預設重定向到儀表板
    children: [
      {
        path: 'dashboard',
        name: 'Dashboard',
        component: () => import('@/views/dashboard/DashboardPage.vue'),
        // meta.requiresAuth: 標記此路由需要登入才能訪問 (由 auth.guard.ts 處理)
        meta: { title: '儀表板', requiresAuth: true },
      },
      {
        path: 'system/user',
        name: 'UserManagement',
        component: () => import('@/views/system/UserManagement.vue'),
        meta: { title: '使用者管理', requiresAuth: true },
      },
      // 可以在此處新增更多子路由
    ],
  },
  {
    path: '/404',
    name: '404',
    component: () => import('@/views/error/NotFoundPage.vue'),
    meta: { title: '頁面不存在' },
  },
  {
    path: '/403',
    name: '403',
    component: () => import('@/views/error/ForbiddenPage.vue'),
    meta: { title: '無權限' },
  },
  // 通配符路由: 匹配所有未定義的路徑,重定向到 404
  {
    path: '/:pathMatch(.*)*',
    redirect: '/404',
  },
]

const router = createRouter({
  // 使用 HTML5 History 模式 (不帶 # 號)
  history: createWebHistory(process.env.BASE_URL),
  routes,
})

// 設定路由守衛 (處理登入驗證)
setupAuthGuard(router)

export default router
