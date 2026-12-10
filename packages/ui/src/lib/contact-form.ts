/** What a visitor can ask about. The first value is what the API receives. */
export const REQUEST_TYPES = [
  { value: 'consultation', label: 'Fit Consultation' },
  { value: 'coaching', label: '12-week coaching program' },
  { value: 'courses', label: 'Courses and masterclass' },
  { value: 'billing', label: 'Billing and payments' },
  { value: 'technical', label: 'Technical help' },
  { value: 'other', label: 'Something else' },
] as const;

export const MESSAGE_LIMIT = 500;

export interface ContactValues {
  name: string;
  email: string;
  phone: string;
  requestType: string;
  message: string;
  consent: boolean;
}

export type ContactField = keyof ContactValues;
export type ContactErrors = Partial<Record<ContactField, string>>;

/** The order the fields appear on the page, so the first error is the one nearest the top. */
export const CONTACT_FIELDS: readonly ContactField[] = [
  'name',
  'email',
  'phone',
  'requestType',
  'message',
  'consent',
];

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_CHARACTERS = /^[+\d\s().-]+$/;

/** Returns the message to show under one field, or `undefined` when the value is fine. */
export function validateField(field: ContactField, values: ContactValues): string | undefined {
  switch (field) {
    case 'name': {
      const name = values.name.trim();
      if (name === '') return 'Enter your full name.';
      if (name.length < 2 || !/\p{L}/u.test(name)) return 'Enter your name as people call you.';
      if (name.length > 100) return 'Keep your name under 100 characters.';
      return undefined;
    }
    case 'email': {
      const email = values.email.trim();
      if (email === '') return 'Enter your email so we can reply.';
      if (email.length > 254 || !EMAIL.test(email)) {
        return 'Enter a valid email, like name@example.com.';
      }
      return undefined;
    }
    case 'phone': {
      const phone = values.phone.trim();
      if (phone === '') return undefined;
      const digits = phone.replace(/\D/g, '');
      if (!PHONE_CHARACTERS.test(phone) || digits.length < 7 || digits.length > 15) {
        return 'Enter 7 to 15 digits, or leave this blank.';
      }
      return undefined;
    }
    case 'requestType': {
      if (values.requestType === '') return 'Choose what your request is about.';
      if (!REQUEST_TYPES.some((type) => type.value === values.requestType)) {
        return 'Choose one of the listed request types.';
      }
      return undefined;
    }
    case 'message': {
      const over = values.message.trim().length - MESSAGE_LIMIT;
      if (over > 0) return `Shorten this by ${over} character${over === 1 ? '' : 's'}.`;
      return undefined;
    }
    case 'consent':
      return values.consent ? undefined : 'Tick the box so we know we may reply.';
  }
}

export function validateContact(values: ContactValues): ContactErrors {
  const errors: ContactErrors = {};
  for (const field of CONTACT_FIELDS) {
    const message = validateField(field, values);
    if (message) errors[field] = message;
  }
  return errors;
}

/** What goes to the API: trimmed, and no empty optional fields. */
export function toPayload(values: ContactValues) {
  const phone = values.phone.trim();
  const message = values.message.trim();
  return {
    name: values.name.trim(),
    email: values.email.trim(),
    requestType: values.requestType,
    consent: values.consent,
    ...(phone !== '' && { phone }),
    ...(message !== '' && { message }),
  };
}
