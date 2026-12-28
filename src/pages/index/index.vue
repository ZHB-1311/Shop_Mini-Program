<template>
  <view class="page">
    <!-- 默认首页：仅保留框架自带的最小结构 -->
    <text class="title">商城小程序</text>
  </view>
</template>

<script setup>
// 首页：uni-app Vue3 默认入口页，后续在此开发业务
</script>

<style scoped>
/* 页面外层容器：撑满一屏并居中显示标题 */
.page {
  display: flex;
  align-items: center;
  justify-content: center;
  min-height: 100vh;
}
/* 标题文字样式 */
.title {
  font-size: 36rpx;
  color: #333333;
}
</style>
