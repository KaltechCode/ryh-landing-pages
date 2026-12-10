import {
  CONTACT_FIELDS,
  MESSAGE_LIMIT,
  toPayload,
  validateContact,
  validateField,
  type ContactField,
  type ContactValues,
} from './contact-form';

type Control = HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement;

const SEND_TIMEOUT_MS = 15_000;

function readValues(form: HTMLFormElement): ContactValues {
  const data = new FormData(form);
  const text = (key: string) => {
    const value = data.get(key);
    return typeof value === 'string' ? value : '';
  };
  return {
    name: text('name'),
    email: text('email'),
    phone: text('phone'),
    requestType: text('requestType'),
    message: text('message'),
    consent: data.get('consent') === 'on',
  };
}

/**
 * Wires the contact form: it checks a field when you leave it, then keeps checking as you fix it,
 * checks everything on submit, and sends the request as JSON. It reads these hooks in the markup:
 * `data-field`, `data-hint`, `data-endpoint`, `data-view`, `data-submit`, `data-form-error`.
 */
export function initContactForm(root: HTMLElement): void {
  const foundForm = root.querySelector<HTMLFormElement>('form');
  const foundEndpoint = root.dataset.endpoint;
  if (!foundForm || !foundEndpoint) return;
  // Plain names for the closures below, where TypeScript no longer remembers the check above.
  const form: HTMLFormElement = foundForm;
  const endpoint: string = foundEndpoint;

  const formView = root.querySelector<HTMLElement>('[data-view="form"]');
  const doneView = root.querySelector<HTMLElement>('[data-view="done"]');
  const doneName = root.querySelector<HTMLElement>('[data-done-name]');
  const submit = form.querySelector<HTMLButtonElement>('[data-submit]');
  const submitLabel = form.querySelector<HTMLElement>('[data-submit-label]');
  const banner = form.querySelector<HTMLElement>('[data-form-error]');
  const trap = form.querySelector<HTMLInputElement>('[name="company"]');
  const touched = new Set<ContactField>();

  const wrapper = (field: ContactField) =>
    form.querySelector<HTMLElement>(`[data-field="${field}"]`);
  const control = (field: ContactField) => wrapper(field)?.querySelector<Control>('[name]') ?? null;

  /** The message under a field when nothing is wrong. The message box also counts down. */
  function idleHint(field: ContactField, hint: HTMLElement): string {
    const base = hint.dataset.default ?? '';
    if (field !== 'message') return base;
    const used = control('message')?.value.trim().length ?? 0;
    return used === 0 ? base : `Optional · ${MESSAGE_LIMIT - used} characters left`;
  }

  function show(field: ContactField, message: string | undefined): void {
    const box = wrapper(field);
    const input = control(field);
    const hint = box?.querySelector<HTMLElement>('[data-hint]');
    if (!box || !input || !hint) return;
    if (message) {
      box.dataset.invalid = 'true';
      input.setAttribute('aria-invalid', 'true');
      hint.textContent = message;
    } else {
      delete box.dataset.invalid;
      input.removeAttribute('aria-invalid');
      hint.textContent = idleHint(field, hint);
    }
  }

  function check(field: ContactField): boolean {
    const message = validateField(field, readValues(form));
    show(field, message);
    return message === undefined;
  }

  function setBanner(message: string | null): void {
    if (!banner) return;
    banner.hidden = message === null;
    banner.textContent = message ?? '';
  }

  function setSending(sending: boolean): void {
    if (!submit || !submitLabel) return;
    submit.disabled = sending;
    submit.setAttribute('aria-busy', String(sending));
    submitLabel.textContent = sending ? 'Sending…' : (submit.dataset.label ?? 'Send request');
  }

  for (const field of CONTACT_FIELDS) {
    const input = control(field);
    if (!input) continue;

    // Do not shout at someone who has only just tabbed into a field.
    input.addEventListener('blur', () => {
      touched.add(field);
      check(field);
    });

    const recheck = () => {
      if (touched.has(field) || wrapper(field)?.dataset.invalid === 'true') check(field);
      else if (field === 'message') show(field, undefined);
      setBanner(null);
    };
    input.addEventListener('input', recheck);
    input.addEventListener('change', recheck);
  }

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    void send();
  });

  async function send(): Promise<void> {
    if (submit?.disabled) return;

    const values = readValues(form);
    const errors = validateContact(values);
    CONTACT_FIELDS.forEach((field) => {
      touched.add(field);
      show(field, errors[field]);
    });

    const firstInvalid = CONTACT_FIELDS.find((field) => errors[field]);
    if (firstInvalid) {
      setBanner(null);
      control(firstInvalid)?.focus();
      return;
    }

    // A person never fills the hidden field. A bot does, so it is told it worked and sent nothing.
    if (trap && trap.value !== '') {
      finish(values.name);
      return;
    }

    setBanner(null);
    setSending(true);
    const abort = new AbortController();
    const timer = window.setTimeout(() => abort.abort(), SEND_TIMEOUT_MS);

    try {
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(toPayload(values)),
        signal: abort.signal,
      });
      if (response.ok) {
        finish(values.name);
      } else if (response.status === 429) {
        setBanner('Too many requests. Please wait a minute and try again.');
      } else {
        setBanner(failure());
      }
    } catch {
      setBanner(failure());
    } finally {
      window.clearTimeout(timer);
      setSending(false);
    }
  }

  function failure(): string {
    const email = root.dataset.fallbackEmail;
    return `We could not send your request. Please try again${email ? `, or email ${email}` : ''}.`;
  }

  function finish(name: string): void {
    if (doneName) doneName.textContent = name.trim().split(/\s+/)[0] ?? '';
    if (formView) formView.hidden = true;
    if (doneView) {
      doneView.hidden = false;
      doneView.focus();
    }
  }

  root.querySelector<HTMLButtonElement>('[data-again]')?.addEventListener('click', () => {
    form.reset();
    touched.clear();
    CONTACT_FIELDS.forEach((field) => show(field, undefined));
    setBanner(null);
    if (doneView) doneView.hidden = true;
    if (formView) formView.hidden = false;
    control('name')?.focus();
  });
}
