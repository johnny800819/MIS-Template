<template>
  <div class="error-page">
    <div class="error-content">
      <h1 class="error-code">404</h1>
      <h2 class="error-title">頁面不存在</h2>
      <p class="error-description">抱歉,您訪問的頁面不存在或已被移除</p>
      <el-button type="primary" @click="goHome">返回首頁</el-button>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useRouter } from 'vue-router'

const router = useRouter()

const goHome = () => {
  router.push('/dashboard')
}
</script>

<style scoped lang="scss">
.error-page {
  display: flex;
  align-items: center;
  justify-content: center;
  min-height: 100%;
  background: #fff;
}

.error-content {
  text-align: center;

  .error-code {
    margin: 0;
    font-size: 120px;
    font-weight: 700;
    color: #409eff;
    line-height: 1;
  }

  .error-title {
    margin: 20px 0 10px;
    font-size: 32px;
    font-weight: 500;
    color: #303133;
  }

  .error-description {
    margin: 0 0 30px;
    font-size: 16px;
    color: #909399;
  }
}
</style>
