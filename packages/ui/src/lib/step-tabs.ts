/**
 * Which step a key press moves to, or `null` when the key does nothing. Arrow keys wrap around,
 * Home and End jump to the ends. This is the keyboard pattern for a set of tabs.
 */
export function stepForKey(key: string, current: number, count: number): number | null {
  switch (key) {
    case 'ArrowRight':
    case 'ArrowDown':
      return (current + 1) % count;
    case 'ArrowLeft':
    case 'ArrowUp':
      return (current - 1 + count) % count;
    case 'Home':
      return 0;
    case 'End':
      return count - 1;
    default:
      return null;
  }
}

/**
 * Turns a row of buttons and a set of panels into steps: one panel shows at a time. The buttons
 * need `role="tab"` and the panels `role="tabpanel"`, in the same order. A button marked
 * `data-step-next` or `data-step-prev` inside a panel moves to the next or previous step.
 */
export function initStepTabs(root: HTMLElement): void {
  const tabs = [...root.querySelectorAll<HTMLElement>('[role="tab"]')];
  const panels = [...root.querySelectorAll<HTMLElement>('[role="tabpanel"]')];
  if (tabs.length === 0 || tabs.length !== panels.length) return;

  function select(index: number, focus = false): void {
    tabs.forEach((tab, position) => {
      const on = position === index;
      tab.setAttribute('aria-selected', String(on));
      tab.tabIndex = on ? 0 : -1;
      panels[position]!.hidden = !on;
    });
    if (focus) tabs[index]?.focus();
  }

  tabs.forEach((tab, index) => {
    tab.addEventListener('click', () => select(index));
    tab.addEventListener('keydown', (event) => {
      const target = stepForKey(event.key, index, tabs.length);
      if (target === null) return;
      event.preventDefault();
      select(target, true);
    });
  });

  // The button that was pressed hides with its panel, so focus moves to the new step's tab.
  // That keeps keyboard and screen reader users in place, and brings the tabs into view.
  function move(offset: 1 | -1): void {
    const current = panels.findIndex((panel) => !panel.hidden);
    const target = Math.min(Math.max(current + offset, 0), tabs.length - 1);
    select(target, true);
  }

  root.querySelectorAll<HTMLElement>('[data-step-next]').forEach((button) => {
    button.addEventListener('click', () => move(1));
  });
  root.querySelectorAll<HTMLElement>('[data-step-prev]').forEach((button) => {
    button.addEventListener('click', () => move(-1));
  });
}
