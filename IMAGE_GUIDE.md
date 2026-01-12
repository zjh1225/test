# 图片发送功能使用指南

## 功能说明

企业微信消息发送器现在支持发送图片到企业微信群。

## 使用步骤

### 1. 在前端界面使用

1. 打开应用：http://localhost:5173
2. 在 "消息类型" 下拉框中选择 **"图片消息"**
3. 点击 "选择图片" 按钮，从本地选择一张图片
4. 图片会自动显示预览
5. 点击 "发送消息" 按钮即可发送

### 2. 图片要求

- **支持格式**：JPG、PNG、GIF、BMP、WEBP 等常见图片格式
- **文件大小**：不超过 2MB（企业微信限制）
- **自动处理**：系统会自动将图片转换为 base64 编码并计算 MD5 值

### 3. 通过 API 发送图片

如果你想通过 API 直接发送图片，可以使用以下方式：

```bash
# 使用 curl 发送图片
curl -X POST http://localhost:3000/api/message/send \
  -H "Content-Type: application/json" \
  -d '{
    "msgtype": "image",
    "base64": "图片的base64编码（不包含data:image/xxx;base64,前缀）",
    "webhookUrl": "你的webhook URL"
  }'
```

### 4. 技术实现

#### 后端处理流程

1. 接收前端发送的 base64 编码图片数据
2. 如果没有提供 MD5，自动计算图片的 MD5 值
3. 构造企业微信图片消息格式
4. 发送到企业微信 Webhook API

#### 前端处理流程

1. 用户选择图片文件
2. 验证文件类型和大小
3. 使用 FileReader API 读取文件并转换为 base64
4. 显示图片预览
5. 发送时移除 base64 前缀（data:image/xxx;base64,）
6. 通过 axios 发送到后端 API

## 代码示例

### JavaScript/TypeScript 示例

```typescript
// 读取图片文件并发送
async function sendImage(file: File, webhookUrl: string) {
  // 读取文件为 base64
  const reader = new FileReader();
  reader.onload = async (e) => {
    const base64 = e.target?.result as string;
    // 移除 data:image/xxx;base64, 前缀
    const base64Data = base64.split(',')[1];

    // 发送到 API
    const response = await fetch('http://localhost:3000/api/message/send', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        msgtype: 'image',
        base64: base64Data,
        webhookUrl: webhookUrl
      })
    });

    const result = await response.json();
    console.log(result);
  };
  reader.readAsDataURL(file);
}
```

### Python 示例

```python
import requests
import base64

def send_image(image_path, webhook_url):
    # 读取图片并转换为 base64
    with open(image_path, 'rb') as f:
        image_data = f.read()
        base64_data = base64.b64encode(image_data).decode('utf-8')

    # 发送到 API
    response = requests.post(
        'http://localhost:3000/api/message/send',
        json={
            'msgtype': 'image',
            'base64': base64_data,
            'webhookUrl': webhook_url
        }
    )

    return response.json()

# 使用示例
result = send_image('path/to/image.jpg', 'your_webhook_url')
print(result)
```

## 常见问题

### 1. 图片发送失败

**可能原因：**
- 图片大小超过 2MB
- 图片格式不支持
- Webhook URL 无效
- 网络连接问题

**解决方法：**
- 压缩图片大小
- 转换图片格式
- 检查 Webhook URL 是否正确
- 检查网络连接

### 2. 图片显示不正常

**可能原因：**
- base64 编码错误
- MD5 计算错误

**解决方法：**
- 确保 base64 编码不包含前缀
- 让后端自动计算 MD5（不手动提供）

### 3. 图片预览不显示

**可能原因：**
- 浏览器不支持 FileReader API
- 文件读取失败

**解决方法：**
- 使用现代浏览器（Chrome、Firefox、Edge 等）
- 检查文件是否损坏

## 企业微信图片消息格式

企业微信要求的图片消息格式：

```json
{
  "msgtype": "image",
  "image": {
    "base64": "图片内容的base64编码",
    "md5": "图片内容的md5值"
  }
}
```

本工具会自动处理这个格式转换，你只需要提供 base64 编码即可。

## 性能优化建议

1. **图片压缩**：发送前先压缩图片可以提高发送速度
2. **批量发送**：如果需要发送多张图片，建议逐个发送而不是并发
3. **错误重试**：网络不稳定时可以实现自动重试机制

## 安全注意事项

1. **不要在公共场合分享 Webhook URL**
2. **定期更换 Webhook URL**
3. **验证图片内容**：确保不发送敏感信息
4. **限制文件大小**：防止恶意上传大文件
