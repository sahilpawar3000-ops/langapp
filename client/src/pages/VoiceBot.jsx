import { useState, useRef, useEffect } from "react";
import axios from "axios";
import { addXP } from "../utils/xpManager";

export default function VoiceBot() {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [listening, setListening] = useState(false);
  const [langPair, setLangPair] = useState("english-german");
  const recognitionRef = useRef(null);

  useEffect(() => {
    const SpeechRecognition =
      window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) {
      alert("Speech recognition not supported in this browser.");
      return;
    }
    const recognition = new SpeechRecognition();
    recognition.lang = "en-US";
    recognition.interimResults = false;

    recognition.onresult = (e) => {
      const transcript = e.results[0][0].transcript;
      setInput(transcript);
      setListening(false);
    };

    recognition.onerror = () => setListening(false);
    recognition.onend = () => setListening(false);

    recognitionRef.current = recognition;
  }, []);

  const toggleMic = () => {
    if (!recognitionRef.current) return;
    if (listening) recognitionRef.current.stop();
    else recognitionRef.current.start();
    setListening(!listening);
  };

  const sendMessage = async () => {
    if (!input.trim()) return;

    const userMsg = { sender: "user", text: input };
    setMessages((prev) => [...prev, userMsg]);
    setLoading(true);

    try {
      const res = await axios.post("http://localhost:5000/api/voicebot", {
        input,
        language: langPair,
      });

      const reply = res.data.reply || "Sorry, I didn’t get that.";
      const botMsg = { sender: "bot", text: reply };
      setMessages((prev) => [...prev, botMsg]);
      addXP(5); // 🎁 +5 XP for chatting

      // 🔊 Speak response
      const utter = new SpeechSynthesisUtterance(reply);
      utter.lang =
        langPair === "english-german"
          ? "de-DE"
          : langPair === "english-spanish"
          ? "es-ES"
          : "en-US";
      speechSynthesis.speak(utter);
    } catch (err) {
      console.error(err);
      alert("Error communicating with bot.");
    } finally {
      setInput("");
      setLoading(false);
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter") sendMessage();
  };

  return (
    <div
      style={{
        maxWidth: 600,
        margin: "40px auto",
        border: "1px solid #e5e7eb",
        borderRadius: 12,
        overflow: "hidden",
        display: "flex",
        flexDirection: "column",
        height: "75vh",
        background: "#fff",
        boxShadow: "0 4px 10px rgba(0,0,0,0.05)",
      }}
    >
      {/* Header */}
      <div
        style={{
          background: "var(--primary)",
          color: "#fff",
          padding: "12px 20px",
          fontWeight: "bold",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        🎧 Lexi Voice Bot
        <select
          value={langPair}
          onChange={(e) => setLangPair(e.target.value)}
          style={{
            border: "none",
            borderRadius: 6,
            padding: "4px 8px",
            fontSize: 14,
          }}
        >
          <option value="english-german">English ↔ German 🇩🇪</option>
          <option value="english-spanish">English ↔ Spanish 🇪🇸</option>
          <option value="english-french">English ↔ French 🇫🇷</option>
        </select>
      </div>

      {/* Messages */}
      <div
        style={{
          flex: 1,
          padding: 15,
          overflowY: "auto",
          background: "#f9fafb",
        }}
      >
        {messages.map((msg, i) => (
          <div
            key={i}
            style={{
              display: "flex",
              justifyContent:
                msg.sender === "user" ? "flex-end" : "flex-start",
              marginBottom: 10,
            }}
          >
            <div
              style={{
                background:
                  msg.sender === "user" ? "var(--primary-light)" : "#fff",
                color: msg.sender === "user" ? "#111" : "#333",
                padding: "8px 12px",
                borderRadius: "12px",
                maxWidth: "75%",
                boxShadow: "0 2px 6px rgba(0,0,0,0.05)",
              }}
            >
              {msg.text}
            </div>
          </div>
        ))}
      </div>

      {/* Input bar */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 10,
          padding: 12,
          borderTop: "1px solid #eee",
          background: "#f3f4f6",
        }}
      >
        <button
          onClick={toggleMic}
          style={{
            width: 38,
            height: 38,
            borderRadius: "50%",
            border: "none",
            background: listening ? "#ef4444" : "#e5e7eb",
            color: "#111",
            fontSize: 18,
            cursor: "pointer",
          }}
        >
          🎤
        </button>
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={handleKeyPress}
          placeholder={listening ? "Listening..." : "Type your message..."}
          style={{
            flex: 1,
            padding: "10px",
            borderRadius: 20,
            border: "1px solid #ddd",
            fontSize: 14,
          }}
        />
        <button
          onClick={sendMessage}
          disabled={loading}
          style={{
            background: "var(--primary)",
            color: "#fff",
            border: "none",
            padding: "8px 14px",
            borderRadius: 8,
            cursor: "pointer",
            fontWeight: "600",
          }}
        >
          {loading ? "..." : "Send"}
        </button>
      </div>
    </div>
  );
}
