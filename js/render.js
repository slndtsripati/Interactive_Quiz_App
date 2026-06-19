import { questions } from "./data.js";
import { state } from "./state.js";
import { stopTimer } from "./main.js";

const correctSound = new Audio("../audio/correct.mp3");
const wrongSound = new Audio("../audio/wrong.mp3");

const questionText = document.getElementById("question-text");
const questionMeta = document.getElementById("question-meta");
const optionsList = document.getElementById("options-list");
const feedbackText = document.getElementById("feedback-text");
const nextBtn = document.getElementById("next-btn");
const progressTrack = document.getElementById("progress-track");

export function renderQuestion() {

  const currentQ = questions[state.currentQuestion];

  questionMeta.textContent = `Question ${state.currentQuestion + 1} of ${questions.length}`;

  questionText.textContent = currentQ.question;

  optionsList.innerHTML = "";

  feedbackText.textContent = "";

  nextBtn.disabled = true;
  
  if(state.currentQuestion === questions.length - 1){
    nextBtn.textContent = "Finish Quiz";
  }else{
    nextBtn.textContent = "Next Question";
  }

  currentQ.options.forEach((option, index) => {

    const li = document.createElement("li");

    const button = document.createElement("button");

    button.textContent = option;

    button.classList.add("option-btn");

    button.addEventListener("click", () => {

      stopTimer();

      const allButtons = document.querySelectorAll(".option-btn");

      allButtons.forEach(btn => {
        btn.disabled = true;
      });

      if(index === currentQ.answer){
        
        correctSound.currentTime = 0;
        correctSound.play();

        button.classList.add("correct");

        feedbackText.textContent = "Correct Answer";

        feedbackText.className = "feedback-text correct";

        state.score++;

      }else{

        wrongSound.currentTime = 0;
        wrongSound.play();

        button.classList.add("incorrect");

        allButtons[currentQ.answer]
          .classList.add("correct");

        feedbackText.textContent =
          "Wrong Answer";

        feedbackText.className =
          "feedback-text incorrect";
      }

      nextBtn.disabled = false;
    });

    li.appendChild(button);

    optionsList.appendChild(li);

  });

  renderProgress();

function renderProgress(){

  progressTrack.innerHTML = "";

  questions.forEach((_, index) => {

      const dot =
      document.createElement("div");

      dot.classList.add("progress-dot");

      if(index < state.currentQuestion){
        dot.classList.add("filled");
      }
      else if(index === state.currentQuestion){
          dot.classList.add("active");
      }

      progressTrack.appendChild(dot);
  });
}
}

export function showTimeUp() {

  const allButtons =
    document.querySelectorAll(".option-btn");

  const currentQ =
    questions[state.currentQuestion];

  allButtons.forEach(btn => {
    btn.disabled = true;
  });

  allButtons[currentQ.answer]
    .classList.add("correct");

  feedbackText.textContent =
    "Time's Up!";

  feedbackText.className =
    "feedback-text incorrect";

  nextBtn.disabled = false;
}