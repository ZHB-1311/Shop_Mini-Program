<template>
  <view class="page">
    <!-- 商品轮播图：占位色块，后续接接口替换 -->
    <swiper class="banner" circular autoplay interval="3000">
      <swiper-item v-for="(color, index) in goods.bannerColors" :key="index">
        <view class="banner-item" :style="{ backgroundColor: color }">
          <text class="banner-text">商品图 {{ index + 1 }}</text>
        </view>
      </swiper-item>
    </swiper>

    <!-- 价格与标题区域：白底卡片 -->
    <view class="info-card">
      <view class="price-row">
        <text class="price">￥{{ goods.price }}</text>
        <text class="sales">已售{{ goods.sales }}件</text>
      </view>
      <text class="name">{{ goods.name }}</text>
      <view class="tags">
        <text class="tag" v-for="(tag, index) in goods.tags" :key="index">{{ tag }}</text>
      </view>
    </view>

    <!-- 规格选择：占位入口，点击暂无动作 -->
    <view class="sku-card">
      <text class="sku-label">规格</text>
      <text class="sku-value">默认规格（占位）</text>
      <text class="sku-arrow">›</text>
    </view>

    <!-- 服务说明：占位静态文案 -->
    <view class="service-card">
      <text class="service-item" v-for="(s, index) in goods.services" :key="index">✓ {{ s }}</text>
    </view>

    <!-- 商品详情：图文占位区，后续接富文本/图片接口 -->
    <view class="detail-card">
      <view class="detail-title">
        <text>— 商品详情 —</text>
      </view>
      <view class="detail-img" v-for="(color, index) in goods.detailColors" :key="index" :style="{ backgroundColor: color }">
        <text class="detail-img-text">详情图 {{ index + 1 }}</text>
      </view>
    </view>

    <!-- 底部操作栏：左侧收藏/购物车图标入口 + 右侧加入购物车/立即购买按钮 -->
    <view class="bottom-bar">
      <view class="bar-icon-item" @tap="toggleFav">
        <text class="bar-icon" :class="{ 'bar-icon-active': isFav }">{{ isFav ? '❤' : '🤍' }}</text>
        <text class="bar-icon-name" :class="{ 'bar-icon-name-active': isFav }">收藏</text>
      </view>
      <view class="bar-icon-item" @tap="goCart">
        <text class="bar-icon">🛒</text>
        <text class="bar-icon-name">购物车</text>
      </view>
      <view class="bar-btn cart" @tap="addCart">
        <text>加入购物车</text>
      </view>
      <view class="bar-btn buy" @tap="toastPlaceholder('立即购买（占位）')">
        <text>立即购买</text>
      </view>
    </view>
  </view>
</template>

<script setup>
import { ref } from 'vue'
import { onLoad } from '@dcloudio/uni-app'

// 商品占位数据：后续接接口时用 onLoad 里拿到的 id 请求替换
const goods = ref({
  id: '',
  name: '商品名称占位：这是一个用于查看布局效果的商品详情页占位标题，最多两行超出省略',
  price: '99.00',
  sales: 100,
  tags: ['包邮', '七天无理由', '正品保障'],
  services: ['官方自营 · 品质保障', '48小时内发货', '破损包退'],
  bannerColors: ['#dcdcdc', '#cfd8dc', '#d1c4e9'],
  detailColors: ['#ececec', '#e0e0e0', '#d6d6d6'],
})

// 页面加载：接收首页传来的商品 id（暂未用其请求接口）
onLoad((options) => {
  goods.value.id = options.id || ''
})

// 收藏状态：占位本地切换，后续接接口
const isFav = ref(false)
const toggleFav = () => {
  isFav.value = !isFav.value
  uni.showToast({ title: isFav.value ? '已收藏（占位）' : '已取消收藏（占位）', icon: 'none' })
}

// 跳转购物车页
const goCart = () => {
  uni.navigateTo({ url: '/pages/cart/cart' })
}

// 加入购物车：占位提示，后续接接口
const addCart = () => {
  uni.showToast({ title: '已加入购物车（占位）', icon: 'none' })
}
</script>

<style scoped>
/* 页面外层容器：浅灰底，底部留出操作栏高度 */
.page {
  min-height: 100vh;
  background-color: #f5f5f5;
  padding-bottom: 120rpx;
}

/* 商品轮播图占位 */
.banner {
  height: 750rpx;
  background-color: #ffffff;
}
.banner-item {
  display: flex;
  align-items: center;
  justify-content: center;
  height: 750rpx;
}
.banner-text {
  font-size: 28rpx;
  color: #999999;
}

/* 价格与标题卡片 */
.info-card {
  margin: 20rpx 24rpx;
  padding: 24rpx;
  background-color: #ffffff;
  border-radius: 16rpx;
}
.price-row {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
}
.price {
  font-size: 40rpx;
  color: #e93b3d;
  font-weight: bold;
}
.sales {
  font-size: 24rpx;
  color: #999999;
}
.name {
  display: block;
  margin-top: 16rpx;
  font-size: 30rpx;
  color: #333333;
  /* 超过两行省略 */
  display: -webkit-box;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: 2;
  overflow: hidden;
}
.tags {
  display: flex;
  margin-top: 16rpx;
}
.tag {
  margin-right: 16rpx;
  padding: 4rpx 16rpx;
  font-size: 22rpx;
  color: #e93b3d;
  background-color: #fdeeee;
  border-radius: 8rpx;
}

/* 规格选择行 */
.sku-card {
  display: flex;
  align-items: center;
  margin: 0 24rpx 20rpx;
  padding: 24rpx;
  background-color: #ffffff;
  border-radius: 16rpx;
}
.sku-label {
  font-size: 26rpx;
  color: #999999;
  margin-right: 30rpx;
}
.sku-value {
  flex: 1;
  font-size: 26rpx;
  color: #333333;
}
.sku-arrow {
  font-size: 32rpx;
  color: #cccccc;
}

/* 服务说明行 */
.service-card {
  display: flex;
  justify-content: space-between;
  margin: 0 24rpx 20rpx;
  padding: 24rpx;
  background-color: #ffffff;
  border-radius: 16rpx;
}
.service-item {
  font-size: 22rpx;
  color: #666666;
}

/* 商品详情卡片 */
.detail-card {
  margin: 0 24rpx;
  padding-bottom: 24rpx;
  background-color: #ffffff;
  border-radius: 16rpx;
  overflow: hidden;
}
.detail-title {
  display: flex;
  justify-content: center;
  padding: 24rpx 0;
  font-size: 28rpx;
  color: #666666;
}
.detail-img {
  display: flex;
  align-items: center;
  justify-content: center;
  height: 400rpx;
  margin: 0 24rpx 20rpx;
  border-radius: 8rpx;
}
.detail-img-text {
  font-size: 26rpx;
  color: #999999;
}

/* 底部操作栏：固定悬浮 */
.bottom-bar {
  position: fixed;
  left: 0;
  right: 0;
  bottom: 0;
  display: flex;
  align-items: center;
  height: 100rpx;
  background-color: #ffffff;
  box-shadow: 0 -2rpx 10rpx rgba(0, 0, 0, 0.05);
}
/* 左侧图标入口：收藏 / 购物车 */
.bar-icon-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  width: 110rpx;
  height: 100rpx;
}
.bar-icon {
  font-size: 36rpx;
  line-height: 1;
}
.bar-icon-active {
  color: #e93b3d;
}
.bar-icon-name {
  margin-top: 4rpx;
  font-size: 20rpx;
  color: #666666;
}
.bar-icon-name-active {
  color: #e93b3d;
}
.bar-btn {
  display: flex;
  align-items: center;
  justify-content: center;
  flex: 1;
  height: 100rpx;
  font-size: 30rpx;
  color: #ffffff;
}
.bar-btn.cart {
  background-color: #ff9800;
}
.bar-btn.buy {
  background-color: #e93b3d;
}
</style>
