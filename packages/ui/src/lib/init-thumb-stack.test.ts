import { describe, expect, it } from 'vitest';
import { nextStackOffset, stackDepth } from './init-thumb-stack';

describe('nextStackOffset', () => {
  it('advances and wraps', () => {
    expect(nextStackOffset(0, 3)).toBe(1);
    expect(nextStackOffset(1, 3)).toBe(2);
    expect(nextStackOffset(2, 3)).toBe(0);
  });

  it('returns 0 when there are no cards', () => {
    expect(nextStackOffset(2, 0)).toBe(0);
  });
});

describe('stackDepth', () => {
  it('names the back, middle and front of a three-card pile', () => {
    expect(stackDepth(0, 3)).toBe('back');
    expect(stackDepth(1, 3)).toBe('mid');
    expect(stackDepth(2, 3)).toBe('front');
  });

  it('names only back and front for a two-card pile', () => {
    expect(stackDepth(0, 2)).toBe('back');
    expect(stackDepth(1, 2)).toBe('front');
  });
});
