# Nonogram Game — CLAUDE.md

## Project Facts

* **Repository**: https://github.com/ZoliQua/Nonogram-Game (package `nonogram-game`)
* **Portal**: https://github.com/ZoliQua/Arcade-Game-Center — arcade id **`nonogram`**; the same `src/` is mirrored into `Arcade-Game-Center/apps/nonogram/`.
* **Stack**: React 18.3, Vite 5.4, TypeScript 5.6, CSS Modules on the shared arcade tokens. No other runtime dependencies.
* **Package manager**: npm. **Node**: >=20.
* **Scripts**: `dev`, `build` (`tsc -b && vite build`), `typecheck`, `lint`, `test` (Vitest, jsdom), `check` (lint → typecheck → test → build, same as CI), `check:pictures` (lists pictures that are not uniquely line-solvable and how many cells stay undecided).
* **Engine** (`src/logic/`, pure, no React): `clues.ts` (`cluesOf(rows)`: run lengths per row and column, an empty line is `[0]`), `lineSolver.ts` (`lineSolve(clues, size)`: per-line overlap of all placements consistent with the known cells, rows and columns repeated until nothing changes; returns the grid only if every cell is decided, else `null`).
* **Pictures** (`src/pictures/`): `types.ts` (`Size` = 10 | 15 | 20, `Picture` with en/hu/de names and `rows` of `'#'`/`'.'`), `normal.ts` (`NORMAL_PICTURES`), `dental.ts` (`DENTAL_PICTURES`). Every picture must pass `lineSolve(cluesOf(rows))` exactly — the test suite checks all of them.
* **UI**: `NonogramGame.tsx`, `components/` (`Board`, `Clues`, `StaticBoard` for the demo, `Picker`, `Reveal`, `DentalToggle`), `rules.tsx` (Rules dialog sections and the 5-cell line diagram), `demo/NonogramDemo.tsx` (attract mode; no storage), `i18n.ts`.
* **Tests**: engine tests next to the logic; `NonogramGame`, `dental`, `finish`, `i18n`, `rules`, `touch` and `demo/NonogramDemo` component tests; `src/test/` holds the fixture (the real heart picture) and helpers.
* **Languages**: en / hu / de through the kit's `useMessages`. Dental mode via `useDental()` (picture set and board palette; presentation only). Penalty numbers in strings come from `logic/scoring.ts` through placeholders. Never colour-only meaning.
* **Communication**: respond to the user in **Hungarian** in chat, even though this file and the codebase are in English.

**Priority order**: correctness → truthfulness → verification → small diffs → maintainability → polish.

The vendored kit in `src/arcade/` is never edited here; change it in Arcade-Game-Center and sync.

---

## Git & Commit Rules

- Commit **only** as `Zoltán Dul <zoltan.dul@gmail.com>` (the global git identity).
- **Never** add `Co-Authored-By: Claude …`, "Generated with Claude Code" or any AI attribution
  to commit messages or pull-request descriptions.
- Conventional Commits (`feat:`, `fix:`, `docs:`, `test:`, `refactor:`, `chore:`).
