import { describe, expect, it } from 'vitest';
import { linkStatus } from './link-status';

describe('email link status', () => {
  const token = 'b'.repeat(43);

  it('does not echo the token', () => {
    const message = linkStatus(`?token=${token}`, 'sign-in');
    expect(message.includes(token)).toBe(false);
    expect(message.toLowerCase()).toContain('coaching site');
  });

  it('asks for the email link again when the token is missing or malformed', () => {
    expect(linkStatus('', 'reset').toLowerCase()).toContain('missing a valid token');
    expect(linkStatus('?token=short', 'sign-in').toLowerCase()).toContain('missing a valid token');
  });

  it('names the right kind of link', () => {
    expect(linkStatus('', 'reset')).toContain('password reset');
    expect(linkStatus('', 'sign-in')).toContain('sign-in');
  });
});
