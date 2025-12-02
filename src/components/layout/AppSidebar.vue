<template>
  <div class="layout-sidebar" :class="{ collapsed }">
    <el-menu :default-active="activeMenu" :collapse="collapsed" :collapse-transition="false" router>
      <el-menu-item index="/dashboard">
        <el-icon><HomeFilled /></el-icon>
        <template #title>儀表板</template>
      </el-menu-item>

      <el-sub-menu index="system">
        <template #title>
          <el-icon><Setting /></el-icon>
          <span>系統管理</span>
        </template>
        <el-menu-item index="/system/users">使用者管理</el-menu-item>
        <el-menu-item index="/system/roles">角色管理</el-menu-item>
        <el-menu-item index="/system/permissions">權限管理</el-menu-item>
      </el-sub-menu>

      <el-sub-menu index="data">
        <template #title>
          <el-icon><Document /></el-icon>
          <span>資料管理</span>
        </template>
        <el-menu-item index="/data/list">資料列表</el-menu-item>
        <el-menu-item index="/data/import">資料匯入</el-menu-item>
        <el-menu-item index="/data/export">資料匯出</el-menu-item>
      </el-sub-menu>

      <el-menu-item index="/reports">
        <el-icon><DataAnalysis /></el-icon>
        <template #title>報表分析</template>
      </el-menu-item>

      <el-menu-item index="/settings">
        <el-icon><Tools /></el-icon>
        <template #title>系統設定</template>
      </el-menu-item>
    </el-menu>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import { HomeFilled, Setting, Document, DataAnalysis, Tools, Timer } from '@element-plus/icons-vue'

defineProps<{
  collapsed: boolean
}>()

const route = useRoute()
const activeMenu = computed(() => route.path)
</script>

<style scoped lang="scss">
.layout-sidebar {
  width: 200px;
  height: 100%;
  background: #fff;
  border-right: 1px solid #e4e7ed;
  transition: width 0.3s;

  &.collapsed {
    width: 64px;
  }

  :deep(.el-menu) {
    border-right: none;
    height: 100%;
  }
}
</style>
