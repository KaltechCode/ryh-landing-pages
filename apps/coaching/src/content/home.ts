import {
  createFooter,
  createPricingTiers,
  createRoutes,
  doctor,
  pricingFootnote,
  stories,
  storiesDisclaimer,
} from '@ryh/content';
import { sites, type Linker } from '@ryh/sites';
import type { Cta, CourseModule, ShellContent, Step, WheelNode } from '@ryh/ui/types';

/**
 * Everything the 12-week coaching page says. No markup here and no hardcoded origins.
 * `*like this*` is a serif accent and `{like this}` is a bold orange accent.
 */
export function createShell(link: Linker): ShellContent {
  const routes = createRoutes(link);

  return {
    announcement: {
      text: 'Next cohort starts Mon, 11 January · 8 of 12 places taken.',
      label: 'Reserve your place',
      href: routes.enroll,
    },
    header: {
      tone: 'light',
      nav: [
        { label: 'How it works', href: '#how' },
        { label: 'Curriculum', href: '#curriculum' },
        { label: 'Dr. Dieter', href: '#doctor' },
        { label: 'Stories', href: '#stories' },
        { label: 'Pricing', href: '#pricing' },
        { label: 'Media', href: routes.media },
      ],
      signIn: { label: 'Sign in', href: routes.signIn },
      cta: { label: 'Join the Reset', href: '#pricing' },
    },
    footer: createFooter(link),
  };
}

const wheelNodes: WheelNode[] = [
  { label: 'Eating' },
  { label: 'Cravings' },
  { label: 'Movement' },
  { label: 'Muscle', active: true },
  { label: 'Sleep', active: true },
  { label: 'Stress', active: true },
  { label: 'Gut health' },
  { label: 'Alcohol' },
  { label: 'Medications' },
  { label: 'Life stage' },
];

const modules: CourseModule[] = [
  {
    number: '00',
    title: 'Onboarding',
    summary: 'Week 0 · Set up and set a baseline',
    detail:
      'Meet your cohort, learn how the weekly rhythm works and note where you are starting from.',
  },
  {
    number: '01',
    title: 'The Metabolic Wheel',
    summary: 'Week 1 · Find your drivers',
    detail:
      'The six drivers that hold weight in place, and which two or three are most likely to be yours.',
  },
  {
    number: '02',
    title: 'The Metabolic Bank',
    summary: 'Week 2 · How your body stores and spends energy',
    detail: 'Why insulin and stored energy decide how easy it is to let go of weight.',
  },
  {
    number: '03',
    title: 'The Metabolic Engine',
    summary: 'Week 3 · Muscle, movement and burn',
    detail: 'How muscle and movement change the energy you use all day, especially after 40.',
  },
  {
    number: '04',
    title: 'Your gut garden',
    summary: 'Week 4 · Food, fibre and fullness',
    detail: 'How what you eat shapes hunger signals, and a first experiment to try this week.',
  },
  {
    number: '05',
    title: 'Meal timing',
    summary: 'Week 5 · When you eat',
    detail: 'How the gaps between meals change blood sugar, hunger and energy.',
  },
  {
    number: '06',
    title: 'Roadblocks',
    summary: 'Week 6 · What gets in the way',
    detail: 'Name the habits and moments that undo your progress, and plan around them.',
  },
  {
    number: '07',
    title: 'Building better food',
    summary: 'Week 7 · Plates that work',
    detail: 'Build meals that fit your life, your culture and your drivers.',
  },
  {
    number: '08',
    title: 'Sleep & stress',
    summary: 'Week 8 · The quiet drivers',
    detail: 'How short sleep and high stress raise appetite, and small changes that help.',
  },
  {
    number: '09',
    title: 'Putting EASING together',
    summary: 'Week 9 · The habits as one system',
    detail: 'Bring the weekly experiments together into a routine you can keep.',
  },
  {
    number: '10',
    title: 'Breaking through stalls',
    summary: 'Week 10 · When progress pauses',
    detail: 'Why progress stalls and what to adjust before you change everything.',
  },
  {
    number: '11',
    title: 'Your Reclaim Roadmap',
    summary: 'Week 11 · Draft the next 90 days',
    detail: 'Turn what you have learned into a written plan for the next 90 days.',
  },
  {
    number: '12',
    title: 'Roadmap review',
    summary: 'Week 12 · Leave with a plan',
    detail: 'Review your Roadmap with Dr. Dieter and the group, and agree your next steps.',
  },
];

export function createHome(link: Linker) {
  const routes = createRoutes(link);

  const steps: Step[] = [
    {
      number: '01',
      title: 'Understand it',
      body: 'Start with the Masterclass: one evening that explains the six drivers behind a stuck scale.',
      link: { label: 'Get the Masterclass', href: routes.masterclass },
    },
    {
      number: '02',
      title: 'Talk it through',
      body: 'Book a 30-minute Fit Consultation with Dr. Dieter to see which drivers are yours.',
      link: { label: 'Book a Fit Consultation', href: routes.book },
    },
    {
      number: '03',
      title: 'Change it',
      body: 'Join the 12-week Reset. Weekly live coaching, one experiment at a time, in a group of 12.',
      link: { label: 'See the Reset', href: '#pricing' },
      highlight: true,
      badge: 'The program',
    },
  ];

  return {
    meta: {
      title: 'Your weight is stuck for a reason',
      description: sites.coaching.description,
    },
    hero: {
      badge: 'Physician-led · 12-week metabolic reset',
      title: 'Your weight is not a willpower problem. Here is *why it is stuck.*',
      body: 'Reclaim finds what is really holding your weight in place, from blood sugar to sleep and stress, then helps you change it with a doctor, a small group and lessons that fit real life.',
      actions: [
        {
          label: 'Join Consultation',
          href: '#pricing',
          variant: 'primary',
          icon: 'arrow-right',
        },
        { label: 'Curriculum', href: '#curriculum', variant: 'secondary' },
      ] satisfies Cta[],
      checks: ['Dual board-certified MD', 'Groups capped at 12', 'Education, not diagnosis'],
      wheel: {
        centerValue: '10',
        centerLabel: 'metabolic drivers',
        nodes: wheelNodes,
        caption: 'Most plans pull one spoke. The Reset looks at all ten.',
      },
    },
    quote: {
      quote: 'It is not your willpower. It is your *metabolism.*',
      attribution: `${doctor.shortName}, ${doctor.credential.toLowerCase()} physician`,
      topicsLabel: 'What the program covers',
      topics: [
        'Blood sugar & insulin',
        'Belly & visceral fat',
        'Hunger & cravings',
        'Sleep & stress',
        'Muscle & movement',
        'Life stage & hormones',
      ],
      note: 'Most people have two or three drivers at once. That is why one-size diets stop working.',
    },
    steps: {
      id: 'how',
      eyebrow: 'How it works',
      title: 'Three steps, in that order.',
      note: 'Start small and stop at any step. Most people begin at one and move up.',
      steps,
    },
    doctor: {
      id: 'doctor',
      eyebrow: 'Meet your physician',
      title: 'Sixteen years watching people manage consequences. Now he *treats the cause.*',
      body: 'Dr. Dieter leads every Reclaim program. He teaches the weekly coaching classes, reviews every report and signs off every personal plan, so the advice you get is his, not a script.',
      portrait: doctor.portrait,
      tag: { value: '16+', label: 'years in practice' },
      caption: { name: doctor.name, role: doctor.credential },
      timeline: [
        {
          year: '2019',
          title: 'From ~220 lbs',
          body: 'Early prediabetes, belly fat, daily cravings.',
        },
        {
          year: '2020',
          title: 'Lost 50 lbs',
          body: "Extreme dieting. It didn't last.",
        },
        {
          year: '2025',
          title: 'Fixed',
          body: '14 lb more in two months. Prediabetes reversed.',
          accent: true,
        },
      ],
      cta: { label: 'Watch his story', href: '#stories' },
      note: 'Personal experience, not a promise of results.',
    },
    curriculum: {
      id: 'curriculum',
      eyebrow: 'The curriculum',
      title: 'Thirteen modules. One experiment a week.',
      body: 'Each week pairs a short lesson with one small experiment you run in your own life, then bring back to the group.',
      phases: [
        { label: 'Weeks 0–4 · Understand', tone: 'navy' as const },
        { label: 'Weeks 5–8 · Reset', tone: 'orange' as const },
        { label: 'Weeks 9–12 · Sustain', tone: 'green' as const },
      ],
      included: {
        title: 'What is included',
        items: [
          'Live group coaching with Dr. Dieter every week',
          'The Complete Metabolic Course: 55 lessons',
          'A weekly experiment, reflection prompts and check-ins',
          'Full-color Participant Workbook',
          '90-day Reclaim Roadmap',
        ],
      },
      modules,
      footnote:
        'Education and coaching. It works alongside your own doctor, never instead of them.',
    },
    stories: {
      id: 'stories',
      eyebrow: 'Member stories',
      title: 'Weight was only the start.',
      note: storiesDisclaimer,
      stories,
    },
    pricing: {
      id: 'pricing',
      eyebrow: 'Pricing',
      title: 'Start small, or start the Reset.',
      tiers: createPricingTiers(link),
      footnote: pricingFootnote,
    },
    closing: {
      title: 'You do not need another diet. You need to understand *why your weight is stuck.*',
      body: 'Start with what your body is telling you, then change it with a doctor and a small group.',
      actions: [
        { label: 'Join the 12-Week Reset', href: '#pricing', variant: 'primary' },
        { label: 'Book a Fit Consultation', href: routes.book, variant: 'light' },
      ] satisfies Cta[],
    },
  };
}

export type Home = ReturnType<typeof createHome>;
