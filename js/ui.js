export const elements = {
  canvas: document.getElementById("gameCanvas"),
  score: document.getElementById("score"),
  gameOver: document.getElementById("gameOver"),
  pauseMenu: document.getElementById("pauseMenu"),
  readyOverlay: document.getElementById("readyOverlay"),
  readyTitle: document.getElementById("readyTitle"),
  readyCountdown: document.getElementById("readyCountdown"),
  readyMessage: document.getElementById("readyMessage"),
  restartButton: document.getElementById("restartButton"),
  gameOverRestartButton: document.getElementById("gameOverRestartButton"),
  menuButton: document.getElementById("menuButton"),
  pauseButton: document.getElementById("pauseButton"),
  resumeButton: document.getElementById("resumeButton"),
  exitGameButton: document.getElementById("exitGameButton"),
  playButton: document.getElementById("playButton"),
  configButton: document.getElementById("configButton"),
  saveConfigButton: document.getElementById("saveConfigButton"),
  cancelConfigButton: document.getElementById("cancelConfigButton"),
  snakeColorInput: document.getElementById("snakeColor"),
  mainMenu: document.getElementById("mainMenu"),
  configScreen: document.getElementById("configScreen"),
  gameScreen: document.getElementById("gameScreen"),
  snakePreview: document.querySelector(".snake-preview"),
};

export function showMainMenu() {
  elements.mainMenu.hidden = false;
  elements.configScreen.hidden = true;
  elements.gameScreen.hidden = true;
}

export function showGameScreen() {
  elements.mainMenu.hidden = true;
  elements.configScreen.hidden = true;
  elements.gameScreen.hidden = false;
}

export function showConfigScreen() {
  elements.mainMenu.hidden = true;
  elements.configScreen.hidden = false;
  elements.gameScreen.hidden = true;
}

export function updateScore(score) {
  elements.score.textContent = score;
}

export function updateColorPreview(color) {
  elements.snakePreview.style.setProperty("--snake-color", color);
}

export function showGameOver() {
  elements.gameOver.hidden = false;
}

export function hideGameOver() {
  elements.gameOver.hidden = true;
}

export function showPauseMenu() {
  elements.pauseMenu.hidden = false;
  elements.pauseButton.textContent = "Continuar";
}

export function hidePauseMenu() {
  elements.pauseMenu.hidden = true;
  elements.pauseButton.textContent = "Pausa";
}

export function showReadyOverlay({
  countdown = "",
  message = "La partida empieza en un momento.",
  title = "Prepárate",
} = {}) {
  elements.readyTitle.textContent = title;
  elements.readyMessage.textContent = message;
  elements.readyCountdown.textContent = countdown;
  elements.readyCountdown.hidden = countdown === "";
  elements.readyOverlay.hidden = false;
}

export function hideReadyOverlay() {
  elements.readyOverlay.hidden = true;
  elements.readyCountdown.hidden = true;
}
