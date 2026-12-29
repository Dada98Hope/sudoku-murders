# Sudoku & Murders

Two endless puzzle games in English and Czech. **Sudoku** has seven difficulties, graded by the hardest technique a grid needs. **Murders** are logic cases: place everyone on the floor plan from their statements, and whoever was alone with the victim did it. There are 85 settings, suspects you can question, and 35 colour themes. Plain HTML, no server, works offline, progress stays in the browser.

Play it at https://dada98hope.github.io/sudoku-murders/, or download the folder and open `index.html`. On a phone, open the address and add it to the home screen.

## Commands

You need Node to run these, not to play. There is nothing to install.

| Command | What it does |
| --- | --- |
| `npm test` | Generate puzzles at every level and check each has exactly one solution; check no Czech text is missing, old codes still open the same case, and stories don't repeat too soon |
| `npm run build` | Write the finished game to `dist/` |

GitHub Pages serves the `gh-pages` branch, which holds only the contents of `dist/`.

## How it works

- `js/sudoku-engine.js` makes and grades grids. The same solver explains the hints.
- `js/murder-engine.js` makes cases and only accepts one that can be solved step by step from its statements. `tests/murder.test.js` re-solves each case with a separate brute-force search.
- `js/murder-data.js` holds the first 20 settings and the first story lines, with their Czech in `js/murder-cs.js`. `js/murder-more.js` (settings) and `js/murder-people.js` (names, clothes, stories, dialogue) add the rest, with both languages on one line.
- `js/murder-fresh.js` picks the next case: every setting comes up once before any returns, and it avoids recent motives, clues and names.
- `js/looks.js` holds the colour themes.
- `js/news.js` holds the version and the What's new list. Add an entry there and update `package.json` for every release.
- `js/lang-cs.js` is the Czech interface. The English text is the key: `L("Hint")`.
- A puzzle code always gives the same puzzle, in both languages. Changing the generators or the order or length of the data lists changes what old codes open, including a case someone has in progress. Codes with one letter (`3F-K7QX2`) come from version 1 and use the list lengths frozen in `D.V1`; codes with two (`3AF-K7QX2`) use the full lists. Before making a list longer, freeze the current lengths the same way.

The murder cases use rules in the style of Murdoku by Manuel Garand. All cases here are generated; this project is not connected with Murdoku.
