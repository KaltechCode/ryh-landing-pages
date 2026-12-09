/**
 * Scroll reveal. A block fades and rises into place the first time it is mostly on screen,
 * and blocks that arrive together are staggered. The styles live in `global.css` and only
 * hide anything while `<html data-motion="on">` is set.
 */

/** What gets revealed: marked elements, a section's direct children, and a direct list's items. */
export const REVEAL_SELECTOR =
  '[data-reveal], .reveal-children > :not(.no-reveal, ul, ol), .reveal-children > :is(ul, ol) > li';

/** Share of a block that must be on screen before it is revealed. */
const THRESHOLD = 0.15;

/** A block this many screens tall can never be 15% visible, so it is revealed on entry instead. */
const TALL_IN_SCREENS = 5;

const STAGGER_MS = 90;
const MAX_STEPS = 4;

/** Delay for the nth block in a batch that arrives together: 0, 90, 180, 270, then 360. */
export function revealDelay(index: number): string {
  return `${STAGGER_MS * Math.min(Math.max(index, 0), MAX_STEPS)}ms`;
}

export function initReveal(root: ParentNode = document): void {
  const html = document.documentElement;
  if (html.dataset.motion !== 'on') return;

  const show = (observer: IntersectionObserver) => (entries: IntersectionObserverEntry[]) => {
    let step = 0;
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      const element = entry.target as HTMLElement;
      element.style.setProperty('--reveal-delay', revealDelay(step));
      element.setAttribute('data-shown', '');
      observer.unobserve(element);
      step += 1;
    }
  };

  const normal: IntersectionObserver = new IntersectionObserver(
    (entries) => {
      show(normal)(entries);
    },
    { threshold: THRESHOLD },
  );
  const tall: IntersectionObserver = new IntersectionObserver(
    (entries) => {
      show(tall)(entries);
    },
    { threshold: 0 },
  );

  root.querySelectorAll<HTMLElement>(REVEAL_SELECTOR).forEach((element) => {
    if (element.hasAttribute('data-shown')) return;
    const isTall = element.offsetHeight > window.innerHeight * TALL_IN_SCREENS;
    (isTall ? tall : normal).observe(element);
  });

  // Tells the page's fallback timer that the reveal is running.
  html.dataset.motionReady = '';
}
