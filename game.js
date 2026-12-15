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

// Soft sine tones from one A major chord, so any sequence sounds musical.
const notes = { green: 329.63, red: 440, yellow: 277.18, blue: 220 };
let audio;

function tone(freq, seconds) {
  audio ??= new AudioContext();
  const t = audio.currentTime;
  const osc = audio.createOscillator();
  const gain = audio.createGain();
  osc.frequency.value = freq;
  gain.gain.setValueAtTime(0, t);
  gain.gain.linearRampToValueAtTime(0.2, t + 0.02);
  gain.gain.exponentialRampToValueAtTime(0.001, t + seconds);
  osc.connect(gain).connect(audio.destination);
  osc.start(t);
  osc.stop(t + seconds);
}

function playSound(name) {
  if (name !== "wrong") return tone(notes[name], 0.6);
  tone(185, 0.35);
  setTimeout(() => tone(139, 0.7), 180);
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
