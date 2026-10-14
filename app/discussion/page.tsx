import type { Metadata } from 'next';
import { pageMetadata } from '@/lib/seo';
import React from 'react';
import Link from 'next/link';
import FadeIn from '@/components/FadeIn';
import PageHeader from '@/components/PageHeader';

export const metadata: Metadata = pageMetadata({
  title: 'Discussion — Carlo\'s Take on MBT',
  description:
    'Personal thoughts from the author — on urban planning, the car-centric city, what the government has done, and why this proposal still exists.',
  path: '/discussion',
});

// `id` is the shareable anchor, e.g. mbt.ph/discussion#ai — keep ids stable once published
const THOUGHTS: { id: string; label: string; heading: string; body: React.ReactNode[] }[] = [
  {
    id: 'urban-planning',
    label: 'On urban planning',
    heading: 'We have been acting like it is the first time. We are not.',
    body: [
      'Metro Manila is not the first city to face this problem — not even close. Cities around the world have already solved it, or are in the process of solving it. What frustrates me is that we keep acting as if there is no roadmap to follow. There is. We are late, but as the saying goes — it is better late than never.',
      'We are actually in the right position to make good decisions. The data exists. The case studies exist. Other cities have already made the mistakes so we do not have to. The question is whether we choose to use that knowledge or continue to rediscover it on our own.',
    ],
  },
  {
    id: 'cars',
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
    id: 'government',
    label: 'On government action',
    heading: 'From 2019 to now — what are the answers, and do they work?',
    body: [
      'I ask this genuinely, not as an attack. The NSCR is on its way. The subway ROW issue has been resolved. The North Triangle Common Station — I heard a consortium has been completed. These are real moves and I acknowledge them.',
      'But for the daily commuter in 2026, the question is still the same: does it work yet? If yes — beautiful. If not — are we not supposed to move forward and try better solutions alongside what is already being built?',
      'MBT is not a replacement for the subway or the railway. It is a complement — something that can be built and running while the bigger infrastructure takes shape over the next decade.',
    ],
  },
  {
    id: 'corridors',
    label: 'On the new busway corridors · October 2026',
    heading: 'C5, Quezon Avenue, and even Ortigas–Aurora.',
    body: [
      <>
        As of writing this, the{' '}
        <a
          href="https://mb.com.ph/2026/10/08/dotr-eyes-new-brt-systems-along-c5-quezon-avenue-ortigas-aurora"
          target="_blank"
          rel="noopener noreferrer"
          style={{ color: 'inherit', textDecoration: 'underline', textUnderlineOffset: 3 }}
        >
          Department of Transportation is studying the possible implementation
        </a>{' '}
        &mdash; and I say, thank God. Thanks to the Father Almighty, who gifted our transportation planners
        enough vision to expand the EDSA Busway.
      </>,
      <>
        These identified routes are even included in this proposal: Line 3 (Orange Line), Line 2
        (Red Line), and Lines 6 &amp; 7 (Blue &amp; Violet). I hope it indeed translates into an
        actual project, and not just a paper victory for the{' '}
        <a
          href="https://www.philstar.com/nation/2026/10/09/2561980/dotr-build-new-busways-c5-quezon-ave-ortigas"
          target="_blank"
          rel="noopener noreferrer"
          style={{ color: 'inherit', textDecoration: 'underline', textUnderlineOffset: 3 }}
        >
          ASEAN Transportation Forum
        </a>
        , where it was announced.
      </>,
      'Since they are now looking at the main routes, I personally pray to the Father Almighty, the Creator of heaven and earth, of all things visible and invisible, that they will also visit the secondary and tertiary lines, as these routes are the real game changer aside from the BRT routes themselves.',
      <span key="sources" style={{ display: 'block', fontSize: 12, lineHeight: 1.8, color: 'var(--ink3)' }}>
        <span style={{ display: 'block', letterSpacing: '0.12em', textTransform: 'uppercase', fontSize: 10, marginBottom: 4 }}>
          Sources
        </span>
          <span key="Manila Bulletin" style={{ display: 'block' }}>
            [1] Manila Bulletin &mdash;{' '}
            <a href="https://mb.com.ph/2026/10/08/dotr-eyes-new-brt-systems-along-c5-quezon-avenue-ortigas-aurora" target="_blank" rel="noopener noreferrer" style={{ color: 'inherit', textDecoration: 'underline', textUnderlineOffset: 3 }}>
              DOTr eyes new BRT systems along C5, Quezon Avenue, Ortigas-Aurora
            </a>
            , Oct 8, 2026
          </span>
          <span key="The Philippine Star" style={{ display: 'block' }}>
            [2] The Philippine Star &mdash;{' '}
            <a href="https://www.philstar.com/nation/2026/10/09/2561980/dotr-build-new-busways-c5-quezon-ave-ortigas" target="_blank" rel="noopener noreferrer" style={{ color: 'inherit', textDecoration: 'underline', textUnderlineOffset: 3 }}>
              DOTr to build new busways in C5, Quezon Ave, Ortigas
            </a>
            , Oct 9, 2026
          </span>
          <span key="Top Gear Philippines" style={{ display: 'block' }}>
            [3] Top Gear Philippines &mdash;{' '}
            <a href="https://www.topgear.com.ph/news/motoring-news/dotr-c5-qave-ortigas-busway-study-a6941-20261009" target="_blank" rel="noopener noreferrer" style={{ color: 'inherit', textDecoration: 'underline', textUnderlineOffset: 3 }}>
              DOTr to study feasibility of C5, Quezon Ave, and Ortigas busways
            </a>
            , Oct 9, 2026
          </span>
      </span>,
    ],
  },
  {
    id: 'continuing',
    label: 'On continuing',
    heading: 'I would have stopped if the numbers were decreasing. They are not.',
    body: [
      'The number of people affected keeps growing. Every time I visit another city and see a functioning transit system, I am reminded of how achievable this actually is. The answer is not complicated: build more subways, build more trains. And if that future arrives — if Metro Manila one day has a complete rail network — then Manila Busway Transit may no longer be necessary.',
      'I have made peace with that. The goal was never MBT. The goal was always the commuter.',
      <><s>I have also never submitted this proposal directly to any government office — not yet, at least. But I want to. Especially this newer version.</s> The idea is not terrible. Sometimes I think that what the government and private entities have been attempting in Metro Manila is actually harder to pull off than what MBT is proposing.</>,
    ],
  },
  {
    id: 'ai',
    label: 'On using AI',
    heading: 'I started writing this before the rise of AI.',
    body: [
      'Yes, I utilized Artificial Intelligence in building this project. The actual website, the layout, and some title boards are made with the help of AI. I won\u2019t hide that.',
      <>
        To be clear as well, the network map, the transit map, and the visuals are done by
        myself and are not a byproduct of any prompt generation by any AI model &mdash; and neither
        are the routes, the stops, and the stations. They come from my personal experiences living
        within Metro Manila and visiting other cities outside our beloved country. To further
        support this claim, I even added a{' '}
        <Link href="/transparency" style={{ color: 'inherit', textDecoration: 'underline', textUnderlineOffset: 3 }}>
          Transparency Board
        </Link>
        , which cites my earlier writings to the Department of Transportation about Metro Busway
        Transit, the earlier name of this project.
      </>,
      'Also, this is done only by myself. No private conglomerate, no financier, just a pure passion project for the betterment of our region. Isn\u2019t that what AI should be for \u2014 to improve our lives, not to hold us back? Lastly, to those who will discount the project\u2019s vision just because it\u2019s done with AI: it\u2019s fine. But I started writing this before the rise of AI.',
      <Link key="transparency-link" href="/transparency" style={{ fontSize: 12, letterSpacing: '0.12em', textTransform: 'uppercase', color: 'var(--ink)', textDecoration: 'none' }}>
        See the Transparency Board &rarr;
      </Link>,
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

        .essay-section { scroll-margin-top: calc(var(--nav-h) + 24px); }
        .essay-anchor { display: block; text-decoration: none; }
        .essay-anchor-hash { opacity: 0; transition: opacity 0.15s; }
        .essay-anchor:hover .essay-anchor-hash,
        .essay-anchor:focus-visible .essay-anchor-hash { opacity: 1; }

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
        {THOUGHTS.map((thought) => (
          <FadeIn key={thought.id}>
            <div id={thought.id} className="essay-section">
              {/* The label doubles as the essay's permalink, so it can be copied and shared */}
              <a href={`#${thought.id}`} className="essay-section-label essay-anchor">
                {thought.label}
                <span className="essay-anchor-hash" aria-hidden> #</span>
              </a>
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
