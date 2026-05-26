import type React from 'react';

export default function SecLabel({ children, dark }: { children: React.ReactNode; dark?: boolean }) {
  return (
    <div
      style={{
        fontSize: 10,
        letterSpacing: '0.25em',
        textTransform: 'uppercase',
        color: dark ? 'rgba(255,255,255,0.3)' : 'var(--ink3)',
        marginBottom: 48,
        display: 'flex',
        alignItems: 'center',
        gap: 14,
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
    </div>
  );
}
