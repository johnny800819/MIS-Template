<template>
  <div class="login-container">
    <div class="login-box">
      <div class="login-header">
        <h1>MIS Template</h1>
        <p>歡迎登入</p>
      </div>

      <el-form ref="loginFormRef" :model="loginForm" :rules="rules" class="login-form">
        <el-form-item prop="username">
          <el-input
            v-model="loginForm.username"
            placeholder="請輸入帳號"
            prefix-icon="User"
            size="large"
          />
        </el-form-item>

        <el-form-item prop="password">
          <el-input
            v-model="loginForm.password"
            type="password"
            placeholder="請輸入密碼"
            prefix-icon="Lock"
            size="large"
            @keyup.enter="handleLogin"
          />
        </el-form-item>

        <el-form-item>
          <el-checkbox v-model="loginForm.remember">記住我</el-checkbox>
        </el-form-item>

        <el-form-item>
          <el-button
            type="primary"
            size="large"
            :loading="loading"
            class="login-button"
            @click="handleLogin"
          >
            登入
          </el-button>
        </el-form-item>
      </el-form>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive } from 'vue'
import { useRouter } from 'vue-router'
import { ElMessage } from 'element-plus'
import { useUserStore } from '@/store/modules/user'
import type { LoginForm } from '@/models/user'
import type { FormInstance, FormRules } from 'element-plus'

// 初始化路由和 Store
const router = useRouter()
const userStore = useUserStore()

// 表單參考 (用於驗證)
const loginFormRef = ref<FormInstance>()
const loading = ref(false)

// 表單資料 (Reactive)
const loginForm = reactive<LoginForm>({
  username: '',
  password: '',
  remember: false,
})

// 表單驗證規則
const rules: FormRules = {
  username: [{ required: true, message: '請輸入帳號', trigger: 'blur' }],
  password: [{ required: true, message: '請輸入密碼', trigger: 'blur' }],
}

/**
 * 處理登入邏輯
 */
const handleLogin = async () => {
  if (!loginFormRef.value) return

  // 1. 驗證表單
  await loginFormRef.value.validate(async (valid) => {
    if (!valid) return

    loading.value = true
    try {
      // 2. 模擬 API 呼叫 (實際專案中應呼叫後端 API)
      // const res = await authApi.login(loginForm)

      // 模擬延遲
      await new Promise((resolve) => setTimeout(resolve, 1000))

      // 模擬後端返回的資料
      const mockToken = 'mock-token-' + Date.now()
      const mockUser = {
        id: 1,
        username: loginForm.username,
        email: `${loginForm.username}@example.com`,
        avatar: 'https://via.placeholder.com/100',
        role: 'admin',
      }

      // 3. 更新 Store 狀態
      userStore.login(mockToken, mockUser)
      
      ElMessage.success('登入成功')
      
      // 4. 跳轉頁面
      router.push('/dashboard')
    } catch (error) {
      ElMessage.error('登入失敗,請檢查帳號密碼')
    } finally {
      loading.value = false
    }
  })
}
</script>

<style scoped lang="scss">
.login-container {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 100%;
  height: 100vh;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
}

.login-box {
  width: 400px;
  padding: 40px;
  background: white;
  border-radius: 8px;
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.1);
}

.login-header {
  margin-bottom: 30px;
  text-align: center;

  h1 {
    margin: 0 0 10px;
    font-size: 28px;
    font-weight: 600;
    color: #303133;
  }

  p {
    margin: 0;
    font-size: 14px;
    color: #909399;
  }
}

.login-form {
  .login-button {
    width: 100%;
  }
}
</style>
