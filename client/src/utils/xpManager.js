// utils/xpManager.js

export const getStats = () => {
  const stats = JSON.parse(localStorage.getItem("userStats")) || {
    xp: 0,
    level: 1,
    streak: 0,
    lastActive: null,
  };
  return stats;
};

export const addXP = (amount) => {
  const stats = getStats();

  // daily streak check
  const today = new Date().toDateString();
  if (stats.lastActive !== today) {
    const yesterday = new Date();
    yesterday.setDate(yesterday.getDate() - 1);
    const wasYesterday = stats.lastActive === yesterday.toDateString();

    stats.streak = wasYesterday ? stats.streak + 1 : 1;
    stats.lastActive = today;
  }

  // XP + level up
  stats.xp += amount;
  if (stats.xp >= 100) {
    stats.level += 1;
    stats.xp = stats.xp - 100;
    alert(`🎉 Level Up! You are now Level ${stats.level}!`);
  }

  localStorage.setItem("userStats", JSON.stringify(stats));
  return stats;
};
