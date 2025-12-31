import { createApp } from 'vue'
import ElementPlus from 'element-plus'
import 'element-plus/dist/index.css'
import App from './App.vue'

// 引入全局 SCSS
import './styles/main.scss'

// 导入pinia
import pinia from './stores' // 导入pinia实例
import { useAppStore } from './stores/app' // 导入app store

// 导入路由
import { router } from './router'

const app = createApp(App)
app.use(ElementPlus).use(pinia).use(router)
app.mount('#app')

// 初始化主题
const appStore = useAppStore()
appStore.initTheme()
