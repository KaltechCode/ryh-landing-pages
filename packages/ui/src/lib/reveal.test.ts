import { describe, expect, it } from 'vitest';
import { revealDelay } from './reveal';

describe('revealDelay', () => {
  it('staggers blocks that arrive together by 90ms', () => {
    expect([0, 1, 2, 3].map(revealDelay)).toEqual(['0ms', '90ms', '180ms', '270ms']);
  });

  it('stops growing after four steps, so a long list does not wait', () => {
    expect(revealDelay(4)).toBe('360ms');
    expect(revealDelay(12)).toBe('360ms');
  });

  it('never goes negative', () => {
    expect(revealDelay(-3)).toBe('0ms');
  });
});
