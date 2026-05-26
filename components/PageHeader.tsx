import Link from 'next/link';

interface PageHeaderProps {
  group?: string;  // e.g. "The Issue", "The Solution", "Context"
  prev?: { label: string; href: string };
  next?: { label: string; href: string };
}

export default function PageHeader({ group, prev, next }: PageHeaderProps) {
  return (
    <div
      style={{
        paddingTop: 'var(--nav-h)',
        borderBottom: '1px solid var(--border)',
      }}
    >
      <div
        style={{
          maxWidth: 1100,
          margin: '0 auto',
          padding: '0 40px',
          height: 44,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 16,
        }}
      >
        {/* Group / chapter label */}
        <div
          style={{
            fontSize: 10,
            letterSpacing: '0.2em',
            textTransform: 'uppercase',
            color: 'var(--ink3)',
          }}
        >
          {group ?? 'MBT'}
        </div>

        {/* Prev / Next */}
        {(prev || next) && (
          <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
            {prev && (
              <Link
                href={prev.href}
                style={{
                  fontSize: 10,
                  letterSpacing: '0.15em',
                  textTransform: 'uppercase',
                  color: 'var(--ink3)',
                  textDecoration: 'none',
                  display: 'flex',
                  alignItems: 'center',
                  gap: 6,
                  transition: 'color 0.15s',
                }}
              >
                ← {prev.label}
              </Link>
            )}
            {prev && next && (
              <span
                style={{
                  display: 'block',
                  width: 1,
                  height: 12,
                  background: 'var(--border)',
                }}
              />
            )}
            {next && (
              <Link
                href={next.href}
                style={{
                  fontSize: 10,
                  letterSpacing: '0.15em',
                  textTransform: 'uppercase',
                  color: 'var(--ink3)',
                  textDecoration: 'none',
                  display: 'flex',
                  alignItems: 'center',
                  gap: 6,
                  transition: 'color 0.15s',
                }}
              >
                {next.label} →
              </Link>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
