export const state = {
  currentQuestion: 0,
  score: 0,
  streak: 0,
  lifelines: { fifty: false, skip: false, double: false },
  answered: false,
  doubleActive: false
};

export function getUserData() {
  return {
    xp: Number(localStorage.getItem("qa_xp")) || 0,
    streak: Number(localStorage.getItem("qa_streak")) || 0,
    lastPlay: localStorage.getItem("qa_lastPlay") || null,
    coins: Number(localStorage.getItem("qa_coins")) || 0
  };
}

export function saveUserData(data) {
  if (data.xp !== undefined) localStorage.setItem("qa_xp", data.xp);
  if (data.streak !== undefined) localStorage.setItem("qa_streak", data.streak);
  if (data.lastPlay !== undefined) localStorage.setItem("qa_lastPlay", data.lastPlay);
  if (data.coins !== undefined) localStorage.setItem("qa_coins", data.coins);
}

export function getLevel(xp) {
  return Math.floor(xp / 500) + 1;
}

export function getXpForLevel(level) {
  return level * 500;
}

export function getXpInLevel(xp) {
  const level = getLevel(xp);
  const base = (level - 1) * 500;
  return xp - base;
}

export function getXpForNextLevel(xp) {
  const level = getLevel(xp);
  return level * 500 - xp;
}
