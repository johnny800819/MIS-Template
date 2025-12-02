// 使用者相關的 TypeScript 類型定義

export interface User {
  id: number | string
  username: string
  email?: string
  avatar?: string
  role?: string
  permissions?: string[]
}

export interface LoginForm {
  username: string
  password: string
  remember?: boolean
}

export interface LoginResponse {
  token: string
  user: User
}
