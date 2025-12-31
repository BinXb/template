import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
// 导入权限store
import { usePermissionStore } from './modules/permission'

// 定义并导出用户store
export const useUserStore = defineStore(
  'user', // store唯一标识
  () => {
    // ========== 状态 ==========
    const userId = ref('')
    const username = ref('')
    const token = ref('')
    const permissions = ref([])
    const roles = ref([])
    const userInfo = ref({})

    // ========== 计算属性 ==========
    const isLogin = computed(() => !!token.value)
    const hasAdminPermission = computed(() =>
      permissions.value.includes('admin') || roles.value.includes('admin')
    )
    

    // ========== 方法 ==========
    // 登录
    const login = async (loginData) => {
      // 模拟登录请求
      return new Promise((resolve) => {
        setTimeout(async () => {
          userId.value = '1'
          username.value = loginData.username
          token.value = 'mock_token_' + Date.now()
          permissions.value = ['admin', 'user:read', 'user:write']
          const userRoles = ['admin']
          roles.value = userRoles
          userInfo.value = {
            username: loginData.username,
            roles: userRoles,
            email: 'admin@example.com',
            phone: '13800138000'
          }
          // 登录成功后立即添加动态路由
          const permissionStore = usePermissionStore()
          await permissionStore.addDynamicRoutes(userRoles)
          resolve()
        }, 500)
      })
    }

    // 获取用户信息
    const getUserInfo = async () => {
      // 模拟获取用户信息请求
      return new Promise((resolve) => {
        setTimeout(async () => {
          const userRoles = roles.value.length > 0 ? roles.value : ['admin']
          userInfo.value = {
            username: username.value || 'admin',
            roles: userRoles,
            email: 'admin@example.com',
            phone: '13800138000'
          }
          // 获取用户信息后添加动态路由
          const permissionStore = usePermissionStore()
          await permissionStore.addDynamicRoutes(userRoles)
          resolve()
        }, 500)
      })
    }

    // 退出登录
    const logout = async () => {
      // 模拟退出登录请求
      return new Promise((resolve) => {
        setTimeout(async () => {
          userId.value = ''
          username.value = ''
          token.value = ''
          permissions.value = []
          roles.value = []
          userInfo.value = {}
          // 退出登录时重置路由
          const permissionStore = usePermissionStore()
          permissionStore.resetRoutes()
          resolve()
        }, 500)
      })
    }

    // 更新用户名
    const updateUsername = (newName) => {
      username.value = newName
    }

    // ========== 暴露状态和方法 ==========
    return {
      // 状态
      userId,
      username,
      token,
      permissions,
      roles,
      userInfo,
      // 计算属性
      isLogin,
      hasAdminPermission,
      // 方法
      login,
      logout,
      updateUsername,
      getUserInfo
    }
  },
  {
    // 持久化配置
    persist: {
      storage: localStorage, // 存储到localStorage
      paths: ['userId', 'username', 'token', 'permissions', 'roles'], // 指定持久化字段
      key: 'user_store' // 自定义存储key
    }
  }
)