import express from "express";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

async function startServer() {
  const app = express();
  const PORT = 3000;

  // Middleware to parse JSON bodies
  app.use(express.json());

  // Initialize Gemini API
  // In this environment, the key is in process.env.GEMINI_API_KEY
  const apiKey = process.env.GEMINI_API_KEY;
  const ai = apiKey ? new GoogleGenAI({ apiKey }) : null;

  // API Routes
  app.post("/api/generate-caption", async (req, res) => {
    if (!ai) {
      return res.status(500).json({ error: "Gemini API key not configured" });
    }
    try {
      const { product, customer, feature } = req.body;
      const prompt = `Đóng vai một chuyên gia marketing mạng xã hội giúp phụ nữ khởi nghiệp bán hàng online.
      Viết một bài đăng bán hàng ngắn gọn, hấp dẫn và thân thiện cho Facebook và TikTok bằng tiếng Việt.
      
      Sản phẩm: ${product}
      Khách hàng mục tiêu: ${customer}
      Điểm nổi bật: ${feature}
      
      Giọng văn: Ấm áp, đáng tin cậy, khuyến khích mua hàng. Sử dụng biểu tượng cảm xúc (emoji). Giữ độ dài dưới 100 từ.`;

      const response = await ai.models.generateContent({
        model: "gemini-2.5-flash",
        contents: prompt,
      });

      res.json({ text: response.text });
    } catch (error) {
      console.error("Error generating caption:", error);
      res.status(500).json({ error: "Failed to generate caption" });
    }
  });

  app.post("/api/generate-slogan", async (req, res) => {
    if (!ai) {
      return res.status(500).json({ error: "Gemini API key not configured" });
    }
    try {
      const { product } = req.body;
      const prompt = `Viết một câu slogan ngắn gọn, bắt tai (tối đa 5-7 từ) cho sản phẩm "${product}" bằng tiếng Việt.
      Câu slogan cần đơn giản, dễ nhớ và tạo cảm giác tin cậy.`;

      const response = await ai.models.generateContent({
        model: "gemini-2.5-flash",
        contents: prompt,
      });

      res.json({ text: response.text });
    } catch (error) {
      console.error("Error generating slogan:", error);
      res.status(500).json({ error: "Failed to generate slogan" });
    }
  });

  app.post("/api/generate-reply", async (req, res) => {
    if (!ai) {
      return res.status(500).json({ error: "Gemini API key not configured" });
    }
    try {
      const { question, context } = req.body;
      const prompt = `Bạn là một trợ lý bán hàng thân thiện. Một khách hàng hỏi: "${question}".
      ${context ? `Thông tin về sản phẩm: ${context}` : ""}
      
      Hãy viết câu trả lời lịch sự, ấm áp và hữu ích bằng tiếng Việt. Giữ câu trả lời ngắn gọn và chuyên nghiệp.`;

      const response = await ai.models.generateContent({
        model: "gemini-2.5-flash",
        contents: prompt,
      });

      res.json({ text: response.text });
    } catch (error) {
      console.error("Error generating reply:", error);
      res.status(500).json({ error: "Failed to generate reply" });
    }
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    // In production, serve static files from dist
    // (This part is for completeness, but in this dev environment we mostly use the dev mode)
    app.use(express.static("dist"));
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
