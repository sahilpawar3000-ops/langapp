import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Dashboard() {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [xp, setXp] = useState(
    parseInt(localStorage.getItem("xp") || "0", 10)
  );
  const [streak, setStreak] = useState(
    parseInt(localStorage.getItem("streak") || "0", 10)
  );

  useEffect(() => {
    const userData = localStorage.getItem("user");
    if (!userData) navigate("/login");
    else setUser(JSON.parse(userData));
  }, [navigate]);

  if (!user)
    return (
      <h3 style={{ textAlign: "center", marginTop: "50px" }}>Loading...</h3>
    );

  const handleLogout = () => {
    localStorage.clear();
    navigate("/login");
  };

  // derived values
  const level = Math.floor(xp / 100) + 1;
  const progress = xp % 100;

    const features = [
    { label: "📘 Word of the Day", path: "/word", color: "#bfdbfe" },
    { label: "🃏 Flashcards", path: "/flashcards", color: "#fde68a" },
    { label: "📝 Text Simplifier", path: "/simplifier", color: "#bbf7d0" },
    { label: "🎭 Roleplay Chatbot", path: "/roleplay", color: "#f9a8d4" }, // 💬 new button
    { label: "🎤 Voice Bot", path: "/voicebot", color: "#fecaca" },
    { label: "💳 Upgrade / Payment", path: "/payment", color: "#ddd6fe" },
  ];




  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        minHeight: "100vh",
        background: "var(--bg)",
        padding: "40px 20px",
      }}
    >
      {/* profile header */}
      <div
        style={{
          textAlign: "center",
          background: "var(--card-bg)",
          padding: 25,
          borderRadius: "var(--radius)",
          boxShadow: "var(--shadow)",
          width: "100%",
          maxWidth: 600,
        }}
      >
        <img
          src={user.picture}
          alt="profile"
          style={{
            width: 90,
            height: 90,
            borderRadius: "50%",
            marginBottom: 10,
          }}
        />
        <h2>Welcome, {user.name} 👋</h2>
        <p style={{ color: "var(--muted)" }}>{user.email}</p>

        {/* xp + level */}
        <div style={{ marginTop: 20, textAlign: "left" }}>
          <p style={{ margin: "5px 0" }}>
            Level <b>{level}</b> — {xp} XP
          </p>
          <div
            style={{
              height: 10,
              background: "#e5e7eb",
              borderRadius: 5,
              overflow: "hidden",
            }}
          >
            <div
              style={{
                width: `${progress}%`,
                height: "100%",
                background: "var(--primary)",
                transition: "width var(--transition)",
              }}
            ></div>
          </div>
        </div>

        {/* streak */}
        <div
          style={{
            marginTop: 15,
            background: "#fff7ed",
            color: "#f97316",
            display: "inline-block",
            padding: "6px 14px",
            borderRadius: 20,
            fontWeight: 600,
          }}
        >
          🔥 {streak}-day streak
        </div>
      </div>

      {/* feature grid */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))",
          gap: 20,
          marginTop: 40,
          width: "100%",
          maxWidth: 700,
        }}
      >
        {features.map((f) => (
          <div
            key={f.path}
            onClick={() => navigate(f.path)}
            style={{
              background: f.color,
              borderRadius: "var(--radius)",
              boxShadow: "var(--shadow)",
              padding: "25px 15px",
              textAlign: "center",
              cursor: "pointer",
              fontWeight: 600,
              transition: "transform 0.2s ease, box-shadow 0.2s ease",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = "translateY(-4px)";
              e.currentTarget.style.boxShadow =
                "0 4px 12px rgba(0,0,0,0.15)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = "translateY(0)";
              e.currentTarget.style.boxShadow = "var(--shadow)";
            }}
          >
            {f.label}
          </div>
        ))}
      </div>

      <button
        onClick={handleLogout}
        style={{
          marginTop: 50,
          background: "var(--danger)",
          color: "#fff",
          border: "none",
          padding: "10px 25px",
          borderRadius: 8,
          cursor: "pointer",
          fontWeight: "bold",
        }}
      >
        Logout
      </button>
    </div>
  );
}
