import type React from 'react';

type Props = {
  children: React.ReactNode;
  dark?: boolean;
  /** Render as a heading when the label is the page's main title (defaults to div) */
  as?: 'div' | 'h1' | 'h2';
};

export default function SecLabel({ children, dark, as: Tag = 'div' }: Props) {
  return (
    <Tag
      style={{
        fontSize: 10,
        letterSpacing: '0.25em',
        textTransform: 'uppercase',
        color: dark ? 'rgba(255,255,255,0.3)' : 'var(--ink3)',
        display: 'flex',
        alignItems: 'center',
        gap: 14,
        marginBottom: 48,
        fontWeight: 'inherit',
      }}
    >
      {children}
      <span
        style={{
          flex: 1,
          height: 1,
          background: dark ? 'rgba(255,255,255,0.1)' : 'var(--border)',
          display: 'block',
        }}
      />
    </Tag>
  );
}
