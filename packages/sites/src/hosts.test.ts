import { describe, expect, it } from 'vitest';
import {
  API_SERVICE_PORTS,
  GATEWAY_PORT,
  createLinker,
  isLocalOrigin,
  listSites,
  originOverridesFromEnv,
  overrideVariable,
  siblingOrigin,
  siteHref,
  sites,
} from './index';

/** A deployed build. Its origins come from the environment, never from the registry. */
const deployed = {
  coaching: 'https://coaching.example.com',
  consultation: 'https://consult.example.com',
  media: 'https://media.example.com',
};

describe('landing hosts', () => {
  it('publishes three sites on distinct origins and ports', () => {
    const all = listSites();
    expect(all.map((site) => site.id)).toEqual(['coaching', 'consultation', 'media']);
    expect(new Set(all.map((site) => site.port)).size).toBe(3);
    expect(new Set(all.map((site) => site.localOrigin)).size).toBe(3);
  });

  it('keeps coaching on the API APP_URL port', () => {
    expect(sites.coaching.localOrigin).toBe('http://localhost:3000');
    expect(sites.coaching.port).toBe(3000);
  });

  it('does not bind a landing to an API service port or the gateway port', () => {
    for (const site of listSites()) {
      expect((API_SERVICE_PORTS as readonly number[]).includes(site.port)).toBe(false);
      expect(site.port).not.toBe(GATEWAY_PORT);
      expect(isLocalOrigin(site.localOrigin)).toBe(true);
    }
  });

  it('uses local sibling origins only for a localhost build', () => {
    expect(siblingOrigin(sites.consultation, sites.coaching.localOrigin)).toBe(
      'http://localhost:3010',
    );
    expect(siblingOrigin(sites.media, deployed.coaching, deployed)).toBe(deployed.media);
  });

  it('stops a deployed build that has no origin for a sibling', () => {
    expect(() => siblingOrigin(sites.media, deployed.coaching)).toThrow(/PUBLIC_MEDIA_URL/);
    expect(() =>
      siblingOrigin(sites.media, deployed.coaching, { consultation: deployed.consultation }),
    ).toThrow(/Set PUBLIC_MEDIA_URL to the origin of the Media site/);
  });

  it('keeps same-site links relative and cross-site links absolute', () => {
    expect(siteHref(sites.coaching, sites.coaching, sites.coaching.localOrigin, '/#pricing')).toBe(
      '/#pricing',
    );
    expect(siteHref(sites.media, sites.coaching, sites.coaching.localOrigin, '/')).toBe(
      'http://localhost:3011/',
    );
    expect(
      siteHref(sites.consultation, sites.coaching, deployed.coaching, '/#pricing', deployed),
    ).toBe('https://consult.example.com/#pricing');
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

    const live = createLinker('media', deployed.media, deployed);
    expect(live({ site: 'coaching', path: '/#pricing' })).toBe(
      'https://coaching.example.com/#pricing',
    );
  });
});

describe('origin overrides for a test environment', () => {
  const staging = {
    coaching: 'https://ryh-coaching.onrender.com',
    consultation: 'https://ryh-consultation.onrender.com',
    media: 'https://ryh-media.onrender.com',
  };

  it('names one variable per site', () => {
    expect(listSites().map((site) => overrideVariable(site.id))).toEqual([
      'PUBLIC_COACHING_URL',
      'PUBLIC_CONSULTATION_URL',
      'PUBLIC_MEDIA_URL',
    ]);
  });

  it('points sibling links at the override instead of production', () => {
    const link = createLinker('media', 'https://ryh-media.onrender.com', staging);
    expect(link({ site: 'coaching', path: '/#pricing' })).toBe(
      'https://ryh-coaching.onrender.com/#pricing',
    );
    expect(link({ site: 'consultation' })).toBe('https://ryh-consultation.onrender.com/');
  });

  it('keeps links to the same site relative, even with an override', () => {
    const link = createLinker('media', 'https://ryh-media.onrender.com', staging);
    expect(link({ site: 'media', path: '/#library' })).toBe('/#library');
  });

  it('beats the localhost default, and falls back to localhost for a site with none', () => {
    const partial = { consultation: staging.consultation };
    expect(siblingOrigin(sites.consultation, sites.coaching.localOrigin, partial)).toBe(
      staging.consultation,
    );
    expect(siblingOrigin(sites.media, sites.coaching.localOrigin, partial)).toBe(
      'http://localhost:3011',
    );
  });

  it('reads the variables, dropping any path and ignoring empty values', () => {
    expect(
      originOverridesFromEnv({
        PUBLIC_COACHING_URL: ' https://ryh-coaching.onrender.com/ ',
        PUBLIC_CONSULTATION_URL: '',
        PUBLIC_MEDIA_URL: 'https://ryh-media.onrender.com/some/path',
      }),
    ).toEqual({
      coaching: 'https://ryh-coaching.onrender.com',
      media: 'https://ryh-media.onrender.com',
    });
    expect(originOverridesFromEnv({})).toEqual({});
  });

  it('stops the build on a value that is not a URL', () => {
    expect(() => originOverridesFromEnv({ PUBLIC_MEDIA_URL: 'ryh-media' })).toThrow(
      /PUBLIC_MEDIA_URL must be a full URL/,
    );
  });
});
