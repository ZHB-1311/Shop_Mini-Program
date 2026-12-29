<template>
  <view class="page">
    <!-- 顶部标题栏 -->
    <view class="top-bar">
      <text class="top-title">我的收藏</text>
    </view>

    <!-- 收藏列表：单排商品卡片，右下角加购按钮 -->
    <view class="goods-list">
      <view class="goods-card" v-for="item in favList" :key="item.id">
        <view class="goods-img" :style="{ backgroundColor: item.color }">
          <text class="goods-img-text">{{ item.emoji }}</text>
        </view>
        <view class="goods-info">
          <text class="goods-name">{{ item.name }}</text>
          <view class="goods-tags">
            <text class="tag" v-for="(t, i) in item.tags" :key="i">{{ t }}</text>
          </view>
          <view class="goods-bottom">
            <view class="price-box">
              <text class="price-symbol">¥</text>
              <text class="price">{{ item.price }}</text>
            </view>
            <!-- 加购按钮：点击弹出底部加购弹窗 -->
            <view class="add-cart-btn" @tap="openPopup(item)">
              <text class="add-cart-text">加购</text>
            </view>
          </view>
        </view>
      </view>

      <!-- 空状态 -->
      <view v-if="favList.length === 0" class="empty">
        <text class="empty-icon">⭐</text>
        <text class="empty-text">暂无收藏商品</text>
      </view>
    </view>

    <!-- 底部加购弹窗：展示商品数据 + 加入购物车按钮 -->
    <view v-if="popupShow" class="popup-mask" @tap="closePopup">
      <view class="popup" @tap.stop>
        <view class="popup-header">
          <view class="popup-img" :style="{ backgroundColor: currentGoods.color }">
            <text class="popup-img-text">{{ currentGoods.emoji }}</text>
          </view>
          <view class="popup-info">
            <text class="popup-price">¥{{ currentGoods.price }}</text>
            <text class="popup-name">{{ currentGoods.name }}</text>
          </view>
          <text class="popup-close" @tap="closePopup">✕</text>
        </view>
        <view class="popup-sku">
          <text class="popup-sku-label">规格</text>
          <text class="popup-sku-value">{{ currentGoods.sku }}</text>
        </view>
        <view class="popup-btn" @tap="confirmAddCart">
          <text class="popup-btn-text">加入购物车</text>
        </view>
      </view>
    </view>
  </view>
</template>

<script setup>
import { ref } from 'vue'

// 收藏商品占位数据：后续接接口替换
const favList = ref([
  { id: 1, name: '无线蓝牙耳机 超长续航 入耳式运动降噪', price: '59.9', emoji: '🎧', color: '#ffe3e3', tags: ['包邮', '新品'], sku: '黑色 标准版' },
  { id: 2, name: '智能手表 运动计步 心率监测 防水', price: '129.0', emoji: '⌚', color: '#e3f0ff', tags: ['百亿补贴'], sku: '星空灰' },
  { id: 3, name: '不锈钢保温杯 大容量便携水杯', price: '19.9', emoji: '🥤', color: '#fff5d6', tags: ['包邮'], sku: '500ml 银色' },
])

// 加购弹窗状态与当前商品
const popupShow = ref(false)
const currentGoods = ref({})
const openPopup = (item) => {
  currentGoods.value = item
  popupShow.value = true
}
const closePopup = () => {
  popupShow.value = false
}

// 确认加入购物车：占位提示，后续接接口
const confirmAddCart = () => {
  popupShow.value = false
  uni.showToast({ title: '已加入购物车（占位）', icon: 'none' })
}
</script>

<style scoped>
/* 页面外层容器：浅灰底 */
.page {
  min-height: 100vh;
  background-color: #f5f5f5;
  padding-bottom: 40rpx;
}

/* 顶部标题栏 */
.top-bar {
  display: flex;
  align-items: center;
  height: 88rpx;
  padding: 0 24rpx;
  background-color: #ffffff;
}
.top-title {
  font-size: 34rpx;
  font-weight: bold;
  color: #333333;
}

/* 收藏列表：单排卡片 */
.goods-list {
  margin: 20rpx 24rpx;
  background-color: #ffffff;
  border-radius: 16rpx;
  padding: 0 24rpx;
}
.goods-card {
  display: flex;
  padding: 24rpx 0;
  border-bottom: 1rpx solid #f2f2f2;
}
.goods-card:last-child {
  border-bottom: none;
}

/* 商品图占位 */
.goods-img {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 200rpx;
  height: 200rpx;
  border-radius: 12rpx;
  flex-shrink: 0;
}
.goods-img-text {
  font-size: 60rpx;
}

/* 商品信息 */
.goods-info {
  flex: 1;
  margin-left: 20rpx;
  display: flex;
  flex-direction: column;
  overflow: hidden;
}
.goods-name {
  font-size: 26rpx;
  color: #333333;
  display: -webkit-box;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: 2;
  overflow: hidden;
}
.goods-tags {
  display: flex;
  margin-top: 12rpx;
}
.tag {
  margin-right: 12rpx;
  padding: 4rpx 12rpx;
  font-size: 20rpx;
  color: #e93b3d;
  background-color: #fdeeee;
  border-radius: 6rpx;
}
.goods-bottom {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-top: auto;
}
.price-box {
  display: flex;
  align-items: baseline;
}
.price-symbol {
  font-size: 24rpx;
  color: #e93b3d;
}
.price {
  font-size: 34rpx;
  color: #e93b3d;
  font-weight: bold;
}
/* 加购按钮：卡片右下角 */
.add-cart-btn {
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 10rpx 32rpx;
  background-color: #e93b3d;
  border-radius: 30rpx;
}
.add-cart-text {
  font-size: 24rpx;
  color: #ffffff;
}

/* 空状态 */
.empty {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 120rpx 0;
}
.empty-icon {
  font-size: 80rpx;
}
.empty-text {
  margin-top: 20rpx;
  font-size: 26rpx;
  color: #999999;
}

/* 底部弹窗：遮罩 + 白底面板 */
.popup-mask {
  position: fixed;
  left: 0;
  top: 0;
  right: 0;
  bottom: 0;
  background-color: rgba(0, 0, 0, 0.5);
  z-index: 999;
}
.popup {
  position: absolute;
  left: 0;
  right: 0;
  bottom: 0;
  background-color: #ffffff;
  border-radius: 24rpx 24rpx 0 0;
  padding: 32rpx 24rpx;
}
.popup-header {
  display: flex;
  align-items: flex-start;
}
.popup-img {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 160rpx;
  height: 160rpx;
  border-radius: 12rpx;
  flex-shrink: 0;
}
.popup-img-text {
  font-size: 48rpx;
}
.popup-info {
  flex: 1;
  margin-left: 20rpx;
  overflow: hidden;
}
.popup-price {
  font-size: 36rpx;
  color: #e93b3d;
  font-weight: bold;
}
.popup-name {
  display: block;
  margin-top: 12rpx;
  font-size: 26rpx;
  color: #333333;
}
.popup-close {
  font-size: 32rpx;
  color: #999999;
  padding: 0 8rpx;
}
.popup-sku {
  display: flex;
  align-items: center;
  margin-top: 32rpx;
  padding: 20rpx;
  background-color: #f7f7f7;
  border-radius: 12rpx;
}
.popup-sku-label {
  font-size: 26rpx;
  color: #999999;
  margin-right: 24rpx;
}
.popup-sku-value {
  font-size: 26rpx;
  color: #333333;
}
.popup-btn {
  display: flex;
  align-items: center;
  justify-content: center;
  height: 84rpx;
  margin-top: 32rpx;
  background-color: #e93b3d;
  border-radius: 42rpx;
}
.popup-btn-text {
  font-size: 30rpx;
  color: #ffffff;
}
</style>
