<template>
  <view class="page">
    <!-- 首页占位结构：后续替换为轮播图、公告、商品推荐 -->
    <view class="hero">
      <text class="hero-title">商城小程序</text>
      <text class="hero-desc">uni-app Vue3 + Vite 骨架已就绪</text>
    </view>
  </view>
</template>

<script setup>
// 首页：最小占位页，验证编译与 tabBar 跳转是否正常

// 首页标题文案，后续可改为读取后台配置
const title = '首页'
</script>

<style scoped>
/* 页面外层容器：撑满一屏并给上下留白 */
.page {
  padding: 24rpx;
}
/* 顶部占位卡片 */
.hero {
  display: flex;
  flex-direction: column;
  padding: 40rpx;
  background-color: #ffffff;
  border-radius: 16rpx;
}
/* 卡片主标题 */
.hero-title {
  font-size: 40rpx;
  font-weight: bold;
  margin-bottom: 12rpx;
}
/* 卡片副标题 */
.hero-desc {
  font-size: 26rpx;
  color: #999999;
}
</style>
