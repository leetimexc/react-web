# React + TypeScript + Vite 项目框架

一个基于 React + TypeScript + Vite 的前端项目框架模板。

## 技术栈

- **React 18** - UI 框架
- **TypeScript** - 类型安全
- **Vite** - 构建工具
- **React Router** - 路由管理
- **Rematch** - 状态管理 (基于 Redux)
- **Axios** - HTTP 请求
- **UnoCSS** - 原子化 CSS
- **vite-plugin-mock** - Mock 数据

## 项目结构

```
src/
├── api/              # API 接口定义
│   └── demo/         # Demo 接口示例
├── assets/           # 静态资源
├── components/       # 全局复用组件
│   ├── BackToTop/    # 返回顶部
│   ├── Footer/       # 页脚
│   ├── Header/       # 页头
│   ├── Layout/       # 布局组件
│   ├── Message/      # 弹窗组件
│   └── Toast/        # 轻提示组件
├── model/            # 状态管理
├── page/             # 页面组件
│   ├── demo/         # Demo 页面
│   └── notFound/     # 404 页面
├── router/           # 路由配置
├── service/          # 服务层
├── style/            # 全局样式
└── utils/            # 工具函数
    ├── http.ts       # Axios 封装
    └── index.ts      # 通用工具
mock/                 # Mock 数据
```

## 快速开始

### 安装依赖

```bash
pnpm install
```

### 开发模式

```bash
# 使用真实接口
pnpm dev

# 使用 Mock 数据
pnpm mock
```

### 构建

```bash
pnpm build
```

## 环境配置

- `.env` - 通用环境变量
- `.env.development` - 开发环境
- `.env.production` - 生产环境
- `.env.mock` - Mock 环境

## 添加新页面

1. 在 `src/page/` 下创建页面目录
2. 在 `src/router/index.ts` 中添加路由配置
3. 如需 API，在 `src/api/` 下添加接口定义
4. 如需 Mock，在 `mock/index.ts` 中添加 Mock 数据

## 全局组件

- **Layout** - 页面布局（包含 Header、Footer）
- **Message** - 模态弹窗
- **Toast** - 轻提示
- **BackToTop** - 返回顶部按钮
