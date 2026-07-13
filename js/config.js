const DEFAULT_SNAKE_COLOR = "#4ade80";
const SNAKE_COLOR_KEY = "snakeColor";
const LEVEL_SCORES_KEY = "levelScores";

export function getSnakeColor() {
  return localStorage.getItem(SNAKE_COLOR_KEY) || DEFAULT_SNAKE_COLOR;
}

export function saveSnakeColor(color) {
  localStorage.setItem(SNAKE_COLOR_KEY, color);
}

export function getLevelScores() {
  const storedScores = localStorage.getItem(LEVEL_SCORES_KEY);

  if (!storedScores) {
    return {};
  }

  try {
    return JSON.parse(storedScores);
  } catch {
    return {};
  }
}

export function saveLevelScore(levelId, score) {
  const scores = getLevelScores();
  const currentBestScore = scores[levelId] || 0;

  if (score <= currentBestScore) {
    return scores;
  }

  const updatedScores = {
    ...scores,
    [levelId]: score,
  };

  localStorage.setItem(LEVEL_SCORES_KEY, JSON.stringify(updatedScores));
  return updatedScores;
}
