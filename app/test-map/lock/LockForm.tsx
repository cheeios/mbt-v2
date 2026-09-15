'use client';

import { useState, type FormEvent } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';

export default function LockForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const next = searchParams.get('next') || '/test-map/editor';

  const [pin, setPin] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setError(null);
    try {
      const res = await fetch('/api/editor-auth', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ pin }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data.error || 'Incorrect PIN');
      router.push(next);
      router.refresh();
    } catch (err) {
      setError((err as Error).message);
      setSubmitting(false);
    }
  };

  return (
    <div
      style={{
        minHeight: '100dvh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        background: 'var(--bg)',
        padding: 20,
      }}
    >
      <form
        onSubmit={submit}
        style={{
          width: '100%',
          maxWidth: 280,
          display: 'flex',
          flexDirection: 'column',
          gap: 12,
        }}
      >
        <div style={{ fontSize: 13, color: 'var(--ink2)', textAlign: 'center', marginBottom: 4 }}>
          Enter PIN to continue
        </div>
        <input
          type="password"
          inputMode="numeric"
          autoFocus
          value={pin}
          onChange={(e) => setPin(e.target.value)}
          style={{
            padding: '10px 12px',
            borderRadius: 6,
            border: '1px solid var(--border)',
            background: 'var(--bg)',
            color: 'var(--ink)',
            fontSize: 16,
            textAlign: 'center',
            letterSpacing: '0.3em',
          }}
        />
        {error && (
          <div style={{ fontSize: 12, color: '#D92B2B', textAlign: 'center' }}>{error}</div>
        )}
        <button
          type="submit"
          disabled={submitting || !pin}
          style={{
            padding: '10px 12px',
            borderRadius: 6,
            border: 'none',
            background: 'var(--ink-surface)',
            color: 'white',
            fontSize: 13,
            fontWeight: 500,
            cursor: submitting || !pin ? 'default' : 'pointer',
            opacity: submitting || !pin ? 0.6 : 1,
          }}
        >
          {submitting ? 'Checking…' : 'Unlock'}
        </button>
      </form>
    </div>
  );
}
