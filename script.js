const canvas = document.getElementById("game");
const ctx = canvas.getContext("2d");

const scoreElement = document.getElementById("score");
const restartBtn = document.getElementById("restart");
const gameOverText = document.getElementById("gameOver");

const gridSize = 25;
const tileCount = canvas.width / gridSize;

let snake;
let food;
let dx;
let dy;
let score;
let gameLoop;

function init() {
    snake = [
        { x: 10, y: 10 }
    ];

    food = randomFood();

    dx = 1;
    dy = 0;

    score = 0;
    scoreElement.textContent = score;

    gameOverText.classList.add("hidden");

    clearInterval(gameLoop);
    gameLoop = setInterval(update, 120);
}

function randomFood() {
    return {
        x: Math.floor(Math.random() * tileCount),
        y: Math.floor(Math.random() * tileCount)
    };
}

function update() {

    const head = {
        x: snake[0].x + dx,
        y: snake[0].y + dy
    };

    if (
        head.x < 0 ||
        head.y < 0 ||
        head.x >= tileCount ||
        head.y >= tileCount
    ) {
        return endGame();
    }

    for (let part of snake) {
        if (head.x === part.x && head.y === part.y) {
            return endGame();
        }
    }

    snake.unshift(head);

    if (head.x === food.x && head.y === food.y) {
        score++;
        scoreElement.textContent = score;
        food = randomFood();
    } else {
        snake.pop();
    }

    draw();
}

function draw() {

    ctx.fillStyle = "#111827";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Grille
    ctx.strokeStyle = "#1f2937";

    for (let i = 0; i < tileCount; i++) {
        ctx.beginPath();
        ctx.moveTo(i * gridSize, 0);
        ctx.lineTo(i * gridSize, canvas.height);
        ctx.stroke();

        ctx.beginPath();
        ctx.moveTo(0, i * gridSize);
        ctx.lineTo(canvas.width, i * gridSize);
        ctx.stroke();
    }

    // Nourriture
    ctx.fillStyle = "#ef4444";

    ctx.beginPath();
    ctx.arc(
        food.x * gridSize + gridSize / 2,
        food.y * gridSize + gridSize / 2,
        gridSize / 2.5,
        0,
        Math.PI * 2
    );
    ctx.fill();

    // Serpent
    snake.forEach((part, index) => {

        const gradient = ctx.createLinearGradient(
            part.x * gridSize,
            part.y * gridSize,
            part.x * gridSize + gridSize,
            part.y * gridSize + gridSize
        );

        gradient.addColorStop(0, "#22c55e");
        gradient.addColorStop(1, "#15803d");

        ctx.fillStyle = gradient;

        ctx.fillRect(
            part.x * gridSize + 2,
            part.y * gridSize + 2,
            gridSize - 4,
            gridSize - 4
        );

        if (index === 0) {
            ctx.fillStyle = "white";

            ctx.beginPath();
            ctx.arc(
                part.x * gridSize + 8,
                part.y * gridSize + 10,
                2,
                0,
                Math.PI * 2
            );
            ctx.fill();

            ctx.beginPath();
            ctx.arc(
                part.x * gridSize + 18,
                part.y * gridSize + 10,
                2,
                0,
                Math.PI * 2
            );
            ctx.fill();
        }
    });
}

function endGame() {
    clearInterval(gameLoop);
    gameOverText.classList.remove("hidden");
}

document.addEventListener("keydown", e => {

    if ((e.key === "ArrowUp" || e.key === "w") && dy !== 1) {
        dx = 0;
        dy = -1;
    }

    if ((e.key === "ArrowDown" || e.key === "s") && dy !== -1) {
        dx = 0;
        dy = 1;
    }

    if ((e.key === "ArrowLeft" || e.key === "a") && dx !== 1) {
        dx = -1;
        dy = 0;
    }

    if ((e.key === "ArrowRight" || e.key === "d") && dx !== -1) {
        dx = 1;
        dy = 0;
    }
});

restartBtn.addEventListener("click", init);

init();
