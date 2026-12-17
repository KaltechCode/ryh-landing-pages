import { createRoutes } from '@ryh/content';
import type { Linker } from '@ryh/sites';

/**
 * Where the contact form posts, on the Kong gateway. The route must exist there (comms service)
 * and accept JSON: name, email, phone?, requestType, message?, consent.
 */
export const CONTACT_PATH = '/comms/contact';

/** The team's public contact details. These are placeholders until the real ones are supplied. */
const contact = {
  email: 'hello@reclaim.example',
  phone: '(817) 555-0100',
  hours: 'Mon–Fri, 8 am – 6 pm CT',
  clinic: 'Fort Worth, Texas · consultations are online',
} as const;

export function createContactPage(link: Linker, endpoint: string) {
  const routes = createRoutes(link);

  return {
    meta: {
      title: 'Contact us about a Fit Consultation',
      description:
        'Ask about booking a 30-minute Fit Consultation with Dr. Dieter, what to bring, or how the $149 credit works if you enroll.',
    },
    eyebrow: 'Contact us',
    title: 'Ask about a Fit Consultation',
    intro:
      'Questions about booking, what the 30 minutes cover, or how the consultation fee is credited if you join the Reset? Send a note. A member of the care team replies within one working day.',
    details: [
      {
        icon: 'mail',
        label: 'Email',
        value: contact.email,
        href: `mailto:${contact.email}`,
        hrefLabel: 'Send an email',
        desc: 'We reply within one working day',
      },
      {
        icon: 'phone',
        label: 'Phone',
        value: contact.phone,
        desc: 'Mon–Fri, 8 am – 6 pm CT',
        hrefLabel: 'Call the care team',
        href: `tel:+1${contact.phone.replace(/\D/g, '')}`,
      },
      {
        icon: 'clock',
        label: 'Hours',
        value: contact.hours,
        desc: 'Messages after hours are answered next working day',
      },
      {
        icon: 'map-pin',
        label: 'Clinic',
        value: contact.clinic,
        href: '/booking',
        desc: 'All consultations are online, by secure video',
        hrefLabel: 'Book online',
      },
    ],
    image: {
      src: '/images/contact.png',
      alt: 'Two women laughing together on a walk outdoors.',
      width: 485,
      height: 185,
    },
    form: {
      title: 'Send a consultation request',
      note: 'All fields except phone and additional info are required.',
      endpoint,
      submitLabel: 'Send request',
      consent: 'I agree that Reclaim can contact me about this Fit Consultation request.',
      privacy: { label: 'privacy notice', href: routes.privacy },
      fallbackEmail: contact.email,
    },
  } as const;
}
