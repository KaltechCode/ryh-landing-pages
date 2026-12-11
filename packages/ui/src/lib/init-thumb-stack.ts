/** How long each card stays in a stack slot, in milliseconds. */
export const STACK_INTERVAL = 3200;

/** How long the front-card flip-in lasts. Kept in sync with the CSS animation. */
export const FLIP_DURATION = 800;

/**
 * The next rotation of the stack. `offset` is how many steps the cards have already moved.
 * After this many more, card `i` sits at position `(i + offset) % count` (0 at the back).
 */
export function nextStackOffset(offset: number, count: number): number {
  if (count <= 0) return 0;
  return (offset + 1) % count;
}

/**
 * Maps a slot index to a named depth. 0 is the back of the pile; the last slot is the front.
 */
export function stackDepth(pos: number, count: number): 'back' | 'mid' | 'front' {
  if (count <= 1 || pos >= count - 1) return 'front';
  if (pos <= 0) return 'back';
  return 'mid';
}

/**
 * Cycles the stacked video thumbs so the back card steps forward into the middle, then the
 * front. Depth is written to `data-depth` (`back` | `mid` | `front`). The card that becomes
 * front also gets `data-flip="in"` for a 3D flip. Hovering the stack pauses the cycle. With
 * reduced motion, or with fewer than two cards, nothing moves.
 *
 * Root needs `[data-thumb-stack]` and each card `[data-thumb-card]`.
 */
export function initThumbStack(root: HTMLElement): void {
  const cards = [...root.querySelectorAll<HTMLElement>('[data-thumb-card]')];
  if (cards.length < 2) return;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  let offset = 0;
  let timer: number | undefined;
  let flipTimer: number | undefined;

  function paint(flipIncoming: boolean): void {
    const count = cards.length;
    window.clearTimeout(flipTimer);

    cards.forEach((card, index) => {
      const pos = (index + offset) % count;
      const depth = stackDepth(pos, count);
      const wasFront = card.dataset.depth === 'front';
      card.dataset.depth = depth;
      card.style.zIndex = String(pos + 1);

      if (flipIncoming && depth === 'front' && !wasFront) {
        card.dataset.flip = 'in';
        flipTimer = window.setTimeout(() => {
          delete card.dataset.flip;
        }, FLIP_DURATION);
      } else if (depth !== 'front') {
        delete card.dataset.flip;
      }
    });
  }

  function stop(): void {
    window.clearInterval(timer);
    timer = undefined;
  }

  function start(): void {
    stop();
    timer = window.setInterval(() => {
      offset = nextStackOffset(offset, cards.length);
      paint(true);
    }, STACK_INTERVAL);
  }

  paint(false);
  start();

  root.addEventListener('pointerenter', stop);
  root.addEventListener('pointerleave', start);
}
