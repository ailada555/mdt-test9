let score = 0;
let timeLeft = 20;
let timer;
let moveBoxInterval;
let gameActive = false;

const box = document.getElementById("box");
const scoreDisplay = document.getElementById("score");
const timeDisplay = document.getElementById("time");
const startBtn = document.getElementById("startBtn");
const container = document.querySelector(".game-container");

startBtn.addEventListener("click", startGame);
box.addEventListener("click", clickBox);

function startGame() {
  if (gameActive) return;

  score = 0;
  timeLeft = 20;
  gameActive = true;
  scoreDisplay.textContent = score;
  timeDisplay.textContent = timeLeft;
  box.style.display = "block";
  moveBox();

  timer = setInterval(() => {
    timeLeft--;
    timeDisplay.textContent = timeLeft;
    if (timeLeft <= 0) endGame();
  }, 1000);

  moveBoxInterval = setInterval(moveBox, 800);
}

function clickBox() {
  if (!gameActive) return;
  score++;
  scoreDisplay.textContent = score;
  moveBox();
}

function moveBox() {
  const boxSize = 50;
  const maxX = container.offsetWidth - boxSize;
  const maxY = container.offsetHeight - boxSize;
  const x = Math.random() * maxX;
  const y = Math.random() * maxY;

  box.style.left = `${x}px`;
  box.style.top = `${y}px`;
}

function endGame() {
  gameActive = false;
  clearInterval(timer);
  clearInterval(moveBoxInterval);
  box.style.display = "none";
  alert(` หมดเวลาแล้ว! คุณได้ ${score} คะแนน `);
}

