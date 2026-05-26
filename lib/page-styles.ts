import type React from 'react';

export const h2Style: React.CSSProperties = {
  fontFamily: 'var(--font-serif)',
  fontSize: 'clamp(32px, 5vw, 56px)',
  lineHeight: 1.05,
  letterSpacing: '-0.02em',
};

export const bodyTextStyle: React.CSSProperties = {
  fontSize: 15,
  fontWeight: 300,
  lineHeight: 1.85,
  color: 'var(--ink2)',
};

export const darkStatLabelStyle: React.CSSProperties = {
  fontSize: 12,
  color: 'rgba(255,255,255,0.45)',
  letterSpacing: '0.06em',
  textTransform: 'uppercase',
  marginTop: 8,
  lineHeight: 1.5,
};

export const cardH3Style: React.CSSProperties = {
  fontSize: 15,
  fontWeight: 500,
  marginBottom: 10,
  lineHeight: 1.3,
};

export const cardBodyStyle: React.CSSProperties = {
  fontSize: 13,
  fontWeight: 300,
  color: 'var(--ink2)',
  lineHeight: 1.75,
};
