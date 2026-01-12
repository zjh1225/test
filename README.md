# 企业微信消息发送器

一个简单易用的企业微信群消息发送工具，支持通过 Web 界面发送自定义消息到企业微信群。

## 功能特性

- ✅ 支持发送文本消息、Markdown 消息和图片消息
- ✅ 可配置 Webhook URL（支持多个群）
- ✅ 图片预览和大小验证（最大 2MB）
- ✅ 现代化的 Vue3 + TypeScript 前端界面
- ✅ Node.js + Express 后端 API
- ✅ 响应式设计，支持深色/浅色主题

## 技术栈

### 后端
- Node.js
- Express
- TypeScript
- Axios

### 前端
- Vue 3
- TypeScript
- Vite
- Axios

## 快速开始

### 1. 获取企业微信群机器人 Webhook URL

在使用本工具之前，你需要先在企业微信群中创建一个群机器人并获取 Webhook URL。

#### 步骤：

1. 在企业微信中，打开需要接收消息的群聊
2. 点击右上角的 `···` 菜单
3. 选择 `群机器人` → `添加机器人`
4. 给机器人起个名字（例如：消息通知机器人）
5. 点击 `添加`
6. 复制生成的 Webhook URL，格式类似：
   ```
   https://qyapi.weixin.qq.com/cgi-bin/webhook/send?key=xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx
   ```

### 2. 安装依赖

```bash
# 安装根目录依赖
npm install

# 安装后端依赖
cd backend
npm install

# 安装前端依赖
cd ../frontend
npm install
```

### 3. 配置环境变量

在 `backend` 目录下创建 `.env` 文件：

```bash
cd backend
cp .env.example .env
```

编辑 `.env` 文件，填入你的 Webhook URL：

```env
# 企业微信 Webhook URL（可选，也可以在前端页面中输入）
WECHAT_WEBHOOK_URL=https://qyapi.weixin.qq.com/cgi-bin/webhook/send?key=your-key-here

# 服务器端口
PORT=3000
```

**注意：** 如果你不想在配置文件中写死 Webhook URL，可以留空，在前端页面中动态输入。

### 4. 启动项目

#### 方式一：同时启动前后端（推荐）

在项目根目录运行：

```bash
npm run dev
```

这会同时启动：
- 后端服务：http://localhost:3000
- 前端服务：http://localhost:5173

#### 方式二：分别启动

**启动后端：**
```bash
cd backend
npm run dev
```

**启动前端：**
```bash
cd frontend
npm run dev
```

### 5. 使用

1. 打开浏览器访问：http://localhost:5173
2. （可选）在 "Webhook URL" 输入框中填入你的企业微信群机器人 Webhook URL
   - 如果后端 `.env` 文件中已配置，可以不填
   - 如果填写，将使用此处的 URL（优先级更高）
3. 选择消息类型（文本消息、Markdown 消息或图片消息）
4. 根据消息类型：
   - **文本/Markdown**：在消息内容框中输入要发送的内容
   - **图片**：点击选择图片文件（支持 JPG、PNG、GIF 等，最大 2MB）
5. 点击 "发送消息" 按钮

## 消息类型说明

### 文本消息
普通的文本消息，支持换行。

示例：
```
这是一条测试消息
支持多行文本
```

### Markdown 消息
支持 Markdown 格式的富文本消息。

示例：
```markdown
# 标题
## 二级标题

**粗体文字**
*斜体文字*

- 列表项 1
- 列表项 2

[链接文字](https://example.com)
```

### 图片消息
发送图片到企业微信群。

要求：
- 支持格式：JPG、PNG、GIF 等常见图片格式
- 文件大小：不超过 2MB
- 自动转换为 base64 编码并计算 MD5

## API 接口

### 发送消息

**接口：** `POST /api/message/send`

**请求体示例：**

文本/Markdown 消息：
```json
{
  "content": "消息内容",
  "msgtype": "text",
  "webhookUrl": "https://qyapi.weixin.qq.com/cgi-bin/webhook/send?key=xxx"
}
```

图片消息：
```json
{
  "msgtype": "image",
  "base64": "iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg==",
  "webhookUrl": "https://qyapi.weixin.qq.com/cgi-bin/webhook/send?key=xxx"
}
```

**参数说明：**
- `content` (文本/Markdown 消息必填): 消息内容
- `msgtype` (可选): 消息类型，可选值 `text`、`markdown` 或 `image`，默认 `text`
- `base64` (图片消息必填): 图片的 base64 编码（不包含 data:image/xxx;base64, 前缀）
- `md5` (图片消息可选): 图片内容的 MD5 值，如果不提供会自动计算
- `webhookUrl` (可选): Webhook URL，如果不提供则使用后端配置的默认值

**响应：**
```json
{
  "success": true,
  "message": "Message sent successfully"
}
```

### 测试接口

**接口：** `GET /api/message/test`

用于测试 API 是否正常运行。

## 项目结构

```
sendMess/
├── backend/                 # 后端代码
│   ├── src/
│   │   ├── index.ts        # 入口文件
│   │   ├── routes/         # 路由
│   │   │   └── message.ts  # 消息路由
│   │   └── services/       # 服务
│   │       └── wechat.ts   # 企业微信服务
│   ├── .env.example        # 环境变量示例
│   ├── package.json
│   └── tsconfig.json
├── frontend/               # 前端代码
│   ├── src/
│   │   ├── components/
│   │   │   └── MessageSender.vue  # 消息发送组件
│   │   ├── App.vue         # 根组件
│   │   ├── main.ts         # 入口文件
│   │   └── style.css       # 全局样式
│   ├── index.html
│   ├── package.json
│   ├── tsconfig.json
│   └── vite.config.ts
├── package.json            # 根 package.json
└── README.md              # 项目说明
```

## 生产部署

### 构建项目

```bash
# 构建后端
npm run build:backend

# 构建前端
npm run build:frontend
```

### 启动生产服务

```bash
npm start
```

前端构建产物在 `frontend/dist` 目录，可以部署到任何静态文件服务器（如 Nginx）。

后端构建产物在 `backend/dist` 目录，使用 Node.js 运行。

## 常见问题

### 1. 消息发送失败

- 检查 Webhook URL 是否正确
- 确认企业微信群机器人是否被删除或禁用
- 查看后端控制台的错误日志

### 2. 前端无法连接后端

- 确认后端服务是否正常启动（默认端口 3000）
- 检查 Vite 配置中的代理设置

### 3. 端口冲突

如果默认端口被占用，可以修改：
- 后端端口：修改 `backend/.env` 中的 `PORT`
- 前端端口：修改 `frontend/vite.config.ts` 中的 `server.port`

## 安全建议

1. **不要将 Webhook URL 提交到公共代码仓库**
   - `.env` 文件已在 `.gitignore` 中
   - 使用环境变量管理敏感信息

2. **生产环境建议**
   - 添加身份验证机制
   - 限制请求频率
   - 使用 HTTPS

3. **Webhook URL 保护**
   - 定期更换 Webhook URL
   - 不要在公开场合分享

## 许可证

MIT

## 贡献

欢迎提交 Issue 和 Pull Request！
