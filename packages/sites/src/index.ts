/**
 * The three landing hosts.
 *
 * Coaching is the API's APP_URL, so identity emails open on that origin.
 * Consultation and media are separate origins and must be listed in CORS_ORIGINS.
 * None of these ports are API service ports.
 */
export const API_SERVICE_PORTS = [3001, 3002, 3003, 3004, 3005, 3006] as const;

export const GATEWAY_PORT = 8000;

export const sites = {
  coaching: {
    id: 'coaching',
    packageName: '@ryh/coaching',
    label: '12-Week Coaching',
    name: 'Reclaim Your Health',
    description:
      'A physician-led 12-week metabolic reset: find what is holding your weight in place, then change it with a doctor and a small group.',
    localOrigin: 'http://localhost:3000',
    port: 3000,
  },
  consultation: {
    id: 'consultation',
    packageName: '@ryh/consultation',
    label: 'Consultation',
    name: 'Reclaim Your Health',
    description:
      'A 30-minute Fit Consultation with a licensed MD who looks for the cause of your weight, not just the number on the scale.',
    localOrigin: 'http://localhost:3010',
    port: 3010,
  },
  media: {
    id: 'media',
    packageName: '@ryh/media',
    label: 'Media',
    name: 'Reclaim Your Health',
    description:
      'Metabolic health in plain English: weekly videos from a doctor who will tell you what does not work.',
    localOrigin: 'http://localhost:3011',
    port: 3011,
  },
} as const;

export type SiteId = keyof typeof sites;
export type Site = (typeof sites)[SiteId];

/**
 * A link written in content. A plain string stays where it is (`#pricing`, `/about`, `https://…`).
 * `{ site, path }` points at another landing, and the linker picks that host's origin.
 */
export type LinkRef = string | { site: SiteId; path?: string };

export type Linker = (ref: LinkRef) => string;

const LOCAL_HOSTS = new Set(['localhost', '127.0.0.1']);

export function listSites(): readonly Site[] {
  return Object.values(sites);
}

export function isLocalOrigin(origin: string): boolean {
  return LOCAL_HOSTS.has(new URL(origin).hostname);
}

/**
 * Where a link to another landing points, set per site from the environment of the build.
 * This is the only source of a deployed origin: nothing is hardcoded, so production, staging
 * and test each point at their own hosts.
 */
export type OriginOverrides = Partial<Record<SiteId, string>>;

type Env = Record<string, string | undefined>;

/** `PUBLIC_COACHING_URL`, `PUBLIC_CONSULTATION_URL` and `PUBLIC_MEDIA_URL`. */
export function overrideVariable(id: SiteId): string {
  return `PUBLIC_${id.toUpperCase()}_URL`;
}

/**
 * Reads the origin overrides from the environment of the build. A variable that is unset or
 * empty is skipped. Anything after the host is dropped, so `https://x.onrender.com/` and
 * `https://x.onrender.com` are the same. A value that is not a URL stops the build, because a
 * typo here would otherwise ship broken links.
 */
export function originOverridesFromEnv(env: Env = buildEnv()): OriginOverrides {
  const overrides: OriginOverrides = {};
  for (const site of listSites()) {
    const name = overrideVariable(site.id);
    const value = env[name]?.trim();
    if (!value) continue;
    try {
      overrides[site.id] = new URL(value).origin;
    } catch {
      throw new Error(`${name} must be a full URL such as https://example.com, got "${value}".`);
    }
  }
  return overrides;
}

/** The environment the build runs in. Empty in a browser, where the linker is not used. */
function buildEnv(): Env {
  return (globalThis as { process?: { env?: Env } }).process?.env ?? {};
}

/**
 * Sibling links use the origin from the environment when one is set. Otherwise they stay on
 * localhost for a local build. A deployed build with no origin for a sibling stops with a clear
 * message, because linking to a guessed host would ship broken links.
 */
export function siblingOrigin(
  target: Site,
  currentSiteUrl: string,
  overrides: OriginOverrides = {},
): string {
  const override = overrides[target.id];
  if (override) return override;
  if (isLocalOrigin(currentSiteUrl)) return target.localOrigin;
  throw new Error(
    `Set ${overrideVariable(target.id)} to the origin of the ${target.label} site, for example https://example.com. The build for ${currentSiteUrl} links to it.`,
  );
}

export function siteHref(
  target: Site,
  current: Site,
  currentSiteUrl: string,
  path = '/',
  overrides: OriginOverrides = {},
): string {
  const suffix = path.startsWith('/') ? path : `/${path}`;
  if (target.id === current.id) return suffix;
  return `${siblingOrigin(target, currentSiteUrl, overrides)}${suffix}`;
}

/**
 * Content never hardcodes an origin. Pages build one linker and pass it to the content factories.
 * Without `overrides` it reads them from the build environment (see `originOverridesFromEnv`).
 */
export function createLinker(
  current: SiteId,
  currentSiteUrl: string,
  overrides: OriginOverrides = originOverridesFromEnv(),
): Linker {
  return (ref) => {
    if (typeof ref === 'string') return ref;
    return siteHref(sites[ref.site], sites[current], currentSiteUrl, ref.path ?? '/', overrides);
  };
}
