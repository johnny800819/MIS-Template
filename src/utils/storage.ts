// LocalStorage 封裝
class Storage {
  /**
   * 設定 localStorage
   */
  set(key: string, value: unknown): void {
    try {
      const data = JSON.stringify(value)
      localStorage.setItem(key, data)
    } catch (error) {
      console.error('Storage set error:', error)
    }
  }

  /**
   * 獲取 localStorage
   */
  get<T>(key: string): T | null {
    try {
      const data = localStorage.getItem(key)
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
   * 移除 localStorage
   */
  remove(key: string): void {
    localStorage.removeItem(key)
  }

  /**
   * 清空 localStorage
   */
  clear(): void {
    localStorage.clear()
  }
}

export default new Storage()
