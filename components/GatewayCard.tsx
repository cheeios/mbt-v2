export default function GatewayCard({
  letter,
  label,
  name,
  sub,
  body,
  bg,
  textAlpha,
  labelAlpha,
  subAlpha,
  connections,
  scheme = 'dark',
}: {
  letter: string;
  label: string;
  name: string;
  sub: string;
  body: string;
  bg: string;
  textAlpha: number;
  labelAlpha: number;
  subAlpha: number;
  connections: { color: string; label: string; dim?: boolean }[];
  scheme?: 'dark' | 'light';
}) {
  const tc = (alpha: number) =>
    scheme === 'light'
      ? `rgba(26,25,23,${alpha})`
      : `rgba(255,255,255,${alpha})`;
  const solid = scheme === 'light' ? 'var(--ink)' : 'white';

  return (
    <div
      style={{
        padding: '48px 40px',
        position: 'relative',
        overflow: 'hidden',
        background: bg,
        color: solid,
      }}
    >
      {/* Watermark letter */}
      <div
        style={{
          fontFamily: 'var(--font-serif)',
          fontSize: 140,
          lineHeight: 0.8,
          position: 'absolute',
          bottom: -10,
          right: 20,
          pointerEvents: 'none',
          color: tc(labelAlpha * 0.15),
        }}
      >
        {letter}
      </div>

      <div
        style={{
          fontSize: 10,
          letterSpacing: '0.2em',
          textTransform: 'uppercase',
          color: tc(labelAlpha),
          marginBottom: 12,
        }}
      >
        {label}
      </div>

      <div
        style={{
          fontFamily: 'var(--font-serif)',
          fontSize: 'clamp(22px, 3vw, 30px)',
          lineHeight: 1.15,
          marginBottom: 6,
          color: solid,
        }}
      >
        {name}
      </div>

      <div style={{ fontSize: 12, marginBottom: 20, color: tc(subAlpha) }}>
        {sub}
      </div>

      <div
        style={{
          fontSize: 13,
          fontWeight: 300,
          lineHeight: 1.8,
          maxWidth: 380,
          color: tc(textAlpha),
        }}
      >
        {body}
      </div>

      <div style={{ marginTop: 20 }}>
        <div
          style={{
            fontSize: 10,
            letterSpacing: '0.15em',
            textTransform: 'uppercase',
            color: tc(labelAlpha),
            marginBottom: 6,
          }}
        >
          MBT connection{connections.length > 1 ? 's' : ''}
        </div>
        {connections.map((conn, i) => (
          <div
            key={i}
            style={{ display: 'flex', alignItems: 'center', gap: 10, marginTop: i > 0 ? 4 : 0 }}
          >
            <div
              style={{
                width: 28,
                height: 5,
                borderRadius: 3,
                background: conn.color,
                opacity: conn.dim ? 0.45 : 1,
                flexShrink: 0,
              }}
            />
            <div
              style={{
                fontSize: 12,
                color: tc(conn.dim ? 0.4 : textAlpha + 0.25),
              }}
            >
              {conn.label}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
