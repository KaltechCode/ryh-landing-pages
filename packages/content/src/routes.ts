import type { Linker } from '@ryh/sites';

/**
 * Where every call to action goes. Change a destination here and all three pages follow.
 *
 * The enroll, book and masterclass checkouts do not exist yet, so each one points at the
 * pricing block of the page that sells it. Swap in the checkout URL when it is live.
 */
export function createRoutes(link: Linker) {
  return {
    coaching: link({ site: 'coaching' }),
    program: link({ site: 'coaching', path: '/#curriculum' }),
    enroll: link({ site: 'coaching', path: '/#pricing' }),
    consultation: link({ site: 'consultation' }),
    book: link({ site: 'consultation', path: '/#pricing' }),
    media: link({ site: 'media' }),
    masterclass: link({ site: 'media', path: '/#masterclass' }),
    about: link({ site: 'coaching', path: '/#how' }),
    physician: link({ site: 'coaching', path: '/#doctor' }),
    /** The privacy and terms pages are not written yet, so these two land on the 404 page. */
    privacy: link({ site: 'coaching', path: '/privacy' }),
    terms: link({ site: 'coaching', path: '/terms' }),
    /** Identity emails the sign-in link to the coaching origin, so this page explains how to use it. */
    signIn: link({ site: 'coaching', path: '/auth/sign-in-link' }),
    /** Same-site contact page on whichever landing is being built. */
    contact: '/contact',
  } as const;
}

export type Routes = ReturnType<typeof createRoutes>;

/** Public channels. The Facebook address is a placeholder until the page exists. */
export const channels = {
  facebook: 'https://www.facebook.com/dieter.wefuan',
  youtube: 'https://www.youtube.com/@ReclaimYourHealth-y8m',
  tiktok: 'https://www.tiktok.com/@dr.dieter',
  instagram: 'https://www.instagram.com/reclaimyourhealthsolutions/',
} as const;

/**
 * The origin of the site being built, read from `PUBLIC_SITE_URL` in the env file. When the
 * variable is not set it falls back to the local coaching origin, as the Astro env schema does.
 */
export const main_url: string = import.meta.env.PUBLIC_SITE_URL ?? '/';
