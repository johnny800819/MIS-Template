// LocalStorage 封裝
class Storage {
  /**
   * 設定 localStorage
   */
  /**
   * 設定 storage
   * @param key 鍵
   * @param value 值
   * @param type 儲存類型 'localStorage' | 'sessionStorage' (預設 localStorage)
   */
  set(key: string, value: unknown, type: 'localStorage' | 'sessionStorage' = 'localStorage'): void {
    try {
      const data = JSON.stringify(value)
      window[type].setItem(key, data)
    } catch (error) {
      console.error('Storage set error:', error)
    }
  }

  /**
   * 獲取 storage
   * @param key 鍵
   * @param type 儲存類型 'localStorage' | 'sessionStorage' (預設 localStorage)
   */
  get<T>(key: string, type: 'localStorage' | 'sessionStorage' = 'localStorage'): T | null {
    try {
      const data = window[type].getItem(key)
      if (data) {
        return JSON.parse(data) as T
      }
      return null
    } catch (error) {
      console.error('Storage get error:', error)
      return null
    }
  }

  /**
   * 移除 storage
   * @param key 鍵
   * @param type 儲存類型 'localStorage' | 'sessionStorage' (預設 localStorage)
   */
  remove(key: string, type: 'localStorage' | 'sessionStorage' = 'localStorage'): void {
    window[type].removeItem(key)
  }

  /**
   * 清空 storage
   * @param type 儲存類型 'localStorage' | 'sessionStorage' (預設 localStorage)
   */
  clear(type: 'localStorage' | 'sessionStorage' = 'localStorage'): void {
    window[type].clear()
  }
}

export default new Storage()
