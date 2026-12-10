import { describe, expect, it } from 'vitest';
import { stepForKey } from './step-tabs';

describe('stepForKey', () => {
  it('moves forward and wraps from the last step to the first', () => {
    expect(stepForKey('ArrowRight', 0, 3)).toBe(1);
    expect(stepForKey('ArrowDown', 2, 3)).toBe(0);
  });

  it('moves back and wraps from the first step to the last', () => {
    expect(stepForKey('ArrowLeft', 2, 3)).toBe(1);
    expect(stepForKey('ArrowUp', 0, 3)).toBe(2);
  });

  it('jumps to either end', () => {
    expect(stepForKey('Home', 2, 3)).toBe(0);
    expect(stepForKey('End', 0, 3)).toBe(2);
  });

  it('ignores every other key', () => {
    expect(stepForKey('Enter', 1, 3)).toBeNull();
    expect(stepForKey('a', 1, 3)).toBeNull();
  });
});
