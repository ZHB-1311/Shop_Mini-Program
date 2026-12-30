// 登录模块：统一管理登录态与 token
// 小程序端走 uni.login 换 code → 后端 code2session；
// H5 端没有微信登录能力，用 mock token 占位，后续接手机号登录

const TOKEN_KEY = 'token'
const USER_KEY = 'userInfo'

// 读取登录态
export function getToken() {
  return uni.getStorageSync(TOKEN_KEY) || ''
}

export function getUserInfo() {
  return uni.getStorageSync(USER_KEY) || null
}

export function isLoggedIn() {
  return !!getToken()
}

// 登录：小程序端拿 code 换 token；H5 端 mock
export async function login() {
  // #ifdef MP-WEIXIN
  const code = await new Promise((resolve, reject) => {
    uni.login({
      provider: 'weixin',
      success: (res) => resolve(res.code),
      fail: reject,
    })
  })
  const res = await uni.request({
    url: '/api/auth/login', // 后端需提供 /api/auth/login：code 换 openid + token
    method: 'POST',
    data: { code },
  })
  if (res.statusCode !== 200 || !res.data.token) {
    throw new Error('登录失败')
  }
  saveLogin(res.data.token, res.data.userInfo || null)
  return res.data.token
  // #endif

  // #ifndef MP-WEIXIN
  // H5/其他端：mock 登录，后期替换为手机号+验证码
  const token = 'h5-mock-token'
  saveLogin(token, { nickname: '测试用户', avatar: '' })
  return token
  // #endif
}

// 退出登录
export function logout() {
  uni.removeStorageSync(TOKEN_KEY)
  uni.removeStorageSync(USER_KEY)
}

function saveLogin(token, userInfo) {
  uni.setStorageSync(TOKEN_KEY, token)
  if (userInfo) uni.setStorageSync(USER_KEY, userInfo)
}
