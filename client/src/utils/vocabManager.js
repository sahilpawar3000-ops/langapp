import Papa from "papaparse";

const VOCAB_KEY = "vocabWords";

// 🧠 Load saved vocab
export const getVocab = () => {
  const stored = localStorage.getItem(VOCAB_KEY);
  return stored ? JSON.parse(stored) : [];
};

// 💾 Save vocab
export const saveVocab = (list) => {
  localStorage.setItem(VOCAB_KEY, JSON.stringify(list));
};

// 📤 Upload & parse CSV
export const importVocabCSV = (file, callback) => {
  Papa.parse(file, {
    header: true,
    skipEmptyLines: true,
    complete: (results) => {
      const newVocab = results.data.map((row) => ({
        front: row.front || row.word || "N/A",
        back: row.back || row.meaning || "N/A",
      }));

      const current = getVocab();
      const merged = [...current, ...newVocab];
      saveVocab(merged);
      callback(merged);
    },
  });
};
