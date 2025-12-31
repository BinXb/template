import { createRouter, createWebHistory } from 'vue-router'
import { useUserStore } from '../stores/user'

// 静态路由
const staticRoutes = [
  {
    path: '/',
    redirect: '/dashboard'
  },
  {
    path: '/login',
    name: 'Login',
    component: () => import('../views/Login.vue'),
    meta: {
      title: '登录',
      hidden: true
    }
  },
  {
    path: '/404',
    name: '404',
    component: () => import('../views/404.vue'),
    meta: {
      title: '页面不存在',
      hidden: true
    }
  }
]

// 动态路由（需要权限控制）
const dynamicRoutes = [
  {
    path: '/dashboard',
    name: 'Dashboard',
    component: () => import('../layout/index.vue'),
    meta: {
      title: '仪表盘',
      icon: 'el-icon-menu'
    },
    children: [
      {
        path: '',
        name: 'DashboardIndex',
        component: () => import('../views/Dashboard/index.vue'),
        meta: {
          title: '首页',
          icon: 'el-icon-s-home'
        }
      }
    ]
  },
  {
    path: '/system',
    name: 'System',
    component: () => import('../layout/index.vue'),
    meta: {
      title: '系统管理',
      icon: 'el-icon-setting'
    },
    children: [
      {
        path: 'user',
        name: 'User',
        component: () => import('../views/System/User.vue'),
        meta: {
          title: '用户管理',
          icon: 'el-icon-user'
        }
      },
      {
        path: 'role',
        name: 'Role',
        component: () => import('../views/System/Role.vue'),
        meta: {
          title: '角色管理',
          icon: 'el-icon-s-custom'
        }
      },
      {
        path: 'menu',
        name: 'Menu',
        component: () => import('../views/System/Menu.vue'),
        meta: {
          title: '菜单管理',
          icon: 'el-icon-menu'
        }
      }
    ]
  }
]

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: staticRoutes
})

router.beforeEach(async (to, from, next) => {
  const userStore = useUserStore()
  const token = userStore.token

  document.title = to.meta.title ? `${to.meta.title} - 系统` : '系统'

  if (['/login', '/404'].includes(to.path)) {
    next()
    return
  }

  if (!token) {
    next('/login')
    return
  }
  
  // 判断用户信息是否存在（注意：Pinia state 中的 ref 会自动解包）
  if (!userStore.userInfo || Object.keys(userStore.userInfo).length === 0) {
    try {
      // 获取用户信息 - 动态路由会在 getUserInfo 方法中自动添加
      await userStore.getUserInfo()
      // 重新导航到目标路由
      next({ ...to, replace: true })
    } catch (error) {
      await userStore.logout()
      next('/login')
    }
    return
  }

  next()
})

// 路由拦截器 - 后置守卫
router.afterEach((to, from) => {
  // 可以在这里添加页面访问日志、统计等功能
  console.log(`访问了页面：${to.path}`)
})



export { router, staticRoutes, dynamicRoutes }
