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
  // 從 localStorage 初始化,確保重新整理後狀態不丟失
  const token = ref<string>(storage.get('token') || '')
  const userInfo = ref<User | null>(storage.get('userInfo') || null)

  // Getters (使用 computed 定義計算屬性)
  const isLoggedIn = computed(() => !!token.value)
  const username = computed(() => userInfo.value?.username || 'Guest')
  const avatar = computed(() => userInfo.value?.avatar || '')

  // Actions (使用普通函數定義操作)

  /**
   * 設定 Token
   * @param newToken 新的 token
   */
  function setToken(newToken: string) {
    token.value = newToken
    storage.set('token', newToken)
  }

  /**
   * 設定使用者資訊
   * @param info 使用者物件
   */
  function setUserInfo(info: User) {
    userInfo.value = info
    storage.set('userInfo', info)
  }

  /**
   * 登入成功處理
   * @param loginToken 後端返回的 token
   * @param user 後端返回的使用者資訊
   */
  function login(loginToken: string, user: User) {
    setToken(loginToken)
    setUserInfo(user)
  }

  /**
   * 登出處理
   * 清除狀態和 localStorage
   */
  function logout() {
    token.value = ''
    userInfo.value = null

    storage.remove('token')
    storage.remove('userInfo')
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
    setToken,
    setUserInfo,
    login,
    logout,
  }
})
