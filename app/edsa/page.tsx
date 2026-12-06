import type { Metadata } from 'next';
import { pageMetadata } from '@/lib/seo';
import FadeIn from '@/components/FadeIn';
import PageHeader from '@/components/PageHeader';
import SecLabel from '@/components/SecLabel';
import Link from 'next/link';
import { h2Style, bodyTextStyle } from '@/lib/page-styles';

export const metadata: Metadata = pageMetadata({
  title: 'EDSA Busway — Proof That BRT Works',
  description:
    'The EDSA Busway, launched in 2020, is live proof that BRT works in Metro Manila. MBT Line 1 extends the EDSA Carousel from Navotas to SM Mall of Asia.',
  path: '/edsa',
});

export default function EdsaPage() {
  return (
    <>
      <style>{`
        .edsa-pad-hero {
          max-width: 1100px;
          margin: 0 auto;
          padding: 40px 20px 60px;
        }
        .edsa-pad {
          max-width: 1100px;
          margin: 0 auto;
          padding: 40px 20px 60px;
        }
        @media (min-width: 640px) {
          .edsa-pad-hero { padding: 60px 40px 100px; }
          .edsa-pad      { padding: 60px 40px 80px;  }
        }
        .edsa-nav-pad {
          max-width: 1100px;
          margin: 0 auto;
          padding: 24px 20px;
          display: flex;
          justify-content: space-between;
        }
        @media (min-width: 640px) {
          .edsa-nav-pad { padding: 40px; }
        }
        .stat-grid-2 {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 2px;
        }
        .org-chart-grid {
          flex: 1;
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 3px;
        }
        @media (min-width: 420px) {
          .org-chart-grid { grid-template-columns: repeat(4, 1fr); }
        }
      `}</style>

      <PageHeader
        group="The Solution"
        prev={{ label: 'LTFRB', href: '/ltfrb' }}
        next={{ label: 'The Lines', href: '/lines' }}
      />

      <section style={{ background: 'var(--white)' }}>
        <div className="edsa-pad-hero">
          <SecLabel>Proof of concept — EDSA Carousel</SecLabel>
          <div
            className="two-col-grid"
            style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 60, alignItems: 'start' }}
          >
            <div>
              <FadeIn>
                <h1 style={h2Style}>
                  The EDSA Carousel is Line 1.<br />It already works.
                </h1>
              </FadeIn>
              <FadeIn>
                <div style={{ ...bodyTextStyle, marginTop: 20 }}>
                  <p>
                    The EDSA Busway, launched in June 2020, is live proof of MBT&apos;s core
                    argument. When buses are given a dedicated median lane, separated from mixed
                    traffic, with proper boarding stations — they work. Travel times drop. Ridership
                    climbs.
                  </p>
                  <p style={{ marginTop: 16 }}>
                    <Link
                      href="/simulation?road=edsa&t=17:30"
                      style={{ color: 'var(--ink)', textDecoration: 'underline', textUnderlineOffset: 3 }}
                    >
                      See EDSA at 17:30 in the traffic simulation →
                    </Link>
                  </p>
                  <p style={{ marginTop: 16 }}>
                    MBT&apos;s Yellow Line (L1) closely mirrors the existing Carousel with two key
                    differences: the terminus shifts to Navotas Terminal in the north and SM Mall of
                    Asia in the south — both more logical anchors — and a refined stop list that
                    eliminates redundant loading points.
                  </p>
                  <p style={{ marginTop: 16 }}>
                    <em style={{ fontStyle: 'italic', color: 'var(--ink)' }}>
                      BRT is not experimental in Manila. It is already operating. The question is
                      why only one of seven corridors has been built.
                    </em>
                  </p>
                </div>
              </FadeIn>
            </div>
            <div className="stat-grid-2">
              <div style={{ background: 'var(--l2)', color: 'white', padding: '32px 24px' }}>
                <div style={{ fontFamily: 'var(--font-serif)', fontSize: 48, lineHeight: 1 }}>
                  16.7
                </div>
                <div
                  style={{
                    fontSize: 11,
                    color: 'rgba(255,255,255,0.65)',
                    marginTop: 6,
                    lineHeight: 1.5,
                  }}
                >
                  km of dedicated median bus lane, Monumento to PITX
                </div>
              </div>
              <div style={{ background: 'var(--bg2)', padding: '32px 24px' }}>
                <div style={{ fontFamily: 'var(--font-serif)', fontSize: 48, lineHeight: 1 }}>
                  33
                </div>
                <div
                  style={{
                    fontSize: 11,
                    color: 'var(--ink3)',
                    marginTop: 6,
                    lineHeight: 1.5,
                  }}
                >
                  Bus stations along the EDSA Busway at launch
                </div>
              </div>
              <div style={{ background: 'var(--ink-surface)', color: 'white', padding: '32px 24px' }}>
                <div style={{ fontFamily: 'var(--font-serif)', fontSize: 40, lineHeight: 1 }}>
                  370K+
                </div>
                <div
                  style={{
                    fontSize: 11,
                    color: 'rgba(255,255,255,0.5)',
                    marginTop: 6,
                    lineHeight: 1.5,
                  }}
                >
                  Estimated daily passengers served
                </div>
              </div>
              <div
                style={{
                  background: 'var(--white)',
                  border: '1px solid var(--border)',
                  padding: '32px 24px',
                }}
              >
                <div style={{ fontFamily: 'var(--font-serif)', fontSize: 48, lineHeight: 1 }}>
                  24
                </div>
                <div
                  style={{
                    fontSize: 11,
                    color: 'var(--ink3)',
                    marginTop: 6,
                    lineHeight: 1.5,
                  }}
                >
                  Proposed MBT stop count for Yellow Line — same number, refined alignment
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Essay Section */}
      <section>
        <div className="edsa-pad">
          <SecLabel>Highway 54 &amp; Epifanio De Los Santos y Cristóbal</SecLabel>
          <div
            className="two-col-grid"
            style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 60, alignItems: 'start' }}
          >
            {/* LEFT column */}
            <div style={{ fontSize: 14, lineHeight: 1.9, color: 'var(--ink)', fontWeight: 400, fontFamily: '"Times New Roman", Times, serif', textAlign: 'justify' }}>
              <p>
                <span style={{ float: 'left', fontSize: 67, lineHeight: 0.78, paddingRight: 6, marginTop: 4, fontFamily: '"Times New Roman", Times, serif', fontWeight: 700 }}>I</span>n Philippine culture, it is believed that when you accidentally bite your tongue it means someone might remember you and possibly talk about you. I bet if Epifanio de los Santos is still alive today, damn his tongue might be bleeding up until this time of writing. As to the numerous times, we kept on saying his name as part of the EDSA that we know of today.
              </p>
              <p style={{ marginTop: 14 }}>
                During the COVID-19 pandemic, exactly June of 2020 when the country is still under the restricted quarantine, is when the Department of Transportation (DOTr), also activated 29 bus augmented routes in Metro Manila. Surprisingly, EDSA Carousel, or EDSA BRT was part of these augmented bus routes.
              </p>
              <p style={{ marginTop: 14 }}>
                Prior to this implementation, bus and EDSA have been two words that don&apos;t really go along with. If we remember, MMDA even implemented the Bus Segregation Scheme during 2012.<sup style={{ fontSize: 9, color: 'var(--ink3)' }}>[1]</sup> Where buses are tagged with stickers A, B, C and along with that are the only appropriate bus stations they are only allowed to drop-off and allow passengers to embark the bus.
              </p>
              <p style={{ marginTop: 14 }}>
                Another scheme that was very infamous is the &ldquo;Yellow Lane Policy&rdquo;, in which buses are only allowed to use the two right outmost lanes of EDSA, and if whoever decides to get out of that yellow lane, expect a ticket from the MMDA.<sup style={{ fontSize: 9, color: 'var(--ink3)' }}>[2]</sup>
              </p>
              <p style={{ marginTop: 14 }}>
                This has been the history of Bus, EDSA, and even MMDA in the long years of battling the right way of doing things in Metro Manila. This only resolves when the bus augmented programs kicks-in as buses are now permanently moved in the innermost side of EDSA.
              </p>
              <p style={{ marginTop: 14 }}>
                Did the EDSA Carousel do a good job? Did commuters feel the advantage of these new tricks in EDSA? Is EDSA Carousel the best thing that happened during the pandemic?
              </p>
              <p style={{ marginTop: 14 }}>
                I will not directly answer it as it may impose such bias with my own writing. But one thing that I can say is that, EDSA Carousel and EDSA BRT is a real thing. Indeed it&apos;s possible for buses to utilize the innermost lane of that well recognized highway in the country, and if it can be done in EDSA where else it couldn&apos;t be, right?
              </p>
              <p style={{ marginTop: 14 }}>
                Personally, it is a dream. It&apos;s like seeing Michael Jordan, it&apos;s like seeing Michael Phelps, and many more legends that you never thought of seeing in real life. But the same goes applies, as many people believe that we should &ldquo;never really meet our idols&rdquo; right? Which is kinda the same with EDSA BRT, right now.
              </p>
              <p style={{ marginTop: 14 }}>
                EDSA BRT right now, given almost 6 years of its operation. What can we learn from it? Should we expand it? Or is it only a one time thing?
              </p>
              {/* Figure 1.4 — EDSA Busway Org Chart */}
              <div style={{ marginTop: 24 }}>
                <div style={{ fontSize: 10, letterSpacing: '0.25em', textTransform: 'uppercase', color: 'var(--ink3)', marginBottom: 14, display: 'flex', alignItems: 'center', gap: 14, fontFamily: 'var(--font-sans)' }}>
                  Figure 1.4 — Organizational Structure, EDSA Busway 2020
                  <span style={{ flex: 1, height: 1, background: 'var(--border)', display: 'block' }} />
                </div>
                <div style={{ border: '1px solid var(--border)', overflow: 'hidden', fontFamily: 'var(--font-sans)' }}>
                  <div style={{ background: 'var(--bg2)', padding: '16px 16px 16px 0' }}>
                    {/* Final Approval */}
                    <div style={{ display: 'flex', alignItems: 'center', marginBottom: 10 }}>
                      <div style={{ width: 106, paddingLeft: 16, fontSize: 9, color: 'var(--ink3)', textTransform: 'uppercase', letterSpacing: '0.08em', lineHeight: 1.4, flexShrink: 0 }}>
                        Final<br />Approval
                      </div>
                      <div style={{ flex: 1, display: 'flex', justifyContent: 'center' }}>
                        <div style={{ background: 'var(--l6)', color: 'white', padding: '5px 20px', fontSize: 10, fontWeight: 700, letterSpacing: '0.08em' }}>
                          IATF
                        </div>
                      </div>
                    </div>
                    {/* Clearing */}
                    <div style={{ display: 'flex', alignItems: 'center', marginBottom: 10 }}>
                      <div style={{ width: 106, paddingLeft: 16, fontSize: 9, color: 'var(--ink3)', textTransform: 'uppercase', letterSpacing: '0.08em', lineHeight: 1.4, flexShrink: 0 }}>
                        Clearing
                      </div>
                      <div className="org-chart-grid">
                        {['DOTr', 'MMDA', 'LTFRB', 'DPWH'].map(a => (
                          <div key={a} style={{ background: 'var(--l3)', color: 'white', padding: '5px 4px', fontSize: 10, fontWeight: 700, textAlign: 'center', letterSpacing: '0.04em' }}>
                            {a}
                          </div>
                        ))}
                      </div>
                    </div>
                    {/* Working Group */}
                    <div style={{ display: 'flex', alignItems: 'flex-start' }}>
                      <div style={{ width: 106, paddingLeft: 16, fontSize: 9, color: 'var(--ink3)', textTransform: 'uppercase', letterSpacing: '0.08em', lineHeight: 1.4, flexShrink: 0, paddingTop: 4 }}>
                        Working<br />Group
                      </div>
                      <div className="org-chart-grid">
                        {[
                          'Funding; Concept solution; Oversight',
                          'Engineering; Construction; Traffic Mgt.',
                          'Organize Bus Service',
                          'Construction',
                        ].map((t, i) => (
                          <div key={i} style={{ background: 'white', border: '1px solid var(--border)', color: 'var(--ink3)', padding: '5px 6px', fontSize: 8.5, lineHeight: 1.5 }}>
                            {t}
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <p style={{ marginTop: 14 }}>
                Presented above is the actual organizational structure of the EDSA Busway when it was launched in 2020.<sup style={{ fontSize: 9, color: 'var(--ink3)' }}>[3]</sup>
              </p>
              <p style={{ marginTop: 14 }}>
                Now, obviously the Inter-Agency Task Force (IATF) is not a thing anymore, but the rest of the government agencies are still a thing. DOTr, MMDA, LTFRB, DPWH, are still involved as these are government agencies.
              </p>
              <p style={{ marginTop: 14 }}>
                If you haven&apos;t been able to read my writings about LTFRB, this is basically what I was pointing-out. As you can see, an Inter-Agency is still required just to fund, conceptualise, engineer, organise, and even the construction of the actual BRT line. This is exactly what the discussion about the weakness of LTFRB in the National Capital Region.
              </p>
              <p style={{ marginTop: 14 }}>
                The mere fact that four agencies must work together shows inefficiency and in-effectiveness in doing these transportation changes. It&apos;s very saddening, cause we are still in this hump. Yes, it resolves traffic time, but to take-up four agencies just to execute one, is not an ideal model. Right? Something is definitely wrong.
              </p>
            </div>

            {/* RIGHT column */}
            <div style={{ fontSize: 14, lineHeight: 1.9, color: 'var(--ink)', fontWeight: 400, fontFamily: '"Times New Roman", Times, serif', textAlign: 'justify' }}>
              <p>
                Never meet your idols, I believe the very few years how it started, it works correctly. It works perfectly. But as time goes by, and as maintenance starts to kick-in and the blurriness of EDSA Carousel is already in question?
              </p>
              <p style={{ marginTop: 14 }}>
                Who really maintains who? Who really should fund the EDSA Carousel?
              </p>
              <p style={{ marginTop: 14 }}>
                This is where it brings reality into the table. Regardless of how beautiful the project may be, if no proper support is presented, no executive order that backs it, no legal writing that argues for it, then time will tell whether or not how EDSA Carousel can sustain this demand or just naturally degrade its service on its own.
              </p>
              <p style={{ marginTop: 14 }}>
                Again, demand is never the problem, we are 14 million people as a region.
              </p>
              <p style={{ marginTop: 14 }}>
                In Cebu BRT, many key concepts can be learned. Remember the IATF that spearheaded the EDSA busway in 2020, this is what CEBU BRT lacks in today&apos;s time and date, I personally believe. I mean even EDSA Busway now, it works without it&apos;s IATF, which kinda explains why? Why it is degrading its service? 
              </p>
              <p style={{ marginTop: 14 }}>
                Again, questions of who handles who, who earns who? And who maintains who? I mean seriously, who?
              </p>
              <p style={{ marginTop: 14 }}>
                In EDSA alone, yes we acknowledge the help of private entities like SM in initiating these modern bus stations, right?<sup style={{ fontSize: 9, color: 'var(--ink3)' }}>[4]</sup> But honestly, is it healthy to have that? Even in DOTr, can they really maintain these stations as these stations are serving 24/7 all throughout all the seasons of the year.
              </p>
              <p style={{ marginTop: 14, marginLeft: 24, paddingLeft: 16, borderLeft: '2px solid var(--border)', fontStyle: 'italic' }}>
                The long answer might be yes &mdash; If the transportation secretary can find yearly budgets in the maintenance and even modernization of these bus stops, but once that office changes its leader once again, the long list of questions of &ldquo;who&rdquo; will start piling-up again and definitely the easiest answer for them all, is a hard &mdash; &lsquo;no&rsquo;.
              </p>
              <p style={{ marginTop: 14 }}>
                Public infrastructure that depends on private goodwill is not a healthy system, it exploits our transportation system. It waves the natural foot traffic to their favor, which somehow is similar to what is a concept more known today as &lsquo;Induced demand&rsquo;.<sup style={{ fontSize: 9, color: 'var(--ink3)' }}>[5]</sup>
              </p>
              <p style={{ marginTop: 14 }}>
                Thus, ask the same question, to whom are these BRT stations serving? Serving its people or just a mere mediocrity of our public transportation.
              </p>
              <p style={{ marginTop: 14 }}>
                Are we really ready for more BRT lines in Metro Manila? Or should we just be happy that we have one?
              </p>
              <p style={{ marginTop: 14 }}>
                In a study entitled <em>How BRT Lost Its Way in the Philippines</em> (Santiago, Villarete 2023),<sup style={{ fontSize: 9, color: 'var(--ink3)' }}>[6]</sup> EDSA was not even on the original list of recommended BRT corridors precisely because MRT-3 already existed on the same median. To place a BRT on the same corridor is, in their words, a violation of the principle of complementarity &mdash; different modes should complement, not compete. Their assessment? The EDSA Carousel and MRT-3 are not a network.
              </p>
              <p style={{ marginTop: 14 }}>
                The shared stations of these two transportation systems creates confusion and competition rather than a complement and connected network of transportation. Imagine EDSA Carousel, mirrors the same MRT3 stations? Indeed a clash between the two yet commuters seem to be the ones on the losing end.
              </p>
              <p style={{ marginTop: 14 }}>
                Before I end, the deployment of the Philippine Coast Guard in EDSA Carousel? Does it even justify the branch of service they serve? I mean, yes these men in uniform are under DOTr, but isn&apos;t inhumane for them to be deployed in the EDSA Carousel, even if it&apos;s masked as a way of public service? And love for flag &amp; country?<sup style={{ fontSize: 9, color: 'var(--ink3)' }}>[7]</sup>
              </p>
              <p style={{ marginTop: 14 }}>
                Indeed, a representation of Metro Manila&apos;s transportation, at its finest.
              </p>
            </div>
          </div>

          {/* References */}
          <div style={{ marginTop: 48, paddingTop: 20, borderTop: '1px solid var(--border)', fontFamily: '"Times New Roman", Times, serif', fontSize: 11, lineHeight: 1.8, color: 'var(--ink3)' }}>
            <p style={{ fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: 8, fontSize: 10 }}>References</p>
            <p>[1] Metropolitan Manila Development Authority (MMDA) &mdash; Bus Segregation Scheme, December 2012. The MMDA implemented its Bus Segregation Scheme starting December 18, 2012, covering all 3,100 buses plying EDSA from the Magallanes Interchange to the East Avenue intersection. Buses were tagged as Bus A, B, or C and were only permitted to stop at their designated bus stops. MMDA Chairman Francis Tolentino stated the scheme aimed to minimize traffic congestion along the thoroughfare, particularly in loading and unloading areas. Via Top Gear Philippines: <a href="https://www.topgear.com.ph/news/mmda-s-bus-segregation-scheme-for-edsa-starts-today" target="_blank" rel="noopener noreferrer" style={{ color: 'var(--ink3)', textDecoration: 'underline' }}>topgear.com.ph</a></p>
            <p style={{ marginTop: 4 }}>[2] Metropolitan Manila Development Authority (MMDA) &mdash; Yellow Lane Policy, March 2019. The MMDA tightened enforcement of the Yellow Lane Policy in March 2019, reminding public utility bus drivers to stay in the yellow lane &mdash; the first and second lanes along EDSA &mdash; to maintain order and address traffic congestion. MMDA operations and EDSA traffic chief Bong Nebrija said the policy was necessary because buses straying from the yellow lane were themselves contributing to gridlock. Via Philippine Daily Inquirer: <a href="https://newsinfo.inquirer.net/1094740/mmda-to-edsa-bus-drivers-stay-in-yellow-lane" target="_blank" rel="noopener noreferrer" style={{ color: 'var(--ink3)', textDecoration: 'underline' }}>newsinfo.inquirer.net</a>; Via Philippine Star: <a href="https://www.philstar.com/nation/2019/08/07/1941201/mmda-enforces-yellow-lane-policy-traffic-worsens" target="_blank" rel="noopener noreferrer" style={{ color: 'var(--ink3)', textDecoration: 'underline' }}>philstar.com</a></p>
            <p style={{ marginTop: 4 }}>[3] National Center for Transportation Studies (NCTS), University of the Philippines Diliman &mdash; EDSA Busway Organizational Structure, 2020. The EDSA Busway was launched in June 2020 under a four-agency organizational structure, with the Inter-Agency Task Force (IATF) providing final approval and DOTr, MMDA, LTFRB, and DPWH serving as clearing agencies. Working group responsibilities: DOTr &mdash; Funding, Concept Solution, Oversight; MMDA &mdash; Engineering, Construction, Traffic Management; LTFRB &mdash; Organize Bus Service; DPWH &mdash; Construction. Via NCTS EDSA Busway Report: <a href="https://ncts.upd.edu.ph/tssp/wp-content/uploads/2022/06/EDSA-Busway-1.pdf" target="_blank" rel="noopener noreferrer" style={{ color: 'var(--ink3)', textDecoration: 'underline' }}>ncts.upd.edu.ph</a></p>
            <p style={{ marginTop: 4 }}>[4] SM Prime Holdings &amp; Department of Transportation (DOTr) &mdash; EDSA Busway Concourse Groundbreaking, February 2024. SM Prime Holdings Inc., in partnership with DOTr, led the groundbreaking ceremony for EDSA Busway concourses at SM North EDSA on February 13, 2024. Concourses at SM North EDSA, SM Megamall, and SM Mall of Asia feature concierge services, ticketing booths, turnstiles for the Automatic Fare Collection System, and ramps and elevators for persons with disabilities, senior citizens, and pregnant women. SM Prime Holdings President Jeffrey C. Lim stated: &ldquo;SM fully supports initiatives that seek to promote sustainable and equitable reforms to uplift communities where our malls are located.&rdquo; Via SM Supermalls: <a href="https://www.smsupermalls.com/whats-new/news/sm-dotr-break-ground-for-edsa-busway-concourse" target="_blank" rel="noopener noreferrer" style={{ color: 'var(--ink3)', textDecoration: 'underline' }}>smsupermalls.com</a></p>
            <p style={{ marginTop: 4 }}>[5] Induced Demand. Induced demand refers to the phenomenon where increasing the supply of a good or service leads to a rise in its consumption. In transportation, the theory &mdash; first observed by urban planners and road engineers in the 1930s &mdash; suggests that as road capacity expands, more vehicles materialize as people are incentivized to use the expanded infrastructure. Applied to transit, improvements such as new bus stations within commercial establishments can generate increased foot traffic benefiting those establishments, not only the transit service itself. Via UST Economics Society, <em>The Equilibrium</em> (Agulto and Ramos): <a href="https://www.ustecosoc.com/beinformed/induced-demand" target="_blank" rel="noopener noreferrer" style={{ color: 'var(--ink3)', textDecoration: 'underline' }}>ustecosoc.com</a>; Via Ontario Environmental Registry: <a href="https://ero.ontario.ca/comment/116067" target="_blank" rel="noopener noreferrer" style={{ color: 'var(--ink3)', textDecoration: 'underline' }}>ero.ontario.ca</a></p>
            <p style={{ marginTop: 4 }}>[6] Santiago, K. &amp; Villarete, R. (2023). <em>How BRT Lost Its Way in the Philippines.</em> Philippine Transportation Journal, Vol. 6, No. 1, June 2023. National Center for Transportation Studies (NCTS), University of the Philippines Diliman. The authors argue that EDSA/C-4 was not on the original list of recommended BRT corridors precisely because MRT-3 already existed on the same median since 2003. Placing a BRT on the same corridor violates the principle of complementarity &mdash; different modes should complement each other according to their comparative advantages, not compete for the same passengers and stations. Via NCTS: <a href="https://ncts.upd.edu.ph/tssp/wp-content/uploads/2023/07/TSSP2023_Vol6-No1_01-Santiago-Villarete.pdf" target="_blank" rel="noopener noreferrer" style={{ color: 'var(--ink3)', textDecoration: 'underline' }}>ncts.upd.edu.ph</a></p>
            <p style={{ marginTop: 4 }}>[7] Philippine Coast Guard &mdash; Deployment to EDSA Busway, December 2023. The Philippine Coast Guard was deployed to Metro Manila&apos;s roads, including the EDSA Busway, starting December 2023. The deployment was directed at addressing aggressive driving, disputes, and collisions that contribute to heavy traffic along EDSA. The Philippine Coast Guard falls under the Department of Transportation (DOTr). Via ABS-CBN News: <a href="https://www.abs-cbn.com/news/12/19/23/coast-guard-to-keep-watch-on-edsa-busway-ncr-traffic" target="_blank" rel="noopener noreferrer" style={{ color: 'var(--ink3)', textDecoration: 'underline' }}>abs-cbn.com</a></p>
          </div>
        </div>
      </section>

      <div className="edsa-nav-pad" style={{ borderTop: '1px solid var(--border)' }}>
        <a
          href="/ltfrb"
          style={{
            fontSize: 12,
            fontWeight: 500,
            letterSpacing: '0.1em',
            textTransform: 'uppercase',
            color: 'var(--ink3)',
            textDecoration: 'none',
          }}
        >
          ← LTFRB
        </a>
        <a
          href="/lines"
          style={{
            fontSize: 12,
            fontWeight: 500,
            letterSpacing: '0.1em',
            textTransform: 'uppercase',
            color: 'var(--ink)',
            textDecoration: 'none',
          }}
        >
          Next: The Lines →
        </a>
      </div>
    </>
  );
}
