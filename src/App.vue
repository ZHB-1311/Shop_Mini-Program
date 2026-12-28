<script>
// App.vue：小程序根组件，只放全局生命周期与全局样式，不放页面结构
export default {
  // 小程序启动时触发一次：读取本地缓存的用户信息
  onLaunch() {
    // 从本地存储取上次登录的用户信息，取不到就是空字符串
    const userInfo = uni.getStorageSync('userInfo')
    // 有用户信息就打印出来，方便调试时确认登录态是否还在
    if (userInfo) {
      console.log('已读取本地登录信息', userInfo)
    }
  },
}
</script>

<style>
/* 全局基础样式：页面统一白底、默认字体大小与文字颜色 */
page {
  background-color: #f5f5f5;
  font-size: 28rpx;
  color: #333333;
}
</style>
