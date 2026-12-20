# 🖼️ Nonogram

**English** · [Deutsch](README.de.md) · [Magyar](README.hu.md)

A type-safe Nonogram (Picross) built with **React 18**, **Vite** and **TypeScript**: paint the hidden picture from the number clues beside every row and above every column.
Three sizes (10×10, 15×15, 20×20) and two picture sets, normal and dental; **every picture is solvable line by line, without guessing** (a tested line solver proves it).
Runs on its own **and** as one of the eighteen games of **[Zoltan's Arcade](https://github.com/ZoliQua/Arcade-Game-Center)**.

[![CI](https://github.com/ZoliQua/Nonogram-Game/actions/workflows/ci.yml/badge.svg)](https://github.com/ZoliQua/Nonogram-Game/actions/workflows/ci.yml)
![license](https://img.shields.io/badge/license-MIT-green)
![node](https://img.shields.io/badge/node-%E2%89%A520-339933?logo=node.js&logoColor=white)
![react](https://img.shields.io/badge/React-18-61dafb?logo=react&logoColor=white)
![vite](https://img.shields.io/badge/Vite-5-646cff?logo=vite&logoColor=white)
![typescript](https://img.shields.io/badge/TypeScript-5-3178c6?logo=typescript&logoColor=white)

---

## 📑 Table of contents

- [The Zoltan's Arcade family](#%EF%B8%8F-the-zoltans-arcade-family)
- [Features](#-features)
- [Quick start](#-quick-start)
- [Pictures](#%EF%B8%8F-pictures)
- [Controls](#%EF%B8%8F-controls)
- [Scoring & stats](#-scoring--stats)
- [Autosave & resume](#-autosave--resume)
- [Embedding in Arcade-Game-Center](#-embedding-in-arcade-game-center)
- [Scripts](#-scripts)
- [Architecture](#%EF%B8%8F-architecture)
- [Contributing](#-contributing)
- [License](#%EF%B8%8F-license)

## 🕹️ The Zoltan's Arcade family

Every game is a standalone repo that also plugs into the portal. They share one design system, one scoring model and one save format through the vendored [`src/arcade/`](./src/arcade) kit.

| Game | Repo | Genre |
| --- | --- | --- |
| 🏠 **Arcade portal** | [Arcade-Game-Center](https://github.com/ZoliQua/Arcade-Game-Center) | All games in one place, live demos, stats, leaderboard |
| 🧱 Tetris | [Tetris-Game](https://github.com/ZoliQua/Tetris-Game) | Arcade |
| 🐍 Snake | [Snake-Game](https://github.com/ZoliQua/Snake-Game) | Reflex |
| 🔢 2048 | [2048-Game](https://github.com/ZoliQua/2048-Game) | Puzzle |
| 🟡 Pac-Man | [Pac-Man-Game](https://github.com/ZoliQua/Pac-Man-Game) | Maze |
| ⚫ Gomoku | [Gomoku-Game](https://github.com/ZoliQua/Gomoku-Game) | Strategy |
| 🦷 Tic-Tac-Toe | [Tic-Tac-Toe-Game](https://github.com/ZoliQua/Tic-Tac-Toe-Game) | Duel |
| 🏓 Breakout | [Breakout-Game](https://github.com/ZoliQua/Breakout-Game) | Paddle |
| 👾 Space Invaders | [Space-Invaders-Game](https://github.com/ZoliQua/Space-Invaders-Game) | Shooter |
| 🔴 Connect Four | [Connect-Four-Game](https://github.com/ZoliQua/Connect-Four-Game) | Duel |
| 🔩 Nut Sort | [Nut-Sort-Game](https://github.com/ZoliQua/Nut-Sort-Game) | Sorting |
| 🃏 Texas Hold'em | [Texas-Holdem-Game](https://github.com/ZoliQua/Texas-Holdem-Game) | Cards |
| 💣 Minesweeper | [Minesweeper-Game](https://github.com/ZoliQua/Minesweeper-Game) | Logic |
| ♠️ Solitaire | [Solitaire-Game](https://github.com/ZoliQua/Solitaire-Game) | Cards |
| 🎴 Ulti | [Ulti-Game](https://github.com/ZoliQua/Ulti-Game) | Cards |
| 🂡 Snapszer | [Snapszer-Game](https://github.com/ZoliQua/Snapszer-Game) | Cards |
| ♟️ Checkers | [Checkers-Game](https://github.com/ZoliQua/Checkers-Game) | Strategy |
| 🔳 Sudoku | [Sudoku-Game](https://github.com/ZoliQua/Sudoku-Game) | Logic |
| 🖼️ **Nonogram** (this repo) | [Nonogram-Game](https://github.com/ZoliQua/Nonogram-Game) | Logic |


## ✨ Features

- 🖼️ **Three sizes, 73 pictures**: 10×10, 15×15 and 20×20; every picture is uniquely solvable by line solving alone, and the test suite checks all of them
- 🖌️ **Fill, Cross and strokes**: press and drag along a row or column to paint a whole stroke; the first cell decides whether the stroke sets or clears, and the stroke is one undo step. Right click or a long press crosses
- 🔢 **Clues that tell you when a line is done**: a satisfied line has its numbers greyed *and* struck through
- ✅ **Check mistakes** (off by default): a wrong filled cell gets a ✕ and a dashed outline and costs 50 points; a wrong cross is free
- 💡 **Hints** (100 points each): the first wrong filled cell turns into a cross, otherwise the next cell of the picture is filled; unlimited **Undo** (**Z** / **Ctrl/Cmd+Z**)
- 🗂️ **Picture picker** grouped by size; solved pictures carry a ✓ and their best score
- 🏆 **Unified arcade scoring**: base per size × speed bonus, capped at 3 000; a solved picture is recorded once
- 👁️ **Colour-blind friendly**: a fill is a solid block, a cross is a ✕, a wrong cell is dashed, the selection a thick outline; nothing relies on colour alone
- 📱 **Phone-friendly**: tool buttons, long press to cross, swipe on the clue numbers to scroll the page; cells never scroll it
- 📖 **Rules** button: goal with a diagram (a 5-cell line with the clue 3 and its certain middle cell), how clues work, strokes, mistakes and hints, scoring with every number, dental mode and, on phones, the touch controls
- 🏁 **Finish early**: ends the picture after a confirm; it ranks the score shown (0 for an unsolved picture)
- ⛶ **Full screen**, ⏸️ **Pause** (P / Esc, or automatically when the tab is hidden) and 💾 **autosave & resume** (marks and clock survive reloads)
- 🌗 **Dark / light theme** shared with every arcade game (press **T**)
- 🌍 **Three languages**: English (Nonogram), Hungarian (Nonogram) and German (Nonogramm), picture names included; switch in the top bar or in the settings (also `?lang=en|hu|de`); switching mid-game keeps the picture
- 🦷 **Dental mode**: a „Fogas mód” / "Dental mode" / „Zahnmodus” toggle in the settings, off by default (or `?dental=1`), shared across the whole arcade: the picker shows the dental set (teeth, brushes, floss) and the board turns clinic-blue with tooth-coloured, dark-outlined filled blocks that stay different from the ✕ crosses; the clue numbers keep full contrast. An in-progress picture of the other set stays resumable
- 🤖 **Attract-mode demo** (`<NonogramDemo />`): reveals a 10×10 picture with the real line solver, one line every 400 ms
- ⌨️ **Keyboard-first and accessible**: arrow keys move, every cell and clue has a label (`Row 2, column 3, filled`)
- 🧪 **Tested**: clues, line solver, every picture, play state and undo, scoring, the save validator, rules, dental, languages, touch and the demo

## 🚀 Quick start

Requires **Node ≥ 20** and npm.

```bash
git clone https://github.com/ZoliQua/Nonogram-Game.git
cd Nonogram-Game
npm install
npm run dev          # http://localhost:5173
```

Production build: `npm run build && npm run preview`. The build uses relative asset paths, so `dist/` can be served from any sub-folder.

## 🖼️ Pictures

| Size | Normal set | Dental set |
| --- | --- | --- |
| 10×10 | 13 | 12 |
| 15×15 | 12 | 12 |
| 20×20 | 12 | 12 |

A picture is a list of `'#'` / `'.'` rows with its English, Hungarian and German name (`src/pictures/`). `npm run check:pictures` lists pictures that line solving alone cannot finish and how many cells stay undecided; the shipped sets have none.

## ⌨️ Controls

| Input | Action |
| --- | --- |
| 🖱️ Press / drag on cells | Paint a stroke with the chosen tool (Fill or Cross) |
| 🖱️ Right click | Cross |
| **← → ↑ ↓** | Move the selection |
| **Space** | Fill / clear the selected cell |
| **X** | Cross / clear the selected cell |
| **Z** / **Ctrl/Cmd+Z** | Undo |
| **H** | Hint |
| **Space** / **Enter** | Start · resume · play again (when no picture is being played) |
| **P** / **Esc** | Pause / resume |
| **R** | Restart the picture (asks first during a picture) |
| **T** | Toggle dark / light theme (standalone page) |

Hotkeys are ignored while you type in a form field or hold Cmd/Ctrl/Alt (except Ctrl/Cmd+Z). **R** stays *Restart picture*, so the **Rules** dialog opens with its button only.

### 📱 On a phone

Tap a cell, or drag along a row or column, to paint with the chosen tool; the **Fill** and **Cross** buttons switch it. **Long press** crosses instead. **Swipe on the clue numbers** to scroll the page. **Full screen** hides everything but the game, and **Rules** has an *On mobile* section with all of this.

## 🎯 Scoring & stats

Only a solved picture is ranked.

```
score = round(base × clamp(par ÷ time, ¼, 1)) − 50 × mistakes − 100 × hints      (never below 0)
```

| Size | Base | Par time | Lowest base (very slow) |
| --- | --- | --- | --- |
| 10×10 | 600 | 3 min | 150 |
| 15×15 | 1 500 | 8 min | 375 |
| 20×20 | 3 000 | 15 min | 750 |

Mistakes count only while *Check mistakes* is on; switching it on mid-picture charges 50 points for every wrong filled cell already on the board (again on each switch-on), so it cannot be used to clean up a run for free. Undo does not give penalties back: a mistake or a hint stays charged, and filling a wrong cell again after an undo costs again. Finishing early scores 0. The arcade-wide score cap for Nonogram is 3 000 (a perfect 20×20).
**Finish** ends the picture after an in-page confirm (outcome `finished`); the result card says *Finished early* and the save is dropped.

The stat strip shows **Score**, **Best**, **Mistakes**, **Hints** and **Time**. Every finished picture is recorded by the kit under `arcade.stats.nonogram`; the best score of each solved picture is kept under `arcade.nonogram.solved`.

## 💾 Autosave & resume

The session is the picture, the marks (filled / cross), the mistake and hint counts, the mistake-check setting and the play time (key `arcade.session.nonogram`, schema-versioned),
checked by a strict validator. It is saved about once a second, whenever the page is hidden and when the game unmounts, but only once you have marked a cell.
Reloading shows **Welcome back** with the picture paused and the clock continuing from the saved seconds. A solved picture is never restored, so it can never be recorded twice; **Discard** next to the *Autosaved* badge drops the save.
Your *Check mistakes* choice is remembered (`nonogram.setup`).

## 🧩 Embedding in Arcade-Game-Center

```tsx
import { NonogramGame, NonogramDemo } from '@arcade/nonogram';

<NonogramGame
  embedded                                   // hide the page title; the portal shows it
  onGameOver={(score, info) => submitScore('nonogram', score, info)}  // runs with points > 0, and every Finish ({ finished: true }, even at 0)
  onRunEnd={(run) => console.log(run.outcome, run.score)}    // every finished picture
  onStatusChange={({ status, score, seconds }) => updateHeader(status, seconds)}
/>
<NonogramDemo active={cardIsVisible} />  // landing-page attract mode
```

Both components follow the shared `ArcadeGameProps` / `ArcadeDemoProps` contract from `src/arcade/types.ts`.
Status mapping: `idle` before the first picture of a visit (Start card), `running` while a picture is played, `paused` while suspended
(or restored, or while the in-page confirmation or the Rules dialog is open), `gameOver` once the picture is solved or finished.

## 🧪 Scripts

| Script | Purpose |
| --- | --- |
| `npm run dev` | Vite dev server |
| `npm run build` | Type-check (`tsc -b`) and production build |
| `npm run preview` | Serve the production build |
| `npm run typecheck` | `tsc -b` |
| `npm run lint` | ESLint |
| `npm test` | Vitest (logic + component tests) |
| `npm run check` | lint → typecheck → test → build (what CI runs) |
| `npm run check:pictures` | List pictures that are not uniquely line-solvable |

## 🏗️ Architecture

```
src/
  arcade/                 vendored Zoltan's Arcade kit — do not edit here (see its README)
  logic/                  pure game rules, no React
    clues.ts lines.ts     run-length clues, which lines match their clue
    lineSolver.ts         line solver: overlap of all placements, rows and columns repeated
    play.ts scoring.ts    play state with strokes, hints and undo, scoring
    session.ts solved.ts  save shape and its validator, the solved-pictures record
  pictures/               Picture type, the normal and dental sets, set lookup
  components/             Board, Clues, StaticBoard (demo), Picker, Reveal, DentalToggle
  rules.tsx               Rules dialog sections and the line diagram (numbers from the scoring helpers)
  demo/NonogramDemo.tsx   landing-page attract mode
  NonogramGame.tsx        the embeddable game (ArcadeGameProps)
  i18n.ts                 en / hu / de strings
  App.tsx                 standalone page: <ArcadeShell><NonogramGame/></ArcadeShell>
  main.tsx                entry; loads the shared arcade.css once
  index.ts                package entry used by Arcade-Game-Center
```

## 🤝 Contributing

See [CONTRIBUTING.md](./CONTRIBUTING.md), the [Code of Conduct](./CODE_OF_CONDUCT.md) and [SECURITY.md](./SECURITY.md).
Contributors are listed in [CONTRIBUTORS.md](./CONTRIBUTORS.md); changes in [CHANGELOG.md](./CHANGELOG.md).

## ⚖️ License

[MIT](./LICENSE) © 2026 Zoltán Dul

---

<p align="center">Made with ❤️ by Zoltán Dul · part of <a href="https://github.com/ZoliQua/Arcade-Game-Center">Zoltan's Arcade</a></p>

