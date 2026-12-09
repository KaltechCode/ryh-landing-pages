import { describe, expect, it } from 'vitest';
import {
  GATEWAY,
  GatewayUrlError,
  apiPath,
  assertGatewayUrl,
  isProblemDetails,
  readLinkToken,
} from './index';

describe('gateway boundary', () => {
  it('accepts the local and staging gateways', () => {
    expect(assertGatewayUrl(GATEWAY.local).origin).toBe('http://localhost:8000');
    expect(assertGatewayUrl(GATEWAY.staging).origin).toBe('https://ryh-gateway.onrender.com');
  });

  it('refuses every API service port', () => {
    for (const port of [3001, 3002, 3003, 3004, 3005, 3006]) {
      expect(() => assertGatewayUrl(`http://localhost:${port}`)).toThrow(GatewayUrlError);
    }
  });

  it('joins a path onto the gateway origin', () => {
    expect(apiPath(GATEWAY.local, '/v1/auth/magic-link/verify')).toBe(
      'http://localhost:8000/v1/auth/magic-link/verify',
    );
    expect(apiPath(`${GATEWAY.local}/`, 'v1/auth/refresh')).toBe(
      'http://localhost:8000/v1/auth/refresh',
    );
  });

  it('recognises an RFC 9457 problem by its code field', () => {
    expect(
      isProblemDetails({
        type: 'about:blank',
        title: 'Forbidden',
        status: 403,
        code: 'gateway_required',
      }),
    ).toBe(true);
    expect(isProblemDetails({ message: 'nope' })).toBe(false);
    expect(isProblemDetails(null)).toBe(false);
  });
});

describe('email link tokens', () => {
  const token = 'a'.repeat(43);

  it('reads the token identity puts on APP_URL', () => {
    expect(readLinkToken(`?token=${token}`)).toBe(token);
  });

  it('rejects a missing or short token', () => {
    expect(readLinkToken('')).toBeNull();
    expect(readLinkToken('?token=short')).toBeNull();
    expect(readLinkToken(`?token=${token}!`)).toBeNull();
  });
});
