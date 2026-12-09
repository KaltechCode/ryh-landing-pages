import { describe, expect, it } from 'vitest';
import { parseRich, stripRich } from './rich';

describe('parseRich', () => {
  it('returns one plain segment when there is no markup', () => {
    expect(parseRich('Feel lighter.')).toEqual([{ kind: 'plain', text: 'Feel lighter.' }]);
  });

  it('marks serif and orange runs and keeps the text around them', () => {
    expect(parseRich("Let's find out *why it's stuck.*")).toEqual([
      { kind: 'plain', text: "Let's find out " },
      { kind: 'serif', text: "why it's stuck." },
    ]);
    expect(parseRich('Licensed MD. {A real plan.} Not more advice.')).toEqual([
      { kind: 'plain', text: 'Licensed MD. ' },
      { kind: 'orange', text: 'A real plan.' },
      { kind: 'plain', text: ' Not more advice.' },
    ]);
  });

  it('handles markup at the very start and several runs in a row', () => {
    expect(parseRich('{One} and *two*')).toEqual([
      { kind: 'orange', text: 'One' },
      { kind: 'plain', text: ' and ' },
      { kind: 'serif', text: 'two' },
    ]);
  });
});

describe('stripRich', () => {
  it('removes markers for titles and meta tags', () => {
    expect(stripRich('Your weight is *stuck.*')).toBe('Your weight is stuck.');
    expect(stripRich('{A real plan.} Not more advice.')).toBe('A real plan. Not more advice.');
  });
});
