<template>
  <div class="dashboard-container">
    <h1>欢迎使用系统管理平台</h1>
    <el-row :gutter="20" class="dashboard-stats">
      <el-col :span="8">
        <el-card shadow="hover">
          <div class="stat-item">
            <div class="stat-content">
              <h3>总用户数</h3>
              <p class="stat-number">{{ stats.userCount }}</p>
            </div>
            <div class="stat-icon user-icon">
              <el-icon><User /></el-icon>
            </div>
          </div>
        </el-card>
      </el-col>
      <el-col :span="8">
        <el-card shadow="hover">
          <div class="stat-item">
            <div class="stat-content">
              <h3>角色数量</h3>
              <p class="stat-number">{{ stats.roleCount }}</p>
            </div>
            <div class="stat-icon role-icon">
              <el-icon><UserFilled /></el-icon>
            </div>
          </div>
        </el-card>
      </el-col>
      <el-col :span="8">
        <el-card shadow="hover">
          <div class="stat-item">
            <div class="stat-content">
              <h3>菜单数量</h3>
              <p class="stat-number">{{ stats.menuCount }}</p>
            </div>
            <div class="stat-icon menu-icon">
              <el-icon><Menu /></el-icon>
            </div>
          </div>
        </el-card>
      </el-col>
    </el-row>
    
    <div class="dashboard-info">
      <el-card shadow="hover">
        <template #header>
          <div class="card-header">
            <span>系统信息</span>
          </div>
        </template>
        <el-descriptions :column="1" border>
          <el-descriptions-item label="系统名称">系统管理平台</el-descriptions-item>
          <el-descriptions-item label="版本号">1.0.0</el-descriptions-item>
          <el-descriptions-item label="登录用户">{{ userInfo.username }}</el-descriptions-item>
          <el-descriptions-item label="角色">{{ userInfo.roles.join(', ') }}</el-descriptions-item>
          <el-descriptions-item label="登录时间">{{ formatDate(new Date()) }}</el-descriptions-item>
        </el-descriptions>
      </el-card>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { User, UserFilled, Menu } from '@element-plus/icons-vue'
import { useUserStore } from '../../stores/user'

const userStore = useUserStore()

const stats = ref({
  userCount: 100,
  roleCount: 10,
  menuCount: 50
})

const userInfo = ref({
  username: '',
  roles: []
})

// 格式化日期
const formatDate = (date) => {
  return new Intl.DateTimeFormat('zh-CN', {
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit'
  }).format(date)
}

onMounted(() => {
  // 获取用户信息
  if (userStore.userInfo) {
    userInfo.value = userStore.userInfo
  }
})
</script>

<style scoped>
.dashboard-container {
  padding: 20px;
}

.dashboard-stats {
  margin-bottom: 20px;
}

.stat-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.stat-content h3 {
  margin: 0 0 10px 0;
  font-size: 16px;
  color: #606266;
}

.stat-number {
  margin: 0;
  font-size: 32px;
  font-weight: bold;
  color: #303133;
}

.stat-icon {
  width: 60px;
  height: 60px;
  border-radius: 50%;
  display: flex;
  justify-content: center;
  align-items: center;
  font-size: 32px;
}

.user-icon {
  background-color: rgba(64, 158, 255, 0.1);
  color: #409eff;
}

.role-icon {
  background-color: rgba(103, 194, 58, 0.1);
  color: #67c23a;
}

.menu-icon {
  background-color: rgba(230, 162, 60, 0.1);
  color: #e6a23c;
}

.dashboard-info {
  margin-top: 20px;
}

.card-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
}
</style>
