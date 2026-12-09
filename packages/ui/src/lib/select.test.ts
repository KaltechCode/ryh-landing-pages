import { describe, expect, it } from 'vitest';
import { matchesFilter, wrapIndex } from './select';

describe('wrapIndex', () => {
  it('moves forward and back inside the list', () => {
    expect(wrapIndex(0, 1, 4)).toBe(1);
    expect(wrapIndex(2, -1, 4)).toBe(1);
  });

  it('wraps at both ends', () => {
    expect(wrapIndex(3, 1, 4)).toBe(0);
    expect(wrapIndex(0, -1, 4)).toBe(3);
  });

  it('is safe for an empty list', () => {
    expect(wrapIndex(0, 1, 0)).toBe(0);
  });
});

describe('matchesFilter', () => {
  it('shows everything for "all" and only the topic otherwise', () => {
    expect(matchesFilter('sleep', 'all')).toBe(true);
    expect(matchesFilter('sleep', 'sleep')).toBe(true);
    expect(matchesFilter('sleep', 'hunger')).toBe(false);
  });
});
