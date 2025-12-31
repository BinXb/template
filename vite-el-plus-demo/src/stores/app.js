import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

export const useAppStore = defineStore(
  'app',
  () => {
    // 状态
    const theme = ref('light')
    const sidebarCollapsed = ref(false)
    const language = ref('zh-CN')

    // 计算属性
    const themeClass = computed(() => `theme-${theme.value}`)

    // 方法
    // 切换主题
    const toggleTheme = () => {
      theme.value = theme.value === 'light' ? 'dark' : 'light';
      document.documentElement.className = themeClass.value
    }

    // 初始化主题
    const initTheme = () => {
      document.documentElement.className = themeClass.value
    }

    // 切换侧边栏
    const toggleSidebar = () => {
      sidebarCollapsed.value = !sidebarCollapsed.value
    }

    // 设置语言
    const setLanguage = (lang) => {
      language.value = lang
    }

    return {
      theme,
      sidebarCollapsed,
      language,
      themeClass,
      toggleTheme,
      toggleSidebar,
      setLanguage,
      initTheme
    }
  },
  {
    // 持久化配置
    persist: {
      storage: localStorage,
      key: 'app_store'
    }
  }
)