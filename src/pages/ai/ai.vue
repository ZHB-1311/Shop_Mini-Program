<template>
  <view class="page">
    <!-- 顶部导航区 -->
    <view class="navbar">
      <view class="nav-btn" @tap="toast('聊天记录')">
        <text class="nav-icon">🕘</text>
        <text class="nav-text">聊天记录</text>
      </view>
      <view class="nav-btn" @tap="toast('新建会话')">
        <text class="nav-icon">✚</text>
        <text class="nav-text">新建会话</text>
      </view>
    </view>

    <!-- 中间搜索框 -->
    <view class="center">
      <view class="search-box">
        <text class="search-icon">🔍</text>
        <input
          class="search-input"
          v-model="question"
          placeholder="有问题，尽管问"
          confirm-type="send"
          @confirm="onSend"
        />
        <view class="send-btn" @tap="onSend">
          <text class="send-text">发送</text>
        </view>
      </view>
      <view class="model-tag" @tap="toast('切换模型')">
        <text class="model-text">deepseek-flash</text>
        <text class="model-arrow">▾</text>
      </view>
    </view>

  </view>
</template>

<script setup>
import { ref } from 'vue'

// 搜索框输入内容
const question = ref('')

// 发送（占位：后续接 deepseek 接口）
function onSend() {
  if (!question.value.trim()) {
    uni.showToast({ title: '请输入内容', icon: 'none' })
    return
  }
  uni.showToast({ title: '发送（占位）', icon: 'none' })
  question.value = ''
}

// 顶部按钮占位提示
function toast(name) {
  uni.showToast({ title: name + '（占位）', icon: 'none' })
}
</script>

<style scoped>
/* 页面外层：占满一屏，相对定位方便右上/右下角元素 */
.page {
  position: relative;
  min-height: 100vh;
  background-color: #f7f7f7;
}

/* 顶部导航区：右上角两个按钮 */
.navbar {
  position: absolute;
  top: 20rpx;
  right: 24rpx;
  display: flex;
  gap: 20rpx;
}
.nav-btn {
  display: flex;
  align-items: center;
  gap: 8rpx;
  padding: 10rpx 20rpx;
  background-color: #ffffff;
  border-radius: 32rpx;
  box-shadow: 0 2rpx 8rpx rgba(0, 0, 0, 0.06);
}
.nav-icon {
  font-size: 26rpx;
  color: #e93b3d;
}
.nav-text {
  font-size: 24rpx;
  color: #333333;
}

/* 中间区域：搜索框 + 独立一行的模型标识 */
.center {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  min-height: 100vh;
}
.search-box {
  display: flex;
  align-items: center;
  width: 600rpx;
  padding: 16rpx 24rpx;
  background-color: #ffffff;
  border-radius: 44rpx;
  box-shadow: 0 4rpx 16rpx rgba(0, 0, 0, 0.08);
}
.search-icon {
  font-size: 30rpx;
  margin-right: 16rpx;
}
.search-input {
  flex: 1;
  font-size: 28rpx;
  color: #333333;
}
.send-btn {
  margin-left: 16rpx;
  padding: 10rpx 28rpx;
  background-color: #e93b3d;
  border-radius: 32rpx;
}
.send-text {
  font-size: 24rpx;
  color: #ffffff;
}

/* 模型标识：单独一行，居中在搜索框下方（后期做切换功能） */
.model-tag {
  display: flex;
  align-items: center;
  gap: 4rpx;
  padding: 8rpx 20rpx;
  margin-top: 20rpx;
  background-color: #f5f5f5;
  border-radius: 24rpx;
}
.model-text {
  font-size: 22rpx;
  color: #666666;
}
.model-arrow {
  font-size: 20rpx;
  color: #999999;
}
</style>
