<template>
  <div class="layout-container">
    <!-- 侧边栏 -->
    <aside class="sidebar">
      <div class="sidebar-header">
        <h1>系统管理</h1>
      </div>
      <el-menu
        :default-active="activeMenu"
        class="el-menu-vertical-demo"
        @select="handleMenuSelect"
      >
        <el-sub-menu
          v-for="route in routes"
          :key="route.path"
          :index="route.path"
          v-if="!route.meta.hidden"
        >
          <template #title>
            <el-icon><component :is="route.meta.icon || 'el-icon-menu'" /></el-icon>
            <span>{{ route.meta.title }}</span>
          </template>
          <el-menu-item
            v-for="child in route.children"
            :key="child.path"
            :index="`${route.path}/${child.path}`"
          >
            <el-icon><component :is="child.meta.icon || 'el-icon-document'" /></el-icon>
            <span>{{ child.meta.title }}</span>
          </el-menu-item>
        </el-sub-menu>
      </el-menu>
    </aside>
    
    <!-- 主内容区 -->
    <main class="main-content">
      <!-- 顶部导航栏 -->
      <header class="header">
        <div class="header-left">
          <el-button
            type="text"
            @click="toggleSidebar"
          >
            <el-icon><Menu /></el-icon>
          </el-button>
        </div>
        <div class="header-right">
          <el-dropdown>
            <span class="el-dropdown-link">
              {{ userStore.userInfo?.username || '未登录' }}
              <el-icon class="el-icon--right"><arrow-down /></el-icon>
            </span>
            <template #dropdown>
              <el-dropdown-menu>
                <el-dropdown-item @click="handleLogout">退出登录</el-dropdown-item>
              </el-dropdown-menu>
            </template>
          </el-dropdown>
        </div>
      </header>
      
      <!-- 内容区 -->
      <div class="content">
        <router-view></router-view>
      </div>
    </main>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { Menu as MenuIcon, ArrowDown } from '@element-plus/icons-vue'
import { useUserStore } from '../stores/user'
import { router } from '../router'

const userStore = useUserStore()
const route = useRoute()
const routerInstance = useRouter()

// 侧边栏折叠状态
const sidebarCollapsed = ref(false)

// 计算当前激活的菜单
const activeMenu = computed(() => {
  return route.path
})

// 从路由实例中获取所有路由
const routes = computed(() => {
  return router.getRoutes().filter(route => route.path !== '/' && route.path !== '/login' && route.path !== '/404' && !route.redirect)
})

// 切换侧边栏折叠状态
const toggleSidebar = () => {
  sidebarCollapsed.value = !sidebarCollapsed.value
}

// 处理菜单选择
const handleMenuSelect = (key) => {
  routerInstance.push(key)
}

// 退出登录
const handleLogout = async () => {
  await userStore.logout()
  routerInstance.push('/login')
}

onMounted(() => {
  // 初始化获取用户信息
  if (!userStore.userInfo) {
    userStore.getUserInfo()
  }
})
</script>

<style scoped lang="scss">
.layout-container {
  display: flex;
  height: 100vh;
  overflow: hidden;
}

.sidebar {
  width: 200px;
  background-color: #304156;
  color: #fff;
  transition: width 0.3s;
  overflow: hidden;
}

.sidebar.collapsed {
  width: 64px;
}

.sidebar-header {
  padding: 20px;
  background-color: #263445;
  text-align: center;
}

.sidebar-header h1 {
  margin: 0;
  font-size: 18px;
  color: #fff;
}

.main-content {
  flex: 1;
  display: flex;
  flex-direction: column;
  overflow: hidden;
}

.header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0 20px;
  height: 60px;
  background-color: #fff;
  border-bottom: 1px solid #eee;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
}

.header-left {
  display: flex;
  align-items: center;
}

.header-right {
  display: flex;
  align-items: center;
}

.el-dropdown-link {
  cursor: pointer;
  display: flex;
  align-items: center;
}

.content {
  flex: 1;
  padding: 20px;
  overflow-y: auto;
  background-color: #f5f7fa;
}
</style>
