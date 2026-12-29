<template>
  <view class="page">
    <!-- 顶部区域：搜索框可直接输入搜索，回车/点搜索按钮后带关键词跳搜索结果页 -->
    <view class="top-bar" :style="{ paddingTop: statusBarHeight + 'px' }">
      <view class="search-box">
        <text class="search-icon">🔍</text>
        <input
          class="search-input"
          v-model="keyword"
          placeholder="搜索商品"
          confirm-type="search"
          @confirm="goSearch"
        />
        <view class="search-btn" @tap="goSearch">
          <text class="search-btn-text">搜索</text>
        </view>
      </view>
    </view>

    <!-- 轮播图：占位色块，后续接接口替换 -->
    <swiper class="banner" circular autoplay interval="3000">
      <swiper-item v-for="item in bannerList" :key="item.id">
        <view class="banner-item" :style="{ backgroundColor: item.color }">
          <text class="banner-text">{{ item.title }}</text>
        </view>
      </swiper-item>
    </swiper>

    <!-- 分类宫格：占位入口，暂不跳转 -->
    <view class="cate-grid">
      <view class="cate-item" v-for="item in cateList" :key="item.id">
        <view class="cate-icon" :style="{ backgroundColor: item.color }">
          <text>{{ item.icon }}</text>
        </view>
        <text class="cate-name">{{ item.name }}</text>
      </view>
    </view>

    <!-- 推荐商品列表：两列卡片，图片用占位色块 -->
    <view class="goods-title">
      <text>— 为你推荐 —</text>
    </view>
    <view class="goods-list">
      <view class="goods-card" v-for="item in goodsList" :key="item.id" @click="goDetail(item)">
        <view class="goods-img" :style="{ backgroundColor: item.color }">
          <text class="goods-img-text">商品图</text>
        </view>
        <view class="goods-info">
          <text class="goods-name">{{ item.name }}</text>
          <view class="goods-bottom">
            <text class="goods-price">￥{{ item.price }}</text>
            <text class="goods-sales">已售{{ item.sales }}</text>
          </view>
        </view>
      </view>
    </view>
  </view>
</template>

<script setup>
import { ref } from 'vue'

// 搜索：首页搜索框直接输入，回车或点搜索按钮后带关键词跳搜索结果页执行搜索
const keyword = ref('')
const goSearch = () => {
  const kw = (keyword.value || '').trim()
  uni.navigateTo({
    url: kw ? `/pages/goods/search?keyword=${encodeURIComponent(kw)}` : '/pages/goods/search',
  })
}

// 跳转商品详情页：携带商品 id，详情页据此展示数据
const goDetail = (item) => {
  uni.navigateTo({
    url: `/pages/goods/detail?id=${item.id}`,
  })
}

// 状态栏高度：用于自定义导航时把内容顶到状态栏下面
const statusBarHeight = ref(uni.getSystemInfoSync().statusBarHeight || 0)

// 轮播图占位数据：后续由接口返回替换
const bannerList = ref([
  { id: 1, title: '促销活动占位 1', color: '#e93b3d' },
  { id: 2, title: '促销活动占位 2', color: '#ff9800' },
  { id: 3, title: '促销活动占位 3', color: '#4caf50' },
])

// 分类宫格占位数据：后续由接口返回替换
const cateList = ref([
  { id: 1, name: '分类一', icon: '📦', color: '#ffe1e1' },
  { id: 2, name: '分类二', icon: '👕', color: '#e3f2fd' },
  { id: 3, name: '分类三', icon: '🍎', color: '#e8f5e9' },
  { id: 4, name: '分类四', icon: '📱', color: '#fff3e0' },
  { id: 5, name: '分类五', icon: '💄', color: '#fce4ec' },
  { id: 6, name: '分类六', icon: '🏠', color: '#f3e5f5' },
  { id: 7, name: '分类七', icon: '🎁', color: '#e0f7fa' },
  { id: 8, name: '分类八', icon: '⚽', color: '#fffde7' },
])

// 推荐商品占位数据：后续由接口返回替换
const goodsList = ref([
  { id: 1, name: '商品名称占位，最多两行显示超出省略', price: '99.00', sales: 100, color: '#dcdcdc' },
  { id: 2, name: '商品名称占位二', price: '59.00', sales: 200, color: '#cfd8dc' },
  { id: 3, name: '商品名称占位三', price: '199.00', sales: 300, color: '#d1c4e9' },
  { id: 4, name: '商品名称占位四', price: '29.00', sales: 400, color: '#c8e6c9' },
])
</script>

<style scoped>
/* 页面外层容器：浅灰底，配合各模块白色卡片 */
.page {
  min-height: 100vh;
  background-color: #f5f5f5;
  padding-bottom: 20rpx;
}

/* 顶部区域：白底，内含搜索框 */
.top-bar {
  background-color: #ffffff;
  padding-bottom: 16rpx;
}
/* 搜索框：圆角灰底，内含输入框可直接搜索 */
.search-box {
  display: flex;
  align-items: center;
  height: 64rpx;
  margin: 16rpx 24rpx 0;
  padding: 0 8rpx 0 24rpx;
  background-color: #f2f2f2;
  border-radius: 32rpx;
}
.search-icon {
  font-size: 28rpx;
  margin-right: 12rpx;
}
.search-input {
  flex: 1;
  height: 64rpx;
  font-size: 26rpx;
  color: #333333;
}
.search-btn {
  display: flex;
  align-items: center;
  justify-content: center;
  height: 52rpx;
  padding: 0 24rpx;
  margin-left: 8rpx;
  background-color: #e93b3d;
  border-radius: 26rpx;
}
.search-btn-text {
  font-size: 24rpx;
  color: #ffffff;
}

/* 轮播图：统一样式色块占位 */
.banner {
  height: 300rpx;
  margin: 20rpx 24rpx;
  border-radius: 16rpx;
  overflow: hidden;
}
.banner-item {
  display: flex;
  align-items: center;
  justify-content: center;
  height: 300rpx;
  border-radius: 16rpx;
}
.banner-text {
  font-size: 32rpx;
  color: #ffffff;
}

/* 分类宫格：白底容器，一行四个 */
.cate-grid {
  display: flex;
  flex-wrap: wrap;
  margin: 0 24rpx;
  padding: 20rpx 0;
  background-color: #ffffff;
  border-radius: 16rpx;
}
.cate-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  width: 25%;
  margin-bottom: 20rpx;
}
.cate-icon {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 88rpx;
  height: 88rpx;
  border-radius: 50%;
  font-size: 40rpx;
}
.cate-name {
  margin-top: 10rpx;
  font-size: 24rpx;
  color: #333333;
}

/* 推荐标题 */
.goods-title {
  display: flex;
  justify-content: center;
  margin: 30rpx 0 20rpx;
  font-size: 28rpx;
  color: #666666;
}

/* 商品列表：两列布局，列间距用中间空隙 */
.goods-list {
  display: flex;
  flex-wrap: wrap;
  padding: 0 24rpx;
  justify-content: space-between;
}
.goods-card {
  width: 48%;
  margin-bottom: 20rpx;
  background-color: #ffffff;
  border-radius: 16rpx;
  overflow: hidden;
}
.goods-img {
  display: flex;
  align-items: center;
  justify-content: center;
  height: 320rpx;
}
.goods-img-text {
  font-size: 26rpx;
  color: #999999;
}
.goods-info {
  padding: 16rpx;
}
.goods-name {
  font-size: 26rpx;
  color: #333333;
  /* 超过两行省略 */
  display: -webkit-box;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: 2;
  overflow: hidden;
}
.goods-bottom {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-top: 12rpx;
}
.goods-price {
  font-size: 30rpx;
  color: #e93b3d;
  font-weight: bold;
}
.goods-sales {
  font-size: 22rpx;
  color: #999999;
}
</style>
