import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import voiceBotRoutes from "./routes/voiceBotRoutes.js";
import simplifyRoutes from "./routes/simplifyRoutes.js";
import roleplayRoutes from "./routes/roleplayRoutes.js";


dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

// 🌐 heartbeat route
app.get("/", (req, res) => {
  res.send("🌐 Google-only Auth Server is running! 🚀");
});

// ---- GOOGLE LOGIN ----
app.post("/api/auth/google-login", (req, res) => {
  try {
    const { credential } = req.body;

    // Decode Google JWT (can verify later if needed)
    const userInfo = JSON.parse(
      Buffer.from(credential.split(".")[1], "base64").toString()
    );

    res.json({
      message: "✅ Google login successful",
      user: {
        name: userInfo.name,
        email: userInfo.email,
        picture: userInfo.picture,
      },
      token: credential, // reuse Google credential as pseudo-session token
    });
  } catch (error) {
    console.error("❌ Google login error:", error);
    res.status(500).json({ message: "Google login failed" });
  }
});

// ---- TEST DASHBOARD ----
app.get("/api/user/dashboard", (req, res) => {
  res.json({
    username: "Google User",
    level: 1,
    xp: 0,
    streak: 0,
    progress: 0,
    isSubscribed: false,
  });
});

// ---- VOICE BOT ROUTES ----
app.use("/api/voicebot", voiceBotRoutes);
app.use("/api/roleplay", roleplayRoutes);

// ---- STATIC AUDIO FOLDER ----
app.use("/audio", express.static("temp"));
app.use("/api/simplify", simplifyRoutes);


// ---- START SERVER ----
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`✅ Server running on port ${PORT}`));
