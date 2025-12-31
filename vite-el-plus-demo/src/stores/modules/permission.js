import { defineStore } from 'pinia'
import { ref } from 'vue'
// 导入路由相关配置
import { router, dynamicRoutes } from '../../router'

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

export const usePermissionStore = defineStore(
  'permission',
  () => {
    // 状态
    const routes = ref([])
    const addRoutes = ref([])
    const dynamicRoutesAdded = ref(false)

    // 方法
    // 生成可访问的路由
    const generateRoutes = (roles) => {
      return new Promise(resolve => {
        let accessedRoutes
        if (roles.includes('admin')) {
          accessedRoutes = dynamicRoutes || []
        } else {
          accessedRoutes = filterRoutesByRoles(dynamicRoutes, roles)
        }
        
        addRoutes.value = accessedRoutes
        routes.value = accessedRoutes
        resolve(accessedRoutes)
      })
    }

    // 动态添加路由
    const addDynamicRoutes = async (roles) => {
      console.log('=== 开始添加动态路由 ===')
      // 防止重复添加路由
      if (dynamicRoutesAdded.value) {
        console.log('动态路由已添加，跳过')
        return
      }
      
      // 生成可访问的路由
      const accessedRoutes = await generateRoutes(roles)
      // 添加到路由实例
      accessedRoutes.forEach(route => {
        router.addRoute(route)
      })
      
      // 最后添加404路由，确保匹配不到的路由都重定向到404
      router.addRoute({
        path: '/:pathMatch(.*)*',
        redirect: '/404'
      })
      dynamicRoutesAdded.value = true
      console.log('=== 动态路由添加完成 ===')
    }

    // 重置路由
    const resetRoutes = () => {
      // 移除所有动态添加的路由
      addRoutes.value.forEach(route => {
        const name = route.name
        if (name) {
          router.removeRoute(name)
        }
      })
      // 重置状态
      routes.value = []
      addRoutes.value = []
      dynamicRoutesAdded.value = false
    }

    return {
      // 状态
      routes,
      addRoutes,
      dynamicRoutesAdded,
      // 方法
      generateRoutes,
      addDynamicRoutes,
      resetRoutes
    }
  }
)