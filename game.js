const colors = ["green", "red", "yellow", "blue"];
const title = document.getElementById("level-title");
const startButton = document.getElementById("start");
const bestLabel = document.getElementById("best");
const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

let pattern = [];
let step = 0;
let accepting = false;
let best = Number(localStorage.getItem("simon-best")) || 0;
bestLabel.textContent = best;

function playSound(name) {
  new Audio(`sounds/${name}.mp3`).play();
}

async function flash(color, ms) {
  const pad = document.getElementById(color);
  pad.classList.add("lit");
  playSound(color);
  await sleep(ms);
  pad.classList.remove("lit");
}

// Each level replays the whole sequence, a bit faster as it grows.
async function nextLevel() {
  accepting = false;
  step = 0;
  pattern.push(colors[Math.floor(Math.random() * colors.length)]);
  title.textContent = `Level ${pattern.length}`;
  await sleep(700);
  const speed = Math.max(220, 550 - pattern.length * 25);
  for (const color of pattern) {
    await flash(color, speed);
    await sleep(speed / 3);
  }
  accepting = true;
}

function start() {
  startButton.hidden = true;
  pattern = [];
  nextLevel();
}

function gameOver() {
  accepting = false;
  playSound("wrong");
  const score = pattern.length - 1;
  if (score > best) {
    best = score;
    localStorage.setItem("simon-best", best);
    bestLabel.textContent = best;
  }
  title.textContent = `Game over: ${score}`;
  document.body.classList.add("game-over");
  setTimeout(() => document.body.classList.remove("game-over"), 400);
  startButton.textContent = "Again";
  startButton.hidden = false;
}

document.querySelectorAll(".pad").forEach((pad) => {
  pad.addEventListener("click", () => {
    if (!accepting) return;
    if (pad.id !== pattern[step]) return gameOver();
    flash(pad.id, 150);
    step += 1;
    if (step === pattern.length) {
      accepting = false;
      setTimeout(nextLevel, 500);
    }
  });
});

startButton.addEventListener("click", start);
document.addEventListener("keydown", (event) => {
  if (!startButton.hidden && event.target === document.body) start();
});
