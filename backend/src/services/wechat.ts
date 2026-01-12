import axios from "axios";

export interface WeChatMessage {
  msgtype: "text" | "markdown" | "image";
  text?: {
    content: string;
  };
  markdown?: {
    content: string;
  };
  image?: {
    base64: string;
    md5: string;
  };
}

export class WeChatService {
  private webhookUrl: string;

  constructor(webhookUrl: string) {
    this.webhookUrl = webhookUrl;
  }

  /**
   * 发送文本消息到企业微信群
   */
  async sendTextMessage(content: string): Promise<void> {
    const message: WeChatMessage = {
      msgtype: "text",
      text: {
        content: content,
      },
    };

    await this.sendMessage(message);
  }

  /**
   * 发送 Markdown 消息到企业微信群
   */
  async sendMarkdownMessage(content: string): Promise<void> {
    const message: WeChatMessage = {
      msgtype: "markdown",
      markdown: {
        content: content,
      },
    };

    await this.sendMessage(message);
  }

  /**
   * 发送图片消息到企业微信群
   * @param base64 图片的 base64 编码（不包含 data:image/xxx;base64, 前缀）
   * @param md5 图片内容的 MD5 值
   */
  async sendImageMessage(base64: string, md5: string): Promise<void> {
    const message: WeChatMessage = {
      msgtype: "image",
      image: {
        base64: base64,
        md5: md5,
      },
    };

    await this.sendMessage(message);
  }

  /**
   * 发送消息到企业微信
   */
  private async sendMessage(message: WeChatMessage): Promise<void> {
    try {
      const response = await axios.post(this.webhookUrl, message, {
        headers: {
          "Content-Type": "application/json",
        },
      });

      if (response.data.errcode !== 0) {
        throw new Error(`WeChat API Error: ${response.data.errmsg}`);
      }
    } catch (error) {
      if (axios.isAxiosError(error)) {
        throw new Error(`Failed to send message: ${error.message}`);
      }
      throw error;
    }
  }
}
