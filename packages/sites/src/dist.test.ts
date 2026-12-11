import { existsSync, readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { describe, expect, it } from 'vitest';
import { listSites } from './index';

/**
 * Checks the built HTML. Run `pnpm build` first. Without a build these tests are skipped,
 * so a plain `pnpm test` on a fresh clone still passes. CI builds before it tests.
 */
const root = join(dirname(fileURLToPath(import.meta.url)), '../../..');

function page(siteId: string, file = 'index.html'): string {
  return readFileSync(join(root, 'apps', siteId, 'dist', file), 'utf8');
}

describe.each(listSites())('built $id landing', (site) => {
  const built = existsSync(join(root, 'apps', site.id, 'dist', 'index.html'));

  it.skipIf(!built)('has one h1, a title, a language and a description', () => {
    const html = page(site.id);
    expect(html.match(/<h1[\s>]/g)).toHaveLength(1);
    expect(html).toMatch(/<html lang="en"/);
    expect(html).toMatch(/<title>[^<]+<\/title>/);
    expect(html).toMatch(/<meta name="description" content="[^"]{20,}"/);
    expect(html).toContain(`rel="canonical" href="${site.localOrigin}/"`);
  });

  it.skipIf(!built)('gives every image alt text and size', () => {
    const images = page(site.id).match(/<img\b[^>]*>/g) ?? [];
    expect(images.length).toBeGreaterThan(0);
    for (const tag of images) {
      expect(tag).toMatch(/\balt="/);
      expect(tag).toMatch(/\bwidth="\d+"/);
      expect(tag).toMatch(/\bheight="\d+"/);
    }
  });

  it.skipIf(!built)('resolves every in-page link to an id on the page', () => {
    const html = page(site.id);
    const ids = new Set([...html.matchAll(/\bid="([^"]+)"/g)].map((match) => match[1]));
    const anchors = [...html.matchAll(/href="#([^"]+)"/g)].map((match) => match[1]);
    for (const anchor of anchors) {
      expect(ids.has(anchor), `#${anchor} has no matching id`).toBe(true);
    }
  });

  it.skipIf(!built)('only links to sibling hosts that exist, on the local ports', () => {
    const html = page(site.id);
    const hosts = new Set<string>(listSites().map((entry) => entry.localOrigin));
    const links = [...html.matchAll(/href="(http:\/\/localhost:\d+)/g)].map((match) => match[1]);
    for (const origin of links) {
      expect(hosts.has(origin ?? '')).toBe(true);
    }
    expect(html).not.toMatch(/localhost:300[1-6]/);
  });

  it.skipIf(!built)('ships a 404 page', () => {
    expect(existsSync(join(root, 'apps', site.id, 'dist', '404.html'))).toBe(true);
  });

  it.skipIf(!built)('ships a contact page at /contact', () => {
    expect(existsSync(join(root, 'apps', site.id, 'dist', 'contact.html'))).toBe(true);
    const html = page(site.id, 'contact.html');
    expect(html.match(/<h1[\s>]/g)).toHaveLength(1);
    expect(html).toMatch(/data-contact-form/);
    expect(html).toContain(`rel="canonical" href="${site.localOrigin}/contact"`);
  });
});

describe('cross-site anchors', () => {
  const builtAll = listSites().every((site) =>
    existsSync(join(root, 'apps', site.id, 'dist', 'index.html')),
  );

  it.skipIf(!builtAll)('every sibling link with a hash points at an id on that sibling', () => {
    const pages = new Map<string, string>(
      listSites().map((site) => [site.localOrigin, page(site.id)]),
    );
    for (const site of listSites()) {
      const html = page(site.id);
      for (const match of html.matchAll(/href="(http:\/\/localhost:\d+)\/#([^"]+)"/g)) {
        const target = pages.get(match[1] ?? '');
        expect(target, `${match[1]} is not one of the three landings`).toBeDefined();
        expect(target).toContain(`id="${match[2]}"`);
      }
    }
  });
});
