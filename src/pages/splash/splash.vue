<template>
  <view class="splash">
    <view class="center">
      <text class="logo">⚡</text>
      <text class="name">电子零件商城</text>
      <text class="version">v{{ version }}</text>
    </view>
    <text class="copyright">© 2026 电子零件商城</text>
  </view>
</template>

<script setup>
import { ref, onMounted } from 'vue'

// 版本号与 manifest.json 的 versionName 保持一致
const version = ref('1.0.0')

onMounted(() => {
  // 启动页停留 2 秒后进入首页
  setTimeout(() => {
    uni.reLaunch({ url: '/pages/index/index' })
  }, 2000)
})
</script>

<style>
.splash {
  position: fixed;
  left: 0;
  top: 0;
  width: 100%;
  height: 100%;
  background: linear-gradient(180deg, #e93b3d 0%, #c22b2d 100%);
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
}
.center {
  display: flex;
  flex-direction: column;
  align-items: center;
}
.logo {
  font-size: 120rpx;
  line-height: 1;
  margin-bottom: 30rpx;
}
.name {
  font-size: 56rpx;
  color: #ffffff;
  font-weight: bold;
  letter-spacing: 6rpx;
}
.version {
  margin-top: 20rpx;
  font-size: 28rpx;
  color: rgba(255, 255, 255, 0.85);
}
.copyright {
  position: absolute;
  bottom: 60rpx;
  font-size: 24rpx;
  color: rgba(255, 255, 255, 0.6);
}
</style>
