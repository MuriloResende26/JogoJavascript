const mario = document.querySelector('.mario');
const pipe = document.querySelector('.pipe');

let gameOver = false;

const jump = () => {
    if (gameOver || mario.classList.contains('jump')) {
        return;
    }

    mario.classList.add('jump');

    setTimeout(() => {
        mario.classList.remove('jump');
    }, 500);
};

const loop = setInterval(() => {
    const pipePosition = pipe.offsetLeft;

    const marioPosition = parseFloat(
        window.getComputedStyle(mario).bottom
    );

    if (
        pipePosition <= 120 &&
        pipePosition > 0 &&
        marioPosition < 80
    ) {
        gameOver = true;
        clearInterval(loop);

        // Para o cano.
        pipe.style.animation = 'none';
        pipe.style.left = `${pipePosition}px`;

        // Para o personagem e troca a imagem.
        mario.style.animation = 'none';
        mario.src = 'imagens/gameover.png';
        mario.alt = 'Game Over';

        // Coloca a imagem acima do cano.
        mario.style.left = `${pipePosition + pipe.offsetWidth / 2}px`;
        mario.style.bottom = `${pipe.offsetHeight + 15}px`;
        mario.style.transform = 'translateX(-50%)';
        mario.style.zIndex = '10';

        clearInterval(loop);
    }
}, 10);

document.addEventListener('keydown', jump);