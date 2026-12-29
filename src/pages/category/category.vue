<template>
  <view class="page">
    <!-- 顶部搜索框：点击跳搜索结果页 -->
    <view class="search-box" @click="goSearch">
      <text class="search-icon">🔍</text>
      <text class="search-placeholder">搜索商品</text>
    </view>

    <!-- 左右分栏区域：搜索框下方占满剩余高度 -->
    <view class="body">
      <!-- 左侧一级菜单：占 1/4 宽，点击切换右侧二级分类 -->
      <scroll-view class="menu" scroll-y>
        <view
          class="menu-item"
          :class="{ active: currentMenuId === item.id }"
          v-for="item in menuList"
          :key="item.id"
          @click="selectMenu(item.id)"
        >
          <text class="menu-name">{{ item.name }}</text>
        </view>
      </scroll-view>

      <!-- 右侧二级分类：占 3/4 宽，两列网格，暂不跳转 -->
      <scroll-view class="content" scroll-y>
        <view class="content-title">
          <text>{{ currentMenuName }}（占位）</text>
        </view>
        <view class="cate-grid">
          <view class="cate-item" v-for="sub in currentSubList" :key="sub.id" @click="goSearch(sub)">
            <view class="cate-icon" :style="{ backgroundColor: sub.color }">
              <text>{{ sub.icon }}</text>
            </view>
            <text class="cate-name">{{ sub.name }}</text>
          </view>
        </view>
      </scroll-view>
    </view>
  </view>
</template>

<script setup>
import { ref, computed } from 'vue'

// 当前选中的一级菜单 id
const currentMenuId = ref(1)

// 一级菜单占位数据：后续由接口返回替换
const menuList = ref([
  { id: 1, name: '美食' },
  { id: 2, name: '服装' },
  { id: 3, name: '生鲜' },
  { id: 4, name: '数码' },
  { id: 5, name: '美妆' },
  { id: 6, name: '家居' },
  { id: 7, name: '玩具' },
  { id: 8, name: '运动' },
])

// 二级分类占位数据：结构为 { 一级菜单id: [二级项] }，后续由接口返回替换
const subCateMap = ref({
  1: [
    { id: 11, name: '零食', icon: '🍪', color: '#ffe1e1' },
    { id: 12, name: '饮料', icon: '🥤', color: '#e3f2fd' },
    { id: 13, name: '茶叶', icon: '🍵', color: '#e8f5e9' },
    { id: 14, name: '粮油', icon: '🍚', color: '#fff3e0' },
    { id: 15, name: '休闲食品', icon: '🍿', color: '#fce4ec' },
    { id: 16, name: '进口食品', icon: '🍫', color: '#f3e5f5' },
  ],
  2: [
    { id: 21, name: '男装', icon: '👔', color: '#e0f7fa' },
    { id: 22, name: '女装', icon: '👗', color: '#fffde7' },
    { id: 23, name: '童装', icon: '🧒', color: '#ffe1e1' },
    { id: 24, name: '内衣', icon: '🧦', color: '#e3f2fd' },
  ],
  3: [
    { id: 31, name: '水果', icon: '🍎', color: '#e8f5e9' },
    { id: 32, name: '蔬菜', icon: '🥬', color: '#e8f5e9' },
    { id: 33, name: '肉禽', icon: '🥩', color: '#ffe1e1' },
    { id: 34, name: '水产', icon: '🐟', color: '#e3f2fd' },
  ],
  4: [
    { id: 41, name: '手机', icon: '📱', color: '#e3f2fd' },
    { id: 42, name: '电脑', icon: '💻', color: '#f3e5f5' },
    { id: 43, name: '耳机', icon: '🎧', color: '#e0f7fa' },
    { id: 44, name: '配件', icon: '🔌', color: '#fff3e0' },
  ],
  5: [
    { id: 51, name: '护肤', icon: '🧴', color: '#fce4ec' },
    { id: 52, name: '彩妆', icon: '💄', color: '#fce4ec' },
    { id: 53, name: '香水', icon: '🌸', color: '#f3e5f5' },
  ],
  6: [
    { id: 61, name: '厨具', icon: '🍳', color: '#fff3e0' },
    { id: 62, name: '家纺', icon: '🛏️', color: '#f3e5f5' },
    { id: 63, name: '清洁', icon: '🧹', color: '#e8f5e9' },
    { id: 64, name: '装饰', icon: '🖼️', color: '#fffde7' },
  ],
  7: [
    { id: 71, name: '积木', icon: '🧱', color: '#ffe1e1' },
    { id: 72, name: '毛绒', icon: '🧸', color: '#fff3e0' },
    { id: 73, name: '模型', icon: '🚗', color: '#e3f2fd' },
  ],
  8: [
    { id: 81, name: '球类', icon: '⚽', color: '#e8f5e9' },
    { id: 82, name: '健身', icon: '🏋️', color: '#e0f7fa' },
    { id: 83, name: '户外', icon: '⛺', color: '#fffde7' },
    { id: 84, name: '骑行', icon: '🚴', color: '#e3f2fd' },
  ],
})

// 当前选中菜单的名称
const currentMenuName = computed(() => {
  const menu = menuList.value.find((m) => m.id === currentMenuId.value)
  return menu ? menu.name : ''
})

// 当前选中菜单对应的二级分类列表
const currentSubList = computed(() => {
  return subCateMap.value[currentMenuId.value] || []
})

// 跳转搜索结果页：带二级分类名作为筛选条件，不带参数则显示全部
const goSearch = (sub) => {
  const cat = sub ? '?cat=' + encodeURIComponent(sub.name) : ''
  uni.navigateTo({
    url: '/pages/goods/search' + cat,
  })
}

// 切换一级菜单：更新选中 id，右侧列表随之变化
const selectMenu = (id) => {
  currentMenuId.value = id
}
</script>

<style scoped>
/* 页面外层容器：纵向布局（搜索框 + 左右分栏），占满一屏 */
.page {
  display: flex;
  flex-direction: column;
  height: 100vh;
  overflow: hidden;
}

/* 顶部搜索框：白底圆角灰框，占位不触发搜索 */
.search-box {
  display: flex;
  align-items: center;
  height: 64rpx;
  margin: 16rpx 24rpx;
  padding: 0 24rpx;
  background-color: #f2f2f2;
  border-radius: 32rpx;
}
.search-icon {
  font-size: 28rpx;
  margin-right: 12rpx;
}
.search-placeholder {
  font-size: 26rpx;
  color: #999999;
}

/* 左右分栏区域：占搜索框以下的剩余高度 */
.body {
  flex: 1;
  display: flex;
  overflow: hidden;
}

/* 左侧菜单：占 1/4 宽，白底 */
.menu {
  width: 25%;
  height: 100%;
  background-color: #ffffff;
}
.menu-item {
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  height: 100rpx;
}
/* 选中态：左侧红色竖条 + 高亮文字 */
.menu-item.active {
  background-color: #f5f5f5;
}
.menu-item.active::before {
  content: '';
  position: absolute;
  left: 0;
  top: 50%;
  transform: translateY(-50%);
  width: 6rpx;
  height: 48rpx;
  background-color: #e93b3d;
  border-radius: 0 4rpx 4rpx 0;
}
.menu-name {
  font-size: 26rpx;
  color: #333333;
}
.menu-item.active .menu-name {
  color: #e93b3d;
  font-weight: bold;
}

/* 右侧内容区：占剩余 3/4 宽 */
.content {
  flex: 1;
  height: 100%;
  padding: 20rpx;
  box-sizing: border-box;
}
.content-title {
  display: flex;
  justify-content: center;
  margin-bottom: 20rpx;
  font-size: 26rpx;
  color: #666666;
}

/* 二级分类网格：一行三个 */
.cate-grid {
  display: flex;
  flex-wrap: wrap;
  padding: 20rpx 0;
  background-color: #ffffff;
  border-radius: 16rpx;
}
.cate-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  width: 33.33%;
  margin-bottom: 30rpx;
}
.cate-icon {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 96rpx;
  height: 96rpx;
  border-radius: 50%;
  font-size: 44rpx;
}
.cate-name {
  margin-top: 12rpx;
  padding: 0 10rpx;
  font-size: 24rpx;
  color: #333333;
  /* 单行超出省略 */
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  max-width: 100%;
}
</style>
