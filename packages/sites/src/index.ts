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
    productionOrigin: 'https://www.reclaimyourhealth.com',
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
    productionOrigin: 'https://consult.reclaimyourhealth.com',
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
    productionOrigin: 'https://media.reclaimyourhealth.com',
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

/** Sibling links stay on localhost when this build is a local origin. */
export function siblingOrigin(target: Site, currentSiteUrl: string): string {
  return isLocalOrigin(currentSiteUrl) ? target.localOrigin : target.productionOrigin;
}

export function siteHref(target: Site, current: Site, currentSiteUrl: string, path = '/'): string {
  const suffix = path.startsWith('/') ? path : `/${path}`;
  if (target.id === current.id) return suffix;
  return `${siblingOrigin(target, currentSiteUrl)}${suffix}`;
}

/** Content never hardcodes an origin. Pages build one linker and pass it to the content factories. */
export function createLinker(current: SiteId, currentSiteUrl: string): Linker {
  return (ref) => {
    if (typeof ref === 'string') return ref;
    return siteHref(sites[ref.site], sites[current], currentSiteUrl, ref.path ?? '/');
  };
}
