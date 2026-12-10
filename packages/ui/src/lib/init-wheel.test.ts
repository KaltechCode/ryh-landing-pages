import { describe, expect, it } from 'vitest';
import { nextDriver } from './init-wheel';

describe('nextDriver', () => {
  it('starts at the first driver', () => {
    expect(nextDriver(null, 10)).toBe(0);
  });

  it('moves on one at a time', () => {
    expect(nextDriver(0, 10)).toBe(1);
    expect(nextDriver(8, 10)).toBe(9);
  });

  it('wraps from the last driver to the first', () => {
    expect(nextDriver(9, 10)).toBe(0);
  });

  it('copes with an empty wheel', () => {
    expect(nextDriver(null, 0)).toBe(0);
  });
});
