import { describe, expect, it } from 'vitest';
import {
  MESSAGE_LIMIT,
  toPayload,
  validateContact,
  validateField,
  type ContactValues,
} from './contact-form';

const valid: ContactValues = {
  name: 'Ada Lovelace',
  email: 'ada@example.com',
  phone: '',
  requestType: 'coaching',
  message: '',
  consent: true,
};

describe('validateContact', () => {
  it('accepts a complete request with the optional fields left blank', () => {
    expect(validateContact(valid)).toEqual({});
  });

  it('asks for every required field on an empty form, in page order', () => {
    const errors = validateContact({
      name: '',
      email: '',
      phone: '',
      requestType: '',
      message: '',
      consent: false,
    });
    expect(Object.keys(errors)).toEqual(['name', 'email', 'requestType', 'consent']);
  });

  it('treats a name of spaces as empty', () => {
    expect(validateField('name', { ...valid, name: '   ' })).toBe('Enter your full name.');
  });

  it('rejects a name with no letters', () => {
    expect(validateField('name', { ...valid, name: '1234' })).toBeDefined();
    expect(validateField('name', { ...valid, name: 'Zoë Ørsted' })).toBeUndefined();
  });

  it.each(['plain', 'a@b', 'a@b.c', 'a b@example.com', '@example.com'])(
    'rejects the email %s',
    (email) => {
      expect(validateField('email', { ...valid, email })).toBeDefined();
    },
  );

  it('accepts an email with surrounding spaces', () => {
    expect(validateField('email', { ...valid, email: ' ada@example.com ' })).toBeUndefined();
  });

  it('only checks a phone number when one is given', () => {
    expect(validateField('phone', { ...valid, phone: '' })).toBeUndefined();
    expect(validateField('phone', { ...valid, phone: '(817) 555-0100' })).toBeUndefined();
    expect(validateField('phone', { ...valid, phone: '+44 20 7946 0958' })).toBeUndefined();
    expect(validateField('phone', { ...valid, phone: '12345' })).toBeDefined();
    expect(validateField('phone', { ...valid, phone: 'call me' })).toBeDefined();
    expect(validateField('phone', { ...valid, phone: '1'.repeat(16) })).toBeDefined();
  });

  it('only accepts a listed request type', () => {
    expect(validateField('requestType', { ...valid, requestType: 'hacking' })).toBeDefined();
    expect(validateField('requestType', { ...valid, requestType: '' })).toBeDefined();
  });

  it('allows a message up to the limit and says how far over after it', () => {
    expect(
      validateField('message', { ...valid, message: 'a'.repeat(MESSAGE_LIMIT) }),
    ).toBeUndefined();
    expect(validateField('message', { ...valid, message: 'a'.repeat(MESSAGE_LIMIT + 1) })).toBe(
      'Shorten this by 1 character.',
    );
    expect(validateField('message', { ...valid, message: 'a'.repeat(MESSAGE_LIMIT + 5) })).toBe(
      'Shorten this by 5 characters.',
    );
  });

  it('requires consent', () => {
    expect(validateField('consent', { ...valid, consent: false })).toBeDefined();
  });
});

describe('toPayload', () => {
  it('trims values and leaves out empty optional fields', () => {
    expect(toPayload({ ...valid, name: ' Ada ', email: ' ada@example.com ' })).toEqual({
      name: 'Ada',
      email: 'ada@example.com',
      requestType: 'coaching',
      consent: true,
    });
  });

  it('includes the optional fields when filled in', () => {
    expect(toPayload({ ...valid, phone: ' 8175550100 ', message: ' Hello ' })).toMatchObject({
      phone: '8175550100',
      message: 'Hello',
    });
  });
});
