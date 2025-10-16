import express from "express";
import axios from "axios";


const router = express.Router();

router.post("/", async (req, res) => {
  try {
    const { input, targetLang = "Spanish" } = req.body;
    if (!input) return res.status(400).json({ error: "Input text missing" });

    const chatResponse = await axios.post(
      "https://openrouter.ai/api/v1/chat/completions",
      {
        model: "gpt-4o-mini",
        messages: [
          {
            role: "system",
            content: `
You are a friendly AI language tutor.
Always reply first in ${targetLang}, then give a short English explanation of what you said.
Keep it simple, natural, and encouraging. 😊
`,
          },
          { role: "user", content: input },
        ],
      },
      {
        headers: {
          Authorization: `Bearer ${process.env.OPENROUTER_API_KEY}`,
          "Content-Type": "application/json",
        },
      }
    );

    const reply =
      chatResponse.data.choices?.[0]?.message?.content?.trim() ||
      "Sorry, I didn’t get that.";

    res.json({ reply, audio: null });
  } catch (err) {
    console.error("❌ Voice bot error:", err.response?.data || err.message);
    res.status(500).json({ error: err.message });
  }
});

export default router;
