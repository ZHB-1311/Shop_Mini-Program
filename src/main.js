// 引入 Vue3 用于小程序端的应用创建函数（uni-app 小程序必须用 createSSRApp）
import { createSSRApp } from 'vue'
// 引入 Pinia 状态管理库，用于跨页面共享登录信息、购物车数量等
import * as Pinia from 'pinia'
// 引入根组件 App.vue
import App from './App.vue'

// createApp：uni-app Vue3 约定的应用入口，返回 app 实例与 Pinia
export function createApp() {
  // 创建应用实例，传入根组件
  const app = createSSRApp(App)
  // 注册 Pinia 状态管理，createPinia() 会生成全新的 store 容器
  app.use(Pinia.createPinia())
  // 返回应用实例，同时把 Pinia 暴露给 uni-app（H5 端需要）
  return {
    app,
    Pinia,
  }
}
