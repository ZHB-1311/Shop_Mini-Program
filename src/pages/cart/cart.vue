<template>
  <view class="page">
    <!-- 顶部栏：标题 + 右上角管理按钮 -->
    <view class="top-bar">
      <text class="top-title">购物车</text>
      <text class="manage-btn" @tap="toggleManage">{{ managing ? '完成' : '管理' }}</text>
    </view>

    <!-- 商品列表：复选框 + 商品信息 -->
    <view class="goods-list">
      <view class="goods-row" v-for="item in cartList" :key="item.id">
        <!-- 复选框 -->
        <view class="checkbox" :class="{ checked: item.checked }" @tap="toggleCheck(item)">
          <text v-if="item.checked" class="check-mark">✓</text>
        </view>
        <!-- 商品图占位 -->
        <view class="goods-img" :style="{ backgroundColor: item.color }">
          <text class="goods-img-text">{{ item.emoji }}</text>
        </view>
        <!-- 商品信息 -->
        <view class="goods-info">
          <text class="goods-name">{{ item.name }}</text>
          <text class="goods-sku">规格：{{ item.sku }}</text>
          <view class="goods-bottom">
            <text class="goods-price">¥{{ item.price }}</text>
            <text class="goods-num">x{{ item.num }}</text>
          </view>
        </view>
      </view>

      <!-- 空状态 -->
      <view v-if="cartList.length === 0" class="empty">
        <text class="empty-icon">🛒</text>
        <text class="empty-text">购物车空空如也</text>
      </view>
    </view>

    <!-- 底部结算栏：默认模式=全选/合计/去结算；管理模式=全选/收藏/移出 -->
    <view class="bottom-bar">
      <view class="select-all" @tap="toggleSelectAll">
        <view class="checkbox" :class="{ checked: isAllChecked }">
          <text v-if="isAllChecked" class="check-mark">✓</text>
        </view>
        <text class="select-all-text">全选{{ checkedCount }}件</text>
      </view>

      <template v-if="!managing">
        <view class="total-box">
          <text class="total-label">合计：</text>
          <text class="total-price">¥{{ totalPrice }}</text>
        </view>
        <view class="bar-btn settle" :class="{ disabled: checkedCount === 0 }" @tap="onSettle">
          <text>去结算</text>
        </view>
      </template>

      <template v-else>
        <view class="bar-btn fav-btn" :class="{ disabled: checkedCount === 0 }" @tap="onFav">
          <text>收藏</text>
        </view>
        <view class="bar-btn remove-btn" :class="{ disabled: checkedCount === 0 }" @tap="onRemove">
          <text>移出</text>
        </view>
      </template>
    </view>
  </view>
</template>

<script setup>
import { ref, computed } from 'vue'

// 管理模式：false=结算模式，true=管理模式（收藏/移出）
const managing = ref(false)
const toggleManage = () => {
  managing.value = !managing.value
}

// 购物车占位数据：后续接接口替换
const cartList = ref([
  { id: 1, name: '无线蓝牙耳机 超长续航 入耳式降噪', sku: '黑色 标准版', price: '59.90', num: 1, emoji: '🎧', color: '#ffe3e3', checked: true },
  { id: 2, name: '男士纯棉短袖T恤 夏季宽松百搭', sku: '白色 L码', price: '29.90', num: 2, emoji: '👕', color: '#e3f0ff', checked: false },
  { id: 3, name: '不锈钢保温杯 大容量便携水杯', sku: '500ml 银色', price: '19.90', num: 1, emoji: '🥤', color: '#fff5d6', checked: false },
])

// 单个勾选
const toggleCheck = (item) => {
  item.checked = !item.checked
}

// 全选 / 取消全选
const isAllChecked = computed(() => cartList.value.length > 0 && cartList.value.every(i => i.checked))
const toggleSelectAll = () => {
  const target = !isAllChecked.value
  cartList.value.forEach(i => { i.checked = target })
}

// 勾选数量
const checkedCount = computed(() => cartList.value.filter(i => i.checked).length)

// 合计金额：勾选商品价格 × 数量
const totalPrice = computed(() => {
  return cartList.value
    .filter(i => i.checked)
    .reduce((sum, i) => sum + Number(i.price) * i.num, 0)
    .toFixed(2)
})

// 去结算：带勾选商品 ids 跳确认订单页，后续接订单接口
const onSettle = () => {
  if (checkedCount.value === 0) return
  const ids = cartList.value.filter(i => i.checked).map(i => i.id).join(',')
  uni.navigateTo({ url: `/pages/order/confirm?ids=${ids}` })
}

// 管理模式-收藏：占位提示
const onFav = () => {
  if (checkedCount.value === 0) return
  uni.showToast({ title: `已收藏${checkedCount.value}件商品（占位）`, icon: 'none' })
}

// 管理模式-移出：从列表移除勾选商品（占位本地删除，后续接接口）
const onRemove = () => {
  if (checkedCount.value === 0) return
  cartList.value = cartList.value.filter(i => !i.checked)
  uni.showToast({ title: '已移出（占位）', icon: 'none' })
}
</script>

<style scoped>
/* 页面外层容器：浅灰底，底部留出结算栏高度 */
.page {
  min-height: 100vh;
  background-color: #f5f5f5;
  padding-bottom: 130rpx;
}

/* 顶部栏：白底，标题 + 右上角管理按钮 */
.top-bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  height: 88rpx;
  padding: 0 24rpx;
  background-color: #ffffff;
}
.top-title {
  font-size: 34rpx;
  font-weight: bold;
  color: #333333;
}
.manage-btn {
  font-size: 26rpx;
  color: #666666;
  padding: 8rpx 20rpx;
  border: 1rpx solid #dddddd;
  border-radius: 24rpx;
}

/* 商品列表 */
.goods-list {
  margin: 20rpx 24rpx;
  background-color: #ffffff;
  border-radius: 16rpx;
  padding: 0 24rpx;
}
.goods-row {
  display: flex;
  align-items: center;
  padding: 24rpx 0;
  border-bottom: 1rpx solid #f2f2f2;
}
.goods-row:last-child {
  border-bottom: none;
}

/* 复选框：圆圈，勾选变红色实底 */
.checkbox {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 40rpx;
  height: 40rpx;
  margin-right: 20rpx;
  border: 2rpx solid #cccccc;
  border-radius: 50%;
  flex-shrink: 0;
}
.checkbox.checked {
  background-color: #e93b3d;
  border-color: #e93b3d;
}
.check-mark {
  font-size: 24rpx;
  color: #ffffff;
}

/* 商品图占位 */
.goods-img {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 160rpx;
  height: 160rpx;
  border-radius: 12rpx;
  flex-shrink: 0;
}
.goods-img-text {
  font-size: 48rpx;
}

/* 商品信息 */
.goods-info {
  flex: 1;
  margin-left: 20rpx;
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
.goods-sku {
  display: inline-block;
  margin-top: 12rpx;
  padding: 4rpx 16rpx;
  font-size: 22rpx;
  color: #999999;
  background-color: #f5f5f5;
  border-radius: 8rpx;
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
.goods-num {
  font-size: 24rpx;
  color: #999999;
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

/* 底部结算栏：固定悬浮 */
.bottom-bar {
  position: fixed;
  left: 0;
  right: 0;
  bottom: 0;
  display: flex;
  align-items: center;
  height: 110rpx;
  padding: 0 24rpx;
  background-color: #ffffff;
  box-shadow: 0 -2rpx 10rpx rgba(0, 0, 0, 0.05);
}
.select-all {
  display: flex;
  align-items: center;
  flex: 1;
}
.select-all-text {
  margin-left: 16rpx;
  font-size: 26rpx;
  color: #333333;
}
.total-box {
  display: flex;
  align-items: baseline;
  margin-right: 20rpx;
}
.total-label {
  font-size: 26rpx;
  color: #333333;
}
.total-price {
  font-size: 34rpx;
  color: #e93b3d;
  font-weight: bold;
}
.bar-btn {
  display: flex;
  align-items: center;
  justify-content: center;
  min-width: 200rpx;
  height: 80rpx;
  padding: 0 40rpx;
  border-radius: 40rpx;
  font-size: 28rpx;
  color: #ffffff;
}
.bar-btn.settle {
  background-color: #e93b3d;
}
.bar-btn.fav-btn {
  background-color: #ff9800;
}
.bar-btn.remove-btn {
  background-color: #ffffff;
  border: 1rpx solid #e93b3d;
  color: #e93b3d;
}
.bar-btn.disabled {
  opacity: 0.5;
}
</style>
