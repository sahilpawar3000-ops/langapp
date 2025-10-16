import { useState } from "react";
import axios from "axios";

export default function RolePlay() {
  const [role, setRole] = useState("friend");
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);

  const sendMsg = async () => {
    if (!input.trim()) return;
    setMessages((m) => [...m, { sender: "user", text: input }]);
    setLoading(true);
    try {
      const res = await axios.post("http://localhost:5000/api/roleplay", {
        input,
        role,
      });
      const reply = res.data.reply;
      setMessages((m) => [...m, { sender: "bot", text: reply }]);
    } catch {
      alert("Error talking to roleplay bot");
    } finally {
      setLoading(false);
      setInput("");
    }
  };

  return (
    <div
      style={{
        maxWidth: 650,
        margin: "40px auto",
        border: "1px solid #ddd",
        borderRadius: 12,
        padding: 20,
      }}
    >
      <h2>🎭 Roleplay Chatbot</h2>
      <select
        value={role}
        onChange={(e) => setRole(e.target.value)}
        style={{ padding: 6, marginBottom: 10, borderRadius: 6 }}
      >
        <option value="waiter">🍽️ Waiter</option>
        <option value="doctor">🩺 Doctor</option>
        <option value="teacher">📚 Teacher</option>
        <option value="friend">😊 Friend</option>
      </select>

      <div
        style={{
          height: 350,
          overflowY: "auto",
          border: "1px solid #eee",
          borderRadius: 8,
          padding: 10,
          marginBottom: 10,
          background: "#fafafa",
        }}
      >
        {messages.map((msg, idx) => (
          <div
            key={idx}
            style={{
              textAlign: msg.sender === "user" ? "right" : "left",
              marginBottom: 10,
            }}
          >
            <span
              style={{
                background: msg.sender === "user" ? "#dcf8c6" : "#fff",
                padding: "8px 12px",
                borderRadius: 15,
                display: "inline-block",
              }}
            >
              {msg.text}
            </span>
          </div>
        ))}
      </div>

      <div style={{ display: "flex", gap: 10 }}>
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Type your message..."
          style={{
            flex: 1,
            padding: "10px",
            borderRadius: 20,
            border: "1px solid #ddd",
          }}
          onKeyDown={(e) => e.key === "Enter" && sendMsg()}
        />
        <button onClick={sendMsg} disabled={loading}>
          {loading ? "..." : "➤"}
        </button>
      </div>
    </div>
  );
}
