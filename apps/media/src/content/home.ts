import { channels, createFooter, createRoutes, doctor, legalNotice } from '@ryh/content';
import { sites, type Linker } from '@ryh/sites';
import type { Cta, LadderStep, Platform, ShellContent, Video } from '@ryh/ui/types';

/**
 * Everything the media page says. No markup here and no hardcoded origins.
 * `{like this}` is a bold orange accent.
 *
 * The episode list is a placeholder until the channel feeds in real titles. An episode only
 * becomes a link once it has a `url`.
 */
export function createShell(link: Linker): ShellContent {
  const routes = createRoutes(link);

  return {
    header: {
      tone: 'dark',
      nav: [
        { label: 'Watch', href: '#platforms' },
        { label: 'Live', href: '#episodes' },
        { label: 'Masterclass', href: '#masterclass' },
        { label: 'Coaching', href: routes.coaching },
        { label: 'Consultation', href: routes.consultation },
      ],
      signIn: { label: 'Sign in', href: routes.signIn },
      cta: { label: 'Get the Masterclass', href: '#masterclass' },
    },
    footer: createFooter(link),
  };
}

const videos: Video[] = [
  {
    id: 'why-stuck',
    title: 'Why your weight is stuck, and what to check first',
    topic: 'Blood sugar',
    duration: '12:40',
    description:
      'The first three things to check when the scale stops moving, explained in plain English.',
    author: doctor.name,
    thumb: { lines: ['WHY YOUR', 'WEIGHT IS', 'STUCK'], accentLine: 2 },
  },
  {
    id: 'hunger-signal',
    title: 'Hunger is a signal, not a character flaw',
    topic: 'Hunger',
    duration: '9:15',
    thumb: { lines: ['HUNGER IS', 'NOT', 'WILLPOWER'], accentLine: 2 },
  },
  {
    id: 'sleep-appetite',
    title: 'What short sleep does to your appetite',
    topic: 'Sleep & stress',
    duration: '8:02',
    thumb: { lines: ['SLEEP', 'AND', 'CRAVINGS'], accentLine: 2 },
  },
  {
    id: 'muscle-engine',
    title: 'Muscle: the metabolism you can build',
    topic: 'Muscle',
    duration: '10:30',
    thumb: { lines: ['BUILD', 'YOUR', 'ENGINE'], accentLine: 2 },
  },
  {
    id: 'hormones-scale',
    title: 'Menopause, thyroid and the scale',
    topic: 'Hormones',
    duration: '11:48',
    thumb: { lines: ['HORMONES', 'AND THE', 'SCALE'], accentLine: 2 },
  },
  {
    id: 'diet-myths',
    title: 'Diet advice that does not work, and why',
    topic: 'Myths',
    duration: '14:05',
    thumb: { lines: ['DIET', 'MYTHS', 'DEBUNKED'], accentLine: 2 },
  },
];

const platforms: Platform[] = [
  {
    id: 'youtube',
    name: 'YouTube',
    blurb: 'Full episodes and playlists, in order.',
    cadence: 'Follow',
    icon: 'youtube',
    tone: 'red',
    url: channels.youtube,
  },
  {
    id: 'tiktok',
    name: 'TikTok',
    blurb: 'One-idea clips you can watch in a minute.',
    cadence: 'Follow',
    icon: 'music',
    tone: 'navy',
    url: channels.tiktok,
  },
  {
    id: 'facebook',
    name: 'Facebook Live',
    blurb: 'Live questions and answers with Dr. Dieter.',
    cadence: 'Follow',
    icon: 'facebook',
    tone: 'blue',
  },
  {
    id: 'instagram',
    name: 'Instagram',
    blurb: 'Reels and stories between the long episodes.',
    cadence: 'Follow',
    icon: 'instagram',
    tone: 'pink',
    url: channels.instagram,
  },
];

export function createHome(link: Linker) {
  const routes = createRoutes(link);
  const [featured] = videos;
  if (!featured) throw new Error('The media page needs at least one episode.');

  const topics = [...new Set(videos.map((video) => video.topic))];

  const ladder: LadderStep[] = [
    { price: '$0', name: 'Watch free', note: 'Every episode, on every platform' },
    { price: '$97', name: 'Masterclass', note: 'One evening, recorded' },
    { price: '$149', name: 'Fit Consultation', note: '30 minutes with Dr. Dieter' },
    {
      price: '$1,497',
      name: '12-Week Metabolic Reset',
      note: 'or 3 × $549',
      featured: true,
      badge: 'Most popular',
    },
  ];

  return {
    meta: {
      title: 'Metabolic health in plain English',
      description: sites.media.description,
    },
    hero: {
      badge: 'Reclaim Media · Free episodes',
      title:
        "Metabolic health in plain English. From a doctor who'll tell you {what doesn't work.}",
      body: 'Short videos from Dr. Dieter on blood sugar, hunger, sleep and the habits that do and do not move your weight.',
      cta: { label: 'Watch the latest', href: '#episodes' },
      latestLabel: 'Latest episode',
      playlistTitle: 'Up next',
      videos: videos.slice(0, 5),
    },
    platforms: {
      id: 'platforms',
      eyebrow: 'Where to watch',
      title: 'Wherever you already watch.',
      body: 'The same plain-English answers, in the format that suits where you are.',
      platforms,
      note: 'General information, not medical advice.',
    },
    channel: {
      badge: 'The channel',
      title: 'Reclaim Your Health with {Dr. Dieter}',
      body: 'A physician who explains the why behind your weight, in plain English, without selling you a supplement.',
      facts: [
        { value: 'Free', label: 'To watch' },
        { value: 'Plain', label: 'English, no jargon' },
        { value: 'MD', label: doctor.credential },
      ],
      actions: [
        {
          label: 'Subscribe',
          href: channels.youtube,
          variant: 'primary',
          icon: 'youtube',
        },
        { label: 'Follow on TikTok', href: channels.tiktok, variant: 'light' },
      ] satisfies Cta[],
      note: legalNotice,
      video: featured,
      videoTag: 'Featured',
    },
    episodes: {
      id: 'episodes',
      eyebrow: 'Episodes',
      title: 'One idea at a time.',
      videos,
      filterLabel: 'Filter episodes by topic',
      filters: [
        { value: 'all', label: 'All' },
        ...topics.map((topic) => ({ value: topic, label: topic })),
      ],
    },
    masterclass: {
      id: 'masterclass',
      badge: 'The Masterclass',
      title: 'Understand why your weight is stuck, in one evening.',
      body: 'A recorded class with Dr. Dieter that walks through the six metabolic drivers and how to tell which ones are yours.',
      items: [
        'The six metabolic drivers, in plain English',
        'How to spot your two or three',
        'What to try first this week',
        'Yours to watch again',
      ],
      price: '$97',
      priceNote: 'one time',
      cta: { label: 'Get the Masterclass', href: routes.masterclass },
      fineprint: 'Education, not a diagnosis.',
      runtime: { value: '94 min', label: 'recorded class' },
      previews: videos.slice(0, 3),
    },
    ladder: {
      id: 'pricing',
      eyebrow: 'The price ladder',
      title: 'Start free. {Step up when you are ready.}',
      steps: ladder,
      actions: [
        { label: 'Why weight stuck', href: routes.enroll, variant: 'primary' },
        { label: 'Consultation', href: routes.book, variant: 'light' },
      ] satisfies Cta[],
    },
  };
}

export type Home = ReturnType<typeof createHome>;
