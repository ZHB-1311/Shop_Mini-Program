<template>
  <view class="page">
    <!-- 顶部搜索栏 -->
    <view class="search-bar">
      <view class="back-btn" @tap="goBack">
        <text class="back-icon">‹</text>
      </view>
      <view class="search-input-wrap">
        <text class="search-icon">🔍</text>
        <input
          class="search-input"
          v-model="keyword"
          placeholder="搜索商品"
          confirm-type="search"
          @confirm="onSearch"
        />
      </view>
      <view class="search-btn" @tap="onSearch">
        <text class="search-btn-text">搜索</text>
      </view>
    </view>

    <!-- 筛选栏 -->
    <view class="filter-bar">
      <view
        v-for="f in filters"
        :key="f.key"
        class="filter-item"
        @tap="onFilter(f.key)"
      >
        <text class="filter-text" :class="{ active: activeFilter === f.key }">{{ f.label }}</text>
        <text v-if="f.key === 'price'" class="filter-arrow">{{ priceAsc === true ? '↑' : priceAsc === false ? '↓' : '⇅' }}</text>
      </view>
      <view class="filter-item layout-btn" @tap="toggleLayout">
        <text class="filter-text">{{ isDouble ? '▦ 双排' : '☰ 单排' }}</text>
      </view>
    </view>

    <!-- 分类筛选行：横向滚动，与筛选栏联动 -->
    <scroll-view class="cate-bar" scroll-x>
      <view
        v-for="c in cateChips"
        :key="c.key"
        class="cate-chip"
        :class="{ active: activeCat === c.key }"
        @tap="onCat(c.key)"
      >
        <text class="cate-chip-text">{{ c.label }}</text>
      </view>
    </scroll-view>

    <!-- 商品列表：单排 -->
    <view v-if="!isDouble" class="goods-list">
      <view v-for="g in filteredGoods" :key="g.id" class="goods-row" @tap="goDetail(g)">
        <view class="row-img" :style="{ backgroundColor: g.color }">
          <text class="img-emoji">{{ g.emoji }}</text>
        </view>
        <view class="row-info">
          <text class="row-title">{{ g.title }}</text>
          <view class="row-tags">
            <text class="tag" v-for="(t, i) in g.tags" :key="i">{{ t }}</text>
          </view>
          <view class="row-bottom">
            <text class="price-symbol">¥</text>
            <text class="price">{{ g.price }}</text>
            <text class="sales">已拼{{ g.sales }}件</text>
          </view>
        </view>
      </view>
    </view>

    <!-- 商品列表：双排瀑布流（左右错位） -->
    <view v-else class="waterfall">
      <view class="col">
        <view v-for="g in colLeft" :key="g.id" class="goods-card" @tap="goDetail(g)">
          <view class="card-img" :style="{ backgroundColor: g.color, height: g.imgH + 'rpx' }">
            <text class="img-emoji">{{ g.emoji }}</text>
          </view>
          <view class="card-info">
            <text class="card-title">{{ g.title }}</text>
            <view class="row-tags">
              <text class="tag" v-for="(t, i) in g.tags" :key="i">{{ t }}</text>
            </view>
            <view class="row-bottom">
              <text class="price-symbol">¥</text>
              <text class="price">{{ g.price }}</text>
              <text class="sales">已拼{{ g.sales }}件</text>
            </view>
          </view>
        </view>
      </view>
      <view class="col col-right">
        <view v-for="g in colRight" :key="g.id" class="goods-card" @tap="goDetail(g)">
          <view class="card-img" :style="{ backgroundColor: g.color, height: g.imgH + 'rpx' }">
            <text class="img-emoji">{{ g.emoji }}</text>
          </view>
          <view class="card-info">
            <text class="card-title">{{ g.title }}</text>
            <view class="row-tags">
              <text class="tag" v-for="(t, i) in g.tags" :key="i">{{ t }}</text>
            </view>
            <view class="row-bottom">
              <text class="price-symbol">¥</text>
              <text class="price">{{ g.price }}</text>
              <text class="sales">已拼{{ g.sales }}件</text>
            </view>
          </view>
        </view>
      </view>
    </view>
  </view>
</template>

<script setup>
import { ref, computed } from 'vue'
import { onLoad } from '@dcloudio/uni-app'

// 页面参数：cat=分类（从分类页/首页入口带入），keyword=搜索词
onLoad((query) => {
  if (query.cat) {
    // 分类能对上 chips 则按分类筛选，否则作为搜索词过滤标题
    if (cateChips.some(c => c.key === query.cat)) {
      activeCat.value = query.cat
    } else {
      keyword.value = query.cat
    }
  }
  if (query.keyword) {
    keyword.value = query.keyword
  }
})

// 搜索关键词
const keyword = ref('')

// 布局模式：true=双排瀑布流，false=单排列表
const isDouble = ref(true)

// 筛选项
const filters = [
  { key: 'all', label: '综合' },
  { key: 'sales', label: '销量' },
  { key: 'price', label: '价格' }
]
const activeFilter = ref('all')
// 价格排序状态：null→true(升)→false(降)→null
const priceAsc = ref(null)

// 占位商品数据（后续接接口，替换 fetchGoods）；cat 为所属分类，用于分类筛选
const goods = ref([
  { id: 1, title: '无线蓝牙耳机 超长续航 入耳式运动降噪', price: '59.9', sales: 2341, emoji: '🎧', color: '#ffe3e3', imgH: 340, tags: ['包邮', '新品'], cat: '数码' },
  { id: 2, title: '男士纯棉短袖T恤 夏季宽松休闲百搭', price: '29.9', sales: 8765, emoji: '👕', color: '#e3f0ff', imgH: 300, tags: ['包邮'], cat: '服装' },
  { id: 3, title: '不锈钢保温杯 大容量便携水杯', price: '19.9', sales: 15678, emoji: '🥤', color: '#fff5d6', imgH: 380, tags: ['百亿补贴'], cat: '家居' },
  { id: 4, title: '简约书架 落地置物架 多层收纳', price: '88.0', sales: 654, emoji: '📚', color: '#e6f7e6', imgH: 320, tags: ['包邮'], cat: '家居' },
  { id: 5, title: '懒人沙发 单人榻榻米 阳台休闲椅', price: '159.0', sales: 987, emoji: '🛋️', color: '#f3e6ff', imgH: 300, tags: ['新品'], cat: '家居' },
  { id: 6, title: '智能手表 运动计步 心率监测 防水', price: '129.0', sales: 4321, emoji: '⌚', color: '#e0fafa', imgH: 360, tags: ['包邮', '百亿补贴'], cat: '数码' },
  { id: 7, title: '厨房收纳盒 冰箱保鲜密封盒三件套', price: '15.9', sales: 21000, emoji: '🍱', color: '#ffe9d6', imgH: 310, tags: ['包邮'], cat: '美食' },
  { id: 8, title: '儿童积木拼装玩具 益智开发大颗粒', price: '45.0', sales: 3456, emoji: '🧸', color: '#ffe0ec', imgH: 350, tags: [], cat: '玩具' },
  { id: 9, title: '电动牙刷 软毛超声波 成人情侣套装', price: '39.9', sales: 7890, emoji: '🪥', color: '#e8ffe0', imgH: 320, tags: ['包邮'], cat: '美妆' },
  { id: 10, title: '户外登山鞋 防滑耐磨轻便徒步鞋', price: '99.0', sales: 1200, emoji: '👟', color: '#e6e6ff', imgH: 340, tags: ['新品'], cat: '运动' }
])

// 分类筛选：与筛选栏同级的一行横滑标签
const cateChips = [
  { key: '', label: '全部' },
  { key: '美食', label: '美食' },
  { key: '服装', label: '服装' },
  { key: '数码', label: '数码' },
  { key: '美妆', label: '美妆' },
  { key: '家居', label: '家居' },
  { key: '玩具', label: '玩具' },
  { key: '运动', label: '运动' }
]
const activeCat = ref('')

// 按分类 + 关键词过滤（关键词匹配标题，占位逻辑，后续换接口参数）
const filteredGoods = computed(() => {
  return goods.value.filter(g => {
    const catOk = !activeCat.value || g.cat === activeCat.value
    const kwOk = !keyword.value.trim() || g.title.includes(keyword.value.trim())
    return catOk && kwOk
  })
})

// 切换分类
function onCat(key) {
  activeCat.value = key
}

// 双排瀑布流：左右列按奇偶分流，右列图片高度不同天然错位
const colLeft = computed(() => filteredGoods.value.filter((_, i) => i % 2 === 0))
const colRight = computed(() => filteredGoods.value.filter((_, i) => i % 2 === 1))

// 切换单排/双排
function toggleLayout() {
  isDouble.value = !isDouble.value
}

// 筛选切换（占位：后续接接口传排序参数）
function onFilter(key) {
  if (key === 'price') {
    priceAsc.value = priceAsc.value === null ? true : priceAsc.value === true ? false : null
  } else {
    priceAsc.value = null
  }
  activeFilter.value = key
  uni.showToast({ title: '筛选（占位）', icon: 'none' })
}

// 搜索：输入时已实时过滤（filteredGoods），这里只做提示
function onSearch() {
  if (!keyword.value.trim()) {
    uni.showToast({ title: '请输入关键词', icon: 'none' })
  }
}

// 进入商品详情
function goDetail(g) {
  uni.navigateTo({ url: '/pages/goods/detail?id=' + g.id })
}

function goBack() {
  uni.navigateBack()
}
</script>

<style scoped>
.page {
  min-height: 100vh;
  background-color: #f5f5f5;
}

/* 顶部搜索栏 */
.search-bar {
  position: sticky;
  top: 0;
  z-index: 10;
  display: flex;
  align-items: center;
  padding: 16rpx 24rpx;
  background-color: #e93b3d;
}
.back-btn {
  width: 56rpx;
  height: 56rpx;
  display: flex;
  align-items: center;
  justify-content: center;
}
.back-icon {
  font-size: 44rpx;
  color: #ffffff;
  font-weight: bold;
}
.search-input-wrap {
  flex: 1;
  display: flex;
  align-items: center;
  padding: 12rpx 20rpx;
  background-color: #ffffff;
  border-radius: 36rpx;
}
.search-icon {
  font-size: 26rpx;
  margin-right: 12rpx;
}
.search-input {
  flex: 1;
  font-size: 26rpx;
  color: #333333;
}
.search-btn {
  margin-left: 20rpx;
}
.search-btn-text {
  font-size: 28rpx;
  color: #ffffff;
  font-weight: bold;
}

/* 筛选栏 */
.filter-bar {
  position: sticky;
  top: 88rpx;
  z-index: 10;
  display: flex;
  align-items: center;
  padding: 16rpx 32rpx;
  background-color: #ffffff;
  border-bottom: 1rpx solid #eeeeee;
}
.filter-item {
  display: flex;
  align-items: center;
  margin-right: 48rpx;
}
.filter-text {
  font-size: 26rpx;
  color: #666666;
}
.filter-text.active {
  color: #e93b3d;
  font-weight: bold;
}
.filter-arrow {
  font-size: 22rpx;
  color: #e93b3d;
  margin-left: 4rpx;
}
.layout-btn {
  margin-left: auto;
  margin-right: 0;
}

/* 分类筛选行：横滑标签，选中高亮红底 */
.cate-bar {
  white-space: nowrap;
  background-color: #ffffff;
  padding: 12rpx 16rpx;
  border-bottom: 1rpx solid #eeeeee;
}
.cate-chip {
  display: inline-flex;
  align-items: center;
  padding: 10rpx 28rpx;
  margin: 0 8rpx;
  background-color: #f5f5f5;
  border-radius: 28rpx;
}
.cate-chip.active {
  background-color: #e93b3d;
}
.cate-chip-text {
  font-size: 24rpx;
  color: #333333;
}
.cate-chip.active .cate-chip-text {
  color: #ffffff;
  font-weight: bold;
}

/* 单排列表 */
.goods-list {
  padding: 16rpx;
}
.goods-row {
  display: flex;
  padding: 20rpx;
  margin-bottom: 16rpx;
  background-color: #ffffff;
  border-radius: 16rpx;
}
.row-img {
  width: 220rpx;
  height: 220rpx;
  border-radius: 12rpx;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}
.row-info {
  flex: 1;
  margin-left: 20rpx;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
}
.row-title {
  font-size: 28rpx;
  color: #333333;
  line-height: 1.4;
  display: -webkit-box;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: 2;
  overflow: hidden;
}

/* 通用标签/价格（单排双排共用） */
.row-tags {
  display: flex;
  margin-top: 8rpx;
}
.tag {
  font-size: 20rpx;
  color: #e93b3d;
  border: 1rpx solid #e93b3d;
  border-radius: 6rpx;
  padding: 2rpx 8rpx;
  margin-right: 10rpx;
}
.row-bottom {
  display: flex;
  align-items: baseline;
}
.price-symbol {
  font-size: 22rpx;
  color: #e93b3d;
  font-weight: bold;
}
.price {
  font-size: 36rpx;
  color: #e93b3d;
  font-weight: bold;
}
.sales {
  font-size: 22rpx;
  color: #999999;
  margin-left: 16rpx;
}

/* 双排瀑布流：左右两列，右列整体下移形成错位 */
.waterfall {
  display: flex;
  padding: 16rpx;
}
.col {
  flex: 1;
  display: flex;
  flex-direction: column;
}
.col-right {
  margin-left: 16rpx;
  margin-top: 24rpx;
}
.goods-card {
  margin-bottom: 16rpx;
  background-color: #ffffff;
  border-radius: 16rpx;
  overflow: hidden;
}
.card-img {
  display: flex;
  align-items: center;
  justify-content: center;
}
.img-emoji {
  font-size: 80rpx;
}
.card-info {
  padding: 16rpx 20rpx 20rpx;
}
.card-title {
  font-size: 26rpx;
  color: #333333;
  line-height: 1.4;
  display: -webkit-box;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: 2;
  overflow: hidden;
}
.card-info .row-bottom {
  margin-top: 8rpx;
}
</style>
