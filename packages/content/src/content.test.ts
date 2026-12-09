import { createLinker, isLocalOrigin, listSites } from '@ryh/sites';
import { describe, expect, it } from 'vitest';
import { createFooter, createPricingTiers, createRoutes, stories } from './index';

const sites = listSites();

describe('shared content', () => {
  it('sends sibling links to localhost on a local build and to production otherwise', () => {
    const local = createRoutes(createLinker('coaching', 'http://localhost:3000'));
    expect(local.coaching).toBe('/');
    expect(local.media).toBe('http://localhost:3011/');
    expect(local.book).toBe('http://localhost:3010/#pricing');

    const live = createRoutes(createLinker('coaching', 'https://www.reclaimyourhealth.com'));
    expect(live.media).toBe('https://media.reclaimyourhealth.com/');
    expect(JSON.stringify(live)).not.toContain('localhost');
  });

  it.each(sites)('keeps same-site links relative on $id', (site) => {
    const routes = createRoutes(createLinker(site.id, site.productionOrigin));
    expect(routes[site.id]).toBe('/');
  });

  it('puts exactly one featured tier in the pricing', () => {
    const tiers = createPricingTiers(createLinker('coaching', 'http://localhost:3000'));
    expect(tiers.filter((tier) => tier.featured)).toHaveLength(1);
    expect(new Set(tiers.map((tier) => tier.id)).size).toBe(tiers.length);
    for (const tier of tiers) {
      expect(tier.cta.href.length).toBeGreaterThan(0);
      expect(tier.features.length).toBeGreaterThan(0);
    }
  });

  it('never builds a link to a production host from a local build', () => {
    const link = createLinker('media', 'http://localhost:3011');
    const text = JSON.stringify([createFooter(link), createPricingTiers(link)]);
    for (const site of sites) {
      expect(isLocalOrigin(site.localOrigin)).toBe(true);
      expect(text).not.toContain(site.productionOrigin);
    }
  });

  it('has the three member stories with unique ids', () => {
    expect(stories.map((story) => story.id)).toEqual(['kim', 'monica', 'markus']);
  });
});
