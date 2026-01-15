# Webpack 配置详解

---

## 🔧 基础配置

| 配置项 | 值 | 说明 |
|--------|-----|------|
| `mode` | `"development"` | **构建模式**：开发模式，不压缩代码，方便调试。生产环境用 `"production"` |
| `devtool` | `'inline-source-map'` | **Source Map**：将源码映射内联到打包文件中，方便调试时定位原始代码位置 |
| `entry` | `'./src/index.js'` | **入口文件**：webpack 从此文件开始构建依赖图 |

---

## 📤 输出配置 (`output`)

| 配置项 | 值 | 说明 |
|--------|-----|------|
| `filename` | `'[name].[contenthash].js'` | **输出文件名**：`[name]` 是入口名(默认main)，`[contenthash]` 是基于内容的哈希值，用于缓存策略 |
| `path` | `path.resolve(__dirname, 'dist')` | **输出目录**：打包后文件存放的绝对路径 |

---

## ⚡ 优化配置 (`optimization`)

| 配置项 | 值 | 说明 |
|--------|-----|------|
| `minimize` | `true` | **启用压缩**：开启代码压缩 |
| `minimizer` | `[new TerserWebpackPlugin()]` | **压缩工具**：使用 Terser 压缩 JS 代码，删除空格、注释、缩短变量名 |

---

## 🖥️ 开发服务器 (`devServer`)

| 配置项 | 值 | 说明 |
|--------|-----|------|
| `static` | `'./dist'` | **静态资源目录**：开发服务器提供静态文件的目录 |
| `port` | `3000` | **端口号**：开发服务器运行在 localhost:3000 |
| `open` | `true` | **自动打开浏览器**：启动后自动打开默认浏览器 |

---

## 🔌 插件 (`plugins`)

| 插件 | 配置 | 说明 |
|------|------|------|
| `HtmlWebpackPlugin` | `{ title: 'webpack练习' }` | **自动生成 HTML**：自动创建 HTML 文件并注入打包后的 JS 脚本，`title` 设置页面标题 |

---

## 📦 模块规则 (`module.rules`)

### 1️⃣ CSS 处理

```javascript
{ test: /\.css$/, use: ['style-loader', 'css-loader'] }
```

| Loader | 作用 |
|--------|------|
| `css-loader` | 解析 CSS 文件，处理 `@import` 和 `url()` |
| `style-loader` | 将 CSS 注入到 DOM 的 `<style>` 标签中 |

### 2️⃣ 图片资源处理

```javascript
{ test: /\.(png|svg|jpg|jpeg|gif)$/i, type: "asset/resource" }
```

- **作用**：处理图片文件，输出为单独文件并返回 URL

### 3️⃣ JavaScript 转译 (Babel)

```javascript
{
  test: /\.js$/,
  exclude: /node_modules/,
  use: {
    loader: 'babel-loader',
    options: {
      presets: ['@babel/preset-env']
    }
  }
}
```

| 配置 | 说明 |
|------|------|
| `exclude` | 排除 `node_modules`，不转译第三方库 |
| `babel-loader` | 使用 Babel 转译 JS |
| `@babel/preset-env` | 根据目标环境自动转译 ES6+ 语法为兼容代码 |

---

## 📜 NPM Scripts

| 命令 | 脚本 | 说明 |
|------|------|------|
| `npm run build` | `webpack` | 执行打包构建 |
| `npm start` | `webpack serve --open` | 启动开发服务器并自动打开浏览器 |

---

## 📁 项目结构

```
webpack/
├── src/
│   ├── index.js          # 入口文件
│   ├── data.js           # 数据模块
│   ├── style.css         # 样式文件
│   └── asset/image/      # 图片资源
├── dist/                  # 构建输出目录
├── webpack.config.js      # Webpack 配置
└── package.json           # 项目依赖
```

---

## 🔗 依赖清单

### 生产依赖 (dependencies)
- `webpack` - 打包工具核心
- `webpack-cli` - 命令行工具
- `@babel/core` - Babel 核心
- `@babel/preset-env` - Babel 预设
- `babel-loader` - Babel 加载器

### 开发依赖 (devDependencies)
- `css-loader` - CSS 加载器
- `style-loader` - 样式注入器
- `html-webpack-plugin` - HTML 生成插件
- `terser-webpack-plugin` - JS 压缩插件
- `webpack-dev-server` - 开发服务器
