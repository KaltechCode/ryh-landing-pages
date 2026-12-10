/** How long each driver stays active, in milliseconds. */
export const DRIVER_INTERVAL = 2200;

/** How long the middle number and name take to fade out, and then to fade back in. */
export const FADE_DURATION = 400;

/**
 * The driver that comes after `current`, wrapping from the last back to the first. `null` means
 * none is active yet, so the first one is next.
 */
export function nextDriver(current: number | null, count: number): number {
  if (count <= 0) return 0;
  return current === null ? 0 : (current + 1) % count;
}

/**
 * Walks the metabolic wheel through its drivers one at a time. The active driver gets the
 * orange spoke, dot and label, the middle number counts its position (1 to 10) and the middle
 * text shows its name. Both fade out and in when they change. Hovering a driver stops the walk and shows that driver instead.
 *
 * Every driver needs `data-wheel-node`, `data-wheel-spoke` and `data-wheel-dot` elements with the
 * same `data-i`. Active ones carry `data-active="true"`. With reduced motion the markup stays as
 * the page sent it.
 */
export function initWheel(root: HTMLElement): void {
  const parts = (name: string) => [
    ...root.querySelectorAll<HTMLElement | SVGElement>(`[data-wheel-${name}]`),
  ];
  const nodes = parts('node');
  const spokes = parts('spoke');
  const dots = parts('dot');
  const value = root.querySelector<HTMLElement>('[data-wheel-value]');
  const label = root.querySelector<HTMLElement>('[data-wheel-label]');
  if (nodes.length === 0 || !value || !label) return;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  const readouts = [value, label];
  readouts.forEach((element) => {
    element.style.transition = `opacity ${FADE_DURATION}ms ease-in-out`;
  });

  let current: number | null = null;
  let timer: number | undefined;
  let swapTimer: number | undefined;

  function show(index: number): void {
    current = index;
    [nodes, spokes, dots].forEach((group) => {
      group.forEach((element, position) => {
        element.setAttribute('data-active', String(position === index));
      });
    });
    swapText(index);
  }

  /**
   * The number and the name fade out, change while they are hidden, then fade back in. A change
   * that arrives mid-fade turns the fade around from where it is and restarts the wait.
   */
  function swapText(index: number): void {
    window.clearTimeout(swapTimer);
    readouts.forEach((element) => {
      element.style.opacity = '0';
    });
    swapTimer = window.setTimeout(() => {
      value!.textContent = String(index + 1);
      label!.textContent = nodes[index]?.textContent.trim() ?? '';
      readouts.forEach((element) => {
        element.style.opacity = '1';
      });
    }, FADE_DURATION);
  }

  function start(): void {
    window.clearInterval(timer);
    timer = window.setInterval(() => {
      show(nextDriver(current, nodes.length));
    }, DRIVER_INTERVAL);
  }

  function stop(): void {
    window.clearInterval(timer);
  }

  nodes.forEach((node, index) => {
    node.addEventListener('pointerenter', () => {
      stop();
      show(index);
    });
  });
  root.addEventListener('pointerleave', start);

  start();
}
