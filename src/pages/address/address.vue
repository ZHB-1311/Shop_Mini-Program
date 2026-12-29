<template>
  <view class="page">
    <!-- 地址卡片列表 -->
    <view v-if="addresses.length" class="address-list">
      <view v-for="a in addresses" :key="a.id" class="address-card">
        <!-- 1. 省市区 -->
        <view class="region-row">
          <text class="region-tag" v-if="a.isDefault">默认</text>
          <text class="region-text">{{ a.region }}</text>
        </view>
        <!-- 2. 详细地址 -->
        <text class="detail-text">{{ a.detail }}</text>
        <!-- 3. 名字 + 电话 -->
        <view class="person-row">
          <text class="person-text">{{ a.name }}</text>
          <text class="person-text">{{ a.phone }}</text>
        </view>
        <!-- 4. 默认开关 + 编辑 -->
        <view class="action-row">
          <view class="default-action" @tap="setDefault(a)">
            <text class="action-icon">{{ a.isDefault ? '★' : '☆' }}</text>
            <text class="action-text" :class="{ 'action-active': a.isDefault }">{{ a.isDefault ? '默认地址' : '设为默认' }}</text>
          </view>
          <view class="edit-action" @tap="openEdit(a)">
            <text class="action-icon">✎</text>
            <text class="action-text">编辑</text>
          </view>
        </view>
      </view>
    </view>

    <!-- 空状态 -->
    <view v-else class="empty">
      <text class="empty-icon">📍</text>
      <text class="empty-text">暂无收货地址</text>
    </view>

    <!-- 底部：新增地址按钮 -->
    <view class="footer">
      <view class="add-btn" @tap="openEdit(null)">
        <text class="add-text">＋ 新增地址</text>
      </view>
    </view>

    <!-- 新增/编辑地址弹窗 -->
    <view v-if="showPopup" class="mask" @tap="closePopup">
      <view class="popup" @tap.stop>
        <view class="popup-header">
          <text class="popup-title">{{ editing ? '编辑地址' : '新增地址' }}</text>
          <text class="popup-close" @tap="closePopup">✕</text>
        </view>

        <!-- 省市区联级选择 -->
        <view class="field" @tap="showRegionPicker = !showRegionPicker">
          <text class="field-label">省市区</text>
          <text class="field-value" :class="{ placeholder: !form.region }">{{ form.region || '请选择省 / 市 / 区' }}</text>
          <text class="field-arrow">{{ showRegionPicker ? '▴' : '▾' }}</text>
        </view>
        <!-- 联级三列面板 -->
        <view v-if="showRegionPicker" class="region-picker">
          <scroll-view scroll-y class="picker-col">
            <view
              v-for="p in regionData"
              :key="p.name"
              class="picker-item"
              :class="{ picked: picker.province === p.name }"
              @tap="pickProvince(p)"
            >
              <text class="picker-text" :class="{ picked: picker.province === p.name }">{{ p.name }}</text>
            </view>
          </scroll-view>
          <scroll-view scroll-y class="picker-col">
            <view
              v-for="c in cityList"
              :key="c.name"
              class="picker-item"
              :class="{ picked: picker.city === c.name }"
              @tap="pickCity(c)"
            >
              <text class="picker-text" :class="{ picked: picker.city === c.name }">{{ c.name }}</text>
            </view>
          </scroll-view>
          <scroll-view scroll-y class="picker-col">
            <view
              v-for="d in districtList"
              :key="d"
              class="picker-item"
              :class="{ picked: picker.district === d }"
              @tap="pickDistrict(d)"
            >
              <text class="picker-text" :class="{ picked: picker.district === d }">{{ d }}</text>
            </view>
          </scroll-view>
        </view>

        <!-- 详细地址 -->
        <view class="field">
          <text class="field-label">详细地址</text>
          <input class="field-input" v-model="form.detail" placeholder="街道、小区、门牌号" />
        </view>

        <!-- 名字 / 电话 -->
        <view class="field">
          <text class="field-label">收货人</text>
          <input class="field-input" v-model="form.name" placeholder="姓名" />
        </view>
        <view class="field">
          <text class="field-label">手机号</text>
          <input class="field-input" v-model="form.phone" type="number" maxlength="11" placeholder="11 位手机号" />
        </view>

        <!-- 保存 -->
        <view class="save-btn" @tap="saveAddress">
          <text class="save-text">保存</text>
        </view>
      </view>
    </view>
  </view>
</template>

<script setup>
import { ref, reactive, computed } from 'vue'
import regionData from '@/config/region.js'

// 地址列表（占位 mock，后续接接口）
const addresses = ref([
  {
    id: 1,
    region: '广东省 深圳市 南山区',
    detail: '科技园南区 8 栋 502',
    name: '张三',
    phone: '13800138000',
    isDefault: true
  },
  {
    id: 2,
    region: '浙江省 杭州市 西湖区',
    detail: '文三路 100 号 3 单元',
    name: '李四',
    phone: '13900139000',
    isDefault: false
  }
])

// 弹窗状态
const showPopup = ref(false)
const showRegionPicker = ref(false)
const editing = ref(null) // null=新增，否则为待编辑的地址对象

// 联级选择当前选中项
const picker = reactive({ province: '', city: '', district: '' })

// 表单
const form = reactive({ region: '', detail: '', name: '', phone: '' })

// 联级数据：选省出市，选市出区
const cityList = computed(() => {
  const p = regionData.find(p => p.name === picker.province)
  return p ? p.cities : []
})
const districtList = computed(() => {
  const c = cityList.value.find(c => c.name === picker.city)
  return c ? c.districts : []
})

function pickProvince(p) {
  picker.province = p.name
  picker.city = ''
  picker.district = ''
  updateRegion()
}
function pickCity(c) {
  picker.city = c.name
  picker.district = ''
  updateRegion()
}
function pickDistrict(d) {
  picker.district = d
  updateRegion()
}
// 三级都选齐后回填省市区文本
function updateRegion() {
  if (picker.province && picker.city && picker.district) {
    form.region = `${picker.province} ${picker.city} ${picker.district}`
    showRegionPicker.value = false
  }
}

// 打开弹窗：传 null 新增，传地址编辑
function openEdit(a) {
  editing.value = a
  if (a) {
    form.region = a.region
    form.detail = a.detail
    form.name = a.name
    form.phone = a.phone
    const [pv, ct, dt] = a.region.split(' ')
    picker.province = pv || ''
    picker.city = ct || ''
    picker.district = dt || ''
  } else {
    form.region = ''
    form.detail = ''
    form.name = ''
    form.phone = ''
    picker.province = ''
    picker.city = ''
    picker.district = ''
  }
  showRegionPicker.value = false
  showPopup.value = true
}

function closePopup() {
  showPopup.value = false
}

// 保存（占位：后续接接口）
function saveAddress() {
  if (!form.region) {
    uni.showToast({ title: '请选择省市区', icon: 'none' })
    return
  }
  if (!form.detail.trim()) {
    uni.showToast({ title: '请填写详细地址', icon: 'none' })
    return
  }
  if (!form.name.trim()) {
    uni.showToast({ title: '请填写收货人', icon: 'none' })
    return
  }
  if (!/^1\d{10}$/.test(form.phone)) {
    uni.showToast({ title: '手机号格式不正确', icon: 'none' })
    return
  }
  if (editing.value) {
    Object.assign(editing.value, { ...form })
  } else {
    addresses.value.push({ id: Date.now(), ...form, isDefault: false })
  }
  showPopup.value = false
  uni.showToast({ title: editing.value ? '已保存' : '已新增', icon: 'success' })
}

// 设为默认（占位：后续接接口）
function setDefault(a) {
  addresses.value.forEach(item => {
    item.isDefault = item.id === a.id
  })
  uni.showToast({ title: '已设为默认', icon: 'success' })
}
</script>

<style scoped>
.page {
  min-height: 100vh;
  background-color: #f5f5f5;
  padding-bottom: 160rpx;
}

/* 地址列表 */
.address-list {
  padding: 20rpx;
}
.address-card {
  background-color: #ffffff;
  border-radius: 16rpx;
  padding: 24rpx;
  margin-bottom: 20rpx;
}
.region-row {
  display: flex;
  align-items: center;
}
.region-tag {
  font-size: 20rpx;
  color: #ffffff;
  background-color: #e93b3d;
  border-radius: 6rpx;
  padding: 4rpx 12rpx;
  margin-right: 12rpx;
}
.region-text {
  font-size: 26rpx;
  color: #333333;
  font-weight: bold;
}
.detail-text {
  display: block;
  font-size: 28rpx;
  color: #333333;
  line-height: 1.5;
  margin-top: 12rpx;
}
.person-row {
  display: flex;
  align-items: center;
  margin-top: 12rpx;
}
.person-text {
  font-size: 24rpx;
  color: #666666;
  margin-right: 24rpx;
}
.action-row {
  display: flex;
  justify-content: flex-end;
  margin-top: 20rpx;
  padding-top: 20rpx;
  border-top: 1rpx solid #f0f0f0;
}
.default-action,
.edit-action {
  display: flex;
  align-items: center;
  margin-left: 40rpx;
}
.action-icon {
  font-size: 26rpx;
  color: #e93b3d;
  margin-right: 8rpx;
}
.action-text {
  font-size: 24rpx;
  color: #666666;
}
.action-text.action-active {
  color: #e93b3d;
  font-weight: bold;
}

/* 空状态 */
.empty {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding-top: 200rpx;
}
.empty-icon {
  font-size: 100rpx;
}
.empty-text {
  font-size: 28rpx;
  color: #999999;
  margin-top: 20rpx;
}

/* 底部新增按钮 */
.footer {
  position: fixed;
  left: 0;
  right: 0;
  bottom: 0;
  padding: 20rpx 40rpx;
  padding-bottom: calc(20rpx + env(safe-area-inset-bottom));
  background-color: #ffffff;
  box-shadow: 0 -2rpx 8rpx rgba(0, 0, 0, 0.05);
}
.add-btn {
  display: flex;
  align-items: center;
  justify-content: center;
  height: 88rpx;
  background-color: #e93b3d;
  border-radius: 44rpx;
}
.add-text {
  font-size: 30rpx;
  color: #ffffff;
  font-weight: bold;
}

/* 弹窗 */
.mask {
  position: fixed;
  inset: 0;
  background-color: rgba(0, 0, 0, 0.5);
  z-index: 99;
  display: flex;
  align-items: flex-end;
}
.popup {
  width: 100%;
  background-color: #ffffff;
  border-radius: 32rpx 32rpx 0 0;
  padding: 32rpx;
  padding-bottom: calc(32rpx + env(safe-area-inset-bottom));
}
.popup-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 8rpx;
}
.popup-title {
  font-size: 32rpx;
  color: #333333;
  font-weight: bold;
}
.popup-close {
  font-size: 32rpx;
  color: #999999;
  padding: 8rpx;
}

/* 表单字段 */
.field {
  display: flex;
  align-items: center;
  padding: 28rpx 0;
  border-bottom: 1rpx solid #f0f0f0;
}
.field-label {
  width: 160rpx;
  font-size: 28rpx;
  color: #333333;
}
.field-value {
  flex: 1;
  font-size: 28rpx;
  color: #333333;
}
.field-value.placeholder {
  color: #bbbbbb;
}
.field-arrow {
  font-size: 24rpx;
  color: #999999;
}
.field-input {
  flex: 1;
  font-size: 28rpx;
  color: #333333;
}

/* 省市区联级三列面板 */
.region-picker {
  display: flex;
  height: 360rpx;
  border-bottom: 1rpx solid #f0f0f0;
}
.picker-col {
  flex: 1;
  height: 360rpx;
  border-right: 1rpx solid #f0f0f0;
}
.picker-item {
  padding: 20rpx 16rpx;
}
.picker-text {
  font-size: 26rpx;
  color: #333333;
}
.picker-text.picked {
  color: #e93b3d;
  font-weight: bold;
}

/* 保存按钮 */
.save-btn {
  margin-top: 32rpx;
  height: 84rpx;
  display: flex;
  align-items: center;
  justify-content: center;
  background-color: #e93b3d;
  border-radius: 42rpx;
}
.save-text {
  font-size: 30rpx;
  color: #ffffff;
  font-weight: bold;
}
</style>
