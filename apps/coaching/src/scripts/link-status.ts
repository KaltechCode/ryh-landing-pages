import { readLinkToken } from '@ryh/api';

export type LinkKind = 'sign-in' | 'reset';

const noun: Record<LinkKind, string> = { 'sign-in': 'sign-in', reset: 'password reset' };

/** Says what this page can do with an emailed link. It never repeats the token. */
export function linkStatus(search: string, kind: LinkKind): string {
  if (readLinkToken(search) === null) {
    return `This ${noun[kind]} link is missing a valid token. Open the link from your email again.`;
  }
  return `Your ${noun[kind]} link opened on the coaching site. Finishing it is not available from this page yet.`;
}
