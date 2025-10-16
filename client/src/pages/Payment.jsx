import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Payment() {
  const [processing, setProcessing] = useState(false);
  const [success, setSuccess] = useState(false);
  const navigate = useNavigate();

  const handlePayment = () => {
    setProcessing(true);
    setTimeout(() => {
      setProcessing(false);
      setSuccess(true);
      localStorage.setItem("voiceUnlocked", "true");
    }, 2000);
  };

  return (
    <div
      style={{
        maxWidth: 500,
        margin: "60px auto",
        textAlign: "center",
        padding: 30,
        borderRadius: 16,
        background: "#fff",
        boxShadow: "0 4px 12px rgba(0,0,0,0.08)",
      }}
    >
      <h2>💳 Unlock Voice Bot</h2>
      <p style={{ color: "#555", marginTop: 10 }}>
        Get unlimited access to the AI Voice Bot for pronunciation practice,
        translations, and real-time chatting.
      </p>

      <div
        style={{
          margin: "30px 0",
          background: "#f9fafb",
          padding: 20,
          borderRadius: 12,
          border: "1px solid #e5e7eb",
        }}
      >
        <h3 style={{ marginBottom: 5 }}>🎙️ Voice Bot Access</h3>
        <p style={{ color: "#666" }}>One-time unlock • Lifetime access</p>
        <h2 style={{ color: "#16a34a", marginTop: 10 }}>$4.99</h2>
      </div>

      {!success ? (
        <button
          onClick={handlePayment}
          disabled={processing}
          style={{
            background: "var(--primary)",
            color: "#fff",
            border: "none",
            borderRadius: 10,
            padding: "12px 24px",
            fontSize: 16,
            fontWeight: "bold",
            cursor: "pointer",
            transition: "transform 0.2s ease",
          }}
          onMouseEnter={(e) => (e.target.style.transform = "scale(1.05)")}
          onMouseLeave={(e) => (e.target.style.transform = "scale(1)")}
        >
          {processing ? "Processing..." : "Pay & Unlock 🎉"}
        </button>
      ) : (
        <div
          style={{
            background: "#dcfce7",
            padding: 15,
            borderRadius: 10,
            marginTop: 20,
            boxShadow: "0 2px 6px rgba(0,0,0,0.1)",
          }}
        >
          <h3>✅ Payment Successful!</h3>
          <p>Voice Bot unlocked forever 🚀</p>
          <button
            onClick={() => navigate("/voicebot")}
            style={{
              marginTop: 10,
              background: "var(--primary)",
              color: "#fff",
              border: "none",
              padding: "10px 20px",
              borderRadius: 8,
              cursor: "pointer",
              fontWeight: "bold",
            }}
          >
            Go to Voice Bot →
          </button>
        </div>
      )}
    </div>
  );
}
