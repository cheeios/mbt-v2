import type { Metadata } from 'next';
import type React from 'react';
import { TbFileTypePdf } from 'react-icons/tb';
import { pageMetadata, jsonLd, SITE_URL, AUTHOR } from '@/lib/seo';
import FadeIn from '@/components/FadeIn';
import PageHeader from '@/components/PageHeader';
import SecLabel from '@/components/SecLabel';
import { h2Style, bodyTextStyle } from '@/lib/page-styles';
import { TRANSPARENCY, KIND_LABEL, type TransparencyKind } from '@/data/transparency';

export const metadata: Metadata = pageMetadata({
  title: 'Transparency Board — Agency Replies',
  description:
    'DOTr, DPWH and MMDA replies to the Manila Busway Transit BRT proposal — from DOTr’s 2020 review to 2026, dated, summarized and published on the record.',
  path: '/transparency',
  ogTitle: 'MBT Transparency Board — DOTr, DPWH & MMDA replies to the BRT proposal',
});

const AGENCY_NAME: Record<string, string> = {
  DOTr: 'Department of Transportation',
  DPWH: 'Department of Public Works and Highways',
  MMDA: 'Metropolitan Manila Development Authority',
};

// Describes each published letter as a document from a government agency, so search
// engines understand the page as a dated record rather than plain prose
const JSON_LD = {
  '@context': 'https://schema.org',
  '@type': 'CollectionPage',
  name: 'MBT Transparency Board',
  url: `${SITE_URL}/transparency`,
  about: { '@type': 'CreativeWork', name: 'Manila Busway Transit (MBT) — Metro Manila BRT proposal', url: SITE_URL },
  author: { '@type': 'Person', name: AUTHOR },
  hasPart: TRANSPARENCY.filter((e) => e.pdf).map((e) => ({
    '@type': 'DigitalDocument',
    name: e.title,
    description: e.summary,
    dateCreated: e.date,
    encodingFormat: 'application/pdf',
    url: `${SITE_URL}${e.pdf!.href}`,
    publisher: { '@type': 'GovernmentOrganization', name: AGENCY_NAME[e.agency] ?? e.agency },
  })),
};

const KIND_COLOR: Record<TransparencyKind, string> = {
  review: '#7B3FA0',
  referral: '#F07020',
  reply: '#2D9E5F',
};

const agencies = new Set(TRANSPARENCY.map((e) => e.agency));
const documents = TRANSPARENCY.filter((e) => e.pdf).length;
const firstYear = TRANSPARENCY[0].date.slice(0, 4);
const latest = TRANSPARENCY[TRANSPARENCY.length - 1];

const STATS = [
  { value: String(agencies.size), label: 'Agencies on record' },
  { value: String(documents), label: 'Documents published' },
  { value: firstYear, label: 'On DOTr’s record since' },
];

const actionStyle: React.CSSProperties = {
  display: 'inline-flex',
  alignItems: 'center',
  gap: 6,
  fontSize: 10,
  letterSpacing: '0.12em',
  textTransform: 'uppercase',
  color: 'var(--ink)',
  textDecoration: 'none',
  padding: '7px 12px',
  border: '1px solid var(--border)',
  borderRadius: 2,
};

export default function TransparencyPage() {
  return (
    <>
      <style>{`
        .tb-pad { max-width: 1100px; margin: 0 auto; padding: 40px 20px 60px; }
        @media (min-width: 640px) { .tb-pad { padding: 60px 40px 80px; } }
        .tb-entry { display: grid; grid-template-columns: 150px 1fr; gap: 28px; }
        @media (max-width: 640px) { .tb-entry { grid-template-columns: 1fr; gap: 8px; } }
      `}</style>

      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(JSON_LD)} />
      <PageHeader group="Context" prev={{ label: 'Discussion', href: '/discussion' }} />

      {/* ── Intro ─────────────────────────────────────────────── */}
      <section style={{ background: 'var(--white)' }}>
        <div className="tb-pad">
          <SecLabel>Transparency board</SecLabel>
          <div
            className="two-col-grid"
            style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 60, alignItems: 'start' }}
          >
            <FadeIn>
              <h1 style={h2Style}>
                Every reply,<br />on the record.
              </h1>
            </FadeIn>
            <FadeIn>
              <div style={bodyTextStyle}>
                <p>
                  MBT has been in front of the agencies that would have to build it since
                  2020. This board keeps the record of what they said back — the reviews, the
                  referrals and the replies.
                </p>
                <p style={{ marginTop: 16 }}>
                  Letters are published as received, with signatures and personal contact
                  details redacted. Names and official titles are kept. Nothing here is
                  published to shame anyone — every agency that wrote back is credited for
                  doing so.
                </p>
              </div>
            </FadeIn>
          </div>

          {/* Stats */}
          <div
            className="three-col-grid"
            style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 2, marginTop: 56 }}
          >
            {STATS.map((s) => (
              <div key={s.label} style={{ background: 'var(--bg2)', padding: '24px 24px 20px' }}>
                <div style={{ fontFamily: 'var(--font-serif)', fontSize: 40, lineHeight: 1 }}>{s.value}</div>
                <div
                  style={{
                    fontSize: 10,
                    letterSpacing: '0.15em',
                    textTransform: 'uppercase',
                    color: 'var(--ink3)',
                    marginTop: 10,
                  }}
                >
                  {s.label}
                </div>
              </div>
            ))}
          </div>
          <div style={{ fontSize: 11, color: 'var(--ink3)', marginTop: 12 }}>
            Last updated <time dateTime={latest.date}>{latest.dateLabel}</time>
          </div>
        </div>
      </section>

      {/* ── Timeline ──────────────────────────────────────────── */}
      <section style={{ borderTop: '1px solid var(--border)' }}>
        <div className="tb-pad">
          <SecLabel as="h2">Timeline</SecLabel>
          <ol style={{ listStyle: 'none', margin: 0, padding: 0 }}>
            {TRANSPARENCY.map((e, i) => (
              <li
                key={e.date + e.title}
                className="tb-entry"
                style={{
                  paddingBottom: 40,
                  marginBottom: i < TRANSPARENCY.length - 1 ? 40 : 0,
                  borderBottom: i < TRANSPARENCY.length - 1 ? '1px solid var(--border)' : 'none',
                }}
              >
                {/* Date + kind */}
                <div>
                  <time
                    dateTime={e.date}
                    style={{
                      display: 'block',
                      fontSize: 10,
                      letterSpacing: '0.2em',
                      textTransform: 'uppercase',
                      color: 'var(--ink3)',
                    }}
                  >
                    {e.dateLabel}
                  </time>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginTop: 10 }}>
                    <span
                      style={{
                        width: 9,
                        height: 9,
                        borderRadius: '50%',
                        background: KIND_COLOR[e.kind],
                        flexShrink: 0,
                      }}
                    />
                    <span style={{ fontSize: 11, color: 'var(--ink2)' }}>
                      {KIND_LABEL[e.kind]} · {e.agency}
                    </span>
                  </div>
                </div>

                {/* Body */}
                <FadeIn>
                  <h3 style={{ fontSize: 18, fontWeight: 500, lineHeight: 1.35, color: 'var(--ink)' }}>
                    {e.title}
                  </h3>
                  {e.from && (
                    <div style={{ fontSize: 12, color: 'var(--ink3)', marginTop: 6 }}>{e.from}</div>
                  )}
                  <p style={{ ...bodyTextStyle, fontSize: 14, marginTop: 14, maxWidth: 680 }}>{e.summary}</p>
                  {e.quotes?.map((q) => (
                    <blockquote
                      key={q}
                      style={{
                        margin: '16px 0 0',
                        paddingLeft: 16,
                        borderLeft: `2px solid ${KIND_COLOR[e.kind]}`,
                        fontFamily: 'var(--font-serif)',
                        fontStyle: 'italic',
                        fontSize: 16,
                        lineHeight: 1.5,
                        color: 'var(--ink)',
                        maxWidth: 640,
                      }}
                    >
                      &ldquo;{q}&rdquo;
                    </blockquote>
                  ))}
                  {e.pdf && (
                    <div style={{ marginTop: 20 }}>
                      <a href={e.pdf.href} target="_blank" rel="noopener noreferrer" style={actionStyle}>
                        <TbFileTypePdf size={14} aria-hidden />
                        {e.pdf.label}
                      </a>
                    </div>
                  )}
                </FadeIn>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ── How this is published ─────────────────────────────── */}
      <section style={{ background: 'var(--bg2)', borderTop: '1px solid var(--border)' }}>
        <div className="tb-pad">
          <SecLabel as="h2">How these are published</SecLabel>
          <div
            className="three-col-grid"
            style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 32 }}
          >
            {[
              {
                label: 'Redacted, not edited.',
                body: 'Signatures, initials and personal contact details are blacked out. The text of every letter is otherwise unchanged.',
              },
              {
                label: 'Officials named in their role.',
                body: 'Names and titles of the officials who signed are kept — they acted in their official capacity.',
              },
              {
                label: 'Only what documents the record.',
                body: 'The 2020 DOTr memo is published because it shows MBT was already before the Department by June 2020. Copies of the proposal and routing slips sent back with replies are not.',
              },
            ].map((c) => (
              <div key={c.label}>
                <div style={{ fontSize: 14, fontWeight: 500, marginBottom: 8 }}>{c.label}</div>
                <div style={{ fontSize: 13, fontWeight: 300, lineHeight: 1.75, color: 'var(--ink2)' }}>{c.body}</div>
              </div>
            ))}
          </div>
          <p style={{ fontSize: 13, fontWeight: 300, lineHeight: 1.75, color: 'var(--ink2)', marginTop: 32 }}>
            Corrections and takedown requests from any agency or person named here are welcome at{' '}
            <a href="mailto:carlo@mbt.ph" style={{ color: 'var(--ink)' }}>carlo@mbt.ph</a>.
          </p>
        </div>
      </section>
    </>
  );
}
