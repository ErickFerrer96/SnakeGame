import { getSnakeColor, saveSnakeColor } from "./config.js";
import { createGame } from "./game.js";
import {
  elements,
  showConfigScreen,
  showMainMenu,
  updateColorPreview,
} from "./ui.js";

let snakeColor = getSnakeColor();
const game = createGame(elements, () => snakeColor);

elements.snakeColorInput.value = snakeColor;
updateColorPreview(snakeColor);

function openConfig() {
  elements.snakeColorInput.value = snakeColor;
  updateColorPreview(snakeColor);
  showConfigScreen();
}

function saveConfig() {
  snakeColor = elements.snakeColorInput.value;
  saveSnakeColor(snakeColor);
  showMainMenu();
}

document.addEventListener("keydown", game.changeDirection);
elements.restartButton.addEventListener("click", game.startGame);
elements.gameOverRestartButton.addEventListener("click", game.startGame);
elements.menuButton.addEventListener("click", game.returnToMenu);
elements.pauseButton.addEventListener("click", game.togglePause);
elements.resumeButton.addEventListener("click", game.resumeGame);
elements.exitGameButton.addEventListener("click", game.returnToMenu);
elements.playButton.addEventListener("click", game.startGame);
elements.configButton.addEventListener("click", openConfig);
elements.saveConfigButton.addEventListener("click", saveConfig);
elements.cancelConfigButton.addEventListener("click", showMainMenu);
elements.snakeColorInput.addEventListener("input", (event) => {
  updateColorPreview(event.target.value);
});
