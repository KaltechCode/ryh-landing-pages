/**
 * The shapes components accept and content files produce.
 * Strings that read `*like this*` or `{like this}` are rich text. See lib/rich.ts.
 */

export type IconName =
  | 'arrow-left'
  | 'arrow-right'
  | 'bell'
  | 'calendar'
  | 'calendar-check'
  | 'check'
  | 'chevron-down'
  | 'chevron-left'
  | 'chevron-right'
  | 'clipboard'
  | 'clock'
  | 'copy'
  | 'credit-card'
  | 'facebook'
  | 'file-text'
  | 'home'
  | 'instagram'
  | 'lock'
  | 'mail'
  | 'map-pin'
  | 'menu'
  | 'message-square'
  | 'music'
  | 'phone'
  | 'pause'
  | 'play'
  | 'shield-check'
  | 'star'
  | 'target'
  | 'tiktok'
  | 'user'
  | 'users'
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

export interface HistoryEntry {
  /** The label above the title, for example `2019` or `June 2025`. */
  period: string;
  title: string;
  body: string;
  tags?: string[];
}

/** One way to reach the team. `href` makes the value a mailto or tel link. */
export interface ContactDetail {
  icon: IconName;
  label: string;
  value: string;
  href?: string;
  desc?: string;
  hrefLabel?: string;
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

/** One slide of the member story carousel. The picture is a before and after with its own words. */
export interface StorySlide {
  id: string;
  name: string;
  /** What the picture says, in a few short chips under it. */
  tags: string[];
  /** Describes the picture for screen readers, including the words printed on it. */
  image: { src: string; alt: string; width: number; height: number };
}

export interface CourseModule {
  number: string;
  title: string;
  summary: string;
  detail: string;
}

/** One step of the program. It holds the modules numbered from `from` to `to`. */
export interface CoursePhase {
  name: string;
  weeks: string;
  tone: 'navy' | 'orange' | 'green';
  from: number;
  to: number;
}

/** One line in the list of what a service includes. */
export interface OfferFeature {
  icon: IconName;
  text: string;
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
