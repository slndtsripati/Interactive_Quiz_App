// Per-question countdown timer with visual bar and sound effects
let timer;
let timeLeft = 15;
let onTimeUp = null;
const timerText = document.getElementById("arena-timer-text");
const timerFill = document.getElementById("arena-timer-fill");
const tickingSound = new Audio("audio/ticking.mp3");

// Register the callback invoked when the timer reaches zero
export function setOnTimeUp(callback) {
  onTimeUp = callback;
}

// Start (or restart) the countdown; defaults to 15 seconds
export function startTimer(duration = 15) {
  clearInterval(timer);
  timeLeft = duration;
  timerText.textContent = `${timeLeft}s`;
  timerFill.style.width = "100%";
  timerFill.className = "arena-timer-fill";
  timerFill.classList.remove("warning", "danger");

  timer = setInterval(() => {
    timeLeft--;
    timerText.textContent = `${timeLeft}s`;
    const pct = (timeLeft / duration) * 100;
    timerFill.style.width = `${pct}%`;

    timerFill.className = "arena-timer-fill";
    if (timeLeft <= 5) {
      timerFill.classList.add("danger");
    } else if (timeLeft <= 10) {
      timerFill.classList.add("warning");
    }

    if (timeLeft === 5) {
      tickingSound.currentTime = 0;
      tickingSound.play().catch(() => {});
    }

    if (timeLeft <= 0) {
      clearInterval(timer);
      timerFill.style.width = "0%";
      if (onTimeUp) onTimeUp();
    }
  }, 1000);
}

// Stop the timer and silence any playing sound
export function stopTimer() {
  clearInterval(timer);
  tickingSound.pause();
  tickingSound.currentTime = 0;
}

// Return seconds remaining on the current question
export function getTimeLeft() {
  return timeLeft;
}
