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
  levelsButton: document.getElementById("levelsButton"),
  configButton: document.getElementById("configButton"),
  backFromLevelsButton: document.getElementById("backFromLevelsButton"),
  saveConfigButton: document.getElementById("saveConfigButton"),
  cancelConfigButton: document.getElementById("cancelConfigButton"),
  snakeColorInput: document.getElementById("snakeColor"),
  mainMenu: document.getElementById("mainMenu"),
  configScreen: document.getElementById("configScreen"),
  levelsScreen: document.getElementById("levelsScreen"),
  levelsList: document.getElementById("levelsList"),
  gameScreen: document.getElementById("gameScreen"),
  currentLevelLabel: document.getElementById("currentLevelLabel"),
  lives: document.getElementById("lives"),
  snakePreview: document.querySelector(".snake-preview"),
};

export function showMainMenu() {
  elements.mainMenu.hidden = false;
  elements.configScreen.hidden = true;
  elements.levelsScreen.hidden = true;
  elements.gameScreen.hidden = true;
}

export function showGameScreen() {
  elements.mainMenu.hidden = true;
  elements.configScreen.hidden = true;
  elements.levelsScreen.hidden = true;
  elements.gameScreen.hidden = false;
}

export function showConfigScreen() {
  elements.mainMenu.hidden = true;
  elements.configScreen.hidden = false;
  elements.levelsScreen.hidden = true;
  elements.gameScreen.hidden = true;
}

export function showLevelsScreen() {
  elements.mainMenu.hidden = true;
  elements.configScreen.hidden = true;
  elements.levelsScreen.hidden = false;
  elements.gameScreen.hidden = true;
}

export function updateScore(score) {
  elements.score.textContent = score;
}

export function updateColorPreview(color) {
  elements.snakePreview.style.setProperty("--snake-color", color);
}

export function updateLives(lives, maxLives) {
  elements.lives.replaceChildren();
  for (let i = 0; i < maxLives; i++) {
    const span = document.createElement("span");
    span.className = `life${i < lives ? "" : " is-lost"}`;
    span.textContent = "♥";
    elements.lives.append(span);
  }
}

export function updateCurrentLevel(level) {
  elements.currentLevelLabel.textContent = `Level ${level.id}`;
}

export function renderLevels(levels, levelScores, onSelectLevel) {
  const existingCards = elements.levelsList.children;

  if (existingCards.length === levels.length) {
    levels.forEach((level, index) => {
      const bestScore = levelScores[level.id] || 0;
      const isUnlocked = level.isUnlocked(levelScores);
      const card = existingCards[index];
      const [statusBadge, scoreBadge] = card.querySelectorAll(".level-badge");
      const actionButton = card.querySelector("button");

      card.className = `level-card${isUnlocked ? "" : " is-locked"}`;
      statusBadge.className = `level-badge${isUnlocked ? "" : " is-locked"}`;
      statusBadge.textContent = isUnlocked ? "Unlocked" : level.unlockLabel;
      scoreBadge.textContent = `Best: ${bestScore}`;
      actionButton.textContent = isUnlocked ? "Play" : "Locked";
      actionButton.disabled = !isUnlocked;
    });
    return;
  }

  elements.levelsList.replaceChildren();

  levels.forEach((level) => {
    const bestScore = levelScores[level.id] || 0;
    const isUnlocked = level.isUnlocked(levelScores);
    const card = document.createElement("article");
    const content = document.createElement("div");
    const title = document.createElement("h2");
    const description = document.createElement("p");
    const meta = document.createElement("div");
    const statusBadge = document.createElement("span");
    const scoreBadge = document.createElement("span");
    const actionButton = document.createElement("button");

    card.className = `level-card${isUnlocked ? "" : " is-locked"}`;
    title.textContent = `Level ${level.id}: ${level.name}`;
    description.textContent = level.description;
    meta.className = "level-meta";
    statusBadge.className = `level-badge${isUnlocked ? "" : " is-locked"}`;
    statusBadge.textContent = isUnlocked ? "Unlocked" : level.unlockLabel;
    scoreBadge.className = "level-badge";
    scoreBadge.textContent = `Best: ${bestScore}`;
    actionButton.type = "button";
    actionButton.textContent = isUnlocked ? "Play" : "Locked";
    actionButton.disabled = !isUnlocked;

    actionButton.addEventListener("click", () => {
      onSelectLevel(level);
    });

    meta.append(statusBadge, scoreBadge);
    content.append(title, description, meta);
    card.append(content, actionButton);
    elements.levelsList.append(card);
  });
}

export function showGameOver() {
  elements.gameOver.hidden = false;
}

export function hideGameOver() {
  elements.gameOver.hidden = true;
}

export function showPauseMenu() {
  elements.pauseMenu.hidden = false;
  elements.pauseButton.textContent = "Resume";
}

export function hidePauseMenu() {
  elements.pauseMenu.hidden = true;
  elements.pauseButton.textContent = "Pause";
}

export function showReadyOverlay({
  countdown = "",
  message = "The game starts in a moment.",
  title = "Get ready",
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
