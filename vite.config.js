// vite.config.js：Vite 构建配置，加载 uni-app 官方插件以支持小程序平台编译
import { defineConfig } from 'vite'
// uni 插件负责把 Vue 单文件组件编译成微信小程序可识别的 wxml/wxss/js/json
import uni from '@dcloudio/vite-plugin-uni'

// 导出配置：当前只启用 uni 插件，后续需要代理等能力再加 server 配置
export default defineConfig({
  plugins: [uni()],
})
