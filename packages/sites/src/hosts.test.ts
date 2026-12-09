import { describe, expect, it } from 'vitest';
import {
  API_SERVICE_PORTS,
  GATEWAY_PORT,
  createLinker,
  isLocalOrigin,
  listSites,
  siblingOrigin,
  siteHref,
  sites,
} from './index';

describe('landing hosts', () => {
  it('publishes three sites on distinct origins and ports', () => {
    const all = listSites();
    expect(all.map((site) => site.id)).toEqual(['coaching', 'consultation', 'media']);
    expect(new Set(all.map((site) => site.port)).size).toBe(3);
    expect(new Set(all.map((site) => site.localOrigin)).size).toBe(3);
    expect(new Set(all.map((site) => site.productionOrigin)).size).toBe(3);
  });

  it('keeps coaching on the API APP_URL port', () => {
    expect(sites.coaching.localOrigin).toBe('http://localhost:3000');
    expect(sites.coaching.port).toBe(3000);
    expect(sites.coaching.productionOrigin).toBe('https://www.reclaimyourhealth.com');
  });

  it('does not bind a landing to an API service port or the gateway port', () => {
    for (const site of listSites()) {
      expect((API_SERVICE_PORTS as readonly number[]).includes(site.port)).toBe(false);
      expect(site.port).not.toBe(GATEWAY_PORT);
      expect(site.productionOrigin.startsWith('https://')).toBe(true);
      expect(isLocalOrigin(site.localOrigin)).toBe(true);
    }
  });

  it('uses local sibling origins only for a localhost build', () => {
    expect(siblingOrigin(sites.consultation, sites.coaching.localOrigin)).toBe(
      'http://localhost:3010',
    );
    expect(siblingOrigin(sites.media, sites.coaching.productionOrigin)).toBe(
      'https://media.reclaimyourhealth.com',
    );
  });

  it('keeps same-site links relative and cross-site links absolute', () => {
    expect(siteHref(sites.coaching, sites.coaching, sites.coaching.localOrigin, '/#pricing')).toBe(
      '/#pricing',
    );
    expect(siteHref(sites.media, sites.coaching, sites.coaching.localOrigin, '/')).toBe(
      'http://localhost:3011/',
    );
    expect(
      siteHref(sites.consultation, sites.coaching, sites.coaching.productionOrigin, '/#pricing'),
    ).toBe('https://consult.reclaimyourhealth.com/#pricing');
  });
});

describe('linker', () => {
  it('returns plain strings untouched', () => {
    const link = createLinker('coaching', sites.coaching.localOrigin);
    expect(link('#pricing')).toBe('#pricing');
    expect(link('https://example.com/x')).toBe('https://example.com/x');
  });

  it('turns a site reference into that host', () => {
    const local = createLinker('media', sites.media.localOrigin);
    expect(local({ site: 'media', path: '/#library' })).toBe('/#library');
    expect(local({ site: 'coaching', path: '/#pricing' })).toBe('http://localhost:3000/#pricing');
    expect(local({ site: 'consultation' })).toBe('http://localhost:3010/');

    const live = createLinker('media', sites.media.productionOrigin);
    expect(live({ site: 'coaching', path: '/#pricing' })).toBe(
      'https://www.reclaimyourhealth.com/#pricing',
    );
  });
});
