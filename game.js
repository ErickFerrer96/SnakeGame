const canvas = document.getElementById("gameCanvas");
const context = canvas.getContext("2d");
const scoreElement = document.getElementById("score");
const gameOverElement = document.getElementById("gameOver");
const restartButton = document.getElementById("restartButton");
const gameOverRestartButton = document.getElementById(
  "gameOverRestartButton",
);
const menuButton = document.getElementById("menuButton");
const playButton = document.getElementById("playButton");
const configButton = document.getElementById("configButton");
const saveConfigButton = document.getElementById("saveConfigButton");
const cancelConfigButton = document.getElementById("cancelConfigButton");
const snakeColorInput = document.getElementById("snakeColor");
const mainMenu = document.getElementById("mainMenu");
const configScreen = document.getElementById("configScreen");
const gameScreen = document.getElementById("gameScreen");
const snakePreview = document.querySelector(".snake-preview");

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
let snakeColor = localStorage.getItem("snakeColor") || "#4ade80";

snakeColorInput.value = snakeColor;
updateColorPreview(snakeColor);

function openGame() {
  mainMenu.hidden = true;
  gameScreen.hidden = false;
  startGame();
}

function openConfig() {
  mainMenu.hidden = true;
  configScreen.hidden = false;
  snakeColorInput.value = snakeColor;
  updateColorPreview(snakeColor);
}

function closeConfig() {
  configScreen.hidden = true;
  mainMenu.hidden = false;
}

function saveConfig() {
  snakeColor = snakeColorInput.value;
  localStorage.setItem("snakeColor", snakeColor);
  closeConfig();
}

function updateColorPreview(color) {
  snakePreview.style.setProperty("--snake-color", color);
}

function lightenColor(hexColor, amount) {
  const colorNumber = Number.parseInt(hexColor.slice(1), 16);
  const red = Math.min(255, (colorNumber >> 16) + amount);
  const green = Math.min(255, ((colorNumber >> 8) & 255) + amount);
  const blue = Math.min(255, (colorNumber & 255) + amount);

  return `rgb(${red}, ${green}, ${blue})`;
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
    context.fillStyle =
      index === 0 ? lightenColor(snakeColor, 45) : snakeColor;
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

function returnToMenu() {
  clearInterval(gameLoop);
  isGameOver = true;
  gameOverElement.hidden = true;
  gameScreen.hidden = true;
  mainMenu.hidden = false;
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
gameOverRestartButton.addEventListener("click", startGame);
menuButton.addEventListener("click", returnToMenu);
playButton.addEventListener("click", openGame);
configButton.addEventListener("click", openConfig);
saveConfigButton.addEventListener("click", saveConfig);
cancelConfigButton.addEventListener("click", closeConfig);
snakeColorInput.addEventListener("input", (event) => {
  updateColorPreview(event.target.value);
});
