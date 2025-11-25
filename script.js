const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");

// Bird settings
let bird, pipes, gameOver;

function resetGame() {
    bird = {
        x: 50,
        y: 200,
        radius: 15,
        velocity: 0,
        gravity: 0.5,
        jump: -8
    };

    pipes = [];
    gameOver = false;

    update(); // Start the loop again
}

// Create pipes
function createPipe() {
    if (!gameOver) {
        let gap = 140;
        let topHeight = Math.random() * 300 + 20;
        pipes.push({
            x: canvas.width,
            top: topHeight,
            bottom: topHeight + gap
        });
    }
}

setInterval(createPipe, 2000);

// Jump
document.addEventListener("keydown", () => {
    if (!gameOver) bird.velocity = bird.jump;
});

// Handle mouse/touch restart
canvas.addEventListener("click", () => {
    if (gameOver) resetGame();
});

// Game loop
function update() {
    if (gameOver) return drawGameOver();

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Bird physics
    bird.velocity += bird.gravity;
    bird.y += bird.velocity;

    // Draw bird
    ctx.beginPath();
    ctx.arc(bird.x, bird.y, bird.radius, 0, Math.PI * 2);
    ctx.fillStyle = "yellow";
    ctx.fill();

    // Pipes
    pipes.forEach(pipe => {
        pipe.x -= 2;

        ctx.fillStyle = "green";
        ctx.fillRect(pipe.x, 0, 50, pipe.top);
        ctx.fillRect(pipe.x, pipe.bottom, 50, canvas.height - pipe.bottom);

        // Collision detection  
        if (
            bird.x + bird.radius > pipe.x &&
            bird.x - bird.radius < pipe.x + 50 &&
            (bird.y - bird.radius < pipe.top ||
             bird.y + bird.radius > pipe.bottom)
        ) {
            gameOver = true;
        }
    });

    // Ground / ceiling
    if (bird.y + bird.radius > canvas.height || bird.y < 0) {
        gameOver = true;
    }

    requestAnimationFrame(update);
}

// Game Over screen with restart text
function drawGameOver() {
    ctx.fillStyle = "rgba(0,0,0,0.6)";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    ctx.fillStyle = "white";
    ctx.font = "40px Arial";
    ctx.fillText("GAME OVER", 90, 260);

    ctx.font = "28px Arial";
    ctx.fillText("Click to Restart", 100, 320);
}

// Start game
resetGame();
