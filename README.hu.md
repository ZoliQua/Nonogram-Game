# 🖼️ Nonogram

[English](README.md) · [Deutsch](README.de.md) · **Magyar**

Típusbiztos Nonogram (Picross) **React 18**, **Vite** és **TypeScript** alapokon: fesd ki a rejtett képet a sorok mellett és az oszlopok fölött álló számokból.
Három méret (10×10, 15×15, 20×20) és két képkészlet, normál és fogászati; **minden kép sorról sorra, találgatás nélkül megfejthető** (egy tesztelt sormegoldó bizonyítja).
Önállóan is fut, **és** a **[Zoltan's Arcade](https://github.com/ZoliQua/Arcade-Game-Center)** tizennyolc játékának egyike.

[![CI](https://github.com/ZoliQua/Nonogram-Game/actions/workflows/ci.yml/badge.svg)](https://github.com/ZoliQua/Nonogram-Game/actions/workflows/ci.yml)
![license](https://img.shields.io/badge/license-MIT-green)
![node](https://img.shields.io/badge/node-%E2%89%A520-339933?logo=node.js&logoColor=white)
![react](https://img.shields.io/badge/React-18-61dafb?logo=react&logoColor=white)
![vite](https://img.shields.io/badge/Vite-5-646cff?logo=vite&logoColor=white)
![typescript](https://img.shields.io/badge/TypeScript-5-3178c6?logo=typescript&logoColor=white)

---

## 📑 Tartalom

- [A Zoltan's Arcade család](#%EF%B8%8F-a-zoltans-arcade-család)
- [Funkciók](#-funkciók)
- [Gyors kezdés](#-gyors-kezdés)
- [Képek](#%EF%B8%8F-képek)
- [Irányítás](#%EF%B8%8F-irányítás)
- [Pontozás és statisztika](#-pontozás-és-statisztika)
- [Automatikus mentés és folytatás](#-automatikus-mentés-és-folytatás)
- [Beágyazás az Arcade-Game-Centerbe](#-beágyazás-az-arcade-game-centerbe)
- [Szkriptek](#-szkriptek)
- [Felépítés](#%EF%B8%8F-felépítés)
- [Közreműködés](#-közreműködés)
- [Licenc](#%EF%B8%8F-licenc)

## 🕹️ A Zoltan's Arcade család

Minden játék önálló repó, amely a portálba is beépül. A mellékelt [`src/arcade/`](./src/arcade) készleten keresztül közös a dizájnrendszerük, a pontozásuk és a mentési formátumuk.

| Játék | Repó | Műfaj |
| --- | --- | --- |
| 🏠 **Arcade-portál** | [Arcade-Game-Center](https://github.com/ZoliQua/Arcade-Game-Center) | Minden játék egy helyen, élő demók, statisztika, ranglista |
| 🧱 Tetris | [Tetris-Game](https://github.com/ZoliQua/Tetris-Game) | Arcade |
| 🐍 Snake | [Snake-Game](https://github.com/ZoliQua/Snake-Game) | Reflex |
| 🔢 2048 | [2048-Game](https://github.com/ZoliQua/2048-Game) | Fejtörő |
| 🟡 Pac-Man | [Pac-Man-Game](https://github.com/ZoliQua/Pac-Man-Game) | Labirintus |
| ⚫ Gomoku | [Gomoku-Game](https://github.com/ZoliQua/Gomoku-Game) | Stratégia |
| 🦷 Tic-Tac-Toe | [Tic-Tac-Toe-Game](https://github.com/ZoliQua/Tic-Tac-Toe-Game) | Párbaj |
| 🏓 Breakout | [Breakout-Game](https://github.com/ZoliQua/Breakout-Game) | Ütős |
| 👾 Space Invaders | [Space-Invaders-Game](https://github.com/ZoliQua/Space-Invaders-Game) | Lövöldözős |
| 🔴 Connect Four | [Connect-Four-Game](https://github.com/ZoliQua/Connect-Four-Game) | Párbaj |
| 🔩 Nut Sort | [Nut-Sort-Game](https://github.com/ZoliQua/Nut-Sort-Game) | Rendezős |
| 🃏 Texas Hold'em | [Texas-Holdem-Game](https://github.com/ZoliQua/Texas-Holdem-Game) | Kártya |
| 💣 Minesweeper | [Minesweeper-Game](https://github.com/ZoliQua/Minesweeper-Game) | Logikai |
| ♠️ Solitaire | [Solitaire-Game](https://github.com/ZoliQua/Solitaire-Game) | Kártya |
| 🎴 Ulti | [Ulti-Game](https://github.com/ZoliQua/Ulti-Game) | Kártya |
| 🂡 Snapszer | [Snapszer-Game](https://github.com/ZoliQua/Snapszer-Game) | Kártya |
| ♟️ Dáma | [Checkers-Game](https://github.com/ZoliQua/Checkers-Game) | Stratégia |
| 🔳 Szudoku | [Sudoku-Game](https://github.com/ZoliQua/Sudoku-Game) | Logikai |
| 🖼️ **Nonogram** (ez a repó) | [Nonogram-Game](https://github.com/ZoliQua/Nonogram-Game) | Logikai |


## ✨ Funkciók

- 🖼️ **Három méret, 73 kép**: 10×10, 15×15 és 20×20; minden kép egyértelműen megfejthető pusztán soronkénti logikával, és a tesztek mindet ellenőrzik
- 🖌️ **Kitöltés, Kizárás és vonalak**: nyomd meg és húzd végig egy soron vagy oszlopon, hogy egy egész vonalat fess; az első mező dönti el, hogy a vonal kitölt vagy töröl, és a vonal egyetlen visszavonási lépés. A jobb gomb vagy a hosszú nyomás kizár
- 🔢 **Jelzések, amelyek megmutatják, ha egy sor kész**: a teljesített sor számai szürkék *és* át vannak húzva
- ✅ **Hibák ellenőrzése** (alapból ki van kapcsolva): a rosszul kitöltött mezőt ✕ és szaggatott keret jelöli, és 50 pontba kerül; a rossz kizárás ingyenes
- 💡 **Segítség** (100 pont mindegyik): az első rosszul kitöltött mező kizárássá változik, egyébként a kép következő mezője töltődik ki; korlátlan **Visszavonás** (**Z** / **Ctrl/Cmd+Z**)
- 🗂️ **Képválasztó** méret szerint csoportosítva; a megfejtett képek ✓ jelet és a legjobb pontszámot mutatják
- 🏆 **Egységes arcade-pontozás**: méretenkénti alappont × gyorsasági szorzó, legfeljebb 3 000; a megfejtett kép egyszer kerül rögzítésre
- 👁️ **Színtévesztőknek is jó**: a kitöltés tömör blokk, a kizárás ✕, a hibás mező szaggatott, a kijelölés vastag keret; semmi sem csak a színre épít
- 📱 **Telefonbarát**: eszközgombok, hosszú nyomás a kizáráshoz, a jelzések számain húzva görgethető az oldal; a mezők nem görgetik
- 📖 **Szabályok** gomb: cél ábrával (egy 5 mezős sor 3-as jelzéssel és a biztos középső mezővel), hogyan működnek a jelzések, vonalak, hibák és segítségek, pontozás minden számmal, fogas mód és telefonon az érintős irányítás
- 🏁 **Idő előtti befejezés**: megerősítés után lezárja a képet; a mutatott pontszámot rangsorolja (megfejtetlen képnél 0)
- ⛶ **Teljes képernyő**, ⏸️ **Szünet** (P / Esc, vagy automatikusan, ha a lap rejtett) és 💾 **automatikus mentés és folytatás** (a mezők és az óra túléli az újratöltést)
- 🌗 **Sötét / világos téma**, minden arcade-játékkal közös (**T**)
- 🌍 **Három nyelv**: angol (Nonogram), magyar (Nonogram) és német (Nonogramm), a képek nevével együtt; váltás a felső sávban vagy a beállításokban (`?lang=en|hu|de` is); játék közbeni váltás megtartja a képet
- 🦷 **Fogas mód**: „Fogas mód” / "Dental mode" / „Zahnmodus” kapcsoló a beállításokban, alapból ki (vagy `?dental=1`), az egész arcade-ban közös: a választó a fogászati készletet mutatja (fogak, fogkefék, fogselyem), a tábla klinikakék lesz, a kitöltött mezők fogszínű, sötét keretes blokkok, amelyek megkülönböztethetők az ✕ kizárásoktól; a jelzések számai teljes kontrasztúak maradnak. A másik készlet folyamatban lévő képe folytatható marad
- 🤖 **Bemutató mód** (`<NonogramDemo />`): a valódi sormegoldóval fed fel egy 10×10-es képet, 400 ms-onként egy sort
- ⌨️ **Billentyűzet-központú és akadálymentes**: a nyilak mozgatnak, minden mezőnek és jelzésnek van felirata (`2. sor, 3. oszlop, kitöltött`)
- 🧪 **Tesztelt**: jelzések, sormegoldó, minden kép, játékállapot és visszavonás, pontozás, a mentés ellenőrzője, szabályok, fogas mód, nyelvek, érintés és a bemutató

## 🚀 Gyors kezdés

**Node ≥ 20** és npm szükséges.

```bash
git clone https://github.com/ZoliQua/Nonogram-Game.git
cd Nonogram-Game
npm install
npm run dev          # http://localhost:5173
```

Éles build: `npm run build && npm run preview`. A build relatív útvonalakat használ, így a `dist/` bármely almappából kiszolgálható.

## 🖼️ Képek

| Méret | Normál készlet | Fogászati készlet |
| --- | --- | --- |
| 10×10 | 13 | 12 |
| 15×15 | 12 | 12 |
| 20×20 | 12 | 12 |

Egy kép `'#'` / `'.'` sorok listája az angol, magyar és német nevével (`src/pictures/`). Az `npm run check:pictures` kilistázza azokat a képeket, amelyeket pusztán soronkénti logikával nem lehet befejezni, és hány mező marad eldöntetlen; a kiadott készletekben ilyen nincs.

## ⌨️ Irányítás

| Bevitel | Művelet |
| --- | --- |
| 🖱️ Nyomás / húzás a mezőkön | Vonal festése a kiválasztott eszközzel (Kitöltés vagy Kizárás) |
| 🖱️ Jobb gomb | Kizárás |
| **← → ↑ ↓** | Kijelölés mozgatása |
| **Szóköz** | A kijelölt mező kitöltése / törlése |
| **X** | A kijelölt mező kizárása / törlése |
| **Z** / **Ctrl/Cmd+Z** | Visszavonás |
| **H** | Segítség |
| **Szóköz** / **Enter** | Indítás · folytatás · új játék (ha nem folyik kép) |
| **P** / **Esc** | Szünet / folytatás |
| **R** | Kép újrakezdése (játék közben rákérdez) |
| **T** | Sötét / világos téma váltása (önálló oldalon) |

A gyorsbillentyűket figyelmen kívül hagyja, ha űrlapmezőbe gépelsz vagy Cmd/Ctrl/Alt van lenyomva (kivéve Ctrl/Cmd+Z). Az **R** marad a *Kép újrakezdése*, ezért a **Szabályok** párbeszédet csak a gombja nyitja.

### 📱 Telefonon

Koppints egy mezőre, vagy húzz végig egy soron vagy oszlopon, hogy a kiválasztott eszközzel fess; a **Kitöltés** és a **Kizárás** gomb váltja az eszközt. A **hosszú nyomás** helyette kizár. A **jelzések számain húzva** görgethető az oldal. A **Teljes képernyő** mindent elrejt a játékon kívül, a **Szabályok** pedig egy *Mobilon* szakaszban mindezt leírja.

## 🎯 Pontozás és statisztika

Csak a megfejtett kép kerül a ranglistára.

```
pontszám = kerekít(alap × korlátoz(célidő ÷ idő, ¼, 1)) − 50 × hiba − 100 × segítség      (soha nem megy 0 alá)
```

| Méret | Alap | Célidő | Legkisebb alap (nagyon lassú) |
| --- | --- | --- | --- |
| 10×10 | 600 | 3 perc | 150 |
| 15×15 | 1 500 | 8 perc | 375 |
| 20×20 | 3 000 | 15 perc | 750 |

A hibák csak bekapcsolt *Hibák ellenőrzése* mellett számítanak; ha játék közben kapcsolod be, a táblán már ott lévő minden rosszul kitöltött mező 50 pontba kerül (minden bekapcsoláskor újra), így nem lehet vele ingyen kijavítani a megoldást. A visszavonás nem adja vissza a levont pontokat: a hiba és a segítség levonása megmarad, és ha visszavonás után újra rosszul töltesz ki egy mezőt, az újra pontba kerül. Az idő előtti befejezés 0 pontot ér. A Nonogram arcade-szintű pontplafonja 3 000 (egy hibátlan 20×20).
A **Befejezés** az oldalon belüli megerősítés után lezárja a képet (`finished` kimenet); az eredménykártya *Idő előtt befejezve* feliratot mutat, a mentés törlődik.

A statisztikasáv a **Pontszám**, a **Legjobb**, a **Hibák**, a **Segítségek** és az **Idő** értékét mutatja. Minden befejezett képet a készlet rögzít az `arcade.stats.nonogram` alatt; az egyes megfejtett képek legjobb pontszáma az `arcade.nonogram.solved` alatt van.

## 💾 Automatikus mentés és folytatás

A munkamenet a kép, a mezők (kitöltött / kizárt), a hibák és segítségek száma, a hibaellenőrzés beállítása és a játékidő (kulcs: `arcade.session.nonogram`, sémaverziózott),
szigorú ellenőrzővel validálva. Nagyjából másodpercenként, a lap elrejtésekor és kilépéskor mentődik, de csak az első megjelölt mező után.
Újratöltés után az **Üdv újra!** kártya jelenik meg, a kép szünetel, és az óra a mentett másodperctől folytatódik. A megfejtett képet soha nem állítja vissza, így nem rögzíthető kétszer; az *Elmentve* jelvény melletti **Elvetés** törli a mentést.
A *Hibák ellenőrzése* választásod megmarad (`nonogram.setup`).

## 🧩 Beágyazás az Arcade-Game-Centerbe

```tsx
import { NonogramGame, NonogramDemo } from '@arcade/nonogram';

<NonogramGame
  embedded                                   // az oldalcím elrejtése; a portál mutatja
  onGameOver={(score, info) => submitScore('nonogram', score, info)}  // pozitív pontnál és minden Befejezésnél fut ({ finished: true }, 0-nál is)
  onRunEnd={(run) => console.log(run.outcome, run.score)}    // minden befejezett kép
  onStatusChange={({ status, score, seconds }) => updateHeader(status, seconds)}
/>
<NonogramDemo active={cardIsVisible} />  // nyitóoldali bemutató mód
```

Mindkét komponens a közös `ArcadeGameProps` / `ArcadeDemoProps` szerződést követi (`src/arcade/types.ts`).
Állapotleképezés: `idle` a látogatás első képe előtt (Start kártya), `running` játék közben, `paused` felfüggesztve
(vagy visszaállítva, vagy amíg az oldalon belüli megerősítés vagy a Szabályok párbeszéd nyitva van), `gameOver`, ha a kép megfejtve vagy befejezve.

## 🧪 Szkriptek

| Szkript | Cél |
| --- | --- |
| `npm run dev` | Vite fejlesztői szerver |
| `npm run build` | Típusellenőrzés (`tsc -b`) és éles build |
| `npm run preview` | Az éles build kiszolgálása |
| `npm run typecheck` | `tsc -b` |
| `npm run lint` | ESLint |
| `npm test` | Vitest (logikai és komponenstesztek) |
| `npm run check` | lint → typecheck → test → build (amit a CI futtat) |
| `npm run check:pictures` | A nem egyértelműen sorról sorra megfejthető képek listája |

## 🏗️ Felépítés

```
src/
  arcade/                 mellékelt Zoltan's Arcade készlet — itt nem szerkesztendő (lásd a README-jét)
  logic/                  tiszta játékszabályok, React nélkül
    clues.ts lines.ts     hosszjelzések, mely sorok felelnek meg a jelzésüknek
    lineSolver.ts         sormegoldó: az összes elhelyezés átfedése, sorok és oszlopok ismételve
    play.ts scoring.ts    játékállapot vonalakkal, segítséggel és visszavonással, pontozás
    session.ts solved.ts  a mentés alakja és ellenőrzője, a megfejtett képek nyilvántartása
  pictures/               Picture típus, a normál és a fogászati készlet, készletkeresés
  components/             Board, Clues, StaticBoard (bemutató), Picker, Reveal, DentalToggle
  rules.tsx               a Szabályok párbeszéd szakaszai és a soros ábra (számok a pontozó függvényekből)
  demo/NonogramDemo.tsx   nyitóoldali bemutató mód
  NonogramGame.tsx        a beágyazható játék (ArcadeGameProps)
  i18n.ts                 en / hu / de szövegek
  App.tsx                 önálló oldal: <ArcadeShell><NonogramGame/></ArcadeShell>
  main.tsx                belépési pont; egyszer tölti be a közös arcade.css-t
  index.ts                a csomag belépési pontja az Arcade-Game-Center számára
```

## 🤝 Közreműködés

Lásd: [CONTRIBUTING.md](./CONTRIBUTING.md), a [Magatartási kódex](./CODE_OF_CONDUCT.md) és a [SECURITY.md](./SECURITY.md).
A közreműködők listája a [CONTRIBUTORS.md](./CONTRIBUTORS.md)-ben, a változások a [CHANGELOG.md](./CHANGELOG.md)-ben találhatók.

## ⚖️ Licenc

[MIT](./LICENSE) © 2026 Dul Zoltán

---

<p align="center">❤️-tel készítette Dul Zoltán · a <a href="https://github.com/ZoliQua/Arcade-Game-Center">Zoltan's Arcade</a> része</p>

