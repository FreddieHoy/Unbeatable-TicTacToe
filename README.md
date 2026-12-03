# Unbeatable TicTacToe

Tic-tac-toe in the browser where the computer never loses. [Play it here](https://freddiehoy.github.io/Unbeatable-TicTacToe/).

Each side can be a human or the computer, and you pick who goes first, so you can play a friend, take on the computer or watch it play itself. I built it in 2019 as a code test, in plain HTML, CSS and JavaScript with no framework or build step.

## How the AI works

The computer runs [minimax](https://en.wikipedia.org/wiki/Minimax): it plays out every possible rest of the game and picks the move with the best guaranteed result, taking the quickest win when there is one. Its first move skips the search and takes the centre, or a corner if the centre is gone, which is always safe and saves searching up to 550,000 positions.

The minimax approach follows [this freeCodeCamp guide](https://www.freecodecamp.org/news/how-to-make-your-tic-tac-toe-game-unbeatable-by-using-the-minimax-algorithm-9d690bad4b37/).

## Running it locally

The scripts are ES modules, and browsers block those on `file://` pages, so serve the folder:

```bash
python3 -m http.server 8000
```

Then open <http://localhost:8000>.

## Tests

With the server running, open <http://localhost:8000/tests/>. The tests run in the browser with [Mocha](https://mochajs.org/) and [Chai](https://www.chaijs.com/), loaded from a CDN. One of them plays all 1,162 possible games against the computer, as X and as O, and fails if it loses any.

To lint:

```bash
npx eslint .
```

## Files

- `game.js` has the board rules and the AI. It doesn't touch the page.
- `app.js` connects the board on the page to `game.js`.
- `tests/` holds the test runner and tests.
