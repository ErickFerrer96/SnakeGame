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
    description: "El Snake clásico para calentar motores.",
    unlockLabel: "Disponible",
    isUnlocked: () => true,
  },
  {
    id: 1,
    name: "Bosque veloz",
    description: "La comida cambia de lugar si no la comes en 5 segundos.",
    foodLifetime: 5000,
    unlockLabel: "Logra 50 puntos en Nivel 0",
    isUnlocked: (scores) => (scores[0] || 0) >= 50,
  },
  {
    id: 2,
    name: "Zona neón",
    description: "Un nivel más intenso para reflejos finos.",
    unlockLabel: "Logra 50 puntos en Nivel 1",
    isUnlocked: (scores) => (scores[1] || 0) >= 50,
  },
  {
    id: 3,
    name: "Modo maestro",
    description: "El último reto, reservado para serpientes legendarias.",
    unlockLabel: "Logra 50 puntos en Nivel 2",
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
