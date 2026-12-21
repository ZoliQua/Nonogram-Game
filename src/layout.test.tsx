import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { act, fireEvent, render, screen } from '@testing-library/react';
import { beforeEach, describe, expect, it } from 'vitest';
import { applyDental, applyLang } from './arcade';
import { NonogramGame } from './NonogramGame';

const css = readFileSync(resolve(__dirname, 'NonogramGame.module.css'), 'utf8');
/** The declarations of the first rule whose selector is exactly `sel`. */
const rule = (sel: string) => {
  const m = css.match(new RegExp(`(^|\\n)${sel.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}\\s*\\{([^}]*)\\}`));
  return m ? m[2] : '';
};

beforeEach(() => {
  localStorage.clear();
  applyDental(false, { silent: true });
  applyLang('en', { silent: true });
});

describe('board fit (the real measurements run in Chromium, see the release notes)', () => {
  it('the board is sized from its own column (a container), not from the viewport', () => {
    expect(rule('.boardCol')).toMatch(/container-type:\s*inline-size/);
    expect(rule('.fitBoard')).toMatch(/--avail:[^;]*100cqw/);
    expect(css).not.toMatch(/100vw/);
    // the board column takes the room the side panel leaves (an `auto` track would size to the board instead)
    expect(rule('.layout')).toMatch(/grid-template-columns:\s*minmax\(0,\s*1fr\)/);
  });

  it('the row-clue column is measured from the widest clue: its digits and its gaps', () => {
    const { container } = render(<NonogramGame />);
    act(() => void fireEvent.click(screen.getByRole('button', { name: /^Castle/ })));
    const board = container.querySelector<HTMLElement>('[role="grid"]')!;
    expect(board.classList.contains('fitBoard')).toBe(true);
    expect(board.style.getPropertyValue('--rd')).toBe('8');
    expect(board.style.getPropertyValue('--rg')).toBe('7');
  });
});
