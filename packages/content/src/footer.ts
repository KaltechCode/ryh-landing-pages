import type { Linker } from '@ryh/sites';
import type { FooterContent } from '@ryh/ui/types';
import { channels, createRoutes } from './routes';

export const legalNotice =
  'Educational and coaching services only. Not medical advice and no physician-patient relationship is created. Do not stop or change medication without your prescriber. Individual results vary; no weight, lab or health outcome is promised. © 2026 Reclaim Your Health.';

export function createFooter(link: Linker): FooterContent {
  const routes = createRoutes(link);

  return {
    blurb:
      'Physician-led metabolic health: a free assessment, self-paced courses and a 12-week coaching.',
    socials: [
      { label: 'TikTok', href: channels.tiktok, icon: 'tiktok' },
      { label: 'YouTube', href: channels.youtube, icon: 'youtube' },
      { label: 'Instagram', href: channels.instagram, icon: 'instagram' },
      { label: 'Facebook', href: channels.facebook, icon: 'facebook' },
    ],
    columns: [
      {
        title: 'Services',
        links: [
          { label: '30-min Fit Consultation', href: routes.consultation },
          { label: '75-min Strategy Session', href: routes.book },
          { label: '12-week Metabolic Reset', href: routes.coaching },
        ],
      },
      {
        title: 'Courses',
        links: [
          { label: 'Complete Metabolic Course', href: routes.program },
          { label: 'Stubborn Weight Masterclass', href: routes.masterclass },
          { label: 'All courses', href: routes.media },
        ],
      },
      {
        title: 'Company',
        links: [
          { label: 'About', href: routes.about },
          { label: 'Our physician', href: routes.physician },
          { label: 'Contact', href: routes.book },
        ],
      },
      {
        title: 'Legal',
        links: [
          { label: 'Privacy', href: routes.privacy },
          { label: 'Terms', href: routes.terms },
          { label: 'Medical disclaimer', href: '#legal' },
        ],
      },
    ],
    legal: legalNotice,
  };
}
