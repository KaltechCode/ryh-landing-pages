import { existsSync } from 'node:fs';
import { createLinker } from '@ryh/sites';
import { stripRich } from '@ryh/ui/lib/rich';
import { describe, expect, it } from 'vitest';
import { createHome, createShell } from './home';

const link = createLinker('coaching', 'http://localhost:3000');
const home = createHome(link);

describe('coaching content', () => {
  it('lists thirteen modules numbered in order', () => {
    expect(home.curriculum.modules).toHaveLength(13);
    expect(home.curriculum.modules.map((module) => module.number)).toEqual(
      Array.from({ length: 13 }, (_, index) => String(index).padStart(2, '0')),
    );
  });

  it('puts every module in exactly one step, with no gaps between steps', () => {
    const { phases, modules } = home.curriculum;
    for (const module of modules) {
      const week = Number(module.number);
      expect(phases.filter((phase) => week >= phase.from && week <= phase.to)).toHaveLength(1);
    }
    phases.slice(1).forEach((phase, index) => {
      expect(phase.from).toBe(phases[index]!.to + 1);
    });
  });

  it('has the five member stories, each with a picture that exists and describes itself', () => {
    const { stories } = home.stories;
    expect(stories.map((story) => story.name)).toEqual([
      'Belinda',
      'Kim',
      'Sheradon',
      'Jim',
      'Keith',
    ]);
    expect(new Set(stories.map((story) => story.id)).size).toBe(stories.length);
    for (const story of stories) {
      expect(existsSync(new URL(`../../public${story.image.src}`, import.meta.url))).toBe(true);
      expect(story.image.alt.length).toBeGreaterThan(20);
      expect(story.tags.length).toBeGreaterThan(0);
    }
  });

  it('marks exactly one step as the highlighted one', () => {
    expect(home.steps.steps.filter((step) => step.highlight)).toHaveLength(1);
  });

  it('points every header link at this page or a sibling host, never a dead end', () => {
    const { header } = createShell(link);
    for (const item of [...header.nav, header.signIn, header.cta]) {
      expect(item.href).toMatch(/^(#|\/|http:\/\/localhost:30\d\d\/)/);
    }
  });

  it('has an h1 that reads as a sentence once the accent marks are stripped', () => {
    expect(stripRich(home.hero.title)).toBe(
      'Your weight is not a willpower problem. Here is why it is stuck.',
    );
  });

  it('names a section id for every in-page link', () => {
    const ids = new Set(
      [home.steps.id, home.doctor.id, home.curriculum.id, home.stories.id, home.offer.id].map(
        (id) => `#${id}`,
      ),
    );
    const { header } = createShell(link);
    for (const item of header.nav.filter((entry) => entry.href.startsWith('#'))) {
      expect(ids.has(item.href)).toBe(true);
    }
  });
});
