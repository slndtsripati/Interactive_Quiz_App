// Quiz rendering and answer handling (question UI, feedback, lifelines)
import { questions } from "./data.js";
import { state } from "./state.js";
import { stopTimer, getTimeLeft } from "./timer.js";

const correctSound = new Audio("audio/correct.mp3");
const wrongSound = new Audio("audio/wrong.mp3");

const letters = ["A", "B", "C", "D"];

// Re-query DOM refs each render to stay safe after DOM replacement

function getEls() {
  return {
    questionText: document.getElementById("arena-question-text"),
    categoryLabel: document.getElementById("arena-category"),
    questionNum: document.getElementById("arena-question-num"),
    optionsContainer: document.getElementById("arena-options"),
    feedback: document.getElementById("arena-feedback"),
    nextBtn: document.getElementById("arena-next-btn"),
    scoreDisplay: document.getElementById("arena-score-value"),
    progressContainer: document.getElementById("arena-progress")
  };
}

// Render the current question, options, and progress dots into the DOM
export function renderQuestion() {
  const els = getEls();
  if (!els.questionText) return;

  const q = questions[state.currentQuestion];

  els.categoryLabel.textContent = q.category;
  els.questionNum.textContent = `Question ${state.currentQuestion + 1} of ${questions.length}`;
  els.questionText.textContent = q.question;
  els.scoreDisplay.textContent = state.score;
  els.feedback.textContent = "";
  els.feedback.className = "arena-feedback";
  els.nextBtn.disabled = true;
  state.answered = false;

  els.nextBtn.textContent =
    state.currentQuestion === questions.length - 1 ? "Finish" : "Next";

  els.optionsContainer.innerHTML = "";

  q.options.forEach((opt, i) => {
    const btn = document.createElement("button");
    btn.className = "arena-option";
    btn.innerHTML = `<span class="option-letter">${letters[i] || "?"}</span>${opt}`;

    btn.addEventListener("click", () => handleOptionClick(i, btn));

    els.optionsContainer.appendChild(btn);
  });

  renderArenaProgress();
}

// Handle a user's answer selection — check correctness, award XP, play sound
function handleOptionClick(index, btn) {
  if (state.answered) return;
  state.answered = true;
  stopTimer();

  const els = getEls();
  const allBtns = document.querySelectorAll(".arena-option");
  allBtns.forEach(b => b.disabled = true);

  const q = questions[state.currentQuestion];
  const timeBonus = getTimeLeft();

  if (index === q.answer) {
    correctSound.currentTime = 0;
    correctSound.play().catch(() => {});
    btn.classList.add("correct");
    state.score++;
    state.streak++;

    const bonus = state.doubleActive ? 2 : 1;
    const xpGained = 10 + Math.floor(timeBonus * 2) * bonus;
    els.feedback.textContent = `Correct! +${xpGained} XP${state.doubleActive ? " (Double!)" : ""}`;
    els.feedback.className = "arena-feedback correct";
    state.doubleActive = false;
  } else {
    wrongSound.currentTime = 0;
    wrongSound.play().catch(() => {});
    btn.classList.add("incorrect");
    allBtns[q.answer].classList.add("correct");
    state.streak = 0;
    els.feedback.textContent = `Wrong! The answer is: ${q.options[q.answer]}`;
    els.feedback.className = "arena-feedback incorrect";
  }

  els.scoreDisplay.textContent = state.score;
  els.nextBtn.disabled = false;
}

// Render progress dots showing which questions are completed, active, or wrong
function renderArenaProgress() {
  const els = getEls();
  if (!els.progressContainer) return;

  els.progressContainer.innerHTML = "";
  questions.forEach((_, i) => {
    const dot = document.createElement("div");
    dot.className = "arena-dot";
    if (i < state.currentQuestion) {
      dot.classList.add("filled");
    } else if (i === state.currentQuestion) {
      dot.classList.add("active");
    }
    els.progressContainer.appendChild(dot);
  });
}

// Called when the timer expires — reveals correct answer and marks time up
export function showTimeUp() {
  if (state.answered) return;
  state.answered = true;

  const els = getEls();
  const q = questions[state.currentQuestion];
  const allBtns = document.querySelectorAll(".arena-option");
  allBtns.forEach(b => b.disabled = true);
  allBtns[q.answer].classList.add("correct");
  state.streak = 0;

  els.feedback.textContent = "Time's Up!";
  els.feedback.className = "arena-feedback incorrect";
  els.nextBtn.disabled = false;

  const dots = els.progressContainer.querySelectorAll(".arena-dot");
  if (dots[state.currentQuestion]) {
    dots[state.currentQuestion].classList.add("wrong");
    dots[state.currentQuestion].classList.remove("active");
  }
}

// Remove two wrong options from the current question (50:50 lifeline)
export function useFiftyFifty() {
  if (state.lifelines.fifty || state.answered) return false;
  state.lifelines.fifty = true;

  const q = questions[state.currentQuestion];
  const btns = document.querySelectorAll(".arena-option");
  const wrongIndices = [];
  q.options.forEach((_, i) => {
    if (i !== q.answer) wrongIndices.push(i);
  });

  const shuffled = wrongIndices.sort(() => Math.random() - 0.5);
  const toRemove = shuffled.slice(0, 2);

  btns.forEach((btn, i) => {
    if (toRemove.includes(i)) {
      btn.style.opacity = "0.3";
      btn.disabled = true;
    }
  });

  return true;
}

// Reset the quiz state for a fresh attempt
export function resetQuiz() {
  state.currentQuestion = 0;
  state.score = 0;
  state.streak = 0;
  state.answered = false;
  state.doubleActive = false;
  state.lifelines = { fifty: false, skip: false, double: false };
}
