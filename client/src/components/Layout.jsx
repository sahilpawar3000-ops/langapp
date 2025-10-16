import { Link, useLocation } from "react-router-dom";

export default function Layout({ children }) {
  const { pathname } = useLocation();

  return (
    <div>
      {/* NAVBAR */}
      <nav
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          padding: "15px 30px",
          background: "#fff",
          boxShadow: "0 1px 5px rgba(0,0,0,0.1)",
          position: "sticky",
          top: 0,
          zIndex: 10,
        }}
      >
        <h2 style={{ margin: 0, color: "var(--primary)" }}>LangBuddy 🌍</h2>

        <div style={{ display: "flex", gap: 20 }}>
          {[
            { path: "/dashboard", label: "Dashboard" },
            { path: "/word", label: "Word" },
            { path: "/flashcards", label: "Flashcards" },
            { path: "/simplifier", label: "Simplifier" },
            { path: "/voicebot", label: "Voice Bot" },
          ].map(({ path, label }) => (
            <Link
              key={path}
              to={path}
              style={{
                color: pathname === path ? "var(--primary)" : "var(--muted)",
                textDecoration: "none",
                fontWeight: pathname === path ? "600" : "400",
              }}
            >
              {label}
            </Link>
          ))}
        </div>
      </nav>

      {/* PAGE BODY */}
      <main style={{ padding: "30px 20px", minHeight: "80vh" }}>{children}</main>

      {/* FOOTER */}
      <footer
        style={{
          textAlign: "center",
          padding: "15px",
          color: "var(--muted)",
          borderTop: "1px solid #eee",
        }}
      >
        © {new Date().getFullYear()} LangBuddy • Learn smarter 🌱
      </footer>
    </div>
  );
}
