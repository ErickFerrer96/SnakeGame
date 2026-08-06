import {
  hideGameOver,
  hidePauseMenu,
  hideReadyOverlay,
  showGameOver,
  showGameScreen,
  showMainMenu,
  showPauseMenu,
  showReadyOverlay,
  updateCurrentLevel,
  updateLives,
  updateScore,
} from "./ui.js";

const GRID_SIZE = 20;
const GAME_SPEED = 110;
const MIN_SPEED = 50;
const MAX_LIVES = 3;
const PREPARE_DELAY = 1200;
const RESUME_COUNTDOWN_SECONDS = 3;

export function createGame(elements, getSnakeColor, onGameOver) {
  const { canvas } = elements;
  const context = canvas.getContext("2d");
  const tileCount = canvas.width / GRID_SIZE;

  let snake;
  let food;
  let obstacle;
  let lives;
  let direction;
  let nextDirection;
  let score;
  let gameLoop;
  let prepareTimeout;
  let countdownLoop;
  let foodTimeout;
  let isGameOver = true;
  let isPaused = false;
  let isPreparing = false;
  let currentLevel = {
    id: 0,
    name: "Normal",
  };

  function startGame(level = currentLevel) {
    currentLevel = level;
    snake = [
      { x: 10, y: 10 },
      { x: 9, y: 10 },
      { x: 8, y: 10 },
    ];
    direction = { x: 1, y: 0 };
    nextDirection = { ...direction };
    score = 0;
    lives = MAX_LIVES;
    isGameOver = false;
    isPaused = false;
    isPreparing = false;

    showGameScreen();
    updateCurrentLevel(currentLevel);
    updateScore(score);
    updateLives(lives, MAX_LIVES);
    hideGameOver();
    hidePauseMenu();
    hideReadyOverlay();
    placeObstacle();
    placeFood();
    drawGame();
    startPreparation();
  }

  function updateGame() {
    direction = nextDirection;

    const head = {
      x: snake[0].x + direction.x,
      y: snake[0].y + direction.y,
    };

    if (currentLevel.wrapWalls) {
      wrapPosition(head);
    } else if (hitWall(head)) {
      endGame();
      return;
    }

    if (hitSnake(head) || hitObstacle(head)) {
      endGame();
      return;
    }

    snake.unshift(head);

    if (head.x === food.x && head.y === food.y) {
      score += 1;
      updateScore(score);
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
    drawObstacle();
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
    const snakeColor = getSnakeColor();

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
    clearTimeout(foodTimeout);

    do {
      food = {
        x: Math.floor(Math.random() * tileCount),
        y: Math.floor(Math.random() * tileCount),
      };
    } while (
      snake.some((segment) => segment.x === food.x && segment.y === food.y) ||
      hitObstacle(food)
    );

    startFoodLifetime();
  }

  function hitWall(head) {
    return (
      head.x < 0 ||
      head.x >= tileCount ||
      head.y < 0 ||
      head.y >= tileCount
    );
  }

  function hitSnake(head) {
    return snake.some(
      (segment) => segment.x === head.x && segment.y === head.y,
    );
  }

  function hitObstacle(cell) {
    if (!obstacle) return false;
    return (
      cell.x >= obstacle.x &&
      cell.x < obstacle.x + obstacle.size &&
      cell.y >= obstacle.y &&
      cell.y < obstacle.y + obstacle.size
    );
  }

  function wrapPosition(head) {
    if (head.x < 0) head.x = tileCount - 1;
    else if (head.x >= tileCount) head.x = 0;
    if (head.y < 0) head.y = tileCount - 1;
    else if (head.y >= tileCount) head.y = 0;
  }

  function getGameSpeed() {
    if (!currentLevel.speedUp) return GAME_SPEED;
    return Math.max(MIN_SPEED, GAME_SPEED - score * 2);
  }

  function placeObstacle() {
    if (!currentLevel.hasObstacle) {
      obstacle = null;
      return;
    }

    const size = Math.floor(Math.random() * 3) + 1;
    let x, y;

    do {
      x = Math.floor(Math.random() * (tileCount - size + 1));
      y = Math.floor(Math.random() * (tileCount - size + 1));
    } while (
      snake.some(
        (seg) =>
          seg.x >= x && seg.x < x + size && seg.y >= y && seg.y < y + size,
      )
    );

    obstacle = { x, y, size };
  }

  function drawObstacle() {
    if (!obstacle) return;

    context.fillStyle = "#475569";
    for (let dx = 0; dx < obstacle.size; dx++) {
      for (let dy = 0; dy < obstacle.size; dy++) {
        context.fillRect(
          (obstacle.x + dx) * GRID_SIZE + 1,
          (obstacle.y + dy) * GRID_SIZE + 1,
          GRID_SIZE - 2,
          GRID_SIZE - 2,
        );
      }
    }
  }

  function clearAllTimers() {
    clearInterval(gameLoop);
    clearTimeout(prepareTimeout);
    clearTimeout(foodTimeout);
    clearInterval(countdownLoop);
  }

  function endGame() {
    isGameOver = true;
    isPaused = false;
    isPreparing = false;
    clearAllTimers();
    hidePauseMenu();
    hideReadyOverlay();

    lives -= 1;

    if (lives > 0) {
      respawn();
      return;
    }

    showGameOver();
    onGameOver(currentLevel, score);
  }

  function respawn() {
    const { snake: safeSnake, direction: safeDirection } = findSafeStart();
    snake = safeSnake;
    direction = { ...safeDirection };
    nextDirection = { ...safeDirection };
    isGameOver = false;

    updateLives(lives, MAX_LIVES);
    drawGame();
    startRespawnDelay();
  }

  function findSafeStart() {
    const defaultSnake = [{ x: 10, y: 10 }, { x: 9, y: 10 }, { x: 8, y: 10 }];
    const defaultDir = { x: 1, y: 0 };

    if (isSafeStart(defaultSnake, defaultDir)) {
      return { snake: defaultSnake, direction: defaultDir };
    }

    for (let y = 0; y < tileCount; y++) {
      for (let x = 2; x < tileCount - 2; x++) {
        const testSnake = [{ x, y }, { x: x - 1, y }, { x: x - 2, y }];
        if (isSafeStart(testSnake, defaultDir)) {
          return { snake: testSnake, direction: defaultDir };
        }
      }
    }

    return { snake: defaultSnake, direction: defaultDir };
  }

  function isSafeStart(segments, dir) {
    const toCheck = [
      ...segments,
      { x: segments[0].x + dir.x, y: segments[0].y + dir.y },
      { x: segments[0].x + dir.x * 2, y: segments[0].y + dir.y * 2 },
    ];
    return toCheck.every((cell) => !hitObstacle(cell));
  }

  function startRespawnDelay() {
    clearAllTimers();
    isPreparing = true;
    showReadyOverlay({
      title: "Life lost!",
      message: "Get ready to continue...",
    });

    prepareTimeout = setTimeout(() => {
      isPreparing = false;
      hideReadyOverlay();
      restartLoop();
    }, PREPARE_DELAY);
  }

  function pauseGame() {
    if (isGameOver || isPaused || isPreparing) {
      return;
    }

    isPaused = true;
    clearAllTimers();
    isPreparing = false;
    hideReadyOverlay();
    showPauseMenu();
  }

  function resumeGame() {
    if (isGameOver || !isPaused) {
      return;
    }

    isPaused = false;
    hidePauseMenu();
    startCountdown();
  }

  function togglePause() {
    if (isPaused) {
      resumeGame();
      return;
    }

    pauseGame();
  }

  function returnToMenu() {
    clearAllTimers();
    isGameOver = true;
    isPaused = false;
    isPreparing = false;
    hideGameOver();
    hidePauseMenu();
    hideReadyOverlay();
    showMainMenu();
  }

  function changeDirection(event) {
    if (event.key.toLowerCase() === "p") {
      event.preventDefault();
      togglePause();
      return;
    }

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

    if (!isOppositeDirection && !isGameOver && !isPaused) {
      nextDirection = newDirection;
    }
  }

  function restartLoop() {
    clearAllTimers();
    startFoodLifetime();
    scheduleNextTick();
  }

  function scheduleNextTick() {
    gameLoop = setTimeout(() => {
      updateGame();
      if (!isGameOver && !isPaused) {
        scheduleNextTick();
      }
    }, getGameSpeed());
  }

  function startPreparation() {
    clearAllTimers();
    isPreparing = true;
    showReadyOverlay();

    prepareTimeout = setTimeout(() => {
      isPreparing = false;
      hideReadyOverlay();
      restartLoop();
    }, PREPARE_DELAY);
  }

  function startCountdown() {
    clearAllTimers();

    let secondsLeft = RESUME_COUNTDOWN_SECONDS;
    isPreparing = true;
    showReadyOverlay({
      countdown: secondsLeft,
      message: "Returning to game in...",
    });

    countdownLoop = setInterval(() => {
      secondsLeft -= 1;

      if (secondsLeft > 0) {
        showReadyOverlay({
          countdown: secondsLeft,
          message: "Returning to game in...",
        });
        return;
      }

      clearInterval(countdownLoop);
      isPreparing = false;
      hideReadyOverlay();
      restartLoop();
    }, 1000);
  }

  function startFoodLifetime() {
    if (!currentLevel.foodLifetime) {
      return;
    }

    foodTimeout = setTimeout(() => {
      if (isGameOver || isPaused || isPreparing) {
        return;
      }

      placeFood();
      drawGame();
    }, currentLevel.foodLifetime);
  }

  function lightenColor(hexColor, amount) {
    const colorNumber = Number.parseInt(hexColor.slice(1), 16);
    const red = Math.min(255, (colorNumber >> 16) + amount);
    const green = Math.min(255, ((colorNumber >> 8) & 255) + amount);
    const blue = Math.min(255, (colorNumber & 255) + amount);

    return `rgb(${red}, ${green}, ${blue})`;
  }

  return {
    changeDirection,
    pauseGame,
    resumeGame,
    returnToMenu,
    startGame,
    togglePause,
  };
}
