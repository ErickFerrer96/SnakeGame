const DEFAULT_SNAKE_COLOR = "#4ade80";
const SNAKE_COLOR_KEY = "snakeColor";

export function getSnakeColor() {
  return localStorage.getItem(SNAKE_COLOR_KEY) || DEFAULT_SNAKE_COLOR;
}

export function saveSnakeColor(color) {
  localStorage.setItem(SNAKE_COLOR_KEY, color);
}
