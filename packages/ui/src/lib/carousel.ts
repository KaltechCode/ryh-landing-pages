/** How long each position stays before the carousel moves on, in milliseconds. */
export const CAROUSEL_INTERVAL = 4500;

/** The least a swipe must travel, in pixels, to count as one. */
const SWIPE_DISTANCE = 50;

/**
 * Where the track sits after a step. The track holds the slides twice, so position `count` looks
 * the same as position 0. Stepping forward past the last slide lands on that twin, and the caller
 * then jumps back to 0 with no animation. Stepping back from 0 does the reverse.
 */
export function stepPosition(
  position: number,
  direction: 1 | -1,
  count: number,
): { from: number; to: number } {
  if (direction === 1) {
    const from = position >= count ? position - count : position;
    return { from, to: from + 1 };
  }
  const from = position === 0 ? count : position;
  return { from, to: from - 1 };
}

/** Which slide sits in the middle of the view, or `null` unless three are showing. */
export function centerSlide(position: number, visible: number): number | null {
  return visible === 3 ? position + 1 : null;
}

/** Which way a horizontal drag moves the carousel, or 0 if it was too short. */
export function swipeDirection(distance: number): 1 | -1 | 0 {
  if (distance <= -SWIPE_DISTANCE) return 1;
  if (distance >= SWIPE_DISTANCE) return -1;
  return 0;
}

/**
 * Makes a carousel from the markup around it. Needs `[data-carousel-track]` holding every slide
 * twice, `data-count` on the root (how many real slides), and optional `[data-carousel-prev]`,
 * `[data-carousel-next]` and `[data-carousel-toggle]` buttons. The track reads `--visible` (1, 2
 * or 3, set by breakpoint in CSS) and moves with `--i`.
 *
 * It plays by itself, and stops while the pointer or focus is inside, while the tab is hidden or
 * the carousel is off screen, and for good once someone presses pause. With reduced motion it
 * starts paused.
 */
export function initCarousel(root: HTMLElement): void {
  const track = root.querySelector<HTMLElement>('[data-carousel-track]');
  const count = Number(root.dataset.count);
  if (!track || !Number.isInteger(count) || count < 3) return;
  const el: HTMLElement = track;
  const slides = [...el.children] as HTMLElement[];

  const toggle = root.querySelector<HTMLButtonElement>('[data-carousel-toggle]');
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  let position = 0;
  let timer: number | undefined;
  let userPaused = reduced;
  let hovering = false;
  let onScreen = true;

  const visible = (): number => Number(getComputedStyle(el).getPropertyValue('--visible')) || 1;

  /** Moves to `position`. Without `animate` the track jumps there at once. */
  function place(animate: boolean): void {
    el.style.transition = animate ? '' : 'none';
    el.style.setProperty('--i', String(position));
    if (!animate) void el.offsetWidth;
    const center = centerSlide(position, visible());
    slides.forEach((slide, index) => {
      slide.dataset.center = String(index === center);
    });
  }

  function step(direction: 1 | -1): void {
    const { from, to } = stepPosition(position, direction, count);
    if (from !== position) {
      position = from;
      place(false);
    }
    position = to;
    place(true);
  }

  function updateToggle(): void {
    if (!toggle) return;
    toggle.setAttribute('aria-pressed', String(userPaused));
    toggle.setAttribute('aria-label', userPaused ? 'Play the slideshow' : 'Pause the slideshow');
    toggle.querySelector('[data-icon-pause]')?.toggleAttribute('hidden', userPaused);
    toggle.querySelector('[data-icon-play]')?.toggleAttribute('hidden', !userPaused);
    // While it plays on its own, a screen reader should not announce every move.
    el.setAttribute('aria-live', userPaused ? 'polite' : 'off');
  }

  function sync(): void {
    window.clearInterval(timer);
    timer = undefined;
    const running = !userPaused && !hovering && onScreen && !document.hidden;
    if (running) timer = window.setInterval(() => step(1), CAROUSEL_INTERVAL);
  }

  el.addEventListener('transitionend', (event) => {
    if (event.propertyName !== 'transform' || position < count) return;
    position -= count;
    place(false);
  });

  root.querySelector('[data-carousel-prev]')?.addEventListener('click', () => step(-1));
  root.querySelector('[data-carousel-next]')?.addEventListener('click', () => step(1));
  toggle?.addEventListener('click', () => {
    userPaused = !userPaused;
    updateToggle();
    sync();
  });

  root.addEventListener('pointerenter', () => {
    hovering = true;
    sync();
  });
  root.addEventListener('pointerleave', () => {
    hovering = false;
    sync();
  });
  root.addEventListener('focusin', () => {
    hovering = true;
    sync();
  });
  root.addEventListener('focusout', () => {
    hovering = false;
    sync();
  });
  document.addEventListener('visibilitychange', sync);

  new IntersectionObserver(([entry]) => {
    onScreen = entry?.isIntersecting ?? true;
    sync();
  }).observe(root);

  // Swipe on touch screens. Vertical drags still scroll the page (`touch-action: pan-y`).
  let startX: number | null = null;
  el.addEventListener('pointerdown', (event) => {
    if (event.pointerType === 'mouse') return;
    startX = event.clientX;
  });
  el.addEventListener('pointerup', (event) => {
    if (startX === null) return;
    const direction = swipeDirection(event.clientX - startX);
    startX = null;
    if (direction !== 0) step(direction);
  });
  el.addEventListener('pointercancel', () => {
    startX = null;
  });

  // The count in view changes with the screen, and so does which slide is the middle one.
  window.addEventListener('resize', () => place(false));

  place(false);
  updateToggle();
  sync();
}
