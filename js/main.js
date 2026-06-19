import { questions } from "./data.js";
import { state } from "./state.js";
import { renderQuestion, showTimeUp } from "./render.js";

// DOM Elements
const nextBtn = document.getElementById("next-btn");
const questionScreen = document.getElementById("question-screen");
const resultScreen = document.getElementById("results-screen");
const resultScore = document.getElementById("results-score");
const resultDetail = document.getElementById("results-detail");
const restartBtn = document.getElementById("restart-btn");
const highScoreText = document.getElementById("high-score");
const timerText = document.getElementById("timer");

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

    if(timeLeft <= 0){

      clearInterval(timer);

      showTimeUp();
    }

  }, 1000);
}

function showResults(){

  clearInterval(timer);

  questionScreen.classList.add("hidden");

  resultScreen.classList.remove("hidden");

  const percentage =
    Math.round(
      (state.score / questions.length) * 100
    );
  const savedHighScore = Number(localStorage.getItem("highScore")) || 0;
  
  if(percentage > savedHighScore){
    localStorage.setItem(
    "highScore",
    percentage
  );
}

  const highScore = Number(localStorage.getItem("highScore")) || 0;
  highScoreText.textContent = `High Score: ${highScore}%`;

  resultScore.textContent = `${percentage}%`;

  resultDetail.textContent = `You scored ${state.score} out of ${questions.length}`;
}

nextBtn.addEventListener("click", goToNextQuestion);

restartBtn.addEventListener("click", () => {

  state.currentQuestion = 0;
  state.score = 0;

  shuffleQuestions();

  resultScreen.classList.add("hidden");

  questionScreen.classList.remove("hidden");

  renderQuestion();

  startTimer();
});

shuffleQuestions();
renderQuestion();
startTimer();

export function stopTimer() {
  clearInterval(timer);
}