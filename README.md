# Shop_Mini-Program

独立商城微信小程序（从 newdzyjzj 的 `frontend/h5` 拷贝出的原始框架与内容，与主站项目分离）。

## 技术栈（原始框架）

- uni-app（Vue 2，HBuilderX 工程，非 npm 构建）
- Vuex（`store/`，全局状态）
- uni_modules 组件（uni-ui 系列）+ 自定义组件（`components/`、`custom-tab-bar/`）
- 目标平台：微信小程序 `mp-weixin`（同时可编译 H5）
- 后端：`config/app.js` 中 `BASE_URL`，小程序端为 `https://www.dzyjzj.com`

## 目录

| 路径 | 说明 |
| --- | --- |
| `pages/` | 页面（index 首页 / product 商品 / cart 购物车 / mine 我的 / order / address / coupon 等） |
| `api/` | 接口封装 |
| `store/` | Vuex store（modules + getters） |
| `utils/` | 请求、缓存、校验等工具（`request.js` 等） |
| `libs/` | 登录等公共逻辑 |
| `components/` | 通用组件（自定义 tabbar、地址选择、隐私弹窗、骨架屏等） |
| `uni_modules/` | uni-ui 组件 |
| `custom-tab-bar/` | 微信小程序自定义 tabBar |
| `static/` | 图片、字体等静态资源 |
| `config/` | 域名与请求头配置（`app.js`） |
| `manifest.json` | 应用配置（mp-weixin appid 等） |
| `pages.json` | 页面路由与 tabBar 配置 |

## 构建

方式一：HBuilderX 打开本目录，运行到微信小程序或发行。

方式二：命令行（本地 HBuilderX，Git Bash）：

```bash
cd /d/tool/HBuilderX/HBuilderX/plugins/uniapp-cli
export UNI_INPUT_DIR="D:\\cs\\Shop_Mini Program"
export UNI_HBUILDERX_Plugins="D:\\tool\\HBuilderX\\HBuilderX\\plugins"
export HX_Version="5.26.2026091802"
export NODE_ENV=production
export UNI_MINIMIZE=true
export NODE_OPTIONS=--openssl-legacy-provider
export UNI_OUTPUT_DIR="D:\\cs\\Shop_Mini Program\\unpackage\\dist\\build\\mp-weixin"
export UNI_PLATFORM=mp-weixin
/d/tool/HBuilderX/HBuilderX/plugins/node/node.exe bin/uniapp-cli.js
```

产物目录 `unpackage/dist/build/mp-weixin`，用微信开发者工具导入该目录即可。
