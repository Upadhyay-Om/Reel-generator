// ─── Load environment variables ───────────────────────────────────────────────
import dotenv from "dotenv";
dotenv.config();

import express from "express";
import cors from "cors";
import OpenAI from "openai";

// ─── Initialise Express ──────────────────────────────────────────────────────
const app = express();
const PORT = 3000;

// ─── Middleware ──────────────────────────────────────────────────────────────
app.use(cors());
app.use(express.json());
app.use(express.static("public"));

// ─── OpenRouter client (using OpenAI SDK) ───────────────────────────────────
const client = new OpenAI({
  apiKey: process.env.OPENROTER_KEY,
  baseURL: "https://openrouter.ai/api/v1",
});

// ─── POST /generate ─────────────────────────────────────────────────────────
app.post("/generate", async (req, res) => {
  try {
    const { topic } = req.body;

    // Validate input
    if (!topic || topic.trim().length === 0) {
      return res.status(400).json({ error: "Please provide a topic." });
    }

    // Build the prompt
    const prompt = `You are a viral reel script writer.

Create a viral 30-second Instagram Reel script about this topic: ${topic}

Return in this exact format:

HOOK:
SCRIPT:
CAPTIONS:
MUSIC:`;

    // Call OpenRouter
    const completion = await client.chat.completions.create({
      model: "openrouter/free",
      messages: [{ role: "user", content: prompt }],
      temperature: 0.8,
      max_tokens: 1024,
    });

    const result = completion.choices[0].message.content;

    return res.json({ result });
  } catch (error) {
    console.error("OpenRouter API error:", error.message);
    return res
      .status(500)
      .json({ error: "Something went wrong. Please try again later." });
  }
});

// ─── Start server ───────────────────────────────────────────────────────────
app.listen(PORT, () => {
  console.log(`🚀 Server running at http://localhost:${PORT}`);
});
