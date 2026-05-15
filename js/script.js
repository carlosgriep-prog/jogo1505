const mario = document.querySelector('.mario');
const pipe = document.querySelector('.pipe');
const bullet = document.querySelector('.bullet');
const coin = document.querySelector('.coin');

const scoreElement = document.querySelector('.score');
const coinsElement = document.querySelector('.coins');

const restartBtn = document.querySelector('.restart-button');
const marioWinImage = document.querySelector('.mario-win');

let score = 0;
let coins = 0;
let gameActive = true;

function restartGame() {
    location.reload();
}

const jump = () => {

    if (!gameActive) return;

    if (!mario.classList.contains('jump')) {

        mario.classList.add('jump');

        setTimeout(() => {
            mario.classList.remove('jump');
        }, 500);
    }
};

document.addEventListener('keydown', (event) => {

    // PULAR
    if (event.code === 'Space') {
        jump();
    }

    // AGACHAR
    if (event.key.toLowerCase() === 's') {

        mario.classList.add('crouch');

        mario.src = 'imagens/marioagaixado.png';
    }
});

document.addEventListener('keyup', (event) => {

    if (event.key.toLowerCase() === 's') {

        mario.classList.remove('crouch');

        mario.src = 'imagens/mario.png';
    }
});

const scoreLoop = setInterval(() => {

    if (gameActive) {

        score++;

        scoreElement.innerHTML = score;

        // VITÓRIA
        if (score >= 500) {

            gameActive = false;

            mario.style.display = 'none';
            pipe.style.display = 'none';
            bullet.style.display = 'none';
            coin.style.display = 'none';

            marioWinImage.style.display = 'block';

            restartBtn.style.display = 'block';
        }
    }

}, 100);

const loop = setInterval(() => {

    const pipePosition = pipe.offsetLeft;
    const bulletPosition = bullet.offsetLeft;
    const coinPosition = coin.offsetLeft;

    const marioPosition = +window
        .getComputedStyle(mario)
        .bottom.replace('px', '');

    // COLISÃO CANO
    if (
        pipePosition <= 120 &&
        pipePosition > 0 &&
        marioPosition < 80
    ) {

        gameOver();
    }

    // COLISÃO BALA
    if (
        bulletPosition <= 100 &&
        bulletPosition > 0 &&
        marioPosition < 50 &&
        !mario.classList.contains('crouch')
    ) {

        gameOver();
    }

    // PEGAR MOEDA
    if (
        coinPosition <= 120 &&
        coinPosition > 0 &&
        marioPosition > 50
    ) {

        coins++;

        coinsElement.innerHTML = `🪙 ${coins}`;

        coin.style.display = 'none';

        setTimeout(() => {

            coin.style.display = 'block';

        }, 2000);
    }

}, 10);

function gameOver() {

    gameActive = false;

    pipe.style.animation = 'none';
    bullet.style.animation = 'none';
    coin.style.animation = 'none';

    const pipePosition = pipe.offsetLeft;

    pipe.style.left = `${pipePosition}px`;

    mario.src = 'imagens/game-over.png';

    mario.style.width = '75px';
    mario.style.marginLeft = '50px';

    clearInterval(loop);
    clearInterval(scoreLoop);

    restartBtn.style.display = 'block';
}