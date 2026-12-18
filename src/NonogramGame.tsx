import { cluesOf } from './logic/clues';

const SAMPLE = ['.##.##.', '#######', '#######', '.#####.', '..###..', '...#...'];

/** Placeholder: shows a sample picture's clues until the real UI lands. */
export function NonogramGame() {
  const clues = cluesOf(SAMPLE);
  return (
    <main>
      <h1>Nonogram</h1>
      <p>{clues.rows.map((r) => r.join(' ')).join(' · ')}</p>
    </main>
  );
}

export default NonogramGame;
