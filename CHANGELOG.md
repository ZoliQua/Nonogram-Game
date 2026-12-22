# Changelog

All notable changes to this project are documented here. The format follows
[Keep a Changelog](https://keepachangelog.com/en/1.1.0/) and the project uses
[Semantic Versioning](https://semver.org/).

## [Unreleased]

## [1.0.2] - 2026-12-22

### Fixed
- A button that already had keyboard focus and is then clicked counts as clicked: the card takes Space / Enter.
- Layout: the board and the side panel stand side by side only once the board can have its full size (the game is at
  least 900 px wide); below that they stack, so the cells no longer shrink as the window widens (portal 700 – 1180 px).
- The picture picker has no scroll box of its own: the 20 × 20 group is no longer hidden below a fold without a
  scrollbar.
- A lost pointerup no longer freezes the board: a new primary press drops the stale stroke (uncommitted) and starts its
  own. A second finger during a live stroke is still ignored.

## [1.0.1] - 2026-12-21

### Fixed
- Landing-page demo: the board lays out in rows again (it showed a single column of clues), and its cells follow the
  size of the portal's 16 : 10 card, clues included.
- Switching *Check mistakes* on mid-picture charges a mistake for every wrong filled cell already on the board, each time
  it is switched on (it used to mark them for free).
- Ctrl/Cmd+Z typed in an editable element is left to that element.
- A held left mouse button no longer turns a fill stroke into crosses after ~0.4 s: long press to cross is a touch and pen
  gesture; the mouse uses the selected tool and right click crosses.
- A stroke belongs to the pointer that started it: a second finger is ignored, so it can neither replace the stroke nor
  commit it when it lifts.
- Focusing a cell with Tab selects it, so Space fills it and the arrows move from it (they used to jump to the middle).
- The board is sized from its own column (container units), and the side panel moves under the board when the game itself
  is narrower than 640 px (in the portal the sidebar takes part of the window): 15×15 and 20×20 pictures no longer scroll
  sideways beside the side panel (standalone about 761–990 px, in the portal up to about 1100 px), and a 20×20 picture with the widest clues fits a 375 px
  phone at 14 px cells (the row-clue column is measured from its digits and gaps; the clue numbers go down to 8 px there).
- New game / Play again on a resumed picture of the other set (dental or normal) restarts that picture; only a fresh idle
  board follows a dental-mode switch.
- The overlay shortcuts (Start and Play again with Space, the confirm card with Enter) work after a mouse click on a
  setup button or a picture: the card takes the key instead of the clicked control. A control reached with the keyboard,
  or one inside the card, still answers the key itself.

## [1.0.0] - 2026-12-19

First release.

### Added
- Engine: run-length clues, a line solver (overlap of all placements consistent with the known cells, rows and columns repeated) and a check
  of which lines already match their clue. Every shipped picture is uniquely solvable by line solving alone (`npm run check:pictures`).
- 73 pictures in three sizes (10×10, 15×15, 20×20): a normal set and a dental set (teeth, brushes, floss), each with English, Hungarian and German names.
- Play state with Fill, Cross, strokes along a row or column (the first cell decides set or clear, one undo step per stroke), hints, a mistake
  check and undo.
- Scoring: base 600 / 1 500 / 3 000 by size × clamp(par time ÷ time, ¼, 1), minus 50 per mistake (check on) and 100 per hint; capped at 3 000.
  An unsolved picture and Finish early score 0. The best score of every solved picture is kept (`arcade.nonogram.solved`).
- Autosave and resume (`arcade.session.nonogram`) with a strict validator; the clock continues from the saved seconds, a solved picture is never
  restored. The mistake-check choice is remembered in `nonogram.setup`.
- UI: board with clues that grey and strike through when their line matches, a picture picker with ✓ and best score on solved pictures, tool
  buttons, right click and long press to cross, a swipe on the clues scrolls the page. Filled, crossed, wrong and selected cells differ by shape,
  never by colour alone.
- **Rules** dialog (kit `RulesButton`): goal with a diagram of a 5-cell line with the clue 3 and its certain middle cell (follows dental mode),
  how to play (keys or touch), how clues work with a worked example, strokes, mistakes and hints, scoring with every number computed from the
  scoring helpers, dental mode and, on touch screens, an *On mobile* section. Opening it pauses a live picture. **R** stays *Restart picture*.
- **Finish early** (kit `FinishButton`), touch controls, full screen (kit `FullscreenButton` / `useImmersive`).
- Dental mode (shared `arcade.dental`, toggle in the settings): the picker shows the dental set, the board turns clinic-blue and filled cells become
  tooth-coloured blocks with a dark outline, distinct from the ✕ crosses; the clue numbers keep full contrast (`data-dental="on"` on the board).
  An in-progress picture of the other set stays resumable.
- Languages: English (Nonogram), Hungarian (Nonogram) and German (Nonogramm), picture names included; numbers follow the locale; switching
  mid-game keeps the picture.
- `<NonogramDemo />` for the portal landing page: reveals a 10×10 picture with the line solver, one line per 400 ms, in a fixed picture order
  (dental set in dental mode); no input, no stats, no saves, frozen while inactive.
- `README.md`, `README.hu.md`, `README.de.md`, community files and CI.
