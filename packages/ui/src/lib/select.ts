/** Next index in a loop. Used by the carousel and playlist controls. */
export function wrapIndex(current: number, delta: number, length: number): number {
  if (length <= 0) return 0;
  return (((current + delta) % length) + length) % length;
}

/** A filter chip with the value "all" matches everything. */
export function matchesFilter(topic: string, filter: string): boolean {
  return filter === 'all' || topic === filter;
}

/**
 * One panel visible at a time, chosen by triggers or previous/next buttons.
 * Markup contract:
 *   [data-select-root]  wraps everything
 *   [data-select-panel] one per item, hidden except the active one
 *   [data-select-trigger] one per item, gets aria-current="true" when active
 *   [data-select-prev] / [data-select-next] optional
 */
export function initSelector(root: HTMLElement): void {
  const panels = Array.from(root.querySelectorAll<HTMLElement>('[data-select-panel]'));
  const triggers = Array.from(root.querySelectorAll<HTMLElement>('[data-select-trigger]'));
  if (panels.length === 0 || root.dataset.selectReady === 'true') return;
  root.dataset.selectReady = 'true';

  let active = Math.max(
    0,
    triggers.findIndex((trigger) => trigger.getAttribute('aria-current') === 'true'),
  );

  const show = (index: number): void => {
    active = wrapIndex(index, 0, panels.length);
    panels.forEach((panel, i) => {
      panel.hidden = i !== active;
    });
    triggers.forEach((trigger, i) => {
      if (i === active) trigger.setAttribute('aria-current', 'true');
      else trigger.removeAttribute('aria-current');
    });
  };

  triggers.forEach((trigger, i) => {
    trigger.addEventListener('click', () => {
      show(i);
    });
  });
  root.querySelector('[data-select-prev]')?.addEventListener('click', () => {
    show(wrapIndex(active, -1, panels.length));
  });
  root.querySelector('[data-select-next]')?.addEventListener('click', () => {
    show(wrapIndex(active, 1, panels.length));
  });

  show(active);
}
