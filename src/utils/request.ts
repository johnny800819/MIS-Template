import axios, { AxiosInstance, AxiosError, InternalAxiosRequestConfig, AxiosResponse } from 'axios'
import { ElMessage } from 'element-plus'
import { useUserStore } from '@/store/modules/user'
import router from '@/router'

/**
 * 建立 Axios 實例
 * 設定基礎 URL 和超時時間
 */
const service: AxiosInstance = axios.create({
  baseURL: process.env.VUE_APP_API_BASE_URL || '/api',
  timeout: 15000,
  headers: {
    'Content-Type': 'application/json',
  },
})

/**
 * 請求攔截器
 * 在發送請求之前做些什麼,例如加入 Token
 */
service.interceptors.request.use(
  (config: InternalAxiosRequestConfig) => {
    // 從 Pinia Store 獲取 token
    const userStore = useUserStore()
    if (userStore.token) {
      // 如果有 token,則加入到 Header 中
      config.headers['Authorization'] = `Bearer ${userStore.token}`
    }
    return config
  },
  (error: AxiosError) => {
    console.error('Request error:', error)
    return Promise.reject(error)
  }
)

/**
 * 響應攔截器
 * 在接收到響應後做些什麼,例如統一錯誤處理
 */
service.interceptors.response.use(
  (response: AxiosResponse) => {
    const res = response.data

    // 這裡可以根據後端約定的狀態碼進行判斷
    // 例如: if (res.code !== 200) { ... }

    return res
  },
  (error: AxiosError) => {
    console.error('Response error:', error.message)
    const { response } = error

    if (response) {
      // 根據 HTTP 狀態碼進行處理
      switch (response.status) {
        case 401:
          // 401 未授權,清除狀態並跳轉登入頁
          ElMessage.error('登入已過期,請重新登入')
          const userStore = useUserStore()
          userStore.logout()
          router.push(`/login?redirect=${router.currentRoute.value.fullPath}`)
          break
        case 403:
          ElMessage.error('無權限訪問')
          break
        case 404:
          ElMessage.error('請求的資源不存在')
          break
        case 500:
          ElMessage.error('伺服器錯誤')
          break
        default:
          ElMessage.error(error.message || '發生錯誤')
      }
    } else {
      ElMessage.error('網路連線失敗')
    }

    return Promise.reject(error)
  }
)

export default service
