<script setup lang="ts">
import { ref, computed } from 'vue'
import axios from 'axios'

interface SendMessageRequest {
  content?: string
  msgtype: 'text' | 'markdown' | 'image'
  webhookUrl?: string
  base64?: string
}

const message = ref('')
const webhookUrl = ref('')
const msgtype = ref<'text' | 'markdown' | 'image'>('text')
const loading = ref(false)
const statusMessage = ref('')
const statusType = ref<'success' | 'error' | ''>('')
const selectedImage = ref<File | null>(null)
const imagePreview = ref<string>('')

const isImageMode = computed(() => msgtype.value === 'image')

const handleImageSelect = (event: Event) => {
  const target = event.target as HTMLInputElement
  const file = target.files?.[0]

  if (file) {
    // 验证文件类型
    if (!file.type.startsWith('image/')) {
      showStatus('请选择图片文件', 'error')
      return
    }

    // 验证文件大小（企业微信限制图片大小不超过 2MB）
    if (file.size > 2 * 1024 * 1024) {
      showStatus('图片大小不能超过 2MB', 'error')
      return
    }

    selectedImage.value = file

    // 生成预览
    const reader = new FileReader()
    reader.onload = (e) => {
      imagePreview.value = e.target?.result as string
    }
    reader.readAsDataURL(file)
  }
}

const clearImage = () => {
  selectedImage.value = null
  imagePreview.value = ''
  const fileInput = document.getElementById('imageInput') as HTMLInputElement
  if (fileInput) {
    fileInput.value = ''
  }
}

const sendMessage = async () => {
  // 验证
  if (isImageMode.value) {
    if (!selectedImage.value) {
      showStatus('请选择要发送的图片', 'error')
      return
    }
  } else {
    if (!message.value.trim()) {
      showStatus('请输入消息内容', 'error')
      return
    }
  }

  loading.value = true
  statusMessage.value = ''
  statusType.value = ''

  try {
    const requestData: SendMessageRequest = {
      msgtype: msgtype.value
    }

    // 如果填写了 webhook URL，则使用它
    if (webhookUrl.value.trim()) {
      requestData.webhookUrl = webhookUrl.value
    }

    if (isImageMode.value && selectedImage.value) {
      // 读取图片并转换为 base64
      const base64 = await fileToBase64(selectedImage.value)
      // 移除 data:image/xxx;base64, 前缀
      requestData.base64 = base64.split(',')[1]
    } else {
      requestData.content = message.value
    }

    const response = await axios.post('/api/message/send', requestData)

    if (response.data.success) {
      showStatus('消息发送成功！', 'success')
      if (isImageMode.value) {
        clearImage()
      } else {
        message.value = '' // 清空消息内容
      }
    } else {
      showStatus(response.data.message || '发送失败', 'error')
    }
  } catch (error) {
    if (axios.isAxiosError(error)) {
      const errorMsg = error.response?.data?.message || error.message
      showStatus(`发送失败: ${errorMsg}`, 'error')
    } else {
      showStatus('发送失败: 未知错误', 'error')
    }
  } finally {
    loading.value = false
  }
}

const fileToBase64 = (file: File): Promise<string> => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader()
    reader.onload = () => resolve(reader.result as string)
    reader.onerror = reject
    reader.readAsDataURL(file)
  })
}

const showStatus = (msg: string, type: 'success' | 'error') => {
  statusMessage.value = msg
  statusType.value = type
  setTimeout(() => {
    statusMessage.value = ''
    statusType.value = ''
  }, 5000)
}
</script>

<template>
  <div class="message-sender">
    <div class="form-group">
      <label for="webhookUrl">Webhook URL (可选)</label>
      <input
        id="webhookUrl"
        v-model="webhookUrl"
        type="text"
        placeholder="https://qyapi.weixin.qq.com/cgi-bin/webhook/send?key=..."
        class="input-field"
      />
      <small class="help-text">如果不填写，将使用后端配置的默认 Webhook URL</small>
    </div>

    <div class="form-group">
      <label for="msgtype">消息类型</label>
      <select id="msgtype" v-model="msgtype" class="select-field">
        <option value="text">文本消息</option>
        <option value="markdown">Markdown 消息</option>
        <option value="image">图片消息</option>
      </select>
    </div>

    <!-- 文本/Markdown 消息输入 -->
    <div v-if="!isImageMode" class="form-group">
      <label for="message">消息内容</label>
      <textarea
        id="message"
        v-model="message"
        placeholder="请输入要发送的消息内容..."
        rows="8"
        class="textarea-field"
      ></textarea>
    </div>

    <!-- 图片上传 -->
    <div v-else class="form-group">
      <label for="imageInput">选择图片</label>
      <input
        id="imageInput"
        type="file"
        accept="image/*"
        @change="handleImageSelect"
        class="file-input"
      />
      <small class="help-text">支持 JPG、PNG、GIF 等格式，大小不超过 2MB</small>

      <!-- 图片预览 -->
      <div v-if="imagePreview" class="image-preview-container">
        <img :src="imagePreview" alt="预览" class="image-preview" />
        <button @click="clearImage" class="clear-image-btn" type="button">
          ✕ 清除图片
        </button>
      </div>
    </div>

    <button
      @click="sendMessage"
      :disabled="loading"
      class="send-button"
    >
      {{ loading ? '发送中...' : '发送消息' }}
    </button>

    <div v-if="statusMessage" :class="['status-message', statusType]">
      {{ statusMessage }}
    </div>
  </div>
</template>

<style scoped>
.message-sender {
  background: rgba(255, 255, 255, 0.05);
  border-radius: 12px;
  padding: 2rem;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
}

.form-group {
  margin-bottom: 1.5rem;
  text-align: left;
}

label {
  display: block;
  margin-bottom: 0.5rem;
  font-weight: 600;
  color: #00d4aa;
}

.input-field,
.select-field,
.textarea-field {
  width: 100%;
  padding: 0.75rem;
  border: 2px solid rgba(0, 212, 170, 0.3);
  border-radius: 8px;
  background: rgba(255, 255, 255, 0.05);
  color: inherit;
  font-size: 1rem;
  transition: border-color 0.3s;
}

.input-field:focus,
.select-field:focus,
.textarea-field:focus {
  outline: none;
  border-color: #00d4aa;
}

.textarea-field {
  resize: vertical;
  font-family: inherit;
}

.help-text {
  display: block;
  margin-top: 0.25rem;
  font-size: 0.875rem;
  color: rgba(255, 255, 255, 0.6);
}

.file-input {
  width: 100%;
  padding: 0.75rem;
  border: 2px solid rgba(0, 212, 170, 0.3);
  border-radius: 8px;
  background: rgba(255, 255, 255, 0.05);
  color: inherit;
  font-size: 1rem;
  cursor: pointer;
}

.file-input::-webkit-file-upload-button {
  padding: 0.5rem 1rem;
  background: rgba(0, 212, 170, 0.2);
  border: 1px solid #00d4aa;
  border-radius: 6px;
  color: #00d4aa;
  cursor: pointer;
  font-weight: 600;
}

.file-input::-webkit-file-upload-button:hover {
  background: rgba(0, 212, 170, 0.3);
}

.image-preview-container {
  margin-top: 1rem;
  position: relative;
  display: inline-block;
}

.image-preview {
  max-width: 100%;
  max-height: 300px;
  border-radius: 8px;
  border: 2px solid rgba(0, 212, 170, 0.3);
}

.clear-image-btn {
  position: absolute;
  top: 0.5rem;
  right: 0.5rem;
  padding: 0.5rem 1rem;
  background: rgba(255, 82, 82, 0.9);
  color: white;
  border: none;
  border-radius: 6px;
  cursor: pointer;
  font-weight: 600;
  transition: background 0.2s;
}

.clear-image-btn:hover {
  background: rgba(255, 82, 82, 1);
}

.send-button {
  width: 100%;
  padding: 1rem;
  background: linear-gradient(135deg, #00d4aa 0%, #00a896 100%);
  color: white;
  border: none;
  border-radius: 8px;
  font-size: 1.1rem;
  font-weight: 600;
  cursor: pointer;
  transition: transform 0.2s, box-shadow 0.2s;
}

.send-button:hover:not(:disabled) {
  transform: translateY(-2px);
  box-shadow: 0 6px 12px rgba(0, 212, 170, 0.3);
}

.send-button:active:not(:disabled) {
  transform: translateY(0);
}

.send-button:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}

.status-message {
  margin-top: 1rem;
  padding: 1rem;
  border-radius: 8px;
  font-weight: 500;
}

.status-message.success {
  background: rgba(0, 212, 170, 0.2);
  color: #00d4aa;
  border: 1px solid #00d4aa;
}

.status-message.error {
  background: rgba(255, 82, 82, 0.2);
  color: #ff5252;
  border: 1px solid #ff5252;
}

@media (prefers-color-scheme: light) {
  .message-sender {
    background: rgba(0, 0, 0, 0.02);
  }

  .input-field,
  .select-field,
  .textarea-field,
  .file-input {
    background: white;
    border-color: rgba(0, 212, 170, 0.5);
  }

  .help-text {
    color: rgba(0, 0, 0, 0.6);
  }
}
</style>
