# Shop_Mini-Program

独立商城微信小程序（与 newdzyjzj 主站项目分离）。

## 技术栈

- Vue 3 + Vite
- uni-app（Vue 3 版，`@dcloudio/vite-plugin-uni`）
- Pinia
- 目标平台：微信小程序（`mp-weixin`）

## 开发

```bash
npm install
npm run dev:mp-weixin
```

用微信开发者工具导入 `dist/dev/mp-weixin`。

## 构建

```bash
npm run build:mp-weixin
```

产物在 `dist/build/mp-weixin`。
