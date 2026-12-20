# Changelog

All notable changes to this project are documented here. The format follows
[Keep a Changelog](https://keepachangelog.com/en/1.1.0/) and the project uses
[Semantic Versioning](https://semver.org/).

## [Unreleased]

### Fixed
- Landing-page demo: the board lays out in rows again (it showed a single column of clues), and its cells follow the
  size of the portal's 16 : 10 card, clues included.
- Switching *Check mistakes* on mid-picture charges a mistake for every wrong filled cell already on the board, each time
  it is switched on (it used to mark them for free).
- Ctrl/Cmd+Z typed in an editable element is left to that element.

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
