import type { Router } from 'vue-router'
import { useUserStore } from '@/store/modules/user'
import NProgress from 'nprogress' // 進度條
import 'nprogress/nprogress.css'

/**
 * 設定全域路由守衛
 * 處理權限驗證邏輯
 * @param router Vue Router 實例
 */
export function setupAuthGuard(router: Router) {
  router.beforeEach((to, from, next) => {
    // 開始進度條
    NProgress.start()

    // 設定頁面標題
    document.title = `${to.meta.title || 'MIS Template'}`

    const userStore = useUserStore()

    // 白名單路由 (不需要登入即可訪問)
    const whiteList = ['/login', '/404', '/403']

    if (whiteList.includes(to.path)) {
      // 在白名單內,直接放行
      next()
      return
    }

    // 檢查是否已登入
    if (!userStore.isLoggedIn) {
      // 未登入,重定向到登入頁
      next('/login')
      NProgress.done()
      return
    }

    // 已登入,放行
    next()
  })

  router.afterEach(() => {
    // 結束進度條
    NProgress.done()
  })
}
