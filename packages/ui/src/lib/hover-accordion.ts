/** How long the pointer rests on an item before it opens, so a pass across the list does not. */
export const HOVER_DELAY_MS = 80;

/**
 * Lets a group of `<details name="…">` open on hover as well as on click.
 *
 * - A mouse resting on an item opens it. The shared `name` closes the others.
 * - Only real pointer movement counts. When an item opens, the list moves under a still
 *   pointer, and that must not open the next item.
 * - Touch and keyboard use the native click. One item always stays open, so a click on the open
 *   item does nothing instead of closing it.
 *
 * Markup contract: `root` holds the `<details>` elements, each with a `<summary>`.
 */
export function initHoverAccordion(root: HTMLElement): void {
  if (root.dataset.hoverReady === 'true') return;
  root.dataset.hoverReady = 'true';

  let timer: number | undefined;
  let lastX = Number.NaN;
  let lastY = Number.NaN;

  const cancel = (): void => {
    window.clearTimeout(timer);
    timer = undefined;
  };

  root.addEventListener('pointermove', (event) => {
    if (event.pointerType !== 'mouse') return;
    const moved = event.clientX !== lastX || event.clientY !== lastY;
    lastX = event.clientX;
    lastY = event.clientY;
    if (!moved) return;

    const item = (event.target as Element).closest('details');
    cancel();
    if (!item || item.open || !root.contains(item)) return;
    timer = window.setTimeout(() => {
      item.open = true;
    }, HOVER_DELAY_MS);
  });

  root.addEventListener('pointerleave', cancel);

  root.addEventListener('click', (event) => {
    const summary = (event.target as Element).closest('summary');
    if (summary?.parentElement instanceof HTMLDetailsElement && summary.parentElement.open) {
      event.preventDefault();
    }
  });
}
