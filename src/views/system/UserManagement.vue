<template>
  <div class="user-management">
    <!-- 搜尋欄 -->
    <el-card class="search-card">
      <el-form :inline="true" :model="searchForm" class="search-form">
        <el-form-item label="關鍵字">
          <el-input v-model="searchForm.keyword" placeholder="搜尋帳號或 Email" clearable @keyup.enter="handleSearch" />
        </el-form-item>
        <el-form-item>
          <el-button type="primary" @click="handleSearch">搜尋</el-button>
          <el-button @click="resetSearch">重置</el-button>
        </el-form-item>
      </el-form>
    </el-card>

    <!-- 操作欄與表格 -->
    <el-card class="table-card">
      <div class="table-header">
        <el-button type="primary" @click="handleAdd">新增使用者</el-button>
      </div>

      <el-table v-loading="loading" :data="tableData" border style="width: 100%">
        <el-table-column prop="id" label="ID" width="80" />
        <el-table-column prop="username" label="帳號" min-width="120" />
        <el-table-column prop="role" label="角色" width="100">
          <template #default="{ row }">
            <el-tag :type="row.role === 'admin' ? 'danger' : 'success'">
              {{ row.role === 'admin' ? '管理員' : '一般用戶' }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="status" label="狀態" width="100">
          <template #default="{ row }">
            <el-switch
              v-model="row.status"
              active-value="active"
              inactive-value="inactive"
              :loading="statusLoading === row.id"
              @change="(val) => handleStatusChange(row, val)"
            />
          </template>
        </el-table-column>
        <el-table-column label="操作" width="280" fixed="right">
          <template #default="{ row }">
            <el-button link type="info" size="small" @click="handleDetail(row)">詳細</el-button>
            <el-button link type="primary" size="small" @click="handleEdit(row)">編輯</el-button>
            <el-button link type="warning" size="small" @click="handlePassword(row)">改密碼</el-button>
            <el-button link type="danger" size="small" @click="handleDelete(row)">刪除</el-button>
          </template>
        </el-table-column>
      </el-table>

      <!-- 分頁 -->
      <div class="pagination-container">
        <el-pagination
          v-model:current-page="pagination.currentPage"
          v-model:page-size="pagination.pageSize"
          :page-sizes="[10, 20, 50, 100]"
          :total="pagination.total"
          layout="total, sizes, prev, pager, next, jumper"
          @size-change="handleSizeChange"
          @current-change="handleCurrentChange"
        />
      </div>
    </el-card>

    <!-- 詳細資訊對話框 -->
    <el-dialog
      v-model="detailDialogVisible"
      title="使用者詳細資訊"
      width="500px"
    >
      <el-descriptions :column="1" border>
        <el-descriptions-item label="ID">{{ currentDetailUser?.id }}</el-descriptions-item>
        <el-descriptions-item label="帳號">{{ currentDetailUser?.username }}</el-descriptions-item>
        <el-descriptions-item label="Email">{{ currentDetailUser?.email }}</el-descriptions-item>
        <el-descriptions-item label="角色">
          <el-tag :type="currentDetailUser?.role === 'admin' ? 'danger' : 'success'">
            {{ currentDetailUser?.role === 'admin' ? '管理員' : '一般用戶' }}
          </el-tag>
        </el-descriptions-item>
        <el-descriptions-item label="狀態">
          <el-tag :type="currentDetailUser?.status === 'active' ? 'success' : 'info'">
            {{ currentDetailUser?.status === 'active' ? '啟用' : '停用' }}
          </el-tag>
        </el-descriptions-item>
        <el-descriptions-item label="建立時間">{{ currentDetailUser?.createdAt }}</el-descriptions-item>
        <el-descriptions-item label="修改時間">{{ currentDetailUser?.updatedAt || '-' }}</el-descriptions-item>
      </el-descriptions>
      <template #footer>
        <span class="dialog-footer">
          <el-button @click="detailDialogVisible = false">關閉</el-button>
        </span>
      </template>
    </el-dialog>

    <!-- 新增/編輯對話框 -->
    <el-dialog
      v-model="dialogVisible"
      :title="dialogType === 'add' ? '新增使用者' : '編輯使用者'"
      width="500px"
      @close="resetForm"
    >
      <el-form ref="formRef" :model="formData" :rules="rules" label-width="80px">
        <el-form-item label="帳號" prop="username">
          <el-input v-model="formData.username" :disabled="dialogType === 'edit'" />
        </el-form-item>
        <el-form-item label="Email" prop="email">
          <el-input v-model="formData.email" />
        </el-form-item>
        <el-form-item label="角色" prop="role">
          <el-select v-model="formData.role" placeholder="請選擇角色">
            <el-option label="管理員" value="admin" />
            <el-option label="一般用戶" value="user" />
          </el-select>
        </el-form-item>
      </el-form>
      <template #footer>
        <span class="dialog-footer">
          <el-button @click="dialogVisible = false">取消</el-button>
          <el-button type="primary" :loading="submitting" @click="handleSubmit">確認</el-button>
        </span>
      </template>
    </el-dialog>

    <!-- 修改密碼對話框 -->
    <el-dialog
      v-model="passwordDialogVisible"
      title="修改密碼"
      width="400px"
      @close="resetPasswordForm"
    >
      <el-form ref="passwordFormRef" :model="passwordForm" :rules="passwordRules" label-width="80px">
        <el-form-item label="新密碼" prop="password">
          <el-input v-model="passwordForm.password" type="password" show-password />
        </el-form-item>
        <el-form-item label="確認密碼" prop="confirmPassword">
          <el-input v-model="passwordForm.confirmPassword" type="password" show-password />
        </el-form-item>
      </el-form>
      <template #footer>
        <span class="dialog-footer">
          <el-button @click="passwordDialogVisible = false">取消</el-button>
          <el-button type="primary" :loading="passwordSubmitting" @click="handlePasswordSubmit">確認</el-button>
        </span>
      </template>
    </el-dialog>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive, onMounted } from 'vue'
import { ElMessage, ElMessageBox } from 'element-plus'
import type { FormInstance, FormRules } from 'element-plus'
import { userApi } from '@/api/modules/user'
import type { User } from '@/models/user'

// --- 搜尋邏輯 ---
const searchForm = reactive({
  keyword: '',
})

const handleSearch = () => {
  pagination.currentPage = 1
  fetchData()
}

const resetSearch = () => {
  searchForm.keyword = ''
  handleSearch()
}

// --- 表格資料 ---
const loading = ref(false)
const statusLoading = ref<number | null>(null)
const tableData = ref<User[]>([])
const pagination = reactive({
  currentPage: 1,
  pageSize: 10,
  total: 0,
})

const fetchData = async () => {
  loading.value = true
  try {
    const res = await userApi.getUserList({
      page: pagination.currentPage,
      pageSize: pagination.pageSize,
      keyword: searchForm.keyword,
    })
    tableData.value = res.data.list
    pagination.total = res.data.total
  } catch (error) {
    ElMessage.error('獲取資料失敗')
  } finally {
    loading.value = false
  }
}

const handleSizeChange = (val: number) => {
  pagination.pageSize = val
  fetchData()
}

const handleCurrentChange = (val: number) => {
  pagination.currentPage = val
  fetchData()
}

// --- 狀態切換邏輯 ---
const handleStatusChange = async (row: User, val: string | number | boolean) => {
  // 暫時將狀態改回原值,等待 API 成功後再變更 (或是讓 switch 保持 loading)
  // 這裡因為 v-model 已經變更了 row.status,所以如果失敗要改回來
  const originalStatus = val === 'active' ? 'inactive' : 'active'
  
  statusLoading.value = row.id
  try {
    await userApi.updateStatus(row.id, val as string)
    ElMessage.success('狀態更新成功')
  } catch (error: any) {
    row.status = originalStatus // 失敗還原
    ElMessage.error(error.message || '狀態更新失敗')
  } finally {
    statusLoading.value = null
  }
}

// --- 詳細資訊邏輯 ---
const detailDialogVisible = ref(false)
const currentDetailUser = ref<User>()

const handleDetail = (row: User) => {
  currentDetailUser.value = row
  detailDialogVisible.value = true
}

// --- 新增/編輯邏輯 ---
const dialogVisible = ref(false)
const dialogType = ref<'add' | 'edit'>('add')
const submitting = ref(false)
const formRef = ref<FormInstance>()

const formData = reactive({
  id: 0,
  username: '',
  email: '',
  role: 'user',
})

const rules: FormRules = {
  username: [{ required: true, message: '請輸入帳號', trigger: 'blur' }],
  email: [
    { required: true, message: '請輸入 Email', trigger: 'blur' },
    { type: 'email', message: '請輸入正確的 Email 格式', trigger: 'blur' },
  ],
  role: [{ required: true, message: '請選擇角色', trigger: 'change' }],
}

const handleAdd = () => {
  dialogType.value = 'add'
  dialogVisible.value = true
  resetForm()
}

const handleEdit = (row: User) => {
  dialogType.value = 'edit'
  dialogVisible.value = true
  // 複製資料到表單
  Object.assign(formData, {
    id: row.id,
    username: row.username,
    email: row.email,
    role: row.role,
  })
}

const resetForm = () => {
  if (formRef.value) {
    formRef.value.resetFields()
  }
  formData.id = 0
  formData.username = ''
  formData.email = ''
  formData.role = 'user'
}

const handleSubmit = async () => {
  if (!formRef.value) return
  
  await formRef.value.validate(async (valid) => {
    if (!valid) return
    
    submitting.value = true
    try {
      if (dialogType.value === 'add') {
        await userApi.createUser(formData)
        ElMessage.success('新增成功')
      } else {
        await userApi.updateUser(formData.id, formData)
        ElMessage.success('更新成功')
      }
      dialogVisible.value = false
      fetchData()
    } catch (error: any) {
      ElMessage.error(error.message || '操作失敗')
    } finally {
      submitting.value = false
    }
  })
}

// --- 修改密碼邏輯 ---
const passwordDialogVisible = ref(false)
const passwordSubmitting = ref(false)
const passwordFormRef = ref<FormInstance>()
const currentUserId = ref(0)

const passwordForm = reactive({
  password: '',
  confirmPassword: '',
})

const validatePass2 = (rule: any, value: string, callback: any) => {
  if (value === '') {
    callback(new Error('請再次輸入密碼'))
  } else if (value !== passwordForm.password) {
    callback(new Error('兩次輸入密碼不一致!'))
  } else {
    callback()
  }
}

const passwordRules: FormRules = {
  password: [
    { required: true, message: '請輸入新密碼', trigger: 'blur' },
    { min: 6, message: '密碼長度不能小於 6 位', trigger: 'blur' },
  ],
  confirmPassword: [
    { required: true, validator: validatePass2, trigger: 'blur' },
  ],
}

const handlePassword = (row: User) => {
  currentUserId.value = row.id
  passwordDialogVisible.value = true
  resetPasswordForm()
}

const resetPasswordForm = () => {
  if (passwordFormRef.value) {
    passwordFormRef.value.resetFields()
  }
  passwordForm.password = ''
  passwordForm.confirmPassword = ''
}

const handlePasswordSubmit = async () => {
  if (!passwordFormRef.value) return
  
  await passwordFormRef.value.validate(async (valid) => {
    if (!valid) return
    
    passwordSubmitting.value = true
    try {
      await userApi.changePassword(currentUserId.value, passwordForm.password)
      ElMessage.success('密碼修改成功')
      passwordDialogVisible.value = false
    } catch (error: any) {
      ElMessage.error(error.message || '修改失敗')
    } finally {
      passwordSubmitting.value = false
    }
  })
}

// --- 刪除邏輯 ---
const handleDelete = (row: User) => {
  ElMessageBox.confirm(
    `確定要刪除使用者 ${row.username} 嗎？`,
    '警告',
    {
      confirmButtonText: '確定',
      cancelButtonText: '取消',
      type: 'warning',
    }
  ).then(async () => {
    try {
      await userApi.deleteUser(row.id)
      ElMessage.success('刪除成功')
      fetchData()
    } catch (error: any) {
      ElMessage.error(error.message || '刪除失敗')
    }
  }).catch(() => {
    // 取消刪除，不做任何事
    ElMessage.info('已取消刪除')
  })
}

// 初始化
onMounted(() => {
  fetchData()
})
</script>

<style scoped lang="scss">
.user-management {
  .search-card {
    margin-bottom: 20px;
  }

  .table-card {
    .table-header {
      margin-bottom: 16px;
    }

    .pagination-container {
      margin-top: 20px;
      display: flex;
      justify-content: flex-end;
    }
  }
}
</style>
