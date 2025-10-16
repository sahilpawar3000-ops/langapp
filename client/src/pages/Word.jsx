import { useEffect, useState } from "react";

export default function Word() {
  const [wordData, setWordData] = useState(null);

  useEffect(() => {
    // fake fetch
    setTimeout(() => {
      setWordData({
        word: "Serendipity",
        meaning: "The occurrence of events by chance in a happy or beneficial way.",
        example: "Meeting her was pure serendipity.",
      });
    }, 500);
  }, []);

  if (!wordData) return <h3 style={{ textAlign: "center" }}>Loading word of the day...</h3>;

  return (
    <div style={{ textAlign: "center", marginTop: 50 }}>
      <h2>📘 Word of the Day</h2>
      <h1>{wordData.word}</h1>
      <p><b>Meaning:</b> {wordData.meaning}</p>
      <p><i>Example:</i> {wordData.example}</p>
    </div>
  );
}
