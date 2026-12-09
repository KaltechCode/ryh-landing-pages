import type { Linker } from '@ryh/sites';
import type { PricingTier } from '@ryh/ui/types';
import { createRoutes } from './routes';

/** The three paid offers. Coaching and consultation both sell them, so the copy lives here once. */
export function createPricingTiers(link: Linker): PricingTier[] {
  const routes = createRoutes(link);

  return [
    {
      id: 'masterclass',
      name: 'Masterclass',
      price: '$97',
      priceNote: 'one time',
      blurb: 'One evening to understand why your weight is stuck.',
      features: [
        '94-minute recorded class with Dr. Dieter',
        'The six metabolic drivers, in plain English',
        'Yours to watch again',
      ],
      cta: { label: 'Get the Masterclass', href: routes.masterclass },
    },
    {
      id: 'reset',
      name: '12-Week Metabolic Reset',
      price: '$1,497',
      priceNote: 'or 3 × $549',
      blurb: 'Twelve weeks with Dr. Dieter and a small group working on the same thing.',
      features: [
        'Live group coaching with Dr. Dieter every week',
        'Cohorts capped at 12, so coaching stays useful',
        'The Complete Metabolic Course: 55 lessons',
        'Participant Workbook and 90-day Reclaim Roadmap',
        'Next cohort starts Mon, 11 January',
      ],
      cta: { label: 'Join the Reset', href: routes.enroll, icon: 'arrow-right' },
      featured: true,
      badge: 'Most popular',
    },
    {
      id: 'fit-consultation',
      name: 'Fit Consultation',
      price: '$149',
      priceNote: '30 minutes',
      blurb: 'Talk it through with a licensed MD before you decide.',
      features: [
        'One-to-one with Dr. Dieter',
        'A plain-English read of your drivers',
        'Credited if you enroll within 7 days',
      ],
      cta: { label: 'Book a Fit Consultation', href: routes.book },
    },
  ];
}

export const pricingFootnote =
  'Education and coaching, not medical advice. Coverage depends on your plan and the clinician you see. The Fit Consultation fee is credited if you enroll in the Reset within 7 days.';
