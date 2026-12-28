# Sudoku & Murders

Two endless puzzle games in English and Czech. **Sudoku** has seven difficulties, graded by the hardest technique a grid needs. **Murders** are logic cases: place everyone on the floor plan from their statements, and whoever was alone with the victim did it. Plain HTML, no server, works offline, progress stays in the browser.

Play it at https://dada98hope.github.io/sudoku-murders/, or download the folder and open `index.html`. On a phone, open the address and add it to the home screen.

## Commands

You need Node to run these, not to play. There is nothing to install.

| Command | What it does |
| --- | --- |
| `npm test` | Generate puzzles at every level and check each has exactly one solution; check no Czech text is missing |
| `npm run build` | Write the finished game to `dist/` |

GitHub Pages serves the `gh-pages` branch, which holds only the contents of `dist/`.

## How it works

- `js/sudoku-engine.js` makes and grades grids. The same solver explains the hints.
- `js/murder-engine.js` makes cases and only accepts one that can be solved step by step from its statements. `tests/murder.test.js` re-solves each case with a separate brute-force search.
- `js/murder-data.js` holds settings, rooms, jobs, weapons and motives. `js/murder-cs.js` is the Czech for it, in the same order.
- `js/lang-cs.js` is the Czech interface. The English text is the key: `L("Hint")`.
- A puzzle code always gives the same puzzle, in both languages. Changing the generators or the order or length of the data lists changes what old codes open, including a case someone has in progress.

The murder cases use rules in the style of Murdoku by Manuel Garand. All cases here are generated; this project is not connected with Murdoku.
