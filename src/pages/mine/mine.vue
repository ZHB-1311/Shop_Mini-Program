<template>
  <view class="page">
    <!-- 用户信息卡：未登录点击登录，已登录展示昵称、可退出 -->
    <view class="user-card" @tap="onUserCardTap">
      <view class="avatar">
        <text class="avatar-icon">{{ userInfo && userInfo.avatar ? '' : '👤' }}</text>
        <image v-if="userInfo && userInfo.avatar" class="avatar-img" :src="userInfo.avatar" />
      </view>
      <view class="user-info">
        <text class="nickname">{{ userInfo ? userInfo.nickname : '未登录' }}</text>
        <text class="desc">{{ userInfo ? '点击退出登录' : '点击登录查看更多信息' }}</text>
      </view>
      <text class="arrow">›</text>
    </view>

    <!-- 订单入口：四个状态图标，点击暂无动作 -->
    <view class="order-card">
      <view class="order-header">
        <text class="order-title">我的订单</text>
        <text class="order-all">全部订单 ›</text>
      </view>
      <view class="order-grid">
        <view class="order-item" v-for="item in orderList" :key="item.id">
          <view class="order-icon" :style="{ backgroundColor: item.color }">
            <text>{{ item.icon }}</text>
          </view>
          <text class="order-name">{{ item.name }}</text>
        </view>
      </view>
    </view>

    <!-- 功能菜单列表：占位入口，后续接对应页面 -->
    <view class="menu-card">
      <view class="menu-item" v-for="item in menuList" :key="item.id" @tap="onMenuTap(item)">
        <view class="menu-left">
          <text class="menu-icon" :style="{ backgroundColor: item.color }">{{ item.icon }}</text>
          <text class="menu-name">{{ item.name }}</text>
        </view>
        <text class="menu-arrow">›</text>
      </view>
    </view>
  </view>
</template>

<script setup>
// 订单状态占位数据：后续由接口返回数量并跳转对应订单列表
const orderList = ref([
  { id: 1, name: '待付款', icon: '💰', color: '#fff3e0' },
  { id: 2, name: '待发货', icon: '📦', color: '#e3f2fd' },
  { id: 3, name: '待收货', icon: '🚚', color: '#e8f5e9' },
  { id: 4, name: '退换/售后', icon: '🔄', color: '#fce4ec' },
])

// 菜单点击：收货地址已接页面，其余占位
function onMenuTap(item) {
  if (item.path) {
    uni.navigateTo({ url: item.path })
    return
  }
  uni.showToast({ title: item.name + '（占位）', icon: 'none' })
}

// 功能菜单占位数据：后续逐项接页面
const menuList = ref([
  { id: 1, name: '收货地址', icon: '📍', color: '#ffe1e1', path: '/pages/address/address' },
  { id: 2, name: '优惠券', icon: '🎟️', color: '#fffde7' },
  { id: 3, name: '购物车', icon: '🛒', color: '#fff8e1', path: '/pages/cart/cart' },
  { id: 4, name: '我的收藏', icon: '⭐', color: '#fff3e0', path: '/pages/favorite/favorite' },
  { id: 5, name: '联系客服', icon: '💬', color: '#e3f2fd' },
  { id: 6, name: '设置', icon: '⚙️', color: '#f3e5f5' },
])

import { ref } from 'vue'
import { isLoggedIn, getUserInfo, login, logout } from '../../api/auth.js'

// 登录态：从本地缓存读取，点击用户卡触发登录/退出
const userInfo = ref(getUserInfo())

// 用户卡点击：未登录执行登录，已登录确认后退出
async function onUserCardTap() {
  if (isLoggedIn()) {
    const confirm = await new Promise((resolve) => {
      uni.showModal({
        title: '提示',
        content: '确定退出登录吗？',
        success: (res) => resolve(res.confirm),
      })
    })
    if (!confirm) return
    logout()
    userInfo.value = null
    uni.showToast({ title: '已退出登录', icon: 'none' })
    return
  }
  try {
    uni.showLoading({ title: '登录中' })
    await login()
    userInfo.value = getUserInfo() || { nickname: '微信用户', avatar: '' }
    uni.hideLoading()
    uni.showToast({ title: '登录成功', icon: 'success' })
  } catch (e) {
    uni.hideLoading()
    uni.showToast({ title: '登录失败，请重试', icon: 'none' })
  }
}
</script>

<style scoped>
/* 页面外层容器：浅灰底，底部留出 tabBar 高度 */
.page {
  min-height: 100vh;
  background-color: #f5f5f5;
  padding-bottom: 40rpx;
}

/* 用户信息卡：红色头部延伸到状态栏下方，占位头像 */
.user-card {
  display: flex;
  align-items: center;
  padding: 60rpx 32rpx 50rpx;
  background: linear-gradient(180deg, #e93b3d 0%, #f06a6b 100%);
}
.avatar {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 120rpx;
  height: 120rpx;
  background-color: #ffffff;
  border-radius: 50%;
  margin-right: 24rpx;
}
.avatar-icon {
  font-size: 56rpx;
}
.avatar-img {
  position: absolute;
  width: 120rpx;
  height: 120rpx;
  border-radius: 50%;
}
.user-info {
  flex: 1;
}
.nickname {
  display: block;
  font-size: 34rpx;
  color: #ffffff;
  font-weight: bold;
}
.desc {
  display: block;
  margin-top: 10rpx;
  font-size: 24rpx;
  color: rgba(255, 255, 255, 0.8);
}
.arrow {
  font-size: 40rpx;
  color: rgba(255, 255, 255, 0.8);
}

/* 订单卡片：上移压住红色头部，形成叠层效果 */
.order-card {
  margin: -40rpx 24rpx 20rpx;
  padding: 24rpx;
  background-color: #ffffff;
  border-radius: 16rpx;
  position: relative;
}
.order-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 30rpx;
}
.order-title {
  font-size: 30rpx;
  color: #333333;
  font-weight: bold;
}
.order-all {
  font-size: 24rpx;
  color: #999999;
}
.order-grid {
  display: flex;
}
.order-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  flex: 1;
}
.order-icon {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 80rpx;
  height: 80rpx;
  border-radius: 50%;
  font-size: 36rpx;
}
.order-name {
  margin-top: 12rpx;
  font-size: 24rpx;
  color: #333333;
}

/* 功能菜单卡片：白底列表行 */
.menu-card {
  margin: 0 24rpx;
  padding: 0 24rpx;
  background-color: #ffffff;
  border-radius: 16rpx;
}
.menu-item {
  display: flex;
  align-items: center;
  justify-content: space-between;
  height: 100rpx;
  /* 分隔线：最后一行不显示 */
  border-bottom: 1rpx solid #f2f2f2;
}
.menu-item:last-child {
  border-bottom: none;
}
.menu-left {
  display: flex;
  align-items: center;
}
.menu-icon {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 56rpx;
  height: 56rpx;
  border-radius: 12rpx;
  font-size: 28rpx;
  margin-right: 20rpx;
}
.menu-name {
  font-size: 28rpx;
  color: #333333;
}
.menu-arrow {
  font-size: 32rpx;
  color: #cccccc;
}
</style>
