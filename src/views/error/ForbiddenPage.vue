<template>
  <div class="error-page">
    <div class="error-content">
      <h1 class="error-code">403</h1>
      <h2 class="error-title">無權限訪問</h2>
      <p class="error-description">抱歉,您沒有權限訪問此頁面</p>
      <el-button type="primary" @click="goBack">返回上一頁</el-button>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useRouter } from 'vue-router'

const router = useRouter()

const goBack = () => {
  router.back()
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
    color: #f56c6c;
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
