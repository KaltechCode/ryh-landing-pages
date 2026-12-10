import { describe, expect, it } from 'vitest';
import { centerSlide, stepPosition, swipeDirection } from './carousel';

describe('stepPosition', () => {
  it('moves forward one slide', () => {
    expect(stepPosition(0, 1, 5)).toEqual({ from: 0, to: 1 });
    expect(stepPosition(3, 1, 5)).toEqual({ from: 3, to: 4 });
  });

  it('steps onto the twin of the first slide after the last', () => {
    expect(stepPosition(4, 1, 5)).toEqual({ from: 4, to: 5 });
  });

  it('first folds a position on the twins back to the start', () => {
    expect(stepPosition(5, 1, 5)).toEqual({ from: 0, to: 1 });
  });

  it('moves back one slide', () => {
    expect(stepPosition(3, -1, 5)).toEqual({ from: 3, to: 2 });
  });

  it('goes back from the first slide by starting on its twin', () => {
    expect(stepPosition(0, -1, 5)).toEqual({ from: 5, to: 4 });
  });
});

describe('centerSlide', () => {
  it('is the second slide in view when three show', () => {
    expect(centerSlide(0, 3)).toBe(1);
    expect(centerSlide(4, 3)).toBe(5);
  });

  it('has no middle slide with one or two showing', () => {
    expect(centerSlide(2, 1)).toBeNull();
    expect(centerSlide(2, 2)).toBeNull();
  });
});

describe('swipeDirection', () => {
  it('reads a drag left as next and right as previous', () => {
    expect(swipeDirection(-80)).toBe(1);
    expect(swipeDirection(80)).toBe(-1);
  });

  it('ignores short drags', () => {
    expect(swipeDirection(20)).toBe(0);
    expect(swipeDirection(-49)).toBe(0);
  });
});
