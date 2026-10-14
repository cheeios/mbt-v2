import type { Metadata } from 'next';
import { pageMetadata } from '@/lib/seo';
import React from 'react';
import FadeIn from '@/components/FadeIn';
import PageHeader from '@/components/PageHeader';

export const metadata: Metadata = pageMetadata({
  title: 'Discussion — Carlo\'s Take on MBT',
  description:
    'Personal thoughts from the author — on urban planning, the car-centric city, what the government has done, and why this proposal still exists.',
  path: '/discussion',
});

const THOUGHTS: { label: string; heading: string; body: React.ReactNode[] }[] = [
  {
    label: 'On urban planning',
    heading: 'We have been acting like it is the first time. We are not.',
    body: [
      'Metro Manila is not the first city to face this problem — not even close. Cities around the world have already solved it, or are in the process of solving it. What frustrates me is that we keep acting as if there is no roadmap to follow. There is. We are late, but as the saying goes — it is better late than never.',
      'We are actually in the right position to make good decisions. The data exists. The case studies exist. Other cities have already made the mistakes so we do not have to. The question is whether we choose to use that knowledge or continue to rediscover it on our own.',
    ],
  },
  {
    label: 'On the car question',
    heading: 'I do not use public transportation. And that is exactly the problem.',
    body: [
      'I will be upfront: I have been working from home ever since. I do not ride public transit daily. But I want to be honest about why — because I think it is the same reason millions of Filipinos opt for private vehicles instead.',
      'The system was not built for them. Car-centric policy did not just fill the roads with cars — it made public transportation so unreliable that choosing it feels like a sacrifice, not a commute. And if someone who genuinely cares about this issue is still not on the bus, what does that say about the millions who do not?',
      'The number of commuters today is already overwhelming the system. Imagine if more people who currently rely on private cars actually shifted to public transit. The demand is already there. The infrastructure is not.',
      'Every Filipino I know who has been to Taipei, Singapore, or Hong Kong has taken the train. Not because they had no choice — but because it worked well enough that they never even thought about driving. These are not distant cultures. They eat similar food, they are relatively close neighbors, and the urban conditions are not that different. Yet they managed to build transit systems that their own people actually use. So I do not understand why we keep acting like it cannot work here.',
    ],
  },
  {
    label: 'On government action',
    heading: 'From 2019 to now — what are the answers, and do they work?',
    body: [
      'I ask this genuinely, not as an attack. The NSCR is on its way. The subway ROW issue has been resolved. The North Triangle Common Station — I heard a consortium has been completed. These are real moves and I acknowledge them.',
      'But for the daily commuter in 2026, the question is still the same: does it work yet? If yes — beautiful. If not — are we not supposed to move forward and try better solutions alongside what is already being built?',
      'MBT is not a replacement for the subway or the railway. It is a complement — something that can be built and running while the bigger infrastructure takes shape over the next decade.',
    ],
  },
  {
    label: 'On continuing',
    heading: 'I would have stopped if the numbers were decreasing. They are not.',
    body: [
      'The number of people affected keeps growing. Every time I visit another city and see a functioning transit system, I am reminded of how achievable this actually is. The answer is not complicated: build more subways, build more trains. And if that future arrives — if Metro Manila one day has a complete rail network — then Manila Busway Transit may no longer be necessary.',
      'I have made peace with that. The goal was never MBT. The goal was always the commuter.',
      <><s>I have also never submitted this proposal directly to any government office — not yet, at least. But I want to. Especially this newer version.</s> The idea is not terrible. Sometimes I think that what the government and private entities have been attempting in Metro Manila is actually harder to pull off than what MBT is proposing.</>,
    ],
  },
];

export default function DiscussionPage() {
  return (
    <>
      <PageHeader
        group="Context"
        prev={{ label: 'Gateways', href: '/gateways' }}
        next={{ label: 'About', href: '/about' }}
      />

      <style>{`
        .essay-wrap {
          max-width: 680px;
          margin: 0 auto;
          padding: 72px 24px 100px;
        }
        @media (min-width: 768px) {
          .essay-wrap {
            padding: 96px 40px 120px;
          }
        }

        .essay-opening-label {
          font-size: 10px;
          letter-spacing: 0.2em;
          text-transform: uppercase;
          color: var(--ink3);
          margin-bottom: 28px;
        }

        .essay-lede {
          font-family: var(--font-serif);
          font-size: clamp(30px, 5vw, 48px);
          line-height: 1.1;
          letter-spacing: -0.02em;
          color: var(--ink);
          margin-bottom: 28px;
        }

        .essay-intro {
          font-size: 16px;
          font-weight: 300;
          color: var(--ink2);
          line-height: 1.9;
          margin-bottom: 0;
          padding-bottom: 64px;
          border-bottom: 1px solid var(--border);
        }

        .essay-section {
          padding: 64px 0;
          border-bottom: 1px solid var(--border);
        }
        .essay-section:last-child {
          border-bottom: none;
          padding-bottom: 0;
        }

        .essay-section-label {
          font-size: 10px;
          letter-spacing: 0.2em;
          text-transform: uppercase;
          color: var(--ink3);
          margin-bottom: 20px;
        }

        .essay-section-heading {
          font-family: var(--font-serif);
          font-size: clamp(20px, 3vw, 28px);
          line-height: 1.25;
          letter-spacing: -0.01em;
          color: var(--ink);
          margin-bottom: 28px;
        }

        .essay-body p {
          font-size: 15px;
          font-weight: 300;
          color: var(--ink2);
          line-height: 1.9;
          margin: 0 0 20px;
        }
        .essay-body p:last-child {
          margin-bottom: 0;
        }

        .essay-closing {
          background: var(--ink-surface);
          padding: 72px 24px;
        }
        @media (min-width: 768px) {
          .essay-closing {
            padding: 80px 40px;
          }
        }
        .essay-closing-inner {
          max-width: 680px;
          margin: 0 auto;
        }
        .essay-closing-label {
          font-size: 10px;
          letter-spacing: 0.2em;
          text-transform: uppercase;
          color: rgba(255,255,255,0.3);
          margin-bottom: 28px;
        }
        .essay-closing-quote {
          font-family: var(--font-serif);
          font-style: italic;
          font-size: clamp(18px, 2.5vw, 26px);
          color: white;
          line-height: 1.6;
          margin-bottom: 28px;
        }
        .essay-closing-sub {
          font-size: 14px;
          font-weight: 300;
          color: rgba(255,255,255,0.45);
          line-height: 1.8;
          margin-bottom: 36px;
        }
      `}</style>

      {/* ── Essay body ──────────────────────────────────────────── */}
      <div className="essay-wrap">

        {/* Opening */}
        <FadeIn>
          <div className="essay-opening-label">From the author — Carlo Corcuera</div>
          <h1 className="essay-lede">These are my thoughts. Not the proposal&apos;s — mine.</h1>
          <p className="essay-intro">
            Everything else on this site is the proposal — structured, referenced, designed
            to make an argument. This page is different. This is where I speak for myself,
            without the polish. No AI voice, no editorial filter. Just what I actually think.
          </p>
        </FadeIn>

        {/* Sections */}
        {THOUGHTS.map((thought, i) => (
          <FadeIn key={i}>
            <div className="essay-section">
              <div className="essay-section-label">{thought.label}</div>
              <h2 className="essay-section-heading">{thought.heading}</h2>
              <div className="essay-body">
                {thought.body.map((para, j) => (
                  <p key={j}>{para}</p>
                ))}
              </div>
            </div>
          </FadeIn>
        ))}

      </div>

      {/* ── Closing / Invitation ──────────────────────────────── */}
      <div className="essay-closing">
        <div className="essay-closing-inner">
          <FadeIn>
            <div className="essay-closing-label">An open invitation</div>
            <div className="essay-closing-quote">
              I hope commuters, planners, and thinkers read this — and write back.
              I am curious what you think. This network belongs to Metro Manila,
              and Metro Manila should have the final say.
            </div>
            <p className="essay-closing-sub">
              If you have feedback, corrections, or a perspective I have missed — I want to know.
              Reach out directly.
            </p>
            <a
              href="mailto:carlo@mbt.ph"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 8,
                padding: '12px 24px',
                background: 'var(--l2)',
                color: 'white',
                fontSize: 11,
                fontWeight: 500,
                letterSpacing: '0.12em',
                textTransform: 'uppercase',
                textDecoration: 'none',
                borderRadius: 2,
              }}
            >
              Write to Carlo → carlo@mbt.ph
            </a>
          </FadeIn>
        </div>
      </div>

      {/* ── Bottom nav ────────────────────────────────────────── */}
      <div
        style={{
          borderTop: '1px solid var(--border)',
          padding: '40px',
          maxWidth: 1100,
          margin: '0 auto',
          display: 'flex',
          justifyContent: 'space-between',
        }}
      >
        <a
          href="/gateways"
          style={{
            fontSize: 12,
            fontWeight: 500,
            letterSpacing: '0.1em',
            textTransform: 'uppercase',
            color: 'var(--ink3)',
            textDecoration: 'none',
          }}
        >
          ← Gateways
        </a>
        <a
          href="/about"
          style={{
            fontSize: 12,
            fontWeight: 500,
            letterSpacing: '0.1em',
            textTransform: 'uppercase',
            color: 'var(--ink)',
            textDecoration: 'none',
          }}
        >
          Next: About →
        </a>
      </div>
    </>
  );
}
