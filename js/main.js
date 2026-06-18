import { questions } from "./data.js";
import { state } from "./state.js";
import { renderQuestion } from "./render.js";

function shuffleQuestions() {
  questions.sort(() => Math.random() - 0.5);
}

const nextBtn = document.getElementById("next-btn");

const questionScreen = document.getElementById("question-screen");

const resultScreen = document.getElementById("results-screen");

const resultScore = document.getElementById("results-score");

const resultDetail = document.getElementById("results-detail");

const restartBtn = document.getElementById("restart-btn");

const highScoreText = document.getElementById("high-score");

function showResults(){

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

nextBtn.addEventListener("click", () => {

  state.currentQuestion++;

  if(state.currentQuestion < questions.length){

    renderQuestion();

  }else{

    showResults();

  }
});

restartBtn.addEventListener("click", () => {

  state.currentQuestion = 0;
  state.score = 0;

  shuffleQuestions();

  resultScreen.classList.add("hidden");

  questionScreen.classList.remove("hidden");

  renderQuestion();
});

shuffleQuestions();
renderQuestion();