import type { Metadata } from 'next';
import { pageMetadata } from '@/lib/seo';
import FadeIn from '@/components/FadeIn';
import PageHeader from '@/components/PageHeader';
import SecLabel from '@/components/SecLabel';
import {
  h2Style,
  bodyTextStyle,
  darkStatLabelStyle,
  cardH3Style,
  cardBodyStyle,
} from '@/lib/page-styles';

export const metadata: Metadata = pageMetadata({
  title: 'The Problem — Metro Manila Traffic',
  description:
    'Metro Manila ranked worst in global traffic in 2023. Cars carry 30% of person-km but take 72% of road traffic — the math works against the majority every day.',
  path: '/problem',
});

export default function ProblemPage() {
  return (
    <>
      <PageHeader
        group="The Issue"
        next={{ label: 'Why It Fails', href: '/hierarchy' }}
      />

      <section style={{ background: 'var(--white)' }}>
        <div style={{ padding: '60px 40px 100px', maxWidth: 1100, margin: '0 auto' }}>
        <SecLabel>The problem</SecLabel>

        <div className="two-col-grid" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 60, alignItems: 'start' }}>
          <FadeIn>
            <h1 style={h2Style}>
              Metro Manila&apos;s roads were built for cars.<br />Its people aren&apos;t.
            </h1>
          </FadeIn>
          <FadeIn>
            <div style={bodyTextStyle}>
              <p>
                Car travel accounts for just 30% of person-km traveled in Metro Manila — but it
                takes up 72% of road traffic. A single bus moves 80–150 people in the space of
                2–3 cars. The math works against the majority of road users every single day.
              </p>
              <p style={{ marginTop: 16 }}>
                The bus system that exists today was structured by LTFRB rules written in 1987.
                Routes are created when an operator finds them profitable — not when a planner
                finds them necessary. There is no network. There is no map. There is no single
                authority accountable for the whole.
              </p>
              <p style={{ marginTop: 16 }}>
                <em style={{ fontStyle: 'italic', color: 'var(--ink)' }}>
                  Metro Manila ranked worst in global traffic in 2023, per the TomTom Traffic
                  Index — beating 386 cities across 55 countries.
                </em>
              </p>
            </div>
          </FadeIn>
        </div>

        <FadeIn>
          <div
            className="two-col-grid"
            style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 2, marginTop: 48 }}
          >
            <div style={{ background: 'var(--ink-surface)', color: 'white', padding: '36px 32px' }}>
              <div style={{ fontFamily: 'var(--font-serif)', fontSize: 48, lineHeight: 1 }}>
                ₱3.5B
              </div>
              <div style={darkStatLabelStyle}>Lost daily to traffic congestion — JICA 2017</div>
            </div>
            <div
              style={{
                background: 'var(--white)',
                padding: '36px 32px',
                borderTop: '3px solid var(--l3)',
              }}
            >
              <h3 style={cardH3Style}>Buses stuck in the same gridlock</h3>
              <p style={cardBodyStyle}>
                Without dedicated lanes or signal priority, city buses share lanes with private
                vehicles. They stop anywhere, follow no fixed schedule, and offer no reliability
                advantage over driving.
              </p>
            </div>
            <div
              style={{
                background: 'var(--white)',
                padding: '36px 32px',
                borderTop: '3px solid var(--l6)',
              }}
            >
              <h3 style={cardH3Style}>No network — only disconnected routes</h3>
              <p style={cardBodyStyle}>
                Commuters stitch together transfers with no guarantee of connection. There is no
                unified map, no single card, no system logic. Every ride is a gamble against time
                and chance.
              </p>
            </div>
            <div style={{ background: 'var(--l2)', padding: '36px 32px' }}>
              <div
                style={{ fontFamily: 'var(--font-serif)', fontSize: 48, lineHeight: 1, color: 'white' }}
              >
                2032
              </div>
              <div style={darkStatLabelStyle}>
                Earliest Metro Manila Subway partial ops — DOTr 2025
              </div>
            </div>
          </div>
        </FadeIn>
        </div>
      </section>

      {/* Essay Section */}
      <section>
        <div style={{ padding: '60px 40px 80px', maxWidth: 1100, margin: '0 auto' }}>
          <div
            className="two-col-grid"
            style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 60, alignItems: 'start' }}
          >
            {/* LEFT column */}
            <div style={{ fontSize: 14, lineHeight: 1.9, color: 'var(--ink)', fontWeight: 400, fontFamily: '"Times New Roman", Times, serif', textAlign: 'justify' }}>
              <p><span style={{ float: 'left', fontSize: 67, lineHeight: 0.78, paddingRight: 6, marginTop: 4, fontFamily: '"Times New Roman", Times, serif', fontWeight: 700 }}>I</span>n writing, numbers are crucial. It&apos;s the holy grail of every conversation, the core argument circles within that, but honestly, not all claims are supported with accurate citations, some are mere estimates only. Now, forgive me for doing this, but I will use estimates only just for the sake of this discussion. We will welcome this information just for the sake of having a hopefully meaningful conversation.</p>
              <p style={{ marginTop: 14 }}>In Singapore, the total road network is roughly around 9,500 lane kilometers,<sup style={{ fontSize: 9, color: 'var(--ink3)' }}>[1]</sup> in Seoul, it is between 8,100 and 8,200 kilometers,<sup style={{ fontSize: 9, color: 'var(--ink3)' }}>[2]</sup> and here in Metro Manila, it is roughly around 5,000 kilometers.<sup style={{ fontSize: 9, color: 'var(--ink3)' }}>[3]</sup> Now, what can we float from these numbers &mdash; number one, Metro Manila is definitely the last among these cities.</p>
              <p style={{ marginTop: 14 }}>With that being said, should we support the creation of more expressways? Should we create more roads? Or should we stop already with roughly 5,000 kilometers as it may be deemed too much already?</p>
              <p style={{ marginTop: 14 }}>Let&apos;s admit it, in Metro Manila &mdash; we are getting bigger and bigger, both as a population and also as an economy. Honestly, this is a positive sign, as more movement means more transactions and more transactions can hopefully mean more financial movement too, which is relatively great for our economy, right?</p>
              <p style={{ marginTop: 14 }}>But the same question applies, how do we know if we already met the right number? Does Metro Manila need to also build at least 2,000 to 3,000 more roads, just to be at par with these other cities?</p>
              <p style={{ marginTop: 14, marginLeft: 24, paddingLeft: 16, borderLeft: '2px solid var(--border)', fontStyle: 'italic' }}>Luckily we have known conglomerates like San Miguel Corporation that continuously invest more in our beloved region. Imagine building more expressways, even on top of the river, creating a new international airport within the bounds of Manila bay, and also initiate more roads that expands the network of road systems in the country. Indeed, Maraming Salamat, SMC! Cheers, Gin Kings! Also, let&apos;s not forget the MRT7 is thanks to them, right?</p>
              <p style={{ marginTop: 14 }}>If we pull up data from the recent months, Toyota Motor Philippines already sold 51,922 new vehicles for Q1 of this year. Simultaneously, Mitsubishi Motors Philippines already sold 20,600 and the rest of the manufacturers were able to sell a combined total of 33,120 units alone in Q1 of 2026.<sup style={{ fontSize: 9, color: 'var(--ink3)' }}>[4]</sup></p>
              <p style={{ marginTop: 14 }}>Now, it&apos;s not just the automobile industry that is making a sale here but even motorcycle sales are also booming. In a report last 2025, about 1.23 million motorcycle units were sold for the end of August 2025 and at the same period in 2024, almost 1.1 million units were also sold.<sup style={{ fontSize: 9, color: 'var(--ink3)' }}>[5]</sup> Indeed the economy is booming and more Filipinos are buying.</p>
              <p style={{ marginTop: 14 }}>But seriously, do we even blame a typical Juan Dela Cruz if he or she decided to buy his or her own private transportation? Should we cancel any typical Juan Pedro Bautista if he decided to get both a motorcycle and a car, just to meet the demand of travelling from work to home and back? If you ask me, no.</p>
            </div>

            {/* RIGHT column */}
            <div style={{ fontSize: 14, lineHeight: 1.9, color: 'var(--ink)', fontWeight: 400, fontFamily: '"Times New Roman", Times, serif', textAlign: 'justify' }}>
              <p>Even I myself drive a car and ride a motorcycle in my daily life. Is it even my fault? Is it too much to say that we hate public transportation just because we have our own private vehicles?</p>
              <p style={{ marginTop: 14 }}>I think it&apos;s unfair to immediately jump into that conclusion. Convenience is a necessity, and we live in a free market and we are a democratic republic &mdash; any Juan can buy whatever they want.</p>
              <p style={{ marginTop: 14 }}>With that being said, when do we finally raise the white flag into the buying of automobiles and motorcycles in our region? When can we really admit that we are tired of buying new or old vehicles? Do we even achieve that? Honestly, can we really do that?</p>
              <p style={{ marginTop: 14 }}>It&apos;s easy to say words like &ldquo;support public transportation&rdquo;, but if the public transportation itself is not being supported by its own government, how are we supposed to support it?</p>
              <p style={{ marginTop: 14 }}>It&apos;s tough to ask Toyota, Mitsubishi, San Miguel to stop whatever services or products they offer to us Filipinos if no alternate option is presented.</p>
              <p style={{ marginTop: 14 }}>I remember in exams during grade school, that usual choices are only letters A to D, and no E to Z &mdash; then how can we even use and promote letters E to Z if indeed our provided options are just only A, B, C, and D?</p>
              <p style={{ marginTop: 14 }}>The duty of making these decisions lies not to the 14 million people. It does not lie within the normal commuter &mdash; that&apos;s way above our paycheck. But despite that, these same individuals are the same people that gets affected the most. And if they start doing their own ways of moving within the city, then we raise questions? Questions whether building more roads are necessary? Whether such a conglomerate is fine in building more expressways?</p>
              <p style={{ marginTop: 14 }}>Transportation is the backbone of every economy. It is the daily lives of everyone, yet from the looks of it, it seems to be the least supported.</p>
              <p style={{ marginTop: 14 }}>Can we really create a better Metro Manila without bettering our public transportation? Is it really possible to grow as a region despite the setbacks made due to our public transportation?</p>
            </div>
          </div>

          {/* References */}
          <div style={{ marginTop: 48, paddingTop: 20, borderTop: '1px solid var(--border)', fontFamily: '"Times New Roman", Times, serif', fontSize: 11, lineHeight: 1.8, color: 'var(--ink3)' }}>
            <p style={{ fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: 8, fontSize: 10 }}>References</p>
            <p>[1] Land Transport Authority (LTA), Singapore &mdash; Road Network. Singapore is connected by over 9,500 lane-km of roads and expressways, with roads occupying 12 percent of the country&apos;s total land area. <a href="https://www.lta.gov.sg/content/ltagov/en/who_we_are/our_work/road.html" target="_blank" rel="noopener noreferrer" style={{ color: 'var(--ink3)', textDecoration: 'underline' }}>lta.gov.sg</a></p>
            <p style={{ marginTop: 4 }}>[2] Seoul Metropolitan Government &mdash; Quality of Road Network Report. Seoul operates 174 routes totalling approximately 1,189.97 km of route-length (7 urban expressways, 26 arterial roads, 141 sub-arterial roads) as of 2013. The 8,100&ndash;8,200 km figure cited in the text is in lane-km, consistent with the Singapore figure &mdash; both measure differently from route-km. <a href="https://english.seoul.go.kr/gtk/gcs/download/7_Road_eng_final.pdf" target="_blank" rel="noopener noreferrer" style={{ color: 'var(--ink3)', textDecoration: 'underline' }}>english.seoul.go.kr</a></p>
            <p style={{ marginTop: 4 }}>[3] Metropolitan Manila Development Authority (MMDA) &mdash; Metro Manila road network cited at approximately 5,000 kilometers in official statements on traffic intervention measures. Via Presidential Communications Office (PCO): <a href="https://pco.gov.ph/other_releases/mmda-lays-down-metro-manila-traffic-intervention-measures-amid-worst-traffic-in-the-world-tag/" target="_blank" rel="noopener noreferrer" style={{ color: 'var(--ink3)', textDecoration: 'underline' }}>pco.gov.ph</a></p>
            <p style={{ marginTop: 4 }}>[4] Chamber of Automotive Manufacturers of the Philippines (CAMPI) &mdash; Q1 2026 vehicle sales. Toyota Motor Philippines led with 51,922 units (49% market share), Mitsubishi Motors Philippines sold 20,600 units, remaining CAMPI members combined for approximately 33,120 units. Total Q1 2026: 105,642 units. Via Top Gear Philippines: <a href="https://www.topgear.com.ph/news/industry-news/ph-car-sales-q1-2026-a5361-20260420" target="_blank" rel="noopener noreferrer" style={{ color: 'var(--ink3)', textDecoration: 'underline' }}>topgear.com.ph</a></p>
            <p style={{ marginTop: 4 }}>[5] Motorcycle Development Program Participants Association Inc. (MDPPA) &mdash; 1.23 million motorcycle units sold in the first eight months of 2025, 12 percent higher than the 1.1 million units sold during the same period in 2024. MDPPA data sourced from Honda, Kawasaki, Suzuki, Yamaha, and TVS, accounting for approximately 80&ndash;90 percent of domestic motorcycle sales. Via Manila Bulletin: <a href="https://mb.com.ph/2025/10/07/motorcycle-sales-zoom-past-12-million-at-end-august" target="_blank" rel="noopener noreferrer" style={{ color: 'var(--ink3)', textDecoration: 'underline' }}>mb.com.ph</a></p>
          </div>
        </div>
      </section>

      {/* Next section CTA */}
      <div
        style={{
          borderTop: '1px solid var(--border)',
          padding: '40px',
          maxWidth: 1100,
          margin: '0 auto',
          display: 'flex',
          justifyContent: 'flex-end',
        }}
      >
        <a
          href="/hierarchy"
          style={{
            fontSize: 12,
            fontWeight: 500,
            letterSpacing: '0.1em',
            textTransform: 'uppercase',
            color: 'var(--ink)',
            textDecoration: 'none',
            display: 'flex',
            alignItems: 'center',
            gap: 8,
          }}
        >
          Next: Why It Fails →
        </a>
      </div>
    </>
  );
}
