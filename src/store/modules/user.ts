import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import storage from '@/utils/storage'
import type { User } from '@/models/user'

/**
 * User Store (Pinia)
 * 管理使用者相關的全域狀態: Token, 使用者資訊, 登入/登出邏輯
 * 使用 Setup Store 風格 (類似 Vue Composition API)
 */
export const useUserStore = defineStore('user', () => {
  // State (使用 ref 定義狀態)
  // 初始化時優先從 localStorage 讀取 (記住我), 其次從 sessionStorage 讀取 (本次會話)
  const token = ref<string>(storage.get('token', 'localStorage') || storage.get('token', 'sessionStorage') || '')
  const userInfo = ref<User | null>(storage.get('userInfo', 'localStorage') || storage.get('userInfo', 'sessionStorage') || null)

  // Getters (使用 computed 定義計算屬性)
  const isLoggedIn = computed(() => !!token.value)
  const username = computed(() => userInfo.value?.username || 'Guest')
  const avatar = computed(() => userInfo.value?.avatar || '')

  // Actions (使用普通函數定義操作)

  /**
   * 登入成功處理
   * @param loginToken 後端返回的 token
   * @param user 後端返回的使用者資訊
   * @param remember 是否記住我
   */
  function login(loginToken: string, user: User, remember: boolean = false) {
    token.value = loginToken
    userInfo.value = user

    const type = remember ? 'localStorage' : 'sessionStorage'
    storage.set('token', loginToken, type)
    storage.set('userInfo', user, type)
  }

  /**
   * 登出處理
   * 清除狀態和 storage (同時清除 local 和 session 以防萬一)
   */
  function logout() {
    token.value = ''
    userInfo.value = null

    storage.remove('token', 'localStorage')
    storage.remove('userInfo', 'localStorage')
    storage.remove('token', 'sessionStorage')
    storage.remove('userInfo', 'sessionStorage')
  }

  return {
    // State
    token,
    userInfo,
    // Getters
    isLoggedIn,
    username,
    avatar,
    // Actions
    login,
    logout,
  }
})
