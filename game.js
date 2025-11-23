const canvas = document.getElementById('pong');
const ctx = canvas.getContext('2d');

const WIDTH = canvas.width;
const HEIGHT = canvas.height;

const PADDLE_WIDTH = 12;
const PADDLE_HEIGHT = 90;
const BALL_SIZE = 14;

let leftPaddleY = HEIGHT / 2 - PADDLE_HEIGHT / 2;
let rightPaddleY = HEIGHT / 2 - PADDLE_HEIGHT / 2;

let ballX = WIDTH / 2 - BALL_SIZE / 2;
let ballY = HEIGHT / 2 - BALL_SIZE / 2;
let ballVX = 6 * (Math.random() > 0.5 ? 1 : -1);
let ballVY = 4 * (Math.random() > 0.5 ? 1 : -1);

let leftScore = 0;
let rightScore = 0;

function drawRect(x, y, w, h, color = "#fff") {
  ctx.fillStyle = color;
  ctx.fillRect(x, y, w, h);
}

function drawBall(x, y, size, color = "#fff") {
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.arc(x + size / 2, y + size / 2, size / 2, 0, Math.PI * 2);
  ctx.fill();
}

function resetBall() {
  ballX = WIDTH / 2 - BALL_SIZE / 2;
  ballY = HEIGHT / 2 - BALL_SIZE / 2;
  ballVX = 6 * (Math.random() > 0.5 ? 1 : -1);
  ballVY = 4 * (Math.random() > 0.5 ? 1 : -1);
}

canvas.addEventListener('mousemove', e => {
  // Move left paddle with mouse (vertical only, within bounds)
  const rect = canvas.getBoundingClientRect();
  let mouseY = e.clientY - rect.top;
  leftPaddleY = mouseY - PADDLE_HEIGHT / 2;
  leftPaddleY = Math.max(0, Math.min(HEIGHT - PADDLE_HEIGHT, leftPaddleY));
});

function aiMove() {
  // Simple AI: move right paddle towards the ball
  let center = rightPaddleY + PADDLE_HEIGHT / 2;
  if (center < ballY + BALL_SIZE / 2 - 10) {
    rightPaddleY += 5;
  } else if (center > ballY + BALL_SIZE / 2 + 10) {
    rightPaddleY -= 5;
  }
  rightPaddleY = Math.max(0, Math.min(HEIGHT - PADDLE_HEIGHT, rightPaddleY));
}

function update() {
  // Ball movement
  ballX += ballVX;
  ballY += ballVY;

  // Top/bottom wall collision
  if (ballY <= 0) {
    ballY = 0;
    ballVY *= -1;
  }
  if (ballY + BALL_SIZE >= HEIGHT) {
    ballY = HEIGHT - BALL_SIZE;
    ballVY *= -1;
  }

  // Left paddle collision
  if (
    ballX <= PADDLE_WIDTH &&
    ballY + BALL_SIZE > leftPaddleY &&
    ballY < leftPaddleY + PADDLE_HEIGHT
  ) {
    ballX = PADDLE_WIDTH;
    ballVX *= -1;
    // Add a bit of randomness
    ballVY += (Math.random() - 0.5) * 2;
  }

  // Right paddle collision
  if (
    ballX + BALL_SIZE >= WIDTH - PADDLE_WIDTH &&
    ballY + BALL_SIZE > rightPaddleY &&
    ballY < rightPaddleY + PADDLE_HEIGHT
  ) {
    ballX = WIDTH - PADDLE_WIDTH - BALL_SIZE;
    ballVX *= -1;
    ballVY += (Math.random() - 0.5) * 2;
  }

  // Score
  if (ballX < -BALL_SIZE) {
    rightScore++;
    document.getElementById('rightScore').textContent = rightScore;
    resetBall();
  } else if (ballX > WIDTH) {
    leftScore++;
    document.getElementById('leftScore').textContent = leftScore;
    resetBall();
  }

  aiMove();
}

function draw() {
  ctx.clearRect(0, 0, WIDTH, HEIGHT);

  // Draw paddles
  drawRect(0, leftPaddleY, PADDLE_WIDTH, PADDLE_HEIGHT, "#0ff");
  drawRect(WIDTH - PADDLE_WIDTH, rightPaddleY, PADDLE_WIDTH, PADDLE_HEIGHT, "#ff0");

  // Draw ball
  drawBall(ballX, ballY, BALL_SIZE);

  // Draw middle line
  ctx.strokeStyle = "#aaa";
  ctx.beginPath();
  ctx.setLineDash([8, 12]);
  ctx.moveTo(WIDTH / 2, 0);
  ctx.lineTo(WIDTH / 2, HEIGHT);
  ctx.stroke();
  ctx.setLineDash([]);
}

function gameLoop() {
  update();
  draw();
  requestAnimationFrame(gameLoop);
}

gameLoop();