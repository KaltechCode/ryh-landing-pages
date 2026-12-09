/**
 * The shapes components accept and content files produce.
 * Strings that read `*like this*` or `{like this}` are rich text. See lib/rich.ts.
 */

export type IconName =
  | 'arrow-right'
  | 'check'
  | 'chevron-down'
  | 'chevron-left'
  | 'chevron-right'
  | 'clock'
  | 'facebook'
  | 'instagram'
  | 'lock'
  | 'menu'
  | 'music'
  | 'play'
  | 'shield-check'
  | 'star'
  | 'tiktok'
  | 'video'
  | 'x'
  | 'youtube';

export interface Link {
  label: string;
  href: string;
}

export type ButtonVariant = 'primary' | 'secondary' | 'light' | 'dark';

export interface Cta extends Link {
  variant?: ButtonVariant;
  icon?: IconName;
}

export type Tone = 'light' | 'dark';

export interface ShellContent {
  announcement?: Link & { text: string };
  header: {
    tone: Tone;
    nav: Link[];
    signIn: Link;
    cta: Link;
  };
  footer: FooterContent;
}

export interface FooterContent {
  blurb: string;
  socials: (Link & { icon: IconName })[];
  columns: { title: string; links: Link[] }[];
  legal: string;
}

export interface TimelinePoint {
  year: string;
  title: string;
  body: string;
  accent?: boolean;
}

export interface Stat {
  value: string;
  label: string;
  accent?: boolean;
}

export interface WheelNode {
  label: string;
  active?: boolean;
}

export interface Step {
  number: string;
  title: string;
  body: string;
  link: Link;
  highlight?: boolean;
  badge?: string;
}

export interface Story {
  id: string;
  quote: string;
  name: string;
  place?: string;
  role: string;
  tags: string[];
  summary: string;
  image?: { src: string; alt: string };
}

export interface CourseModule {
  number: string;
  title: string;
  summary: string;
  detail: string;
}

export interface PricingTier {
  id: string;
  name: string;
  price: string;
  priceNote: string;
  blurb: string;
  features: string[];
  cta: Cta;
  featured?: boolean;
  badge?: string;
  installment?: string;
}

export interface Pillar {
  number: string;
  title: string;
  body: string;
  tag: string;
}

export interface ComparisonRow {
  topic: string;
  typical: string;
  reclaim: string;
}

export interface ApproachCard {
  tag: string;
  title: string;
  body: string;
}

export interface Video {
  id: string;
  title: string;
  topic: string;
  duration: string;
  /** A sentence or two shown under the title on the featured card. */
  description?: string;
  author?: string;
  /** Headline printed on the generated thumbnail. */
  thumb: { lines: string[]; accentLine: number };
  /** Set when the episode is live on a platform. Without it the card is not a link. */
  url?: string;
}

export interface Platform {
  id: string;
  name: string;
  blurb: string;
  cadence: string;
  icon: IconName;
  tone: 'red' | 'navy' | 'blue' | 'pink';
  url?: string;
}

export interface LadderStep {
  price: string;
  name: string;
  note: string;
  featured?: boolean;
  badge?: string;
}
