<template>
  <div class="dashboard">
    <h1>歡迎使用 MIS Template</h1>

    <el-row :gutter="20" class="stats-row">
      <el-col :span="6">
        <el-card shadow="hover" class="stat-card">
          <div class="stat-content">
            <el-icon class="stat-icon" color="#409eff"><User /></el-icon>
            <div class="stat-info">
              <div class="stat-value">1,234</div>
              <div class="stat-label">總使用者數</div>
            </div>
          </div>
        </el-card>
      </el-col>

      <el-col :span="6">
        <el-card shadow="hover" class="stat-card">
          <div class="stat-content">
            <el-icon class="stat-icon" color="#67c23a"><Document /></el-icon>
            <div class="stat-info">
              <div class="stat-value">5,678</div>
              <div class="stat-label">資料筆數</div>
            </div>
          </div>
        </el-card>
      </el-col>

      <el-col :span="6">
        <el-card shadow="hover" class="stat-card">
          <div class="stat-content">
            <el-icon class="stat-icon" color="#e6a23c"><TrendCharts /></el-icon>
            <div class="stat-info">
              <div class="stat-value">89.5%</div>
              <div class="stat-label">系統使用率</div>
            </div>
          </div>
        </el-card>
      </el-col>

      <el-col :span="6">
        <el-card shadow="hover" class="stat-card">
          <div class="stat-content">
            <el-icon class="stat-icon" color="#f56c6c"><Warning /></el-icon>
            <div class="stat-info">
              <div class="stat-value">3</div>
              <div class="stat-label">待處理事項</div>
            </div>
          </div>
        </el-card>
      </el-col>
    </el-row>

    <el-row :gutter="20" class="content-row">
      <el-col :span="16">
        <el-card class="h-full">
          <template #header>
            <div class="card-header">
              <span>最近活動</span>
            </div>
          </template>
          <el-timeline>
            <el-timeline-item timestamp="2024/12/02 10:30" placement="top">
              使用者 admin 登入系統
            </el-timeline-item>
            <el-timeline-item timestamp="2024/12/02 09:15" placement="top">
              新增資料 100 筆
            </el-timeline-item>
            <el-timeline-item timestamp="2024/12/01 16:45" placement="top">
              系統更新完成
            </el-timeline-item>
            <el-timeline-item timestamp="2024/12/01 14:20" placement="top">
              匯出報表成功
            </el-timeline-item>
          </el-timeline>
        </el-card>
      </el-col>

      <el-col :span="8">
        <el-card class="h-full">
          <template #header>
            <div class="card-header">
              <span>快速操作</span>
            </div>
          </template>
          <div class="quick-actions">
            <el-button type="primary" :icon="Plus" @click="handleAction('add')">
              新增資料
            </el-button>
            <el-button type="success" :icon="Upload" @click="handleAction('import')">
              匯入資料
            </el-button>
            <el-button type="warning" :icon="Download" @click="handleAction('export')">
              匯出報表
            </el-button>
            <el-button type="info" :icon="Setting" @click="handleAction('settings')">
              系統設定
            </el-button>
          </div>
        </el-card>
      </el-col>
    </el-row>
  </div>
</template>

<script setup lang="ts">
import {
  User,
  Document,
  TrendCharts,
  Warning,
  Plus,
  Upload,
  Download,
  Setting,
} from '@element-plus/icons-vue'
import { ElMessage } from 'element-plus'

const handleAction = (action: string) => {
  ElMessage.info(`${action} 功能開發中`)
}
</script>

<style scoped lang="scss">
.dashboard {
  h1 {
    margin: 0 0 24px;
    font-size: 24px;
    font-weight: 500;
    color: #303133;
  }

  .stats-row {
    margin-bottom: 20px;
  }

  .stat-card {
    .stat-content {
      display: flex;
      align-items: center;
      gap: 16px;

      .stat-icon {
        font-size: 48px;
      }

      .stat-info {
        flex: 1;

        .stat-value {
          font-size: 28px;
          font-weight: 600;
          color: #303133;
          margin-bottom: 4px;
        }

        .stat-label {
          font-size: 14px;
          color: #909399;
        }
      }
    }
  }

  .content-row {
    display: flex;
    align-items: stretch;

    .el-col {
      display: flex;
      flex-direction: column;
    }

    .h-full {
      flex: 1;
      display: flex;
      flex-direction: column;

      :deep(.el-card__body) {
        flex: 1;
      }
    }

    .card-header {
      display: flex;
      align-items: center;
      justify-content: space-between;
      font-weight: 500;
    }

    .quick-actions {
      display: flex;
      flex-direction: column;
      gap: 12px;

      .el-button {
        width: 100%;
        margin-left: 0;
      }
    }
  }
}
</style>
