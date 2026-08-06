import {
  getLevelScores,
  getSnakeColor,
  saveLevelScore,
  saveSnakeColor,
} from "./config.js";
import { createGame } from "./game.js";
import {
  elements,
  renderLevels,
  showConfigScreen,
  showLevelsScreen,
  showMainMenu,
  updateColorPreview,
} from "./ui.js";

const LEVELS = [
  {
    id: 0,
    name: "Normal",
    description: "The classic Snake to warm up.",
    wrapWalls: true,
    unlockLabel: "Available",
    isUnlocked: () => true,
  },
  {
    id: 1,
    name: "Swift Forest",
    description: "Food moves if you don't eat it within 5 seconds.",
    wrapWalls: true,
    foodLifetime: 5000,
    unlockLabel: "Reach 50 points in Level 0",
    isUnlocked: (scores) => (scores[0] || 0) >= 50,
  },
  {
    id: 2,
    name: "Neon Zone",
    description: "A random obstacle blocks your path — dodge it.",
    wrapWalls: true,
    hasObstacle: true,
    unlockLabel: "Reach 50 points in Level 1",
    isUnlocked: (scores) => (scores[1] || 0) >= 50,
  },
  {
    id: 3,
    name: "Master Mode",
    description: "Walls kill and the snake speeds up as your score grows.",
    speedUp: true,
    unlockLabel: "Reach 50 points in Level 2",
    isUnlocked: (scores) => (scores[2] || 0) >= 50,
  },
];

let snakeColor = getSnakeColor();
let levelScores = getLevelScores();
let selectedLevel = LEVELS[0];
const game = createGame(elements, () => snakeColor, handleGameOver);

elements.snakeColorInput.value = snakeColor;
updateColorPreview(snakeColor);
renderLevelMenu();

function openConfig() {
  elements.snakeColorInput.value = snakeColor;
  updateColorPreview(snakeColor);
  showConfigScreen();
}

function openLevels() {
  renderLevelMenu();
  showLevelsScreen();
}

function saveConfig() {
  snakeColor = elements.snakeColorInput.value;
  saveSnakeColor(snakeColor);
  showMainMenu();
}

function renderLevelMenu() {
  renderLevels(LEVELS, levelScores, (level) => {
    selectedLevel = level;
    game.startGame(selectedLevel);
  });
}

function handleGameOver(level, score) {
  levelScores = saveLevelScore(level.id, score);
  renderLevelMenu();
}

document.addEventListener("keydown", game.changeDirection);
elements.restartButton.addEventListener("click", () => {
  game.startGame(selectedLevel);
});
elements.gameOverRestartButton.addEventListener("click", () => {
  game.startGame(selectedLevel);
});
elements.menuButton.addEventListener("click", game.returnToMenu);
elements.pauseButton.addEventListener("click", game.togglePause);
elements.resumeButton.addEventListener("click", game.resumeGame);
elements.exitGameButton.addEventListener("click", game.returnToMenu);
elements.playButton.addEventListener("click", () => {
  selectedLevel = LEVELS[0];
  game.startGame(selectedLevel);
});
elements.levelsButton.addEventListener("click", openLevels);
elements.configButton.addEventListener("click", openConfig);
elements.backFromLevelsButton.addEventListener("click", showMainMenu);
elements.saveConfigButton.addEventListener("click", saveConfig);
elements.cancelConfigButton.addEventListener("click", showMainMenu);
elements.snakeColorInput.addEventListener("input", (event) => {
  updateColorPreview(event.target.value);
});
