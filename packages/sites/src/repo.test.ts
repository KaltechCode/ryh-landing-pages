import { readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { describe, expect, it } from 'vitest';
import { listSites } from './index';

const root = join(dirname(fileURLToPath(import.meta.url)), '../../..');

function read(path: string): string {
  return readFileSync(join(root, path), 'utf8');
}

describe('repo contracts', () => {
  it('builds one non-root image per landing from the repo root', () => {
    for (const site of listSites()) {
      const dockerfile = read(`apps/${site.id}/Dockerfile`);
      expect(dockerfile).toContain(`--filter=${site.packageName}...`);
      expect(dockerfile).toContain(`apps/${site.id}/dist`);
      expect(dockerfile).toContain('nginxinc/nginx-unprivileged');
      expect(dockerfile).toContain(`PUBLIC_SITE_URL=${site.localOrigin}`);
      expect(dockerfile).not.toContain('USER root');
    }
  });

  it('serves the static files on the unprivileged nginx port', () => {
    const nginx = read('infra/nginx.conf');
    expect(nginx).toContain('listen 8080');
    expect(nginx).not.toMatch(/listen\s+80;/);
    expect(nginx).toContain('error_page 404 /404.html');
  });

  it('runs format, lint, typecheck, build, test, and an image per site', () => {
    const workflow = read('.github/workflows/ci.yml');
    for (const step of [
      'pnpm format:check',
      'pnpm lint',
      'pnpm typecheck',
      'pnpm build',
      'pnpm test',
    ]) {
      expect(workflow).toContain(step);
    }
    expect(workflow).toContain('pnpm install --frozen-lockfile');
    for (const site of listSites()) {
      expect(workflow).toContain(site.id);
    }
  });

  it('requires a conventional commit scope and checks it from the hook', () => {
    const commitlint = read('commitlint.config.mjs');
    expect(commitlint).toContain("'scope-empty': [2, 'never']");
    expect(commitlint).toContain("'body-max-line-length': [2, 'always', 100]");
    for (const scope of [
      ...listSites().map((site) => site.id),
      'content',
      'ui',
      'api',
      'ci',
      'repo',
    ]) {
      expect(commitlint).toContain(`'${scope}'`);
    }
    expect(read('.husky/commit-msg')).toContain('pnpm exec commitlint --edit "$1"');
    expect(read('.husky/pre-commit')).toContain('pnpm exec lint-staged');
  });

  it('points each robots file at that host sitemap', () => {
    for (const site of listSites()) {
      expect(read(`apps/${site.id}/public/robots.txt`)).toContain(
        `${site.productionOrigin}/sitemap-index.xml`,
      );
    }
  });
});
