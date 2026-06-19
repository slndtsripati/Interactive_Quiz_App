import { questions } from "./data.js";
import { state } from "./state.js";
import { renderQuestion, showTimeUp } from "./render.js";

const tickingSound = new Audio("../audio/ticking.mp3");

const startHighScore = document.getElementById("start-high-score");
const highScoreDate = document.getElementById("high-score-date");

// DOM Elements
const startScreen = document.getElementById("start-screen");
const startBtn = document.getElementById("start-btn");
const nextBtn = document.getElementById("next-btn");
const questionScreen = document.getElementById("question-screen");
const resultScreen = document.getElementById("results-screen");
const resultScore = document.getElementById("results-score");
const resultDetail = document.getElementById("results-detail");
const restartBtn = document.getElementById("restart-btn");
const highScoreText = document.getElementById("high-score");
const timerText = document.getElementById("timer");

const highScore = Number(localStorage.getItem("highScore")) || 0;
const savedDate = localStorage.getItem("highScoreDate") || "-";
const attemptHistory = document.getElementById("attempt-history");

startHighScore.textContent = `🏆 High Score: ${highScore}%`;
highScoreDate.textContent = `📅 Achieved: ${savedDate}`;

renderAttemptHistory();

// Timer State
let timer;
let timeLeft = 15;

function shuffleQuestions() {
  questions.sort(() => Math.random() - 0.5);
}

function goToNextQuestion() {

  state.currentQuestion++;

  if(state.currentQuestion < questions.length){

    renderQuestion();
    startTimer();

  }else{

    showResults();
  }
}

function startTimer() {

  clearInterval(timer);

  timeLeft = 15;

  timerText.textContent = `Time Left: ${timeLeft}`;

  timer = setInterval(() => {

    timeLeft--;

    timerText.textContent = `Time Left: ${timeLeft}`;

    if(timeLeft === 5){

      tickingSound.currentTime = 0;
      tickingSound.play();
    }

    if(timeLeft <= 0){

      clearInterval(timer);

      showTimeUp();
    }

  }, 1000);
}

export function stopTimer() {

  clearInterval(timer);

  tickingSound.pause();

  tickingSound.currentTime = 0;
}

function renderAttemptHistory() {

  const attempts =
    JSON.parse(
      localStorage.getItem("attempts")
    ) || [];

  attemptHistory.innerHTML = "";

  attempts.forEach(score => {

    const li =
      document.createElement("li");

    li.textContent = `${score}%`;

    attemptHistory.appendChild(li);

  });
}

function showResults(){

  clearInterval(timer);

  questionScreen.classList.add("hidden");

  resultScreen.classList.remove("hidden");

  const percentage =
    Math.round(
      (state.score / questions.length) * 100
    );
  
  let attempts =
  JSON.parse(
    localStorage.getItem("attempts")
  ) || [];

attempts.unshift(percentage);

attempts = attempts.slice(0, 5);

localStorage.setItem(
  "attempts",
  JSON.stringify(attempts)
);
  const savedHighScore = Number(localStorage.getItem("highScore")) || 0;
  
  if(percentage > savedHighScore){

    localStorage.setItem(
      "highScore",
      percentage
    );

    const now = new Date().toLocaleString();

    localStorage.setItem("highScoreDate", now);
  }

  const highScore = Number(localStorage.getItem("highScore")) || 0;
  const savedDate = localStorage.getItem("highScoreDate") || "-";

  highScoreText.textContent = `High Score: ${highScore}%`;

  resultScore.textContent = `${percentage}%`;

  resultDetail.textContent = `You scored ${state.score} out of ${questions.length}`;

  startHighScore.textContent = `🏆 High Score: ${highScore}%`;

  highScoreDate.textContent = `📅 Achieved: ${savedDate}`;

}

nextBtn.addEventListener("click", goToNextQuestion);

restartBtn.addEventListener("click", () => {

  state.currentQuestion = 0;
  state.score = 0;

  shuffleQuestions();

  resultScreen.classList.add("hidden");

  questionScreen.classList.remove("hidden");

  renderQuestion();

  if (timer) clearInterval(timer);

  startTimer();
});

startBtn.addEventListener("click", () => {

  startScreen.classList.add("hidden");

  questionScreen.classList.remove("hidden");

  shuffleQuestions();

  renderQuestion();

  if (timer) clearInterval(timer);

  startTimer();
});

