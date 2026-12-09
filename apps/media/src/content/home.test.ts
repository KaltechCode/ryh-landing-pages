import { createLinker } from '@ryh/sites';
import { describe, expect, it } from 'vitest';
import { createHome, createShell } from './home';

const link = createLinker('media', 'http://localhost:3011');
const home = createHome(link);

describe('media content', () => {
  it('gives every episode a unique id and a thumbnail headline', () => {
    const ids = home.episodes.videos.map((video) => video.id);
    expect(new Set(ids).size).toBe(ids.length);
    for (const video of home.episodes.videos) {
      expect(video.thumb.lines[video.thumb.accentLine]).toBeDefined();
    }
  });

  it('offers a filter for every topic and starts with "all"', () => {
    const { filters, videos } = home.episodes;
    expect(filters[0]?.value).toBe('all');
    for (const video of videos) {
      expect(filters.some((filter) => filter.value === video.topic)).toBe(true);
    }
  });

  it('does not link episodes or platforms that have no address', () => {
    for (const video of home.episodes.videos) {
      expect(video.url === undefined || video.url.startsWith('https://')).toBe(true);
    }
    const facebook = home.platforms.platforms.find((platform) => platform.id === 'facebook');
    expect(facebook?.url).toBeUndefined();
  });

  it('keeps the Up next list to five and features one price step', () => {
    expect(home.hero.videos.length).toBeLessThanOrEqual(5);
    expect(home.ladder.steps.filter((step) => step.featured)).toHaveLength(1);
  });

  it('names a section id for every in-page link', () => {
    const ids = new Set(
      [home.platforms.id, home.episodes.id, home.masterclass.id].map((id) => `#${id}`),
    );
    ids.add('#latest');
    for (const item of createShell(link).header.nav.filter((entry) => entry.href.startsWith('#'))) {
      expect(ids.has(item.href)).toBe(true);
    }
  });
});
