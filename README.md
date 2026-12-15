<p align="center">
  <img src="screenshot.png" alt="Simon game board in the middle of level 7, with the blue pad lit" width="720">
</p>

# Simon

A browser version of the classic memory game. Watch the sequence, then repeat it. Each round adds one more color.

**[▶ Play it in your browser](https://tomerguttman.github.io/simon/)**

## Features

- **Full sequence replay:** every round replays the whole pattern, a little faster as it grows.
- **Gentle sound:** soft tones made in the browser with the Web Audio API. Each color is a note from one chord, so every sequence sounds musical.
- **Best score:** your best score is saved in the browser.
- **Works everywhere:** mouse, touch or keyboard, on any screen size, with `prefers-reduced-motion` respected.
- **No dependencies:** plain HTML, CSS and JavaScript. No build step, no CDN, works offline.

## Getting started

To run it locally, clone the repository and open `index.html` in any modern browser:

```bash
git clone https://github.com/tomerguttman/simon.git
cd simon
open index.html        # macOS; on Linux use xdg-open, on Windows use start
```

## How to play

1. Press **Start**, or any key.
2. Watch and listen as the pads light up.
3. Repeat the sequence by pressing the pads in the same order.
4. Get it right and the next round adds one more color. One wrong press ends the game.

## Project structure

| File | Purpose |
| --- | --- |
| `index.html` | Page markup and game board |
| `styles.css` | Layout, colors and animations |
| `game.js` | Game logic and sound |

## Author

Tomer Guttman
