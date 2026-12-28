<template>
  <view class="page">
    <!-- 购物车占位：后续接接口渲染商品列表 -->
    <view class="empty">购物车暂无商品</view>
  </view>
</template>

<script setup>
// 购物车页：暂为占位，后续接入购物车接口与结算逻辑
</script>

<style scoped>
/* 页面外层容器 */
.page {
  padding: 24rpx;
}
/* 空状态文案样式 */
.empty {
  padding: 120rpx 0;
  text-align: center;
  color: #999999;
}
</style>
