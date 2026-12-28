'use client';

import React from 'react';
import { trackEvent } from '../../lib/analytics';
import type { Locale } from '../../i18n/dictionaries';

interface TrackedAnchorProps extends React.AnchorHTMLAttributes<HTMLAnchorElement> {
  locale: Locale;
  location: string;
}

const TrackedAnchor: React.FC<TrackedAnchorProps> = ({
  locale,
  location,
  onClick,
  children,
  ...rest
}) => {
  return (
    <a
      {...rest}
      onClick={(e) => {
        trackEvent('cta_click', { locale, location });
        onClick?.(e);
      }}
    >
      {children}
    </a>
  );
};

export default TrackedAnchor;
