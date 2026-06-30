// Mutable app state shared across modules
export const state = {
  currentQuestion: 0,
  score: 0,
  streak: 0,
  lifelines: { fifty: false, skip: false, double: false },
  answered: false,
  doubleActive: false
};

// Read user progress from localStorage
export function getUserData() {
  return {
    xp: Number(localStorage.getItem("qa_xp")) || 0,
    streak: Number(localStorage.getItem("qa_streak")) || 0,
    lastPlay: localStorage.getItem("qa_lastPlay") || null,
    coins: Number(localStorage.getItem("qa_coins")) || 0
  };
}

// Persist user progress to localStorage
export function saveUserData(data) {
  if (data.xp !== undefined) localStorage.setItem("qa_xp", data.xp);
  if (data.streak !== undefined) localStorage.setItem("qa_streak", data.streak);
  if (data.lastPlay !== undefined) localStorage.setItem("qa_lastPlay", data.lastPlay);
  if (data.coins !== undefined) localStorage.setItem("qa_coins", data.coins);
}

// Calculate level from total XP (500 XP per level)
export function getLevel(xp) {
  return Math.floor(xp / 500) + 1;
}

// Total XP required to reach a given level
export function getXpForLevel(level) {
  return level * 500;
}

// XP earned within the current level
export function getXpInLevel(xp) {
  const level = getLevel(xp);
  const base = (level - 1) * 500;
  return xp - base;
}

// XP remaining to reach the next level
export function getXpForNextLevel(xp) {
  const level = getLevel(xp);
  return level * 500 - xp;
}
