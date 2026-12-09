/** Ports the API binds. A browser that calls one of these has skipped Kong. */
export const SERVICE_PORTS = [3001, 3002, 3003, 3004, 3005, 3006] as const;

export const GATEWAY = {
  local: 'http://localhost:8000',
  staging: 'https://ryh-gateway.onrender.com',
} as const;

export class GatewayUrlError extends Error {
  readonly code = 'gateway_required';

  constructor(message: string) {
    super(message);
    this.name = 'GatewayUrlError';
  }
}

export function assertGatewayUrl(value: string): URL {
  let url: URL;
  try {
    url = new URL(value);
  } catch {
    throw new GatewayUrlError(`PUBLIC_API_URL is not a URL: ${value}`);
  }

  if (url.protocol !== 'http:' && url.protocol !== 'https:') {
    throw new GatewayUrlError(`PUBLIC_API_URL must be http(s): ${value}`);
  }

  const port = url.port === '' ? (url.protocol === 'https:' ? 443 : 80) : Number(url.port);
  if ((SERVICE_PORTS as readonly number[]).includes(port)) {
    throw new GatewayUrlError(
      `Browsers call Kong, not a service on port ${port}. Use ${GATEWAY.local} locally.`,
    );
  }

  return url;
}

export function apiPath(base: string, path: string): string {
  const url = assertGatewayUrl(base);
  const suffix = path.startsWith('/') ? path : `/${path}`;
  return `${url.origin}${suffix}`;
}

/** RFC 9457 problem details. The UI branches on `code`, never on the message text. */
export interface ProblemDetails {
  type: string;
  title: string;
  status: number;
  code: string;
  detail?: string;
}

export function isProblemDetails(value: unknown): value is ProblemDetails {
  if (typeof value !== 'object' || value === null) return false;
  const record = value as Record<string, unknown>;
  return (
    typeof record.type === 'string' &&
    typeof record.title === 'string' &&
    typeof record.status === 'number' &&
    typeof record.code === 'string'
  );
}

/** Identity emails a 43-character token to APP_URL. Anything else is not that link. */
const LINK_TOKEN = /^[\w-]{43}$/;

export function readLinkToken(search: string): string | null {
  const token = new URLSearchParams(search).get('token');
  if (token === null || !LINK_TOKEN.test(token)) return null;
  return token;
}
