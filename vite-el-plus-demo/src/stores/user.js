import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
// 导入路由相关配置
import { router, dynamicRoutes } from '../router'

// 根据角色过滤路由
const filterRoutesByRoles = (routes, roles) => {
  const result = []
  
  routes.forEach(route => {
    const tmp = { ...route }
    // 检查路由是否需要权限
    if (tmp.meta && tmp.meta.roles) {
      // 检查当前用户角色是否包含路由所需角色
      if (roles.some(role => tmp.meta.roles.includes(role))) {
        // 递归过滤子路由
        if (tmp.children) {
          tmp.children = filterRoutesByRoles(tmp.children, roles)
        }
        result.push(tmp)
      }
    } else {
      // 不需要权限的路由，直接添加
      if (tmp.children) {
        tmp.children = filterRoutesByRoles(tmp.children, roles)
      }
      result.push(tmp)
    }
  })
  
  return result
}

// 动态添加路由
const addDynamicRoutes = (roles) => {
  console.log('=== 开始添加动态路由 ===')
  // 根据角色过滤动态路由
  const accessibleRoutes = filterRoutesByRoles(dynamicRoutes, roles)
  // 添加到路由实例
  accessibleRoutes.forEach(route => {
    router.addRoute(route)
  })
  // 最后添加404路由，确保匹配不到的路由都重定向到404
  router.addRoute({
    path: '/:pathMatch(.*)*',
    redirect: '/404'
  })
  console.log('=== 动态路由添加完成 ===')
}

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
        setTimeout(() => {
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
          addDynamicRoutes(userRoles)
          resolve()
        }, 500)
      })
    }

    // 获取用户信息
    const getUserInfo = async () => {
      // 模拟获取用户信息请求
      return new Promise((resolve) => {
        setTimeout(() => {
          const userRoles = roles.value.length > 0 ? roles.value : ['admin']
          userInfo.value = {
            username: username.value || 'admin',
            roles: userRoles,
            email: 'admin@example.com',
            phone: '13800138000'
          }
          // 获取用户信息后添加动态路由
          addDynamicRoutes(userRoles)
          resolve()
        }, 500)
      })
    }

    // 退出登录
    const logout = async () => {
      // 模拟退出登录请求
      return new Promise((resolve) => {
        setTimeout(() => {
          userId.value = ''
          username.value = ''
          token.value = ''
          permissions.value = []
          roles.value = []
          userInfo.value = {}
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