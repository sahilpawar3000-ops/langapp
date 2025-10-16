import { useState } from "react";
import Tesseract from "tesseract.js";
import axios from "axios";
import { addXP } from "../utils/xpManager";

export default function Simplifier() {
  const [image, setImage] = useState(null);
  const [text, setText] = useState("");
  const [simplified, setSimplified] = useState("");
  const [loading, setLoading] = useState(false);

  const handleImage = async (e) => {
    const file = e.target.files[0];
    if (!file) return;
    setImage(URL.createObjectURL(file));
    setLoading(true);

    try {
      const result = await Tesseract.recognize(file, "eng");
      setText(result.data.text.trim());
    } catch (err) {
      alert("Error reading image.");
    } finally {
      setLoading(false);
    }
  };

  const handleSimplify = async () => {
    if (!text.trim()) return alert("Please upload an image or enter text first.");

    setLoading(true);
    try {
      const res = await axios.post("http://localhost:5000/api/simplify", { text });
      setSimplified(res.data.simplified);
      addXP(15); // 🎁 +15 XP
    } catch (err) {
      console.error(err);
      alert("Error simplifying text.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      style={{
        maxWidth: 700,
        margin: "40px auto",
        background: "#fff",
        borderRadius: 16,
        padding: 30,
        boxShadow: "0 4px 12px rgba(0,0,0,0.08)",
      }}
    >
      <h2 style={{ textAlign: "center", marginBottom: 25 }}>🪄 Text Simplifier</h2>

      {/* Image preview */}
      {image && (
        <div
          style={{
            textAlign: "center",
            marginBottom: 20,
          }}
        >
          <img
            src={image}
            alt="preview"
            style={{
              maxHeight: 200,
              borderRadius: 10,
              boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
            }}
          />
        </div>
      )}

      {/* Upload + text input */}
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          gap: 15,
        }}
      >
        <input
          type="file"
          accept="image/*"
          onChange={handleImage}
          style={{
            border: "1px solid #ddd",
            borderRadius: 8,
            padding: 10,
            cursor: "pointer",
          }}
        />

        <textarea
          placeholder="Or paste text here..."
          rows="6"
          value={text}
          onChange={(e) => setText(e.target.value)}
          style={{
            width: "100%",
            border: "1px solid #ccc",
            borderRadius: 8,
            padding: 12,
            fontSize: 15,
            background: "#fafafa",
          }}
        />

        <button
          onClick={handleSimplify}
          disabled={loading}
          style={{
            background: "var(--primary)",
            color: "#fff",
            border: "none",
            borderRadius: 8,
            padding: "12px",
            fontWeight: "bold",
            cursor: "pointer",
            transition: "transform 0.2s ease",
          }}
          onMouseEnter={(e) => (e.target.style.transform = "scale(1.03)")}
          onMouseLeave={(e) => (e.target.style.transform = "scale(1)")}
        >
          {loading ? "Simplifying..." : "Simplify Text"}
        </button>
      </div>

      {/* Simplified Output */}
      {simplified && (
        <div
          style={{
            marginTop: 30,
            padding: 15,
            border: "1px solid #ddd",
            borderRadius: 10,
            background: "#f9fafb",
          }}
        >
          <h4>✅ Simplified Text:</h4>
          <p style={{ whiteSpace: "pre-line" }}>{simplified}</p>
        </div>
      )}
    </div>
  );
}
