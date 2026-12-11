import { createLinker } from '@ryh/sites';
import { describe, expect, it } from 'vitest';
import { createContactPage } from './contact';

const link = createLinker('consultation', 'http://localhost:3010');
const page = createContactPage(link, 'http://localhost:8000/comms/contact');

describe('consultation contact content', () => {
  it('points the form at the gateway contact route', () => {
    expect(page.form.endpoint).toContain('/comms/contact');
  });

  it('keeps the copy on the Fit Consultation', () => {
    expect(page.meta.title.toLowerCase()).toContain('consultation');
    expect(page.intro.toLowerCase()).toContain('consultation');
    expect(page.form.title.toLowerCase()).toContain('consultation');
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
