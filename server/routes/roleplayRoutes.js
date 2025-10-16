import express from "express";
import axios from "axios";

const router = express.Router();

router.post("/", async (req, res) => {
  try {
    const { input, role } = req.body;
    if (!input) return res.status(400).json({ error: "Missing input" });

    // role-specific prompts
    const rolePrompts = {
      waiter: `You are a friendly restaurant waiter role-playing with a language learner.
Keep the chat casual, about food, orders, and polite conversation.
Respond in the learner’s target language and add English translation after it.`,
      doctor: `You are a caring doctor role-playing with a language learner.
Talk about health, symptoms, medicine, and advice.
Respond in target language + explain in English.`,
      teacher: `You are a kind language teacher correcting and explaining small mistakes.
Use the learner’s target language, then provide short English explanation.`,
      friend: `You are a cheerful friend chatting casually about everyday life.
Keep the tone warm and natural. Respond in target language + English translation.`,
    };

    const systemPrompt =
      rolePrompts[role] || rolePrompts["friend"];

    const response = await axios.post(
      "https://openrouter.ai/api/v1/chat/completions",
      {
        model: "gpt-4o-mini",
        messages: [
          { role: "system", content: systemPrompt },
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
      response.data.choices?.[0]?.message?.content?.trim() ||
      "No response from roleplay bot.";

    res.json({ reply });
  } catch (err) {
    console.error("❌ Roleplay bot error:", err.response?.data || err.message);
    res.status(500).json({ error: err.message });
  }
});

export default router;
