'use client';

import Link from 'next/link';
import { track } from '@vercel/analytics';

export default function Footer() {
  return (
    <>
      {/* Disclaimer */}
      <div
        style={{
          background: 'var(--ink-surface)',
          padding: '48px 40px',
        }}
      >
        <div style={{ maxWidth: 1100, margin: '0 auto' }}>
          <h3
            style={{
              fontFamily: 'var(--font-serif)',
              fontStyle: 'italic',
              fontSize: 'clamp(18px, 2.5vw, 24px)',
              color: 'rgba(255,255,255,0.9)',
              lineHeight: 1.45,
              maxWidth: 700,
              marginBottom: 20,
            }}
          >
            This proposal is a starting point, not a final answer.
          </h3>
          <p
            style={{
              fontSize: 13,
              fontWeight: 300,
              color: 'rgba(255,255,255,0.5)',
              lineHeight: 1.85,
              maxWidth: 700,
              marginBottom: 12,
            }}
          >
            All routes, corridors, and line designations are proposals subject to revision.
            Routes may be added, modified, or removed depending on actual commuter demand,
            road conditions, right-of-way constraints, and the evolving needs of Metro
            Manila&apos;s residents.
          </p>
          <p
            style={{
              fontSize: 13,
              fontWeight: 300,
              color: 'rgba(255,255,255,0.5)',
              lineHeight: 1.85,
              maxWidth: 700,
              marginBottom: 12,
            }}
          >
            This plan was built from observation, research, and citizen-level analysis —
            not from engineering surveys or official feasibility studies. Any actual
            implementation would require rigorous technical study, public consultation,
            and formal planning processes.
          </p>
          <p
            style={{
              fontSize: 13,
              fontWeight: 300,
              color: 'rgba(255,255,255,0.7)',
              fontStyle: 'italic',
              lineHeight: 1.85,
              maxWidth: 700,
            }}
          >
            For public discussion and advocacy only. Not for sale. Not for political use.
            Version 4.1 — June 2026.
          </p>
        </div>
      </div>

      {/* Footer */}
      <footer
        style={{
          background: 'var(--ink-surface)',
          borderTop: '1px solid rgba(255,255,255,0.06)',
          padding: '36px 40px',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: 20,
        }}
      >
        <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
          <div
            style={{
              fontFamily: 'var(--font-serif)',
              fontSize: 26,
              color: 'white',
              letterSpacing: '-0.02em',
            }}
          >
            MBT
          </div>
          <div style={{ fontSize: 11, color: 'rgba(255,255,255,0.3)', letterSpacing: '0.06em' }}>
            Manila Busway Transit · mbt.ph
          </div>
          <div style={{ fontSize: 11, color: 'rgba(255,255,255,0.3)', marginTop: 4 }}>
            Carlo Corcuera ·{' '}
            <a
              href="mailto:carlo@mbt.ph"
              style={{ fontSize: 13, fontWeight: 500, color: 'var(--l6)', textDecoration: 'none' }}
            >
              carlo@mbt.ph
            </a>
          </div>
        </div>

        <div
          style={{
            textAlign: 'right',
          }}
        >
          <div
            style={{
              display: 'flex',
              gap: 16,
              marginBottom: 8,
              flexWrap: 'wrap',
              justifyContent: 'flex-end',
            }}
          >
            {[
              { href: '/problem', label: 'The Problem' },
              { href: '/lines', label: 'The Lines' },
              { href: '/why', label: 'Why BRT' },
              { href: '/gateways', label: 'Gateways' },
              { href: '/about', label: 'About' },
            ].map((link) => (
              <Link
                key={link.href}
                href={link.href}
                style={{
                  fontSize: 11,
                  letterSpacing: '0.12em',
                  textTransform: 'uppercase',
                  color: 'rgba(255,255,255,0.35)',
                  textDecoration: 'none',
                  transition: 'color 0.2s',
                }}
                onMouseEnter={(e) => { e.currentTarget.style.color = 'rgba(255,255,255,0.8)'; }}
                onMouseLeave={(e) => { e.currentTarget.style.color = 'rgba(255,255,255,0.35)'; }}
              >
                {link.label}
              </Link>
            ))}
            <Link
              href="/routes"
              style={{
                fontSize: 11,
                letterSpacing: '0.12em',
                textTransform: 'uppercase',
                color: 'rgba(255,255,255,0.35)',
                textDecoration: 'none',
                transition: 'color 0.2s',
              }}
              onMouseEnter={(e) => { e.currentTarget.style.color = 'rgba(255,255,255,0.8)'; }}
              onMouseLeave={(e) => { e.currentTarget.style.color = 'rgba(255,255,255,0.35)'; }}
            >
              Routes
            </Link>
            <a
              href="/mbt-proposal-v4.2.pdf"
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => track('download_pdf', { location: 'footer' })}
              style={{
                fontSize: 11,
                letterSpacing: '0.12em',
                textTransform: 'uppercase',
                color: 'rgba(255,255,255,0.35)',
                textDecoration: 'none',
                transition: 'color 0.2s',
              }}
              onMouseEnter={(e) => { e.currentTarget.style.color = 'rgba(255,255,255,0.8)'; }}
              onMouseLeave={(e) => { e.currentTarget.style.color = 'rgba(255,255,255,0.35)'; }}
            >
              Full Proposal
            </a>
          </div>
          <div style={{ fontSize: 10, color: 'rgba(255,255,255,0.2)' }}>
            Conceived 2019 · Connecting every Juan, wherever in Metro Manila.
          </div>
        </div>
      </footer>
    </>
  );
}
