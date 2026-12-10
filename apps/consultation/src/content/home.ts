import {
  channels,
  createFooter,
  createRoutes,
  doctor,
  pricingFootnote,
  stories,
  storiesDisclaimer,
} from '@ryh/content';
import { sites, type Linker } from '@ryh/sites';
import type {
  ApproachCard,
  ComparisonRow,
  Cta,
  OfferFeature,
  Pillar,
  ShellContent,
  Stat,
  Story,
} from '@ryh/ui/types';

/**
 * Everything the consultation page says. No markup here and no hardcoded origins.
 * `{like this}` is a bold orange accent.
 */
export function createShell(link: Linker): ShellContent {
  const routes = createRoutes(link);

  return {
    header: {
      tone: 'dark',
      nav: [
        { label: 'Approach', href: '#approach' },
        { label: 'Pillars', href: '#pillars' },
        { label: 'Stories', href: '#stories' },
        { label: 'Pricing', href: '#pricing' },
        { label: 'Coaching', href: routes.coaching },
        { label: 'Media', href: routes.media },
      ],
      signIn: { label: 'Sign in', href: routes.signIn },
      cta: { label: 'Book a Fit Consultation', href: '#pricing' },
    },
    footer: createFooter(link),
  };
}

const stats: Stat[] = [
  { value: '16+', label: 'Years in practice' },
  { value: '2×', label: 'Board certifications', accent: true },
  { value: '12', label: 'People per cohort' },
  { value: '12', label: 'Weeks to a roadmap' },
  { value: '35–65', label: 'Typical member age' },
];

const comparison: ComparisonRow[] = [
  {
    topic: 'Focus',
    typical: 'The number on the scale and a prescription',
    reclaim: 'The drivers behind the number',
  },
  {
    topic: 'Time',
    typical: 'Short visits, one issue at a time',
    reclaim: 'Thirty minutes on the whole picture',
  },
  {
    topic: 'Advice',
    typical: 'Eat less, move more',
    reclaim: 'A plan built around your drivers',
  },
  {
    topic: 'Follow-up',
    typical: 'Come back in a few months',
    reclaim: 'Weekly check-ins in a group of 12, if you enroll',
  },
  {
    topic: 'Your role',
    typical: 'Told what to do',
    reclaim: 'Taught why, so you can decide',
  },
];

const pillars: Pillar[] = [
  {
    number: '01',
    title: 'Understand your drivers',
    body: 'Blood sugar, hunger, sleep, stress, muscle and hormones. Find which two or three are yours.',
    tag: 'Weeks 0–4',
  },
  {
    number: '02',
    title: 'Reset the daily habits',
    body: 'Meal timing, better food and calmer evenings, one small experiment each week.',
    tag: 'Weeks 5–8',
  },
  {
    number: '03',
    title: 'Sustain what works',
    body: 'Pull the habits into one routine and get through the stalls that stop most plans.',
    tag: 'Weeks 9–12',
  },
  {
    number: '04',
    title: 'Leave with a roadmap',
    body: 'A written plan for the next 90 days that you can keep using without the group.',
    tag: '90-day Reclaim Roadmap',
  },
];

const approach: ApproachCard[] = [
  {
    tag: 'Food first',
    title: 'Meals that steady blood sugar',
    body: 'Built around your culture, your budget and your week, not a fixed meal plan.',
  },
  {
    tag: 'Rest',
    title: 'Sleep and stress',
    body: 'Short sleep and high stress raise appetite. Small changes here often move the scale.',
  },
  {
    tag: 'Strength',
    title: 'Muscle and movement',
    body: 'Muscle burns energy all day. We protect it and build it at a pace you can keep.',
  },
  {
    tag: 'When it helps',
    title: 'Medicine and other tools',
    body: 'If a clinician suggests a tool after examining you, that is a separate decision made with you.',
  },
];

const storyImages: Record<string, Story['image']> = {
  kim: { src: '/images/story-kim.jpg', alt: 'Kim, a Reclaim program participant.' },
  monica: { src: '/images/story-monica.jpg', alt: 'Monica, a Reclaim program participant.' },
  markus: { src: '/images/story-markus.jpg', alt: 'Markus, a Reclaim program participant.' },
};

export function createHome(link: Linker) {
  const routes = createRoutes(link);

  return {
    meta: {
      title: 'A real plan from a licensed MD',
      description: sites.consultation.description,
    },
    hero: {
      badge: 'Licensed MD · 30-minute Fit Consultation',
      title: 'Licensed MD. {A real plan.} Not more willpower advice.',
      body: 'Talk it through with a doctor who looks for the cause of your weight, not just the number on the scale.',
      actions: [
        {
          label: 'Book Consultation',
          href: '#pricing',
          variant: 'primary',
          icon: 'arrow-right',
        },
        { label: 'how it works', href: '#approach', variant: 'light' },
      ] satisfies Cta[],
      proof: {
        initials: ['K', 'M', 'M', 'J'],
        text: 'Real member stories, below',
      },
      portrait: doctor.portrait,
      floats: {
        name: doctor.name,
        role: doctor.credential,
        tag: '30-min Fit Consultation',
        note: '$149, credited if you enroll within 7 days.',
      },
    },
    stats: { label: 'Dr. Dieter in numbers', stats },
    comparison: {
      id: 'comparison',
      title: 'Most care manages the consequences. This {looks for the cause.}',
      columns: { topic: 'Compared on', typical: 'Typical care', reclaim: 'Reclaim' },
      rows: comparison,
    },
    pillars: {
      id: 'pillars',
      eyebrow: 'The program',
      title: 'Four pillars. Twelve weeks. {A roadmap you keep.}',
      cta: { label: 'Coaching', href: routes.coaching },
      pillars,
    },
    approach: {
      id: 'approach',
      eyebrow: 'The approach',
      title: 'Food first. Tools when they {actually help.}',
      body: 'Nothing in the program requires a supplement, a shake or a meal plan. Medicine has its place, and that decision stays with the clinician who prescribes for you.',
      callout: 'Do not stop, start or change a medicine because of this program.',
      cards: approach,
    },
    stories: {
      id: 'stories',
      eyebrow: 'Member stories',
      title: 'It was never only about the {scale.}',
      stories: stories.map((story) => ({ ...story, image: storyImages[story.id] })),
      footnote: storiesDisclaimer,
    },
    topics: {
      eyebrow: 'Free, every week',
      title: 'Plain-English health education, every week.',
      links: [
        { label: 'YouTube', href: channels.youtube, icon: 'youtube' },
        { label: 'TikTok', href: channels.tiktok, icon: 'music' },
        { label: 'Instagram', href: channels.instagram, icon: 'instagram' },
        { label: 'All episodes', href: routes.media, icon: 'video' },
      ] satisfies Cta[],
    },
    /** The price and what the Fit Consultation includes. `pricing` is the id the buttons jump to. */
    offer: {
      id: 'pricing',
      eyebrow: 'The Fit Consultation',
      title: 'Thirty minutes, one clear answer.',
      body: 'Talk it through one-to-one with Dr. Dieter and leave knowing which metabolic drivers are most likely holding your weight in place.',
      features: [
        { icon: 'user', text: 'One-to-one with Dr. Dieter, a licensed MD' },
        { icon: 'message-square', text: 'A plain-English read of your drivers' },
        { icon: 'video', text: 'Thirty minutes, held online' },
        { icon: 'credit-card', text: 'Credited if you enroll in the Reset within 7 days' },
      ] satisfies OfferFeature[],
      cta: { label: 'Book a Fit Consultation', href: routes.book },
      price: '$149 · 30 minutes',
      image: {
        src: doctor.portrait.src,
        alt: doctor.portrait.alt,
        width: 508,
        height: 603,
      },
      aside: {
        label: 'Then, if it fits',
        title: 'Join the 12-week Reset',
        note: 'Your $149 is credited when you enroll within 7 days',
      },
      footnote: pricingFootnote,
    },
    closing: {
      title: 'Understand the cause. Then {change it.}',
      body: 'Thirty minutes with Dr. Dieter is the quickest way to see which drivers are holding your weight in place.',
      actions: [
        { label: 'Book a Consultation', href: '#pricing', variant: 'primary' },
        { label: '12-Week Reset', href: routes.enroll, variant: 'light' },
      ] satisfies Cta[],
    },
  };
}

export type Home = ReturnType<typeof createHome>;
