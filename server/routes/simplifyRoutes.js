import express from "express";
import axios from "axios";

const router = express.Router();

router.post("/", async (req, res) => {
  try {
    const { text } = req.body;
    if (!text) return res.status(400).json({ error: "No text provided" });

    const response = await axios.post(
      "https://openrouter.ai/api/v1/chat/completions",
      {
        model: "gpt-4o-mini",
        messages: [
          {
            role: "system",
            content: `
You are an AI language tutor who helps learners understand articles clearly.
Your task:
1. Explain the article or text in **simple English** (2–4 short paragraphs).
2. Then list **2–3 important vocabulary words** from the text, with short definitions.
Be concise, friendly, and accurate.
            `,
          },
          { role: "user", content: text },
        ],
      },
      {
        headers: {
          Authorization: `Bearer ${process.env.OPENROUTER_API_KEY}`,
          "Content-Type": "application/json",
        },
      }
    );

    const simplified =
      response.data.choices?.[0]?.message?.content?.trim() ||
      "Sorry, could not simplify that text.";

    res.json({ simplified });
  } catch (err) {
    console.error("❌ Simplifier error:", err.response?.data || err.message);
    res.status(500).json({ error: "Simplification failed" });
  }
});

export default router;
