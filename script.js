const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');

let ball = { x: 400, y: 200, dx: 4, dy: 4, radius: 10 };
let paddle1 = { x: 10, y: 150, width: 10, height: 100 };
let paddle2 = { x: 780, y: 150, width: 10, height: 100 };
let score1 = 0, score2 = 0;
let keys = {};
let gameStarted = false;

function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = '#fff';
    ctx.fillRect(paddle1.x, paddle1.y, paddle1.width, paddle1.height);
    ctx.fillRect(paddle2.x, paddle2.y, paddle2.width, paddle2.height);
    ctx.beginPath();
    ctx.arc(ball.x, ball.y, ball.radius, 0, Math.PI * 2);
    ctx.fill();
    ctx.font = '30px Arial';
    ctx.fillText(score1, 350, 50);
    ctx.fillText(score2, 450, 50);

    // Controls
    ctx.font = '16px Arial';
    ctx.fillText('Left Paddle: W/S', 10, 350);
    ctx.fillText('Right Paddle: ↑/↓', 600, 350);
    ctx.fillText('Start Round: Space', 10, 380);
    ctx.fillText('Reset Scores: R', 600, 380);

    if (!gameStarted) {
        let direction = ball.dx > 0 ? 'right' : 'left';
        ctx.font = '20px Arial';
        ctx.fillText(`Press SPACE to start (ball going ${direction})`, 250, 250);
    }
}

function update() {
    if (gameStarted) {
        ball.x += ball.dx;
        ball.y += ball.dy;
        if (ball.y <= 0 || ball.y >= canvas.height) ball.dy = -ball.dy;
        if (ball.x <= 0) { score2++; gameStarted = false; resetBall(); }
        if (ball.x >= canvas.width) { score1++; gameStarted = false; resetBall(); }
        if (ball.dx < 0 && ball.x - ball.radius <= paddle1.x + paddle1.width && ball.x + ball.radius >= paddle1.x && ball.y + ball.radius >= paddle1.y && ball.y - ball.radius <= paddle1.y + paddle1.height) {
            ball.dx = -ball.dx;
            ball.x = paddle1.x + paddle1.width + ball.radius;
        }
        if (ball.dx > 0 && ball.x + ball.radius >= paddle2.x && ball.x - ball.radius <= paddle2.x + paddle2.width && ball.y + ball.radius >= paddle2.y && ball.y - ball.radius <= paddle2.y + paddle2.height) {
            ball.dx = -ball.dx;
            ball.x = paddle2.x - ball.radius;
        }
    }

    if (keys['w'] && paddle1.y > 0) paddle1.y -= 5;
    if (keys['s'] && paddle1.y < canvas.height - paddle1.height) paddle1.y += 5;
    if (keys['ArrowUp'] && paddle2.y > 0) paddle2.y -= 5;
    if (keys['ArrowDown'] && paddle2.y < canvas.height - paddle2.height) paddle2.y += 5;
}

function resetBall() {
    ball.x = 400;
    ball.y = 200;
    ball.dx = Math.random() > 0.5 ? 4 : -4;
    ball.dy = Math.random() > 0.5 ? 4 : -4;
}

document.addEventListener('keydown', (e) => {
    keys[e.key] = true;
    if (e.key === ' ') {
        if (!gameStarted) {
            gameStarted = true;
        }
    }
    if (e.key === 'r' || e.key === 'R') {
        score1 = 0;
        score2 = 0;
    }
});

document.addEventListener('keyup', (e) => {
    keys[e.key] = false;
});

function gameLoop() {
    update();
    draw();
    requestAnimationFrame(gameLoop);
}

resetBall(); // Randomize initial direction
gameLoop();