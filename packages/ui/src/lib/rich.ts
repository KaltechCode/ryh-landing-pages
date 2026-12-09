export type RichKind = 'plain' | 'serif' | 'orange';

export interface RichSegment {
  kind: RichKind;
  text: string;
}

/**
 * Headlines mix three looks without any HTML in the content:
 *   *text*  serif italic in the action color
 *   {text}  bold in the action color
 *   text    plain
 */
export function parseRich(input: string): RichSegment[] {
  const segments: RichSegment[] = [];
  const pattern = /\*([^*]+)\*|\{([^}]+)\}/g;
  let cursor = 0;

  for (const match of input.matchAll(pattern)) {
    const start = match.index;
    if (start > cursor) segments.push({ kind: 'plain', text: input.slice(cursor, start) });
    if (match[1] !== undefined) segments.push({ kind: 'serif', text: match[1] });
    else if (match[2] !== undefined) segments.push({ kind: 'orange', text: match[2] });
    cursor = start + match[0].length;
  }

  if (cursor < input.length) segments.push({ kind: 'plain', text: input.slice(cursor) });
  return segments;
}

/** The text a reader or search engine sees, with the markers removed. */
export function stripRich(input: string): string {
  return parseRich(input)
    .map((segment) => segment.text)
    .join('');
}
