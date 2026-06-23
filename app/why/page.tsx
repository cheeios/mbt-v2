import type { Metadata } from 'next';
import FadeIn from '@/components/FadeIn';
import PageHeader from '@/components/PageHeader';
import SecLabel from '@/components/SecLabel';
import { h2Style } from '@/lib/page-styles';

export const metadata: Metadata = {
  title: 'Why BRT — The Case for Bus Rapid Transit',
  description:
    'BRT mirrors railway logic exactly — median stations, dedicated lanes, high-capacity buses. If building a subway takes a generation, we need a solution that works in this one.',
};

export default function WhyPage() {
  return (
    <>
      <PageHeader
        group="The Solution"
        prev={{ label: 'The Lines', href: '/lines' }}
        next={{ label: 'Jeepney', href: '/jeepney' }}
      />

      <section style={{ padding: '0 0 100px', background: 'var(--ink-surface)', color: 'white' }}>
        <div style={{ maxWidth: 1100, margin: '0 auto', padding: '60px 40px 0' }}>
          <SecLabel dark>The case for BRT</SecLabel>
          <div
            className="two-col-grid"
            style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 60, alignItems: 'start' }}
          >
            <FadeIn>
              <h1 style={{ ...h2Style, color: 'white' }}>
                If building a subway takes a generation, we need a solution that works in this one.
              </h1>
            </FadeIn>
            <div style={{ paddingTop: 8 }}>
              <FadeIn>
                <p
                  style={{
                    fontSize: 14,
                    fontWeight: 300,
                    color: 'rgba(255,255,255,0.55)',
                    lineHeight: 1.85,
                  }}
                >
                  Bus Rapid Transit is not a compromise. BRT mirrors railway logic exactly — median
                  stations, dedicated lanes, high-capacity buses. Cities like Bogotá, Curitiba,
                  Jakarta, and Bangkok have proven it delivers rail-level capacity on roads that
                  already exist. Manila already proved it on EDSA. The question is when — not if —
                  the other six corridors follow.
                </p>
                <div
                  style={{
                    marginTop: 24,
                    padding: '20px 24px',
                    background: 'rgba(255,255,255,0.06)',
                  }}
                >
                  <div
                    style={{
                      fontSize: 11,
                      letterSpacing: '0.15em',
                      textTransform: 'uppercase',
                      color: 'rgba(255,255,255,0.3)',
                      marginBottom: 8,
                    }}
                  >
                    Compare
                  </div>
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'baseline',
                      gap: 16,
                      flexWrap: 'wrap',
                    }}
                  >
                    <div>
                      <div
                        style={{
                          fontFamily: 'var(--font-serif)',
                          fontSize: 32,
                          color: 'var(--l1)',
                        }}
                      >
                        ₱17–36B
                      </div>
                      <div
                        style={{
                          fontSize: 11,
                          color: 'rgba(255,255,255,0.35)',
                          marginTop: 2,
                        }}
                      >
                        MBT Phase 1 rough estimate
                      </div>
                    </div>
                    <div style={{ fontSize: 24, color: 'rgba(255,255,255,0.2)' }}>vs</div>
                    <div>
                      <div
                        style={{
                          fontFamily: 'var(--font-serif)',
                          fontSize: 32,
                          color: 'rgba(255,255,255,0.4)',
                        }}
                      >
                        ₱355B+
                      </div>
                      <div
                        style={{
                          fontSize: 11,
                          color: 'rgba(255,255,255,0.35)',
                          marginTop: 2,
                        }}
                      >
                        Metro Manila Subway (33km)
                      </div>
                    </div>
                  </div>
                </div>
              </FadeIn>
            </div>
          </div>
          <div
            className="three-col-grid"
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(3, 1fr)',
              gap: 2,
              marginTop: 48,
            }}
          >
            {[
              {
                color: 'var(--l1)',
                title: 'Faster to deploy',
                body: 'BRT uses existing roads with lane reconfiguration, median platforms, and dedicated signals — a fraction of the timeline and cost of underground rail. Implementation in months, not decades.',
              },
              {
                color: 'var(--l5)',
                title: 'Rail-comparable capacity',
                body: 'Articulated buses carry 140–150 passengers. A BRT corridor with signal priority can move 20,000+ passengers per hour per direction — comparable to light rail at a fraction of the cost.',
              },
              {
                color: 'var(--l6)',
                title: 'Designed to connect, not compete',
                body: 'MBT eliminates duplicate stops where LRT and MRT already operate. One beep card. One network. It extends existing rail — and when the subway arrives, the connections between different modes of transportation become even stronger.',
              },
            ].map((card) => (
              <div
                key={card.title}
                style={{
                  background: 'rgba(255,255,255,0.05)',
                  borderTop: `3px solid ${card.color}`,
                  padding: '32px 28px',
                }}
              >
                <h3
                  style={{
                    fontSize: 14,
                    fontWeight: 500,
                    color: 'white',
                    marginBottom: 10,
                  }}
                >
                  {card.title}
                </h3>
                <p
                  style={{
                    fontSize: 13,
                    fontWeight: 300,
                    color: 'rgba(255,255,255,0.45)',
                    lineHeight: 1.75,
                  }}
                >
                  {card.body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Essay Section */}
      <section>
        <div style={{ padding: '60px 40px 80px', maxWidth: 1100, margin: '0 auto' }}>
          <SecLabel>Philippines vs SEA, Filipinos vs. Filipinos</SecLabel>
          <div
            className="two-col-grid"
            style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 60, alignItems: 'start' }}
          >
            {/* LEFT column */}
            <div style={{ fontSize: 14, lineHeight: 1.9, color: 'var(--ink)', fontWeight: 400, fontFamily: '"Times New Roman", Times, serif', textAlign: 'justify' }}>
              <p>
                <span style={{ float: 'left', fontSize: 67, lineHeight: 0.78, paddingRight: 6, marginTop: 4, fontFamily: '"Times New Roman", Times, serif', fontWeight: 700 }}>I</span>n
                an article last December 2025, the Philippines saw a 2.16% drop in tourist arrivals cited by the tourism
                department,<sup style={{ fontSize: 9, color: 'var(--ink3)' }}>[1]</sup> and in a Southeast Asia report, Thailand leads the countries in SEA with 32.9 million arrivals,
                followed by Malaysia (26.6M), Vietnam (21.1M), Singapore (16.9M), and Indonesia (14.7M) &mdash; with the
                Philippines ranking 6th with 5.8 million, just 300,000 tourism shy from Cambodia&apos;s 5.5 million.<sup style={{ fontSize: 9, color: 'var(--ink3)' }}>[2]</sup>
              </p>
              <p style={{ marginTop: 14 }}>
                In visiting another country, people have a lot of reasons to do so, others want to learn about culture,
                some want to enjoy their vacation and some pure business too.
              </p>
              <p style={{ marginTop: 14 }}>
                This representation from the decline in tourist arrival may be far from how BRT can solve the problem in
                Metro Manila&apos;s traffic, but it may be one of the underlying reasons why tourists don&apos;t find
                the Philippines as a destination hub.
              </p>
              <p style={{ marginTop: 14 }}>
                Let&apos;s put things into context, 15.6 million are the total arrivals cited by the Bureau of
                Immigration for the year 2025.<sup style={{ fontSize: 9, color: 'var(--ink3)' }}>[3]</sup> And from these numbers, the Department of Tourism recorded approximately
                4.9 million foreign tourists for January to November 2025 alone.<sup style={{ fontSize: 9, color: 'var(--ink3)' }}>[1]</sup>
              </p>
              <p style={{ marginTop: 14 }}>
                Don&apos;t get me wrong, we Filipinos are hospitable, we Filipinos are good communicators but at the
                same time, it is undeniable that we as a country have terrible public transportation. I mean, what&apos;s
                the first means of transportation these tourists are expected to use, especially if all terminals of NAIA
                are not even connected with each other, on top of that, these terminals are not even connected to any mass
                public transportation at all.<sup style={{ fontSize: 9, color: 'var(--ink3)' }}>[4]</sup>
              </p>
              <p style={{ marginTop: 14 }}>
                Again, Metro Manila already represents 14 million people as a population during night time and safely
                assumes 15 million people during day time, plus 4.9 million foreign travelers &mdash; I mean that is a
                total of 19 million numbers alone.
              </p>
              <p style={{ marginTop: 14 }}>
                Okay, okay, we might be overly doing our computation, so let&apos;s make it accurate per se, distributed
                across twelve months, that&apos;s an additional 408,000 passengers per month competing for the same
                broken transportation system.
              </p>
              <p style={{ marginTop: 14 }}>
                I mean, if I were these foreign nationals, I&apos;d rather travel in Metro Manila during the night time
                to have less competition, right? Might as well travel while the rest of the 15 million are taking their
                sleep.
              </p>
              <p style={{ marginTop: 14 }}>
                I mean, Rizal Monument might even be more beautiful during the night? Right?
              </p>
              <p style={{ marginTop: 14 }}>
                The core argument of this paper is to not to hinder long-term solutions that we are building already,
                we recognize that and we acknowledge that, but it&apos;s undeniably hard to imagine living your
                day-to-day lives while waiting for subway lines that will inaugurate at least for the next 5 years, or
                another rail extensions that will open for the next 3 years.
              </p>
              <p style={{ marginTop: 14 }}>
                3 years means 1,095 days, 5 years means 1,825 days.
              </p>
              <p style={{ marginTop: 14 }}>
                This is why we present the belief that the bus system can help ease our long wait. We have been telling
                our commuters to wait for the next 3 years, 4 years, 5 years, but what about their tomorrow? What about
                next week? What about next month? Can we just simply say &mdash; wait for the next rail to open and
                things will be better?
              </p>
              <p style={{ marginTop: 14 }}>
                It&apos;s hard to imagine for us to wait another &ldquo;x&rdquo; amount of days for it to open, but
                assumingly when those pending projects are done &mdash; can we even guarantee that a better public
                transportation is now real? Does the improvement of public transportation lie in completing one subway
                line? One new train line? Or another rail extension plan?
              </p>
            </div>

            {/* RIGHT column */}
            <div style={{ fontSize: 14, lineHeight: 1.9, color: 'var(--ink)', fontWeight: 400, fontFamily: '"Times New Roman", Times, serif', textAlign: 'justify' }}>
              <p>
                Following the Hierarchy of Movement, shows the potential of other modes of transportation.
                Transportation that moves the mass public and not just moves a few. Transportation that serves the
                people and does not create competition.
              </p>
              <p style={{ marginTop: 14 }}>
                But infrastructure alone isn&apos;t the whole answer. Culture plays a significant role too.
              </p>
              <p style={{ marginTop: 14 }}>
                One of the traditions that we have in our transportation culture is &ldquo;para-po&rdquo; culture. If
                we were to explain these to foreign visitors, it is a way of telling the jeepney drivers or even bus
                drivers that we want to get off, wherever we want.
              </p>
              <p style={{ marginTop: 14 }}>
                As much as I want to preserve cultural reference in transportation, this one should be observed on
                tertiary roads, local roads only and not on arterial roads in Metro Manila.
              </p>
              <p style={{ marginTop: 14 }}>
                &lsquo;Falsus in uno, falsus in omnibus&rsquo;, a latin legal maxim that translates to &ldquo;false in
                one thing, false in everything&rdquo;.
              </p>
              <p style={{ marginTop: 14 }}>
                Not that we lie to where we depart, but when we do the &ldquo;para-po&rdquo; culture to someone, then
                we are now mandated to do it to us all, and when we say all, we mean by the 14 million people of this
                region plus the 408,000 tourists per se.
              </p>
              <p style={{ marginTop: 14 }}>
                Imagine the rest of the 14 million are doing their own preferred way of stopping. This has been a long
                tradition that has impacted the transportation sector in Metro Manila. Yes, we cannot deny the fact that
                it is convenient to stop exactly where we want to stop but putting that context in the likes of
                Commonwealth Avenue, Roxas Boulevard, EDSA, a one &ldquo;para-po&rdquo; is enough to affect the
                cars/people behind them and cause traffic, by just doing a one &ldquo;para-po&rdquo;.
              </p>
              <p style={{ marginTop: 14 }}>
                This is exactly why we need to discuss this as a society. Regardless of how beautiful we can create a
                system of transportation, if the &ldquo;para-po&rdquo; still exists in Metro Manila and its major roads
                then we are doomed.
              </p>
              <p style={{ marginTop: 14 }}>
                This should start from us, commuters. We have to believe that sidewalks are designed for us. I know
                it&apos;s tough to walk under the ferocious sunlight of Metro Manila or the gutter level flood when
                &ldquo;Habagat&rdquo; season starts, but as a transportation level, it is a must. Of course engineering
                wise we can fix/better this, right?
              </p>
              <p style={{ marginTop: 14 }}>
                We, people must move and not the bus stations for us. This is not an abuse, this is not even a
                sacrifice, this is the reality of living in the Metro.
              </p>
              <p style={{ marginTop: 14 }}>
                As long as the policy making is designed for a few we will never have a better Metro Manila in terms of
                public transportation, but if we start making a decision that includes the 14 million in mind, it is
                relatively much easier and much better.
              </p>
              <p style={{ marginTop: 14 }}>
                We don&apos;t live in these cities, we are the city yet it must be defined that it does not mean we are
                always right. I firmly believe not all 14 million Filipinos are always right.
              </p>
              <p style={{ marginTop: 14 }}>
                If we simply ask ourselves, would the 14 million people benefit from these actions? If yes, then
                continue and if not then stop.
              </p>
              <p style={{ marginTop: 14 }}>
                Should we park on the sidewalk? Should we load/unload randomly? Should we do &ldquo;para-po&rdquo; in
                Quezon Avenue? Should we build more BRTs? Should we create a network of bus systems?
              </p>
            </div>
          </div>

          {/* References */}
          <div style={{ marginTop: 48, paddingTop: 20, borderTop: '1px solid var(--border)', fontFamily: '"Times New Roman", Times, serif', fontSize: 11, lineHeight: 1.8, color: 'var(--ink3)' }}>
            <p style={{ fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: 8, fontSize: 10 }}>References</p>
            <p>[1] Department of Tourism &mdash; Philippines Tourist Arrivals Drop 2.16%, January&ndash;November 2025. Visitor arrivals fell to 5.235 million from 5.35 million in the same period in 2024. Of these, 4.918 million were foreign tourists. South Korea remained the top source market at 21.66% of total arrivals, though Korean arrivals fell 21% year-on-year. RCBC Chief Economist Michael Ricafort noted the government should improve infrastructure including train systems and the Metro Manila Subway to make travel more convenient for tourists. Via BusinessWorld Online, December 16, 2025, by Justine Irish D. Tabile: <a href="https://bworldonline.com/top-stories/2025/12/16/718969/philippines-sees-2-16-drop-in-tourist-arrivals/" target="_blank" rel="noopener noreferrer" style={{ color: 'var(--ink3)', textDecoration: 'underline' }}>bworldonline.com</a></p>
            <p style={{ marginTop: 4 }}>[2] The Outbox Company &mdash; Southeast Asia Tourism Performance 2025 Recap, March 20, 2026. Southeast Asia&apos;s tourism sector reached approximately 123.9 million total international arrivals across seven key destinations in 2025. Thailand led with 32.97 million arrivals, followed by Malaysia (26.6M), Vietnam (21.1M), Singapore (16.9M), and Indonesia (14.76M). The Philippines ranked 6th with 5.8 million arrivals (&minus;1.5% year-on-year), and Cambodia ranked 7th with 5.5 million (&minus;16.9%). In the Destination Brand Strength Score&trade; 2025, the Philippines ranked last among seven SEA destinations with a score of 119, behind Cambodia (120.2), Vietnam (128.1), Indonesia (132.6), Malaysia (136.2), Thailand (151.3), and Singapore (156.1). Via The Outbox Company: <a href="https://the-outbox.com/sea-tourism-performance-2025-recap/" target="_blank" rel="noopener noreferrer" style={{ color: 'var(--ink3)', textDecoration: 'underline' }}>the-outbox.com</a></p>
            <p style={{ marginTop: 4 }}>[3] Bureau of Immigration &mdash; Total Philippine Arrivals, Full Year 2025. The Bureau of Immigration recorded 15.6 million total passenger arrivals in the Philippines for the full year 2025. This figure includes all categories &mdash; foreign tourists, overseas Filipino workers, balikbayans, and other travelers &mdash; and is distinct from the Department of Tourism&apos;s foreign tourist count. Via ABS-CBN News, January 13, 2026, by Job Manahan: <a href="https://www.abs-cbn.com/news/nation/2026/1/13/bi-records-15-6-million-arrivals-in-ph-in-2025-1632" target="_blank" rel="noopener noreferrer" style={{ color: 'var(--ink3)', textDecoration: 'underline' }}>abs-cbn.com</a></p>
            <p style={{ marginTop: 4 }}>[4] NAIA Terminals Not Connected to Each Other or to Mass Transit. NAIA&apos;s terminals are not connected to each other by walkways, trains, or airside corridors &mdash; each terminal effectively operates as a separate airport building. Manila is one of the few metropolitan areas whose airport is not connected to any mass transportation system. The closest mass transit link is Baclaran Station of LRT Line 1, which still requires navigating heavy chokepoints along Ninoy Aquino Avenue, NAIA Road, and Airport Road. Neighboring cities Singapore, Hong Kong, and Kuala Lumpur have express trains linking their airports directly to their city centers. Via Better NAIA: <a href="https://betternaia.com/articles/moving-between-naia-terminals" target="_blank" rel="noopener noreferrer" style={{ color: 'var(--ink3)', textDecoration: 'underline' }}>betternaia.com</a>; and The Urban Roamer: <a href="https://www.theurbanroamer.com/naia-commuting/" target="_blank" rel="noopener noreferrer" style={{ color: 'var(--ink3)', textDecoration: 'underline' }}>theurbanroamer.com</a></p>
          </div>
        </div>
      </section>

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
          href="/lines"
          style={{
            fontSize: 12,
            fontWeight: 500,
            letterSpacing: '0.1em',
            textTransform: 'uppercase',
            color: 'var(--ink3)',
            textDecoration: 'none',
          }}
        >
          ← The Lines
        </a>
        <a
          href="/jeepney"
          style={{
            fontSize: 12,
            fontWeight: 500,
            letterSpacing: '0.1em',
            textTransform: 'uppercase',
            color: 'var(--ink)',
            textDecoration: 'none',
          }}
        >
          Next: Jeepney →
        </a>
      </div>
    </>
  );
}
