# 🖼️ Nonogramm

[English](README.md) · **Deutsch** · [Magyar](README.hu.md)

Ein typsicheres Nonogramm (Picross) mit **React 18**, **Vite** und **TypeScript**: Male das versteckte Bild anhand der Zahlenhinweise neben jeder Zeile und über jeder Spalte.
Drei Größen (10×10, 15×15, 20×20) und zwei Bildersets, normal und zahnärztlich; **jedes Bild ist Linie für Linie lösbar, ohne zu raten** (ein getesteter Linienlöser beweist es).
Läuft eigenständig **und** als eines der achtzehn Spiele von **[Zoltan's Arcade](https://github.com/ZoliQua/Arcade-Game-Center)**.

[![CI](https://github.com/ZoliQua/Nonogram-Game/actions/workflows/ci.yml/badge.svg)](https://github.com/ZoliQua/Nonogram-Game/actions/workflows/ci.yml)
![license](https://img.shields.io/badge/license-MIT-green)
![node](https://img.shields.io/badge/node-%E2%89%A520-339933?logo=node.js&logoColor=white)
![react](https://img.shields.io/badge/React-18-61dafb?logo=react&logoColor=white)
![vite](https://img.shields.io/badge/Vite-5-646cff?logo=vite&logoColor=white)
![typescript](https://img.shields.io/badge/TypeScript-5-3178c6?logo=typescript&logoColor=white)

---

## 📑 Inhalt

- [Die Zoltan's-Arcade-Familie](#%EF%B8%8F-die-zoltans-arcade-familie)
- [Funktionen](#-funktionen)
- [Schnellstart](#-schnellstart)
- [Bilder](#%EF%B8%8F-bilder)
- [Steuerung](#%EF%B8%8F-steuerung)
- [Wertung und Statistik](#-wertung-und-statistik)
- [Automatisches Speichern und Fortsetzen](#-automatisches-speichern-und-fortsetzen)
- [Einbindung in Arcade-Game-Center](#-einbindung-in-arcade-game-center)
- [Skripte](#-skripte)
- [Aufbau](#%EF%B8%8F-aufbau)
- [Mitmachen](#-mitmachen)
- [Lizenz](#%EF%B8%8F-lizenz)

## 🕹️ Die Zoltan's-Arcade-Familie

Jedes Spiel ist ein eigenständiges Repository, das sich auch in das Portal einfügt. Alle teilen über das mitgelieferte Kit [`src/arcade/`](./src/arcade) ein Designsystem, ein Wertungsmodell und ein Speicherformat.

| Spiel | Repository | Genre |
| --- | --- | --- |
| 🏠 **Arcade-Portal** | [Arcade-Game-Center](https://github.com/ZoliQua/Arcade-Game-Center) | Alle Spiele an einem Ort, Live-Demos, Statistik, Bestenliste |
| 🧱 Tetris | [Tetris-Game](https://github.com/ZoliQua/Tetris-Game) | Arcade |
| 🐍 Snake | [Snake-Game](https://github.com/ZoliQua/Snake-Game) | Reaktion |
| 🔢 2048 | [2048-Game](https://github.com/ZoliQua/2048-Game) | Puzzle |
| 🟡 Pac-Man | [Pac-Man-Game](https://github.com/ZoliQua/Pac-Man-Game) | Labyrinth |
| ⚫ Gomoku | [Gomoku-Game](https://github.com/ZoliQua/Gomoku-Game) | Strategie |
| 🦷 Tic-Tac-Toe | [Tic-Tac-Toe-Game](https://github.com/ZoliQua/Tic-Tac-Toe-Game) | Duell |
| 🏓 Breakout | [Breakout-Game](https://github.com/ZoliQua/Breakout-Game) | Schläger |
| 👾 Space Invaders | [Space-Invaders-Game](https://github.com/ZoliQua/Space-Invaders-Game) | Shooter |
| 🔴 Connect Four | [Connect-Four-Game](https://github.com/ZoliQua/Connect-Four-Game) | Duell |
| 🔩 Nut Sort | [Nut-Sort-Game](https://github.com/ZoliQua/Nut-Sort-Game) | Sortieren |
| 🃏 Texas Hold'em | [Texas-Holdem-Game](https://github.com/ZoliQua/Texas-Holdem-Game) | Karten |
| 💣 Minesweeper | [Minesweeper-Game](https://github.com/ZoliQua/Minesweeper-Game) | Logik |
| ♠️ Solitaire | [Solitaire-Game](https://github.com/ZoliQua/Solitaire-Game) | Karten |
| 🎴 Ulti | [Ulti-Game](https://github.com/ZoliQua/Ulti-Game) | Karten |
| 🂡 Snapszer | [Snapszer-Game](https://github.com/ZoliQua/Snapszer-Game) | Karten |
| ♟️ Dame | [Checkers-Game](https://github.com/ZoliQua/Checkers-Game) | Strategie |
| 🔳 Sudoku | [Sudoku-Game](https://github.com/ZoliQua/Sudoku-Game) | Logik |
| 🖼️ **Nonogramm** (dieses Repo) | [Nonogram-Game](https://github.com/ZoliQua/Nonogram-Game) | Logik |


## ✨ Funktionen

- 🖼️ **Drei Größen, 73 Bilder**: 10×10, 15×15 und 20×20; jedes Bild ist allein durch Linienlogik eindeutig lösbar, und die Tests prüfen alle
- 🖌️ **Füllen, Kreuz und Striche**: Drücke und ziehe entlang einer Zeile oder Spalte, um einen ganzen Strich zu malen; das erste Feld entscheidet, ob der Strich setzt oder löscht, und der Strich ist ein einziger Rückgängig-Schritt. Rechtsklick oder langes Drücken setzt ein Kreuz
- 🔢 **Hinweise, die zeigen, wann eine Linie fertig ist**: Eine erfüllte Linie hat graue *und* durchgestrichene Zahlen
- ✅ **Fehler prüfen** (standardmäßig aus): Ein falsch gefülltes Feld erhält ein ✕ und einen gestrichelten Rand und kostet 50 Punkte; ein falsches Kreuz ist kostenlos
- 💡 **Tipps** (100 Punkte je Tipp): Das erste falsch gefüllte Feld wird zum Kreuz, sonst wird das nächste Feld des Bildes gefüllt; unbegrenztes **Rückgängig** (**Z** / **Strg/Cmd+Z**)
- 🗂️ **Bildauswahl** nach Größe gruppiert; gelöste Bilder tragen ein ✓ und ihren Bestwert
- 🏆 **Einheitliche Arcade-Wertung**: Grundpunkte je Größe × Tempo-Faktor, höchstens 3 000; ein gelöstes Bild wird einmal erfasst
- 👁️ **Farbenblind-freundlich**: Eine Füllung ist ein massiver Block, ein Kreuz ein ✕, ein falsches Feld gestrichelt, die Auswahl ein dicker Rahmen; nichts hängt allein an der Farbe
- 📱 **Handyfreundlich**: Werkzeugtasten, langes Drücken für das Kreuz, Wischen über die Hinweiszahlen scrollt die Seite; die Felder scrollen sie nie
- 📖 **Regeln**-Taste: Ziel mit Abbildung (eine Linie aus 5 Feldern mit Hinweis 3 und ihrem sicheren mittleren Feld), wie Hinweise funktionieren, Striche, Fehler und Tipps, Wertung mit allen Zahlen, Zahnmodus und auf dem Handy die Touch-Steuerung
- 🏁 **Vorzeitig beenden**: beendet das Bild nach Rückfrage; gewertet wird die angezeigte Punktzahl (0 bei ungelöstem Bild)
- ⛶ **Vollbild**, ⏸️ **Pause** (P / Esc, oder automatisch bei verborgenem Tab) und 💾 **automatisches Speichern** (Felder und Uhr überstehen Neuladen)
- 🌗 **Dunkles / helles Design**, geteilt mit allen Arcade-Spielen (**T**)
- 🌍 **Drei Sprachen**: Englisch (Nonogram), Ungarisch (Nonogram) und Deutsch (Nonogramm), samt Bildnamen; Wechsel in der oberen Leiste oder in den Einstellungen (auch `?lang=en|hu|de`); ein Wechsel mitten im Spiel behält das Bild
- 🦷 **Zahnmodus**: Schalter „Fogas mód“ / "Dental mode" / „Zahnmodus“ in den Einstellungen, standardmäßig aus (oder `?dental=1`), arcade-weit geteilt: Die Auswahl zeigt das zahnärztliche Set (Zähne, Zahnbürsten, Zahnseide), das Brett wird klinikblau, gefüllte Felder sind zahnfarbene Blöcke mit dunklem Rand, die von den ✕-Kreuzen unterscheidbar bleiben; die Hinweiszahlen behalten vollen Kontrast. Ein laufendes Bild des anderen Sets bleibt fortsetzbar
- 🤖 **Demo-Modus** (`<NonogramDemo />`): deckt ein 10×10-Bild mit dem echten Linienlöser auf, alle 400 ms eine Linie
- ⌨️ **Tastatur zuerst und barrierefrei**: Pfeiltasten bewegen die Auswahl, jedes Feld und jeder Hinweis hat ein Label (`Zeile 2, Spalte 3, gefüllt`)
- 🧪 **Getestet**: Hinweise, Linienlöser, jedes Bild, Spielzustand samt Rückgängig, Wertung, der Speicher-Validator, Regeln, Zahnmodus, Sprachen, Touch und die Demo

## 🚀 Schnellstart

Benötigt **Node ≥ 20** und npm.

```bash
git clone https://github.com/ZoliQua/Nonogram-Game.git
cd Nonogram-Game
npm install
npm run dev          # http://localhost:5173
```

Produktions-Build: `npm run build && npm run preview`. Der Build nutzt relative Pfade, `dist/` lässt sich also aus jedem Unterordner ausliefern.

## 🖼️ Bilder

| Größe | Normales Set | Zahnärztliches Set |
| --- | --- | --- |
| 10×10 | 13 | 12 |
| 15×15 | 12 | 12 |
| 20×20 | 12 | 12 |

Ein Bild ist eine Liste von `'#'` / `'.'`-Zeilen mit englischem, ungarischem und deutschem Namen (`src/pictures/`). `npm run check:pictures` listet Bilder auf, die sich allein durch Linienlogik nicht beenden lassen, und wie viele Felder offen bleiben; die ausgelieferten Sets haben keine.

## ⌨️ Steuerung

| Eingabe | Aktion |
| --- | --- |
| 🖱️ Drücken / Ziehen auf Feldern | Strich mit dem gewählten Werkzeug malen (Füllen oder Kreuz) |
| 🖱️ Rechtsklick | Kreuz |
| **← → ↑ ↓** | Auswahl bewegen |
| **Leertaste** | Gewähltes Feld füllen / leeren |
| **X** | Gewähltes Feld mit Kreuz markieren / leeren |
| **Z** / **Strg/Cmd+Z** | Rückgängig |
| **H** | Tipp |
| **Leertaste** / **Enter** | Starten · fortsetzen · nochmal spielen (wenn kein Bild läuft) |
| **P** / **Esc** | Pause / Fortsetzen |
| **R** | Bild neu starten (fragt während eines Bildes nach) |
| **T** | Dunkles / helles Design umschalten (eigenständige Seite) |

Tastenkürzel werden ignoriert, solange du in ein Formularfeld tippst oder Cmd/Strg/Alt hältst (außer Strg/Cmd+Z). **R** bleibt *Bild neu starten*, deshalb öffnet nur die **Regeln**-Taste den Regeln-Dialog.

### 📱 Auf dem Handy

Tippe ein Feld an oder ziehe entlang einer Zeile oder Spalte, um mit dem gewählten Werkzeug zu malen; die Tasten **Füllen** und **Kreuz** wechseln es. **Langes Drücken** setzt stattdessen ein Kreuz. **Wische über die Hinweiszahlen**, um die Seite zu scrollen. **Vollbild** blendet alles außer dem Spiel aus, und **Regeln** hat einen Abschnitt *Auf dem Handy* mit all dem.

## 🎯 Wertung und Statistik

Nur ein gelöstes Bild wird gewertet.

```
Punkte = runden(Basis × klemmen(Richtzeit ÷ Zeit, ¼, 1)) − 50 × Fehler − 100 × Tipps      (nie unter 0)
```

| Größe | Basis | Richtzeit | Niedrigste Basis (sehr langsam) |
| --- | --- | --- | --- |
| 10×10 | 600 | 3 Min. | 150 |
| 15×15 | 1 500 | 8 Min. | 375 |
| 20×20 | 3 000 | 15 Min. | 750 |

Fehler zählen nur bei aktiver *Fehler prüfen*; wer sie mitten im Bild einschaltet, zahlt für jedes schon falsch gefüllte Feld 50 Punkte (bei jedem Einschalten erneut), so lässt sich ein Lauf nicht kostenlos bereinigen. Rückgängig macht Abzüge nicht wieder gut: Ein Fehler oder Tipp bleibt abgezogen, und ein erneut falsch gefülltes Feld nach einem Rückgängig kostet wieder Punkte. Vorzeitiges Beenden bringt 0 Punkte. Das arcade-weite Punktelimit für Nonogramm ist 3 000 (ein fehlerfreies 20×20).
**Beenden** schließt das Bild nach einer Rückfrage auf der Seite ab (Ergebnis `finished`); die Ergebniskarte zeigt *Vorzeitig beendet*, der Spielstand wird verworfen.

Die Statistikleiste zeigt **Punkte**, **Bestwert**, **Fehler**, **Tipps** und **Zeit**. Jedes beendete Bild erfasst das Kit unter `arcade.stats.nonogram`; der Bestwert jedes gelösten Bildes liegt unter `arcade.nonogram.solved`.

## 💾 Automatisches Speichern und Fortsetzen

Die Sitzung besteht aus dem Bild, den Feldern (gefüllt / Kreuz), der Zahl der Fehler und Tipps, der Einstellung der Fehlerprüfung und der Spielzeit (Schlüssel `arcade.session.nonogram`, schema-versioniert),
geprüft von einem strengen Validator. Gespeichert wird etwa einmal pro Sekunde, beim Verbergen der Seite und beim Unmount, aber erst nach dem ersten markierten Feld.
Nach dem Neuladen erscheint **Willkommen zurück**, das Bild pausiert, und die Uhr läuft ab den gespeicherten Sekunden weiter. Ein gelöstes Bild wird nie wiederhergestellt und kann so nie doppelt erfasst werden; **Verwerfen** neben der Anzeige *Automatisch gespeichert* löscht den Spielstand.
Deine Wahl bei *Fehler prüfen* bleibt erhalten (`nonogram.setup`).

## 🧩 Einbindung in Arcade-Game-Center

```tsx
import { NonogramGame, NonogramDemo } from '@arcade/nonogram';

<NonogramGame
  embedded                                   // Seitentitel ausblenden; das Portal zeigt ihn
  onGameOver={(score, info) => submitScore('nonogram', score, info)}  // läuft bei Punkten > 0 und bei jedem Beenden ({ finished: true }, auch bei 0)
  onRunEnd={(run) => console.log(run.outcome, run.score)}    // jedes beendete Bild
  onStatusChange={({ status, score, seconds }) => updateHeader(status, seconds)}
/>
<NonogramDemo active={cardIsVisible} />  // Demo-Modus für die Startseite
```

Beide Komponenten folgen dem gemeinsamen Vertrag `ArcadeGameProps` / `ArcadeDemoProps` aus `src/arcade/types.ts`.
Status: `idle` vor dem ersten Bild eines Besuchs (Startkarte), `running` während des Spiels, `paused` bei Unterbrechung
(oder nach Wiederherstellung, oder solange die Rückfrage oder der Regeln-Dialog offen ist), `gameOver`, sobald das Bild gelöst oder beendet ist.

## 🧪 Skripte

| Skript | Zweck |
| --- | --- |
| `npm run dev` | Vite-Entwicklungsserver |
| `npm run build` | Typprüfung (`tsc -b`) und Produktions-Build |
| `npm run preview` | Den Produktions-Build ausliefern |
| `npm run typecheck` | `tsc -b` |
| `npm run lint` | ESLint |
| `npm test` | Vitest (Logik- und Komponententests) |
| `npm run check` | lint → typecheck → test → build (was die CI ausführt) |
| `npm run check:pictures` | Bilder auflisten, die nicht eindeutig linienlösbar sind |

## 🏗️ Aufbau

```
src/
  arcade/                 mitgeliefertes Zoltan's-Arcade-Kit — hier nicht ändern (siehe dessen README)
  logic/                  reine Spielregeln, kein React
    clues.ts lines.ts     Längenhinweise, welche Linien zu ihrem Hinweis passen
    lineSolver.ts         Linienlöser: Überlappung aller Platzierungen, Zeilen und Spalten wiederholt
    play.ts scoring.ts    Spielzustand mit Strichen, Tipps und Rückgängig, Wertung
    session.ts solved.ts  Speicherform und Validator, die Liste gelöster Bilder
  pictures/               Picture-Typ, das normale und das zahnärztliche Set, Set-Suche
  components/             Board, Clues, StaticBoard (Demo), Picker, Reveal, DentalToggle
  rules.tsx               Abschnitte des Regeln-Dialogs und die Linien-Abbildung (Zahlen aus den Wertungsfunktionen)
  demo/NonogramDemo.tsx   Demo-Modus für die Startseite
  NonogramGame.tsx        das einbettbare Spiel (ArcadeGameProps)
  i18n.ts                 en / hu / de Texte
  App.tsx                 eigenständige Seite: <ArcadeShell><NonogramGame/></ArcadeShell>
  main.tsx                Einstieg; lädt die gemeinsame arcade.css einmal
  index.ts                Paket-Einstieg für Arcade-Game-Center
```

## 🤝 Mitmachen

Siehe [CONTRIBUTING.md](./CONTRIBUTING.md), den [Verhaltenskodex](./CODE_OF_CONDUCT.md) und [SECURITY.md](./SECURITY.md).
Mitwirkende stehen in [CONTRIBUTORS.md](./CONTRIBUTORS.md), Änderungen in [CHANGELOG.md](./CHANGELOG.md).

## ⚖️ Lizenz

[MIT](./LICENSE) © 2026 Zoltán Dul

---

<p align="center">Mit ❤️ gemacht von Zoltán Dul · Teil von <a href="https://github.com/ZoliQua/Arcade-Game-Center">Zoltan's Arcade</a></p>

