import { act, fireEvent, render, screen, within } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { applyDental, applyLang } from './arcade';
import { NonogramGame } from './NonogramGame';
import { DENTAL_PICTURES } from './pictures/dental';
import { FILLED } from './test/fixture';
import { cell, down, enter, key, tap, up } from './test/ui';

beforeEach(() => {
  localStorage.clear();
  applyDental(false, { silent: true });
  applyLang('en', { silent: true });
  vi.useFakeTimers();
});
afterEach(() => {
  vi.restoreAllMocks();
  vi.useRealTimers();
});

const press = (k: string) => act(() => key(k));
const button = (name: string | RegExp) => screen.getByRole('button', { name });
const picture = (c: HTMLElement) => c.querySelector('[data-picture]')!.getAttribute('data-picture');
function start() {
  const view = render(<NonogramGame />);
  press(' ');
  return view;
}

describe('mouse long press', () => {
  it('holding the left mouse button keeps the fill tool for the whole stroke', () => {
    const { container } = start();
    act(() => down(cell(container, 12)));
    act(() => void vi.advanceTimersByTime(600));
    act(() => {
      enter(cell(container, 13));
      up(cell(container, 13));
    });
    expect([12, 13].map((i) => cell(container, i).dataset.mark)).toEqual(['1', '1']);
  });

  it('a pen long press still crosses', () => {
    const { container } = start();
    act(() => down(cell(container, 12), { pointerType: 'pen' }));
    act(() => void vi.advanceTimersByTime(450));
    act(() => up(cell(container, 12), { pointerType: 'pen' }));
    expect(cell(container, 12).dataset.mark).toBe('2');
  });
});

describe('one stroke per pointer', () => {
  it('a second finger neither replaces the stroke nor commits it when it lifts', () => {
    const { container } = start();
    const T1 = { pointerType: 'touch', pointerId: 1 };
    const T2 = { pointerType: 'touch', pointerId: 2 };
    act(() => down(cell(container, 12), T1));
    act(() => down(cell(container, 30), T2));
    act(() => enter(cell(container, 13), T1));
    act(() => enter(cell(container, 31), T2));
    act(() => up(cell(container, 31), T2));
    expect(cell(container, 30).dataset.mark).toBe('0');
    expect(cell(container, 13).dataset.preview).toBe('true'); // finger 1's stroke is still in progress
    act(() => up(cell(container, 13), T1));
    expect([12, 13, 30, 31].map((i) => cell(container, i).dataset.mark)).toEqual(['1', '1', '0', '0']);
  });
});

describe('keyboard focus on a cell', () => {
  it('focusing a cell (Tab) selects it: Space fills it and the arrows move from it', () => {
    const { container } = start();
    act(() => cell(container, 0).focus());
    expect(cell(container, 0).dataset.selected).toBe('true');
    press(' ');
    expect(cell(container, 0).dataset.mark).toBe('1');
    press('ArrowRight');
    expect(cell(container, 1).dataset.selected).toBe('true');
  });
});

describe('restart keeps the picture', () => {
  it('New game on a resumed picture of the other set restarts that picture, not one of the current set', () => {
    const first = start();
    act(() => tap(cell(first.container, 12)));
    act(() => void vi.advanceTimersByTime(2000));
    first.unmount();
    act(() => applyDental(true));
    const { container } = render(<NonogramGame />);
    expect(screen.getByRole('dialog', { name: 'Welcome back' })).toBeTruthy();
    expect(picture(container)).toBe('heart');
    act(() => void fireEvent.click(button('New game')));
    expect(picture(container)).toBe('heart');
    expect(cell(container, 12).dataset.mark).toBe('0');
    // solved, Play again stays on it too
    act(() => FILLED.forEach((i) => tap(cell(container, i))));
    act(() => void vi.advanceTimersByTime(800));
    act(() => void fireEvent.click(within(screen.getByRole('dialog')).getByRole('button', { name: /^Play again/ })));
    expect(picture(container)).toBe('heart');
  });

  it('a fresh idle board still follows a dental switch', () => {
    const { container } = render(<NonogramGame />);
    act(() => applyDental(true));
    expect(picture(container)).toBe(DENTAL_PICTURES.find((p) => p.size === 10)!.id);
  });
});
