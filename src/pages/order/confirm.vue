<template>
  <view class="page">
    <!-- 收货信息：地址卡片 -->
    <view class="section address-card">
      <view class="address-left">
        <text class="address-icon">📍</text>
      </view>
      <view class="address-info" @tap="toastPlaceholder('选择收货地址（占位）')">
        <view class="address-top">
          <text class="address-name">张三</text>
          <text class="address-phone">138****8888</text>
        </view>
        <text class="address-detail">广东省深圳市南山区科技园路1号 占位小区 3 栋 502</text>
      </view>
      <text class="arrow">›</text>
    </view>

    <!-- 商品清单 -->
    <view class="section">
      <view class="section-title">
        <text>商品清单</text>
      </view>
      <view class="goods-row" v-for="item in goodsList" :key="item.id">
        <view class="goods-img" :style="{ backgroundColor: item.color }">
          <text class="goods-img-text">{{ item.emoji }}</text>
        </view>
        <view class="goods-info">
          <text class="goods-name">{{ item.name }}</text>
          <text class="goods-sku">{{ item.sku }}</text>
          <view class="goods-bottom">
            <text class="goods-price">¥{{ item.price }}</text>
            <text class="goods-num">x{{ item.num }}</text>
          </view>
        </view>
      </view>
    </view>

    <!-- 发票信息：配送方式/发货时间/优惠券/送货单类型 -->
    <view class="section">
      <view class="row" @tap="toastPlaceholder('选择配送方式（占位）')">
        <text class="row-label">配送方式</text>
        <text class="row-value">快递配送</text>
        <text class="arrow">›</text>
      </view>
      <view class="row" @tap="toastPlaceholder('选择发货时间（占位）')">
        <text class="row-label">发货时间</text>
        <text class="row-value">48小时内发货</text>
        <text class="arrow">›</text>
      </view>
      <view class="row" @tap="toastPlaceholder('选择优惠券（占位）')">
        <text class="row-label">优惠券</text>
        <text class="row-value coupon">-¥5.00 可用1张</text>
        <text class="arrow">›</text>
      </view>
      <view class="row" @tap="toastPlaceholder('选择送货单类型（占位）')">
        <text class="row-label">送货单类型</text>
        <text class="row-value">电子送货单</text>
        <text class="arrow">›</text>
      </view>
      <view class="row" @tap="toastPlaceholder('填写发票信息（占位）')">
        <text class="row-label">发票信息</text>
        <text class="row-value">不开发票</text>
        <text class="arrow">›</text>
      </view>
    </view>

    <!-- 价格明细 -->
    <view class="section">
      <view class="section-title">
        <text>价格明细</text>
      </view>
      <view class="price-row">
        <text class="price-label">商品总价</text>
        <text class="price-value">¥{{ goodsTotal }}</text>
      </view>
      <view class="price-row">
        <text class="price-label">订单运费</text>
        <text class="price-value">¥{{ freight }}</text>
      </view>
      <view class="price-row">
        <text class="price-label">优惠券</text>
        <text class="price-value discount">-¥{{ couponDiscount }}</text>
      </view>
      <view class="price-row">
        <text class="price-label">商品折扣</text>
        <text class="price-value discount">-¥{{ goodsDiscount }}</text>
      </view>
    </view>

    <!-- 底部固定栏：合计（件数/已优惠）+ 提交订单 -->
    <view class="bottom-bar">
      <view class="total-box">
        <view class="total-line">
          <text class="total-label">合计：</text>
          <text class="total-price">¥{{ payTotal }}</text>
        </view>
        <text class="total-sub">{{ totalCount }}件，已优惠¥{{ totalDiscount }}</text>
      </view>
      <view class="submit-btn" @tap="onSubmit">
        <text class="submit-btn-text">提交订单</text>
      </view>
    </view>
  </view>
</template>

<script setup>
import { ref, computed } from 'vue'
import { onLoad } from '@dcloudio/uni-app'

// 占位商品数据：后续接接口，用 onLoad 拿到的 ids/来源参数替换
const goodsList = ref([
  { id: 1, name: '无线蓝牙耳机 超长续航 入耳式降噪', sku: '黑色 标准版', price: '59.90', num: 1, emoji: '🎧', color: '#ffe3e3' },
  { id: 2, name: '男士纯棉短袖T恤 夏季宽松百搭', sku: '白色 L码', price: '29.90', num: 2, emoji: '👕', color: '#e3f0ff' },
])

// 页面加载：可接收购物车结算 ids 或直接购买商品 id（暂未请求接口）
onLoad((options) => {
  // options.ids / options.id：后续据此请求订单确认接口
})

// 价格占位数据：后续由接口返回替换
const freight = ref('6.00')        // 订单运费
const couponDiscount = ref('5.00') // 优惠券优惠
const goodsDiscount = ref('3.00')  // 商品折扣

// 商品总价：价格 × 数量
const goodsTotal = computed(() => {
  return goodsList.value
    .reduce((sum, i) => sum + Number(i.price) * i.num, 0)
    .toFixed(2)
})

// 商品件数
const totalCount = computed(() => goodsList.value.reduce((sum, i) => sum + i.num, 0))

// 已优惠合计：优惠券 + 商品折扣
const totalDiscount = computed(() => {
  return (Number(couponDiscount.value) + Number(goodsDiscount.value)).toFixed(2)
})

// 应付合计：商品总价 + 运费 - 优惠
const payTotal = computed(() => {
  return Math.max(
    Number(goodsTotal.value) + Number(freight.value) - Number(totalDiscount.value),
    0
  ).toFixed(2)
})

// 占位提示：后续逐项接真实选择/填写
const toastPlaceholder = (msg) => {
  uni.showToast({ title: msg, icon: 'none' })
}

// 提交订单：占位提示，后续接订单创建接口
const onSubmit = () => {
  uni.showToast({ title: `提交订单（占位）¥${payTotal.value}`, icon: 'none' })
}
</script>

<style scoped>
/* 页面外层容器：浅灰底，底部留出提交栏高度 */
.page {
  min-height: 100vh;
  background-color: #f5f5f5;
  padding-bottom: 140rpx;
}

/* 白底卡片区块 */
.section {
  margin: 20rpx 24rpx 0;
  padding: 0 24rpx;
  background-color: #ffffff;
  border-radius: 16rpx;
}
.section-title {
  padding: 24rpx 0 8rpx;
  font-size: 28rpx;
  color: #333333;
  font-weight: bold;
}

/* 地址卡片 */
.address-card {
  display: flex;
  align-items: center;
  padding: 28rpx 24rpx;
}
.address-left {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 72rpx;
  height: 72rpx;
  margin-right: 20rpx;
  background-color: #fdeeee;
  border-radius: 50%;
  font-size: 36rpx;
  flex-shrink: 0;
}
.address-info {
  flex: 1;
  overflow: hidden;
}
.address-top {
  display: flex;
  align-items: center;
}
.address-name {
  font-size: 30rpx;
  color: #333333;
  font-weight: bold;
}
.address-phone {
  margin-left: 20rpx;
  font-size: 26rpx;
  color: #999999;
}
.address-detail {
  display: block;
  margin-top: 12rpx;
  font-size: 26rpx;
  color: #666666;
}
.arrow {
  font-size: 32rpx;
  color: #cccccc;
  margin-left: 16rpx;
}

/* 商品清单行 */
.goods-row {
  display: flex;
  padding: 24rpx 0;
  border-bottom: 1rpx solid #f2f2f2;
}
.goods-row:last-child {
  border-bottom: none;
}
.goods-img {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 140rpx;
  height: 140rpx;
  border-radius: 12rpx;
  flex-shrink: 0;
}
.goods-img-text {
  font-size: 44rpx;
}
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
  -webkit-line-clamp: 1;
  overflow: hidden;
}
.goods-sku {
  display: inline-block;
  margin-top: 10rpx;
  padding: 4rpx 16rpx;
  font-size: 22rpx;
  color: #999999;
  background-color: #f5f5f5;
  border-radius: 8rpx;
  align-self: flex-start;
}
.goods-bottom {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-top: auto;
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

/* 发票信息行 */
.row {
  display: flex;
  align-items: center;
  height: 92rpx;
  border-bottom: 1rpx solid #f2f2f2;
}
.row:last-child {
  border-bottom: none;
}
.row-label {
  font-size: 28rpx;
  color: #333333;
}
.row-value {
  flex: 1;
  margin-left: 24rpx;
  font-size: 26rpx;
  color: #999999;
  text-align: right;
}
.row-value.coupon {
  color: #e93b3d;
}

/* 价格明细 */
.price-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 20rpx 0;
}
.price-label {
  font-size: 26rpx;
  color: #666666;
}
.price-value {
  font-size: 26rpx;
  color: #333333;
}
.price-value.discount {
  color: #e93b3d;
}

/* 底部固定栏：合计 + 提交订单 */
.bottom-bar {
  position: fixed;
  left: 0;
  right: 0;
  bottom: 0;
  display: flex;
  align-items: center;
  justify-content: space-between;
  height: 110rpx;
  padding: 0 24rpx;
  background-color: #ffffff;
  box-shadow: 0 -2rpx 10rpx rgba(0, 0, 0, 0.05);
}
.total-box {
  display: flex;
  flex-direction: column;
}
.total-line {
  display: flex;
  align-items: baseline;
}
.total-label {
  font-size: 26rpx;
  color: #333333;
}
.total-price {
  font-size: 36rpx;
  color: #e93b3d;
  font-weight: bold;
}
.total-sub {
  margin-top: 4rpx;
  font-size: 22rpx;
  color: #999999;
}
.submit-btn {
  display: flex;
  align-items: center;
  justify-content: center;
  min-width: 220rpx;
  height: 80rpx;
  padding: 0 40rpx;
  background-color: #e93b3d;
  border-radius: 40rpx;
}
.submit-btn-text {
  font-size: 28rpx;
  color: #ffffff;
}
</style>
