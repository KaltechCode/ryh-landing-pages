import type { Story } from '@ryh/ui/types';

/** Member stories as the original site tells them. Pages add their own images by `id`. */
export const stories: Story[] = [
  {
    id: 'kim',
    quote: 'My blood pressure was normal and my A1c went from 7.4 to 5.9.',
    name: 'Kim',
    place: 'Nashville, Michigan',
    role: 'Program participant',
    tags: ['A1c 7.4 → 5.9', 'Blood sugar'],
    summary: 'A1c from 7.4 to 5.9',
  },
  {
    id: 'monica',
    quote: 'Lost 35lbs, belly fat gone, reversed prediabetes and PCOS.',
    name: 'Monica',
    role: 'Program participant',
    tags: ['Down 35 lb', 'Prediabetes and PCOS reversed'],
    summary: 'Down 35 lb, prediabetes reversed',
  },
  {
    id: 'markus',
    quote:
      'Diagnosed with diabetes at 18. Now down over 100 pounds and off both insulin and metformin.',
    name: 'Markus',
    role: 'Program participant',
    tags: ['Down 100+ lb', 'Off insulin and metformin'],
    summary: 'Down 100+ lb, off insulin',
  },
];

export const storiesDisclaimer = 'Individual experiences vary. No result is promised.';
