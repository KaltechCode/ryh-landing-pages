import { createLinker } from '@ryh/sites';
import { describe, expect, it } from 'vitest';
import { createHome, createShell } from './home';

const link = createLinker('consultation', 'http://localhost:3010');
const home = createHome(link);

describe('consultation content', () => {
  it('shows five stats and four pillars', () => {
    expect(home.stats.stats).toHaveLength(5);
    expect(home.pillars.pillars.map((pillar) => pillar.number)).toEqual(['01', '02', '03', '04']);
  });

  it('gives every story a photo with alt text', () => {
    for (const story of home.stories.stories) {
      expect(story.image?.src).toMatch(/^\/images\/story-/);
      expect(story.image?.alt.length).toBeGreaterThan(0);
    }
  });

  it('keeps the booking calls to action on this page', () => {
    expect(home.hero.actions[0]?.href).toBe('#pricing');
    expect(home.closing.actions[0]?.href).toBe('#pricing');
    expect(home.pricing.id).toBe('pricing');
  });

  it('names a section id for every in-page link', () => {
    const ids = new Set(
      [home.approach.id, home.pillars.id, home.stories.id, home.pricing.id].map((id) => `#${id}`),
    );
    for (const item of createShell(link).header.nav.filter((entry) => entry.href.startsWith('#'))) {
      expect(ids.has(item.href)).toBe(true);
    }
  });

  it('only links to channels that exist', () => {
    for (const item of home.topics.links) {
      expect(item.href).toMatch(/^(https:\/\/|http:\/\/localhost)/);
    }
  });
});
