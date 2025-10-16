import { useState, useEffect } from "react";
import Papa from "papaparse";
import { addXP } from "../utils/xpManager";

export default function Flashcards() {
  const [language, setLanguage] = useState("spanish");
  const [cards, setCards] = useState([]);
  const [index, setIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [completed, setCompleted] = useState(false);
  const [score, setScore] = useState(0);

  // 🧩 load CSV
  useEffect(() => {
    const loadCSV = async () => {
      const filePath = `/src/data/vocab_${language}.csv`;
      const res = await fetch(filePath);
      const text = await res.text();
      const parsed = Papa.parse(text, { header: true }).data;

      const vocabCards = parsed
        .map((r) => ({ front: r.word, back: r.meaning }))
        .filter((c) => c.front && c.back);

      setCards(vocabCards);
      setIndex(0);
      setFlipped(false);
      setCompleted(false);
      setScore(0);
    };
    loadCSV();
  }, [language]);

  const handleAnswer = (correct) => {
    if (correct) {
      setScore((s) => s + 1);
      addXP(2); // 🏅 each correct answer gives XP
    }
    nextCard();
  };

  const nextCard = () => {
    if (index + 1 < cards.length) {
      setFlipped(false);
      setIndex((i) => i + 1);
    } else {
      setCompleted(true);
      addXP(10); // bonus for finishing the deck
    }
  };

  if (cards.length === 0)
    return <h3 style={{ textAlign: "center", marginTop: 60 }}>Loading…</h3>;

  const card = cards[index];

  return (
    <div
      style={{
        display: "flex",
        justifyContent: "center",
        alignItems: "flex-start",
        gap: 40,
        marginTop: 50,
      }}
    >
      {/* 🧭 left: flashcard area */}
      <div style={{ textAlign: "center" }}>
        <h2>🃏 Flashcards</h2>

        {/* language toggle */}
        <div
          style={{
            display: "flex",
            gap: 10,
            marginBottom: 20,
            background: "#f3f4f6",
            padding: 8,
            borderRadius: 10,
            justifyContent: "center",
          }}
        >
          {["spanish", "german", "french"].map((lang) => (
            <button
              key={lang}
              onClick={() => setLanguage(lang)}
              style={{
                padding: "8px 16px",
                borderRadius: 8,
                border: "none",
                background:
                  lang === language ? "var(--primary)" : "rgba(0,0,0,0.1)",
                color: lang === language ? "#fff" : "#333",
                fontWeight: "bold",
                cursor: "pointer",
              }}
            >
              {lang === "spanish"
                ? "🇪🇸 Spanish"
                : lang === "german"
                ? "🇩🇪 German"
                : "🇫🇷 French"}
            </button>
          ))}
        </div>

        {!completed ? (
          <>
            <div
              onClick={() => setFlipped(!flipped)}
              style={{
                width: 260,
                height: 180,
                perspective: "1000px",
                cursor: "pointer",
                margin: "30px auto",
              }}
            >
              <div
                style={{
                  position: "relative",
                  width: "100%",
                  height: "100%",
                  textAlign: "center",
                  transition: "transform 0.6s",
                  transformStyle: "preserve-3d",
                  transform: flipped ? "rotateY(180deg)" : "none",
                }}
              >
                <div
                  style={{
                    position: "absolute",
                    width: "100%",
                    height: "100%",
                    backfaceVisibility: "hidden",
                    background: "#e0f2fe",
                    borderRadius: 15,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    boxShadow: "0 3px 8px rgba(0,0,0,0.1)",
                    fontSize: 20,
                    fontWeight: "600",
                  }}
                >
                  {card.front}
                </div>

                <div
                  style={{
                    position: "absolute",
                    width: "100%",
                    height: "100%",
                    backfaceVisibility: "hidden",
                    background: "#fef9c3",
                    borderRadius: 15,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    boxShadow: "0 3px 8px rgba(0,0,0,0.1)",
                    transform: "rotateY(180deg)",
                    fontSize: 20,
                    fontWeight: "600",
                  }}
                >
                  {card.back}
                </div>
              </div>
            </div>

            <p>
              Card {index + 1} / {cards.length}
            </p>

            {/* show buttons only when flipped */}
            {flipped && (
              <div style={{ marginTop: 20, display: "flex", gap: 20, justifyContent: "center" }}>
                <button
                  onClick={() => handleAnswer(true)}
                  style={{
                    padding: "10px 20px",
                    borderRadius: 8,
                    border: "none",
                    background: "#22c55e",
                    color: "#fff",
                    fontWeight: "bold",
                    cursor: "pointer",
                  }}
                >
                  ✅ I got it right
                </button>
                <button
                  onClick={() => handleAnswer(false)}
                  style={{
                    padding: "10px 20px",
                    borderRadius: 8,
                    border: "none",
                    background: "#ef4444",
                    color: "#fff",
                    fontWeight: "bold",
                    cursor: "pointer",
                  }}
                >
                  ❌ I got it wrong
                </button>
              </div>
            )}
          </>
        ) : (
          <div
            style={{
              marginTop: 40,
              padding: 20,
              borderRadius: 12,
              background: "#dcfce7",
              boxShadow: "0 3px 10px rgba(0,0,0,0.1)",
              maxWidth: 300,
            }}
          >
            <h3>🎉 Round Complete!</h3>
            <p>
              Score: {score} / {cards.length}
            </p>
            <p>XP earned: {score * 2 + 10}</p>
            <button
              onClick={() => {
                setIndex(0);
                setFlipped(false);
                setCompleted(false);
                setScore(0);
              }}
              style={{
                marginTop: 15,
                background: "var(--primary)",
                color: "#fff",
                border: "none",
                padding: "8px 20px",
                borderRadius: 8,
                cursor: "pointer",
                fontWeight: "bold",
              }}
            >
              Play Again
            </button>
          </div>
        )}
      </div>

      {/* 🧾 right: live score panel */}
      <div
        style={{
          minWidth: 150,
          background: "#f9fafb",
          border: "1px solid #e5e7eb",
          borderRadius: 10,
          padding: 20,
          height: "fit-content",
          boxShadow: "0 3px 8px rgba(0,0,0,0.05)",
        }}
      >
        <h4>🏆 Live Score</h4>
        <p>
          {score} / {cards.length}
        </p>
        <h4 style={{ marginTop: 10 }}>⭐ XP</h4>
        <p>{score * 2}</p>
      </div>
    </div>
  );
}
