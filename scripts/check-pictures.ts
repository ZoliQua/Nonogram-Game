/**
 * Reports every picture that is not uniquely line-solvable, with the number of
 * cells line solving leaves undecided, plus fill ratios. Exit code 1 on failure.
 *   npm run check:pictures
 */
import { cluesOf } from '../src/logic/clues';
import { propagate } from '../src/logic/lineSolver';
import { DENTAL_PICTURES } from '../src/pictures/dental';
import { NORMAL_PICTURES } from '../src/pictures/normal';
import { SIZES, type Picture } from '../src/pictures/types';

let failures = 0;

function check(set: string, p: Picture): void {
  const problems: string[] = [];
  if (p.rows.length !== p.size || p.rows.some((r) => !new RegExp(`^[#.]{${p.size}}$`).test(r))) {
    problems.push('bad shape');
  } else {
    const { grid, contradiction } = propagate(cluesOf(p.rows), p.size);
    const undecided = grid.flat().filter((c) => c === -1).length;
    const wrong = grid.flat().filter((c, i) => c !== -1 && c !== (p.rows.join('')[i] === '#' ? 1 : 0)).length;
    if (contradiction) problems.push('contradiction');
    if (undecided > 0) problems.push(`${undecided} undecided`);
    if (wrong > 0) problems.push(`${wrong} wrong`);
  }
  const fill = p.rows.join('').split('#').length - 1;
  const pct = Math.round((100 * fill) / (p.size * p.size));
  if (problems.length > 0) failures++;
  const status = problems.length > 0 ? `FAIL ${problems.join(', ')}` : 'ok';
  console.log(`${set.padEnd(6)} ${String(p.size).padStart(2)} ${p.id.padEnd(22)} ${String(pct).padStart(3)}%  ${status}`);
}

for (const [set, list] of [['normal', NORMAL_PICTURES], ['dental', DENTAL_PICTURES]] as const) {
  for (const p of list) check(set, p);
  console.log(`${set}: ${SIZES.map((s) => `${s}×${s} ${list.filter((p) => p.size === s).length}`).join(', ')}`);
}

const start = performance.now();
for (const p of [...NORMAL_PICTURES, ...DENTAL_PICTURES]) propagate(cluesOf(p.rows), p.size);
console.log(`solved all in ${Math.round(performance.now() - start)} ms; ${failures} failing`);
if (failures > 0) process.exit(1);
