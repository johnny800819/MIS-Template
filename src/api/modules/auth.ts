// 認證相關 API
import request from '@/utils/request'
import type { LoginForm, LoginResponse } from '@/models/user'

/**
 * 使用者登入
 */
export function login(data: LoginForm) {
  return request({
    url: '/auth/login',
    method: 'post',
    data,
  })
}

/**
 * 使用者登出
 */
export function logout() {
  return request({
    url: '/auth/logout',
    method: 'post',
  })
}

/**
 * 獲取使用者資訊
 */
export function getUserInfo() {
  return request({
    url: '/auth/userinfo',
    method: 'get',
  })
}
