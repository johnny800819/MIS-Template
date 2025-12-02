<template>
  <div class="layout-header">
    <div class="header-left">
      <el-icon class="menu-icon" @click="toggleSidebar">
        <Fold v-if="!collapsed" />
        <Expand v-else />
      </el-icon>
      <h2 class="system-title">MIS Template</h2>
    </div>

    <div class="header-right">
      <el-dropdown @command="handleCommand">
        <div class="user-info">
          <el-avatar :src="userStore.avatar" :size="32">
            {{ userStore.username.charAt(0).toUpperCase() }}
          </el-avatar>
          <span class="username">{{ userStore.username }}</span>
          <el-icon><ArrowDown /></el-icon>
        </div>
        <template #dropdown>
          <el-dropdown-menu>
            <el-dropdown-item command="profile">個人資料</el-dropdown-item>
            <el-dropdown-item command="settings">設定</el-dropdown-item>
            <el-dropdown-item divided command="logout">登出</el-dropdown-item>
          </el-dropdown-menu>
        </template>
      </el-dropdown>
    </div>
  </div>
</template>

<script setup lang="ts">
import { Fold, Expand, ArrowDown } from '@element-plus/icons-vue'
import { useRouter } from 'vue-router'
import { ElMessage, ElMessageBox } from 'element-plus'
import { useUserStore } from '@/store/modules/user'

const router = useRouter()
const userStore = useUserStore()

const emit = defineEmits<{
  (e: 'toggle-sidebar'): void
}>()

defineProps<{
  collapsed: boolean
}>()

const toggleSidebar = () => {
  emit('toggle-sidebar')
}

const handleCommand = async (command: string) => {
  switch (command) {
    case 'profile':
      ElMessage.info('個人資料功能開發中')
      break
    case 'settings':
      ElMessage.info('設定功能開發中')
      break
    case 'logout':
      try {
        await ElMessageBox.confirm('確定要登出嗎?', '提示', {
          confirmButtonText: '確定',
          cancelButtonText: '取消',
          type: 'warning',
        })
        userStore.logout()
        router.push('/login')
        ElMessage.success('已登出')
      } catch {
        // 取消登出
      }
      break
  }
}
</script>

<style scoped lang="scss">
.layout-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  height: 60px;
  padding: 0 20px;
  background: #fff;
  border-bottom: 1px solid #e4e7ed;
}

.header-left {
  display: flex;
  align-items: center;
  gap: 16px;

  .menu-icon {
    font-size: 20px;
    cursor: pointer;
    transition: color 0.3s;

    &:hover {
      color: #409eff;
    }
  }

  .system-title {
    margin: 0;
    font-size: 18px;
    font-weight: 500;
    color: #303133;
  }
}

.header-right {
  .user-info {
    display: flex;
    align-items: center;
    gap: 8px;
    padding: 8px 12px;
    cursor: pointer;
    border-radius: 4px;
    transition: background-color 0.3s;

    &:hover {
      background-color: #f5f7fa;
    }

    .username {
      font-size: 14px;
      color: #606266;
    }
  }
}
</style>
