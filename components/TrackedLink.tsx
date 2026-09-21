'use client';

import type { AnchorHTMLAttributes } from 'react';
import { track } from '@vercel/analytics';

type AllowedValue = string | number | boolean | null;

interface TrackedLinkProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  event: string;
  eventProps?: Record<string, AllowedValue>;
}

// A plain <a> that also fires a @vercel/analytics event on click — exists only because
// Server Component pages (app/about, app/proposal) can't attach onClick directly to a
// DOM element; this is the smallest Client Component that lets them do it without
// converting the whole page to 'use client'.
export default function TrackedLink({ event, eventProps, onClick, ...rest }: TrackedLinkProps) {
  return (
    <a
      {...rest}
      onClick={(e) => {
        track(event, eventProps);
        onClick?.(e);
      }}
    />
  );
}
