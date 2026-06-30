// Main application — orchestrates navigation, arena, dashboard, leaderboard, and studio
import { questions, quizTemplates } from "./data.js";
import { state, getUserData, saveUserData, getLevel, getXpInLevel } from "./state.js";
import { renderQuestion, showTimeUp, resetQuiz, useFiftyFifty } from "./render.js";
import { startTimer, stopTimer, setOnTimeUp } from "./timer.js";

// Wire the timer's "time up" event to the render module's handler
setOnTimeUp(showTimeUp);

/* ---------- DOM REFS ---------- */

const screens = document.querySelectorAll(".screen");
const navItems = document.querySelectorAll(".nav-item");
const sidebarXpFill = document.getElementById("sidebar-xp-fill");
const sidebarXpText = document.getElementById("sidebar-xp-text");
const sidebarLevel = document.getElementById("sidebar-level");
const sidebarCoins = document.getElementById("sidebar-coins");

const dashStartBtn = document.getElementById("dash-start-btn");
const statQuizzes = document.getElementById("stat-quizzes");
const statStreak = document.getElementById("stat-streak");
const statAvg = document.getElementById("stat-avg");
const statBest = document.getElementById("stat-best");
const quizCarousel = document.getElementById("quiz-carousel");
const achievementsList = document.getElementById("achievements-list");
const activityChart = document.getElementById("activity-chart");

const arenaNextBtn = document.getElementById("arena-next-btn");
const lifelineFifty = document.getElementById("lifeline-fifty");
const lifelineSkip = document.getElementById("lifeline-skip");
const lifelineDouble = document.getElementById("lifeline-double");

const lbRankings = document.getElementById("lb-rankings");
const lbGlobal = document.getElementById("lb-global");
const lbFriends = document.getElementById("lb-friends");

const studioTitle = document.getElementById("studio-title");
const studioCategory = document.getElementById("studio-category");
const studioDifficulty = document.getElementById("studio-difficulty");
const studioQuestions = document.getElementById("studio-questions");
const studioAddQ = document.getElementById("studio-add-q");
const studioSaveBtn = document.getElementById("studio-save-btn");
const studioNewBtn = document.getElementById("studio-new-btn");
const studioQuizList = document.getElementById("studio-quiz-list");
const studioPreviewBtn = document.getElementById("studio-preview-btn");

let inResults = false;

/* ---------- NAVIGATION ---------- */

// Switch between screens (Dashboard, Arena, Leaderboard, Creator Studio) via sidebar clicks

navItems.forEach(item => {
  item.addEventListener("click", () => {
    const target = item.dataset.screen;
    navItems.forEach(n => n.classList.remove("active"));
    item.classList.add("active");
    screens.forEach(s => s.classList.add("hidden"));
    document.getElementById(`screen-${target}`).classList.remove("hidden");
    if (target === "dashboard") refreshDashboard();
    if (target === "leaderboard") renderLeaderboard();
  });
});

document.getElementById("dash-start-btn").addEventListener("click", startArena);

/* ---------- SIDEBAR UPDATE ---------- */

// Refresh the sidebar XP bar, level, and coin count from stored data

function updateSidebar() {
  const data = getUserData();
  const level = getLevel(data.xp);
  const inLevel = getXpInLevel(data.xp);
  const totalForLevel = 500;

  sidebarLevel.textContent = `Level ${level}`;
  sidebarXpFill.style.width = `${(inLevel / totalForLevel) * 100}%`;
  sidebarXpText.textContent = `${inLevel} / ${totalForLevel} XP`;
  sidebarCoins.textContent = data.coins;
}

updateSidebar();

/* ---------- DASHBOARD ---------- */

// Refresh all dashboard widgets: stats, carousel, achievements, activity chart

function refreshDashboard() {
  const data = getUserData();
  const attempts = JSON.parse(localStorage.getItem("attempts")) || [];
  const highScore = Number(localStorage.getItem("highScore")) || 0;

  statQuizzes.textContent = attempts.length;
  statStreak.textContent = data.streak;

  const avg = attempts.length
    ? Math.round(attempts.reduce((a, b) => a + b, 0) / attempts.length)
    : 0;
  statAvg.textContent = `${avg}%`;
  statBest.textContent = `${highScore}%`;

  renderQuizCarousel();
  renderAchievements(data);
  renderActivityChart();
}

// Render recommended quiz cards in the dashboard carousel
function renderQuizCarousel() {
  quizCarousel.innerHTML = "";
  quizTemplates.forEach(q => {
    const stars = "★".repeat(Math.floor(q.rating)) + "☆".repeat(5 - Math.floor(q.rating));
    const card = document.createElement("div");
    card.className = "quiz-card-mini";
    card.innerHTML = `
      <div class="qc-category">${q.category}</div>
      <div class="qc-title">${q.title}</div>
      <div class="qc-meta">
        <span>${q.questions} questions</span>
        <span>${q.difficulty}</span>
        <span>${stars} ${q.rating}</span>
      </div>
    `;
    card.addEventListener("click", () => startArena());
    quizCarousel.appendChild(card);
  });
}

// Render unlocked/locked achievement badges on the dashboard
function renderAchievements(data) {
  const attempts = JSON.parse(localStorage.getItem("attempts")) || [];
  const hasPlayed = attempts.length > 0;
  const perfect = attempts.some(s => s === 100);
  const allAchievements = [
    {
      icon: "F",
      name: "First Victory",
      desc: "Complete your first quiz",
      done: hasPlayed
    },
    {
      icon: "S",
      name: "Speed Demon",
      desc: "Answer all questions in under 10s each",
      done: false
    },
    {
      icon: "P",
      name: "Perfect Score",
      desc: "Get 100% on any quiz",
      done: perfect
    },
    {
      icon: "5",
      name: "On Fire!",
      desc: "Reach a 5-day streak",
      done: data.streak >= 5
    },
    {
      icon: "C",
      name: "Coin Hoarder",
      desc: "Collect 100 Arena Coins",
      done: data.coins >= 100
    }
  ];

  achievementsList.innerHTML = "";
  allAchievements.forEach(ach => {
    const div = document.createElement("div");
    div.className = `achievement${ach.done ? "" : " locked"}`;
    div.innerHTML = `
      <span class="ach-icon">${ach.icon}</span>
      <div>
        <span class="ach-name">${ach.name}</span>
        <span class="ach-desc">${ach.desc}</span>
      </div>
    `;
    achievementsList.appendChild(div);
  });
}

// Render the weekly activity bar chart (uses stored attempts or random data)
function renderActivityChart() {
  const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
  const attempts = JSON.parse(localStorage.getItem("attempts")) || [];

  activityChart.innerHTML = "";
  days.forEach((day, i) => {
    const bar = document.createElement("div");
    bar.className = "chart-bar";
    const h = attempts[i] !== undefined ? Math.min(attempts[i], 100) : Math.floor(Math.random() * 30);
    bar.style.height = `${Math.max(h, 4)}%`;
    bar.innerHTML = `<span>${day}</span>`;
    activityChart.appendChild(bar);
  });
}

/* ---------- ARENA ---------- */

// Fisher-Yates shuffle — randomize question order each run
function shuffle(arr) {
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
}

// Enter the arena: reset state, shuffle questions, render first question, start timer
function startArena() {
  navItems.forEach(n => n.classList.remove("active"));
  document.querySelector('[data-screen="arena"]').classList.add("active");
  screens.forEach(s => s.classList.add("hidden"));
  document.getElementById("screen-arena").classList.remove("hidden");

  if (inResults) {
    const t = document.querySelector(".arena-timer-container");
    const f = document.querySelector(".arena-footer");
    if (t) t.style.display = "";
    if (f) f.style.display = "";
    const ov = document.getElementById("arena-results-overlay");
    if (ov) ov.remove();
    const card = document.querySelector(".arena-question-card");
    card.querySelectorAll(":scope > *").forEach(el => el.style.display = "");
    inResults = false;
  }

  resetQuiz();
  shuffle(questions);
  renderQuestion();
  startTimer();

  lifelineFifty.disabled = false;
  lifelineSkip.disabled = false;
  lifelineDouble.disabled = false;
}

// Advance to next question or show results if quiz is complete
arenaNextBtn.addEventListener("click", () => {
  state.currentQuestion++;
  if (state.currentQuestion < questions.length) {
    renderQuestion();
    startTimer();
    lifelineFifty.disabled = false;
    lifelineSkip.disabled = state.currentQuestion === questions.length - 1;
    lifelineDouble.disabled = false;
  } else {
    showArenaResults();
  }
});

// Display quiz results overlay: percentage, XP/coins earned, play-again option
function showArenaResults() {
  stopTimer();
  inResults = true;

  const percentage = Math.round((state.score / questions.length) * 100);
  const data = getUserData();

  const attempts = JSON.parse(localStorage.getItem("attempts")) || [];
  attempts.unshift(percentage);
  localStorage.setItem("attempts", JSON.stringify(attempts.slice(0, 20)));

  const savedHigh = Number(localStorage.getItem("highScore")) || 0;
  if (percentage > savedHigh) {
    localStorage.setItem("highScore", percentage);
    localStorage.setItem("highScoreDate", new Date().toLocaleString());
  }

  const xpGained = state.score * 15 + (percentage >= 50 ? 20 : 0) + (state.streak * 5);
  const coinsGained = state.score * 2;

  data.xp += xpGained;
  data.coins += coinsGained;
  data.streak += 1;
  data.lastPlay = new Date().toISOString();
  saveUserData(data);

  const timer = document.querySelector(".arena-timer-container");
  const footer = document.querySelector(".arena-footer");
  if (timer) timer.style.display = "none";
  if (footer) footer.style.display = "none";

  const message =
    percentage >= 80 ? "Outstanding!" :
    percentage >= 50 ? "Well done!" :
    "Keep practicing!";

  // Remove previous overlay if any
  const old = document.getElementById("arena-results-overlay");
  if (old) old.remove();

  const card = document.querySelector(".arena-question-card");

  const overlay = document.createElement("div");
  overlay.id = "arena-results-overlay";
  overlay.style.cssText = `
    text-align:center;padding:20px;animation:scaleIn 0.5s ease
  `;
  overlay.innerHTML = `
    <div style="font-size:64px;font-weight:800;background:linear-gradient(135deg,#fbbf24,#f59e0b);-webkit-background-clip:text;-webkit-text-fill-color:transparent;background-clip:text">${percentage}%</div>
    <p style="font-size:18px;font-weight:600;margin:12px 0 4px">${message}</p>
    <p style="color:#8b7fb0;margin-bottom:16px">${state.score} / ${questions.length} correct</p>
    <div style="display:flex;justify-content:center;gap:24px;margin-bottom:16px">
      <div><div style="font-size:20px;color:#7c3aed;font-weight:800">+${xpGained}</div><div style="font-size:12px;color:#8b7fb0">XP</div></div>
      <div><div style="font-size:20px;color:#f59e0b;font-weight:800">+${coinsGained}</div><div style="font-size:12px;color:#8b7fb0">Coins</div></div>
    </div>
    <button class="btn btn-primary" id="arena-play-again">Play Again</button>
    <button class="btn btn-ghost" id="arena-go-dash" style="margin-top:8px">Dashboard</button>
  `;

  // Hide original card content
  const cardContent = card.querySelectorAll(":scope > *:not(#arena-results-overlay)");
  cardContent.forEach(el => el.style.display = "none");

  card.appendChild(overlay);

  document.getElementById("arena-play-again").addEventListener("click", startArena);
  document.getElementById("arena-go-dash").addEventListener("click", () => {
    const t = document.querySelector(".arena-timer-container");
    const f = document.querySelector(".arena-footer");
    if (t) t.style.display = "";
    if (f) f.style.display = "";
    const ov = document.getElementById("arena-results-overlay");
    if (ov) ov.remove();
    const card2 = document.querySelector(".arena-question-card");
    card2.querySelectorAll(":scope > *").forEach(el => el.style.display = "");
    inResults = false;
    document.querySelector('[data-screen="dashboard"]').click();
  });

  updateSidebar();
}

/* ---------- LIFELINES ---------- */

// 50:50 — removes two wrong options; costs 10 coins
lifelineFifty.addEventListener("click", () => {
  if (state.answered) return;
  const used = useFiftyFifty();
  if (used) {
    lifelineFifty.disabled = true;
    const data = getUserData();
    data.coins = Math.max(0, data.coins - 10);
    saveUserData(data);
    updateSidebar();
  }
});

// Skip — passes the current question with no score change
lifelineSkip.addEventListener("click", () => {
  if (state.answered) return;
  lifelineSkip.disabled = true;
  state.answered = true;
  stopTimer();
  state.streak = 0;
  arenaNextBtn.disabled = false;
  const allBtns = document.querySelectorAll(".arena-option");
  allBtns.forEach(b => b.disabled = true);
});

// Double Down — doubles XP earned for the next correct answer
lifelineDouble.addEventListener("click", () => {
  if (state.answered) return;
  lifelineDouble.disabled = true;
  state.doubleActive = true;
  lifelineDouble.style.borderColor = "#22c55e";
  lifelineDouble.style.color = "#22c55e";
});

/* ---------- LEADERBOARD ---------- */

// Mock players for the Global leaderboard rankings
const mockPlayers = [
  { name: "KingQuiz", xp: 2340, level: 8, avatar: "K" },
  { name: "QuizMaster", xp: 1850, level: 7, avatar: "B" },
  { name: "LearnFast", xp: 1720, level: 6, avatar: "L" },
  { name: "BrainWave", xp: 1480, level: 5, avatar: "W" },
  { name: "TriviaKing", xp: 1320, level: 5, avatar: "T" },
  { name: "SmartCookie", xp: 1150, level: 4, avatar: "S" },
  { name: "QuickMind", xp: 980, level: 4, avatar: "Q" },
  { name: "FactHunter", xp: 760, level: 3, avatar: "F" },
  { name: "EduFan", xp: 540, level: 2, avatar: "E" },
  { name: "NewChallenger", xp: 320, level: 1, avatar: "N" }
];

// Build the leaderboard list merging the user into mock players by rank
function renderLeaderboard() {
  const user = getUserData();
  const userLevel = getLevel(user.xp);

  const allPlayers = [...mockPlayers];
  const userEntry = {
    name: "Arena Pro",
    xp: user.xp,
    level: userLevel,
    avatar: "A",
    isUser: true
  };

  // Insert user at appropriate rank or at end
  const insertIdx = allPlayers.findIndex(p => p.xp < user.xp);
  if (insertIdx === -1) {
    allPlayers.push(userEntry);
  } else {
    allPlayers.splice(insertIdx, 0, userEntry);
  }

  lbRankings.innerHTML = "";
  allPlayers.slice(0, 20).forEach((p, i) => {
    const rank = i + 1;
    const div = document.createElement("div");
    div.className = `lb-rank-item${p.isUser ? " is-user" : ""}`;
    div.innerHTML = `
      <span class="lb-rank-num">${rank}</span>
      <div class="lb-rank-avatar">${p.avatar}</div>
      <span class="lb-rank-name">${p.name}${p.isUser ? " (You)" : ""}</span>
      <span class="lb-rank-level">Level ${p.level}</span>
      <span class="lb-rank-xp">${p.xp.toLocaleString()} XP</span>
    `;
    lbRankings.appendChild(div);
  });
}

// Switch leaderboard tab to Global view
lbGlobal.addEventListener("click", () => {
  lbGlobal.classList.add("active");
  lbFriends.classList.remove("active");
  renderLeaderboard();
});

// Switch leaderboard tab to Friends view (placeholder)
lbFriends.addEventListener("click", () => {
  lbFriends.classList.add("active");
  lbGlobal.classList.remove("active");
  const user = getUserData();
  lbRankings.innerHTML = `
    <div class="lb-rank-item" style="justify-content:center;padding:24px;color:#8b7fb0">
      Connect with friends to see them here!
    </div>
  `;
});

/* ---------- CREATOR STUDIO ---------- */

// Track how many question blocks have been added so far
let studioQCount = 0;

// Add a new question block (text + 4 radio-option inputs) to the studio form
function addStudioQuestion() {
  studioQCount++;
  const num = studioQCount;
  const block = document.createElement("div");
  block.className = "studio-question-block";
  block.dataset.num = num;
  block.innerHTML = `
    <div class="studio-q-header">
      <span class="studio-q-num">Question ${num}</span>
      <button class="studio-q-remove" data-num="${num}">Remove</button>
    </div>
    <div class="form-group">
      <input class="form-input" placeholder="Enter your question" data-q="${num}" />
    </div>
    <div class="studio-q-options">
      <label class="studio-q-option">
        <input type="radio" name="q${num}-answer" value="0" checked />
        <input class="form-input" style="flex:1;padding:6px 10px" placeholder="Option A" data-q="${num}" data-opt="0" />
      </label>
      <label class="studio-q-option">
        <input type="radio" name="q${num}-answer" value="1" />
        <input class="form-input" style="flex:1;padding:6px 10px" placeholder="Option B" data-q="${num}" data-opt="1" />
      </label>
      <label class="studio-q-option">
        <input type="radio" name="q${num}-answer" value="2" />
        <input class="form-input" style="flex:1;padding:6px 10px" placeholder="Option C" data-q="${num}" data-opt="2" />
      </label>
      <label class="studio-q-option">
        <input type="radio" name="q${num}-answer" value="3" />
        <input class="form-input" style="flex:1;padding:6px 10px" placeholder="Option D" data-q="${num}" data-opt="3" />
      </label>
    </div>
  `;

  block.querySelector(".studio-q-remove").addEventListener("click", () => {
    block.remove();
  });

  studioQuestions.appendChild(block);
}

// Wire the "Add Question" button and bootstrap with two blank questions
studioAddQ.addEventListener("click", addStudioQuestion);
addStudioQuestion();
addStudioQuestion();

// Persist the current quiz to localStorage
studioSaveBtn.addEventListener("click", () => {
  const title = studioTitle.value.trim();
  if (!title) { alert("Enter a quiz title"); return; }
  if (studioQuestions.querySelectorAll(".studio-question-block").length === 0) {
    alert("Add at least one question"); return;
  }
  const saved = JSON.parse(localStorage.getItem("qa_created_quizzes") || "[]");
  saved.push({
    id: Date.now(),
    title,
    category: studioCategory.value,
    difficulty: studioDifficulty.value,
    questionCount: studioQCount
  });
  localStorage.setItem("qa_created_quizzes", JSON.stringify(saved));
  renderStudioQuizList();
  alert("Quiz saved!");
});

// Clear the studio form to start creating a new quiz from scratch
studioNewBtn.addEventListener("click", () => {
  studioTitle.value = "";
  studioQuestions.innerHTML = "";
  studioQCount = 0;
  addStudioQuestion();
  addStudioQuestion();
});

// Render the sidebar list of saved quizzes in Creator Studio
function renderStudioQuizList() {
  const saved = JSON.parse(localStorage.getItem("qa_created_quizzes") || "[]");
  studioQuizList.innerHTML = saved.length
    ? saved.map(q => `<div class="studio-quiz-item">${q.title}</div>`).join("")
    : `<div class="studio-quiz-item">Sample Quiz</div>`;
}

renderStudioQuizList();

// Preview button switches to Arena (future: load the created quiz)
studioPreviewBtn.addEventListener("click", () => {
  alert("Preview mode: switch to Arena to test your quiz!");
  document.querySelector('[data-screen="arena"]').click();
});

/* ---------- KEYBOARD SHORTCUTS ---------- */

// Keys 1-4 select options; Enter/Space clicks Next (only when Arena is active)
document.addEventListener("keydown", (e) => {
  if (e.key >= "1" && e.key <= "4" && !document.getElementById("screen-arena").classList.contains("hidden")) {
    const btns = document.querySelectorAll(".arena-option");
    const idx = parseInt(e.key) - 1;
    if (btns[idx] && !btns[idx].disabled) btns[idx].click();
  }
  if (e.key === "Enter" || e.key === " ") {
    if (!arenaNextBtn.disabled && !document.getElementById("screen-arena").classList.contains("hidden")) {
      arenaNextBtn.click();
    }
  }
});

/* ---------- INIT ---------- */

// Load dashboard data on first visit
refreshDashboard();
