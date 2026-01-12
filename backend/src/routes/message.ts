import { Router, Request, Response } from "express";
import { WeChatService } from "../services/wechat";
import crypto from "crypto";

const router = Router();

/**
 * POST /api/message/send
 * 发送消息到企业微信群
 */
router.post("/send", async (req: Request, res: Response) => {
  console.log("process.env.WECHAT_WEBHOOK_URL", process.env.WECHAT_WEBHOOK_URL);

  try {
    const { content, msgtype = "text", webhookUrl, base64, md5 } = req.body;

    // 验证必填字段
    if (msgtype === "image") {
      if (!base64) {
        return res.status(400).json({
          success: false,
          message: "Base64 image data is required for image messages",
        });
      }
    } else {
      if (!content) {
        return res.status(400).json({
          success: false,
          message: "Content is required",
        });
      }
    }

    // 使用请求中的 webhookUrl 或环境变量中的默认值
    const url = webhookUrl || process.env.WECHAT_WEBHOOK_URL;

    if (!url) {
      return res.status(400).json({
        success: false,
        message:
          "Webhook URL is required. Please provide it in the request or set WECHAT_WEBHOOK_URL in .env file",
      });
    }

    const wechatService = new WeChatService(url);

    // 根据消息类型发送
    if (msgtype === "image") {
      // 如果没有提供 MD5，自动计算
      let imageMd5 = md5;
      if (!imageMd5) {
        const buffer = Buffer.from(base64, "base64");
        imageMd5 = crypto.createHash("md5").update(buffer).digest("hex");
      }
      await wechatService.sendImageMessage(base64, imageMd5);
    } else if (msgtype === "markdown") {
      await wechatService.sendMarkdownMessage(content);
    } else {
      await wechatService.sendTextMessage(content);
    }

    res.json({
      success: true,
      message: "Message sent successfully",
    });
  } catch (error) {
    console.error("Error sending message:", error);
    res.status(500).json({
      success: false,
      message:
        error instanceof Error ? error.message : "Failed to send message",
    });
  }
});

/**
 * GET /api/message/test
 * 测试接口
 */
router.get("/test", (req: Request, res: Response) => {
  res.json({
    success: true,
    message: "Message API is working",
  });
});

export default router;
