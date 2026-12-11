import { createLinker } from '@ryh/sites';
import { describe, expect, it } from 'vitest';
import { createContactPage } from './contact';

const link = createLinker('media', 'http://localhost:3011');
const page = createContactPage(link, 'http://localhost:8000/comms/contact');

describe('media contact content', () => {
  it('points the form at the gateway contact route', () => {
    expect(page.form.endpoint).toContain('/comms/contact');
  });

  it('keeps the copy on courses and the channel', () => {
    expect(page.meta.title.toLowerCase()).toMatch(/course|media/);
    expect(page.intro.toLowerCase()).toMatch(/masterclass|course|episode/);
    expect(page.form.title.toLowerCase()).toMatch(/course|media/);
  });

  it('lists email, phone, hours and clinic', () => {
    expect(page.details.map((detail) => detail.label)).toEqual([
      'Email',
      'Phone',
      'Hours',
      'Clinic',
    ]);
  });
});
