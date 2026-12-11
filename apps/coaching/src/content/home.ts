import {
  createFooter,
  createRoutes,
  doctor,
  pricingFootnote,
  storiesDisclaimer,
} from '@ryh/content';
import { sites, type Linker } from '@ryh/sites';
import type {
  Cta,
  CourseModule,
  CoursePhase,
  OfferFeature,
  ShellContent,
  Step,
  StorySlide,
  WheelNode,
} from '@ryh/ui/types';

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
        { label: 'Home', href: '/' },
        { label: 'Contact', href: routes.contact },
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

/**
 * The member stories carousel. Each picture is a finished before and after with its own words, so
 * the chips and the alt text repeat only what the picture already says. Sizes are the real file
 * sizes, which lets the browser reserve the space before the picture loads.
 */
const memberStories: StorySlide[] = [
  {
    id: 'belinda',
    name: 'Belinda',
    tags: ['Before and after'],
    image: {
      src: '/images/Belinda.jpeg',
      alt: 'Belinda before, left, and after, right: the same woman, now smiling.',
      width: 1198,
      height: 955,
    },
  },
  {
    id: 'kim',
    name: 'Kim',
    tags: ['Down 18+ lb', 'Blood pressure down', 'IBS gone'],
    image: {
      src: '/images/Kim-Hashimotos.jpeg',
      alt: 'Kim before and after. After: blood pressure down, triglycerides normal, IBS and inflammation gone, blood sugar stable, more energy and focus, down 18 or more pounds.',
      width: 1402,
      height: 1122,
    },
  },
  {
    id: 'sheradon',
    name: 'Sheradon',
    tags: ['Off 3 antidepressants', 'IBS gone'],
    image: {
      src: '/images/Sheradon.jpeg',
      alt: 'Sheradon before and after. Years of depression, anxiety and IBS. After two years she is off three antidepressants, with no more IBS, chronic fatigue or inflammation, and regulated hormones.',
      width: 1882,
      height: 1576,
    },
  },
  {
    id: 'jim',
    name: 'Jim',
    tags: ['A1c 12.2% → 4.8%', 'No more meds'],
    image: {
      src: '/images/Jim.JPG',
      alt: 'Jim before and after. A1c was 12.2 percent, now 4.8 percent. No more high blood pressure, IBS, acid reflux, migraines or insomnia, down 2 pant sizes and 2 shirt sizes.',
      width: 2048,
      height: 2048,
    },
  },
  {
    id: 'keith',
    name: 'Keith',
    tags: ['Down 100 lb', 'Reversed type 2'],
    image: {
      src: '/images/Keith.png',
      alt: 'Keith before and after, next to a bin of the medicines he stopped. Down 100 pounds, reversed type 2 diabetes, off 15 medicines and 108 units of insulin a day.',
      width: 1536,
      height: 1024,
    },
  },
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
      body: 'Meet your cohort, learn the weekly rhythm and note which of the six drivers most likely hold your weight in place. You will see why insulin and food shape hunger, then try a first experiment that week.',
      link: { label: 'Week 0-4', href: routes.masterclass },
    },
    {
      number: '02',
      title: 'Talk it through',
      body: 'You will see how meal timing, sleep and stress change blood sugar, hunger and energy, and name the habits that undo your progress. Then you will build meals that fit your life, your culture and your drivers, with small changes you can keep.',
      link: { label: 'Week 4 - 8', href: routes.book },
    },
    {
      number: '03',
      title: 'Change it',
      body: 'You bring the weekly experiments into a routine you can keep, and learn what to adjust when progress stalls. Then you turn what you have learned into a 90-day Roadmap, review it with Dr. Dieter and the group, and leave with clear next steps.',
      link: { label: 'Week 9 - 12', href: '#pricing' },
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
          label: 'Join Coaching',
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
    doctorHistory: {
      id: 'story',
      eyebrow: 'My story',
      title: "I understand because *I've been there.*",
      note: 'My struggle with stubborn weight and metabolic health is personal. And the frustrating part? I was a physician.',
      image: {
        src: '/images/doctor-history.png',
        alt: `${doctor.shortName} in 2019, in April 2025 and in June 2025.`,
        width: 1200,
        height: 800,
      },
      caption: {
        left: `${doctor.shortName}, 2019 to 2025`,
        right: 'Personal photos · individual results vary',
      },
      quote: {
        text: "The biggest transformation wasn't what happened on the scale. It was what happened in my *understanding.*",
        body: 'I realized that I had spent years fighting my body without fully understanding why it was fighting back. That experience changed the direction of my work as a physician.',
      },
      entries: [
        {
          period: '2019',
          title: 'The heaviest I had ever been.',
          body: '220 pounds. Early prediabetes, a protruding belly, and a sweet tooth and cravings almost every day. I knew medicine, but I was still struggling with my own health.',
          tags: ['220 lb', 'Early prediabetes'],
        },
        {
          period: 'The extreme months',
          title: 'I went to extremes. It looked like success.',
          body: "Extreme dieting and intense exercise for about six months. I lost 50 pounds, but I couldn't sustain the way I had gotten there.",
          tags: ['−50 lb', 'Not sustainable'],
        },
        {
          period: 'April 2025',
          title: 'I was lighter, but I was still stuck.',
          body: 'The cravings were still there. Poor sleep, low energy, digestive trouble. I started accepting it as my new normal: maybe this is just where my weight is going to stay.',
        },
        {
          period: 'June 2025',
          title: 'I stopped trying harder, and started understanding.',
          body: 'In two months, another 14 pounds and, for the first time, my ideal body-weight range. My prediabetes reversed. Cravings improved, sleep and energy came back.',
          tags: ['−14 lb more', 'Prediabetes reversed'],
        },
      ],
    },
    coachingDashboard: {
      id: 'coaching',
      title: 'Coached by a physician, live',
      body: 'Weekly group coaching with a licensed MD and a small cohort of 12, plus a private community between sessions.',
      points: ['Live weekly sessions', '12 places per cohort', 'Private member community'],
      cta: { label: 'Meet your care team', href: '#doctor' },
      doctor: {
        name: doctor.shortName,
        role: 'Lead Physician',
        portrait: doctor.portrait.src,
      },
      previewLabel:
        'A preview of the member dashboard: your next consultation with a countdown, one task to finish before it, and your assessment, receipt and visit details.',
    },
    curriculum: {
      id: 'curriculum',
      eyebrow: 'The curriculum',
      title: 'Twelve modules. One experiment a week.',
      body: 'Each week pairs a short lesson with one small experiment you run in your own life, then bring back to the group.',
      phases: [
        { name: 'Understand', weeks: 'Weeks 0–4', tone: 'navy', from: 0, to: 4 },
        { name: 'Reset', weeks: 'Weeks 5–8', tone: 'navy', from: 5, to: 8 },
        { name: 'Sustain', weeks: 'Weeks 9–12', tone: 'navy', from: 9, to: 12 },
      ] satisfies CoursePhase[],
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
      stories: memberStories,
    },
    /** The price and what the Reset includes. `pricing` is the id the page's buttons jump to. */
    offer: {
      id: 'pricing',
      eyebrow: 'The 12-week Metabolic Reset',
      title: 'A coaching, not a diet.',
      body: 'Twelve weeks with Dr. Dieter and a small group working on the same thing. You learn why your body does what it does, then change it one habit at a time.',
      features: [
        { icon: 'users', text: 'Live group coaching with Dr. Dieter every week' },
        { icon: 'calendar-check', text: 'Cohorts capped at 12, so coaching stays useful' },
        { icon: 'file-text', text: 'The Complete Metabolic Course included: 55 lessons' },
        { icon: 'copy', text: 'A weekly experiment, reflection prompts and check-ins' },
        { icon: 'target', text: 'Full-color Participant Workbook and a 90-day Reclaim Roadmap' },
      ] satisfies OfferFeature[],
      cta: { label: 'Explore the coaching', href: '#curriculum' },
      price: '$1,497 or 3 × $549',
      image: {
        src: '/images/coaching-group.png',
        alt: 'Three women sitting outdoors, laughing together.',
        width: 315,
        height: 285,
      },
      aside: {
        label: 'Next cohort',
        title: 'Starts Mon, 11 January',
        note: 'Weekly live coaching · 12 places per cohort',
      },
      footnote: pricingFootnote,
    },
    closing: {
      title: 'You do not need another diet. You need to understand *why your weight is stuck.*',
      body: 'Start with what your body is telling you, then change it with a doctor and a small group.',
      actions: { label: 'Join the 12-Week Reset', href: '#pricing' },
    },
  };
}

export type Home = ReturnType<typeof createHome>;
