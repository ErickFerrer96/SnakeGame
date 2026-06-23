const canvas = document.getElementById("gameCanvas");
const context = canvas.getContext("2d");
const scoreElement = document.getElementById("score");
const gameOverElement = document.getElementById("gameOver");
const restartButton = document.getElementById("restartButton");
const playButton = document.getElementById("playButton");
const mainMenu = document.getElementById("mainMenu");
const gameScreen = document.getElementById("gameScreen");

const GRID_SIZE = 20;
const TILE_COUNT = canvas.width / GRID_SIZE;
const GAME_SPEED = 110;

let snake;
let food;
let direction;
let nextDirection;
let score;
let gameLoop;
let isGameOver = true;

function openGame() {
  mainMenu.hidden = true;
  gameScreen.hidden = false;
  startGame();
}

function startGame() {
  snake = [
    { x: 10, y: 10 },
    { x: 9, y: 10 },
    { x: 8, y: 10 },
  ];
  direction = { x: 1, y: 0 };
  nextDirection = { ...direction };
  score = 0;
  isGameOver = false;

  scoreElement.textContent = score;
  gameOverElement.hidden = true;
  placeFood();
  drawGame();

  clearInterval(gameLoop);
  gameLoop = setInterval(updateGame, GAME_SPEED);
}

function updateGame() {
  direction = nextDirection;

  const head = {
    x: snake[0].x + direction.x,
    y: snake[0].y + direction.y,
  };

  if (hitWall(head) || hitSnake(head)) {
    endGame();
    return;
  }

  snake.unshift(head);

  if (head.x === food.x && head.y === food.y) {
    score += 1;
    scoreElement.textContent = score;
    placeFood();
  } else {
    snake.pop();
  }

  drawGame();
}

function drawGame() {
  context.fillStyle = "#0b1220";
  context.fillRect(0, 0, canvas.width, canvas.height);

  drawGrid();
  drawFood();
  drawSnake();
}

function drawGrid() {
  context.strokeStyle = "rgba(255, 255, 255, 0.035)";
  context.lineWidth = 1;

  for (let position = GRID_SIZE; position < canvas.width; position += GRID_SIZE) {
    context.beginPath();
    context.moveTo(position, 0);
    context.lineTo(position, canvas.height);
    context.stroke();

    context.beginPath();
    context.moveTo(0, position);
    context.lineTo(canvas.width, position);
    context.stroke();
  }
}

function drawSnake() {
  snake.forEach((segment, index) => {
    context.fillStyle = index === 0 ? "#86efac" : "#4ade80";
    context.fillRect(
      segment.x * GRID_SIZE + 1,
      segment.y * GRID_SIZE + 1,
      GRID_SIZE - 2,
      GRID_SIZE - 2,
    );
  });
}

function drawFood() {
  const centerX = food.x * GRID_SIZE + GRID_SIZE / 2;
  const centerY = food.y * GRID_SIZE + GRID_SIZE / 2;

  context.fillStyle = "#fb7185";
  context.beginPath();
  context.arc(centerX, centerY, GRID_SIZE * 0.36, 0, Math.PI * 2);
  context.fill();
}

function placeFood() {
  do {
    food = {
      x: Math.floor(Math.random() * TILE_COUNT),
      y: Math.floor(Math.random() * TILE_COUNT),
    };
  } while (
    snake.some((segment) => segment.x === food.x && segment.y === food.y)
  );
}

function hitWall(head) {
  return (
    head.x < 0 ||
    head.x >= TILE_COUNT ||
    head.y < 0 ||
    head.y >= TILE_COUNT
  );
}

function hitSnake(head) {
  return snake.some(
    (segment) => segment.x === head.x && segment.y === head.y,
  );
}

function endGame() {
  isGameOver = true;
  clearInterval(gameLoop);
  gameOverElement.hidden = false;
}

function changeDirection(event) {
  const directions = {
    ArrowUp: { x: 0, y: -1 },
    ArrowDown: { x: 0, y: 1 },
    ArrowLeft: { x: -1, y: 0 },
    ArrowRight: { x: 1, y: 0 },
  };

  const newDirection = directions[event.key];

  if (!newDirection) {
    return;
  }

  event.preventDefault();

  const isOppositeDirection =
    newDirection.x === -direction.x && newDirection.y === -direction.y;

  if (!isOppositeDirection && !isGameOver) {
    nextDirection = newDirection;
  }
}

document.addEventListener("keydown", changeDirection);
restartButton.addEventListener("click", startGame);
playButton.addEventListener("click", openGame);
