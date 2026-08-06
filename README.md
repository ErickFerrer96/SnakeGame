# Snake Game

Classic Snake game built to practice frontend development with HTML, CSS, and vanilla JavaScript.

## Features

- Main menu.
- Levels menu with locked/unlocked progress.
- Color picker to customize the snake.
- 400 × 400 pixel board.
- Movement with arrow keys.
- Randomly generated food.
- Snake grows when eating.
- Visible score.
- Collision detection with walls and the snake itself.
- Pause during gameplay.
- Brief preparation pause when starting or restarting.
- 3-second countdown when resuming from pause.
- Game Over screen.
- Restart button.
- Option to return to the menu after losing.
- Option to exit to the menu from the pause screen.
- Level unlock by reaching 50 points in the previous level.
- In Levels 0–2, walls wrap around to the opposite side.
- In Level 1, food moves if not eaten within 5 seconds.
- In Level 2, a random obstacle block appears on the board.
- In Level 3, walls kill and the snake speeds up as the score grows.

## Technologies

- HTML5
- CSS3
- Vanilla JavaScript
- Canvas API

## How to run

No installation or dependencies required. Since the JavaScript is split into modules, run it with a local server:

```bash
python3 -m http.server 8000
```

Then visit:

```text
http://localhost:8000
```

## Controls

| Control | Action |
| --- | --- |
| ↑ | Move up |
| ↓ | Move down |
| ← | Move left |
| → | Move right |
| Pause button | Pause or resume the game |
| P | Pause or resume the game |

## Project structure

```text
SnakeGame/
├── index.html      # Screen structure and controls
├── css/
│   └── style.css   # Design and visual styles
├── js/
│   ├── config.js   # Read and save configuration
│   ├── game.js     # Game logic, state and rendering
│   ├── main.js     # Main app events
│   └── ui.js       # DOM references and screen transitions
└── README.md       # Project documentation
```

## Configuration

From the main menu you can open `Settings`, pick a color from the browser color picker, and save the change. The selection persists on page reload.
