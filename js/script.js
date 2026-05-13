const mario = document.querySelector(".mario");
const pipe = document.querySelector(".pipe");
const scoreElement = document.querySelector(".score");
const marioWinImage = document.querySelector(".mario-win");
const restartBtn = document.querySelector(".restart-button");

let count = 0;
let gameActive = true;
let pipeSpeed = 1.5;
let pendingSpeedChange = false;

const restartGame = () => {
  window.location.reload();
};

const jump = () => {
  if (gameActive) {
    mario.classList.add("jump");
    setTimeout(() => {
      mario.classList.remove("jump");
    }, 500);
  }
};

const scoreCounter = setInterval(() => {
  if (gameActive) {
    count++;
    scoreElement.innerHTML = count;

    if (count % 100 === 0 && pipeSpeed > 0.13) {
      pendingSpeedChange = true;
    }

    if (count >= 500) {
      winGame();
    }
  }
}, 100);

pipe.addEventListener("animationiteration", () => {
  if (pendingSpeedChange && gameActive) {
    pipeSpeed -= 0.1;
    pipe.style.animationDuration = `${pipeSpeed}s`;
    pendingSpeedChange = false;
    console.log(`Nova velocidade: ${pipeSpeed.toFixed(1)}s`);
  }
});

const winGame = () => {
  gameActive = false;
  clearInterval(scoreCounter);
  clearInterval(loop);
  mario.style.display = "none";
  pipe.style.display = "none";
  marioWinImage.style.display = "block";
  restartBtn.style.display = "block";
};

const loop = setInterval(() => {
  const pipePosition = pipe.offsetLeft;
  const marioPosition = +window
    .getComputedStyle(mario)
    .bottom.replace("px", "");

  if (
    gameActive &&
    pipePosition <= 120 &&
    pipePosition > 0 &&
    marioPosition < 80
  ) {
    gameActive = false;

    pipe.style.animation = "none";
    pipe.style.left = `${pipePosition}px`;

    mario.style.animation = "none";
    mario.style.bottom = `${marioPosition}px`;
    mario.src = "imagens/game-over.png";
    mario.style.width = "75px";
    mario.style.marginLeft = "50px";

    clearInterval(scoreCounter);
    clearInterval(loop);
    restartBtn.style.display = "block";
  }
}, 10);

document.addEventListener("keydown", jump);
document.addEventListener("touchstart", jump);
