import type { Metadata } from 'next';
import { pageMetadata } from '@/lib/seo';
import FadeIn from '@/components/FadeIn';
import PageHeader from '@/components/PageHeader';
import SecLabel from '@/components/SecLabel';
import { h2Style, bodyTextStyle, cardBodyStyle } from '@/lib/page-styles';

export const metadata: Metadata = pageMetadata({
  title: 'LTFRB — Why the System Fails',
  description:
    'The LTFRB framework dates to 1987. Routes exist because an operator found them profitable, not because a planner found them necessary. There is no network map.',
  path: '/ltfrb',
});

const REGIONS = [
  { name: 'National Capital Region', pop: 14001751 },
  { name: 'Cordillera Administrative Region', pop: 1808985 },
  { name: 'Region 1', pop: 5342453 },
  { name: 'Region 2', pop: 3777608 },
  { name: 'Region 3', pop: 12989074 },
  { name: 'Region 4-A', pop: 16933234 },
  { name: 'MIMAROPA', pop: 3245446 },
  { name: 'Region 5', pop: 6064426 },
  { name: 'Region 6', pop: 4861911 },
  { name: 'Region 7', pop: 6640875 },
  { name: 'Region 8', pop: 4625929 },
  { name: 'Negros Island Region', pop: 4904944 },
  { name: 'Region 9', pop: 3943837 },
  { name: 'Region 10', pop: 5178326 },
  { name: 'Region 11', pop: 5389422 },
  { name: 'Region 12', pop: 4462776 },
  { name: 'Region 13', pop: 2865196 },
  { name: 'BARMM', pop: 5691583 },
];

function regionRowBg(pop: number): string {
  if (pop >= 10000000) return 'rgba(252, 165, 165, 0.4)';
  if (pop >= 5000000) return 'rgba(254, 202, 202, 0.2)';
  return 'transparent';
}

function formatPop(n: number): string {
  return n.toLocaleString('en-PH');
}

export default function LtfrbPage() {
  return (
    <>
      <PageHeader
        group="The Issue"
        prev={{ label: 'Why It Fails', href: '/hierarchy' }}
        next={{ label: 'EDSA Proof', href: '/edsa' }}
      />

      {/* ── Original section ── */}
      <section style={{ background: 'var(--white)' }}>
        <div style={{ padding: '60px 40px 100px', maxWidth: 1100, margin: '0 auto' }}>
          <SecLabel>Why the current system fails</SecLabel>
          <div
            className="two-col-grid"
            style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 60, alignItems: 'start' }}
          >
            <div>
              <FadeIn>
                <h1 style={h2Style}>
                  Routes are built for operators.<br />Not for commuters.
                </h1>
              </FadeIn>
              <FadeIn>
                <div style={{ ...bodyTextStyle, marginTop: 20 }}>
                  <p>
                    The Land Transportation Franchising and Regulatory Board was established in{' '}
                    <strong style={{ fontWeight: 500, color: 'var(--ink)' }}>1987</strong> — when
                    Metro Manila still had large undeveloped areas. Its model made sense then:
                    operators propose routes, government approves or denies.
                  </p>
                  <p style={{ marginTop: 16 }}>
                    That logic no longer holds. Today, all 636 km² of Metro Manila is fully
                    built-out — and actively expanding. The Manila Bay reclamation projects, the
                    construction of the New Manila International Airport (NMIA) in Bulacan, and new
                    expressway corridors within and adjacent to the metro will bring additional trip
                    demand into an already saturated road network. MBT does not compete with these
                    investments. It complements them — providing the internal distribution network
                    that makes large-scale infrastructure useful to the daily commuter.
                  </p>
                  <p style={{ marginTop: 16 }}>
                    Yet the LTFRB framework hasn&apos;t changed. Routes still exist because an
                    operator found them profitable — not because a planner found them necessary.
                  </p>
                  <p style={{ marginTop: 16 }}>
                    <em style={{ fontStyle: 'italic', color: 'var(--ink)' }}>
                      There is no network map. No unified card. No single authority accountable for
                      the whole.
                    </em>
                  </p>
                </div>
              </FadeIn>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 2, paddingLeft: 32 }}>
              {[
                {
                  color: 'var(--l2)',
                  q: 'Who maintains the stations?',
                  a: 'MMDA led the EDSA Carousel improvements — but has no mandate or budget to maintain an expanded network. Neither does each LGU. No one has formally answered this.',
                },
                {
                  color: 'var(--l3)',
                  q: 'Who is accountable for driver conduct?',
                  a: 'Bus drivers carry dozens of lives per trip but fall under the same LTO framework as private license holders. The elevated duty of care has no regulatory structure.',
                },
                {
                  color: 'var(--l6)',
                  q: "Why don't operators reinvest in the system?",
                  a: 'Operators collect fares but bear no obligation to improve the infrastructure they use. Rail revenues cycle back into the system. Bus revenues do not.',
                },
              ].map((item) => (
                <div
                  key={item.q}
                  style={{
                    background: 'var(--white)',
                    padding: 28,
                    borderTop: `3px solid ${item.color}`,
                  }}
                >
                  <div
                    style={{
                      fontSize: 11,
                      fontWeight: 500,
                      color: 'var(--ink)',
                      marginBottom: 6,
                    }}
                  >
                    {item.q}
                  </div>
                  <div style={cardBodyStyle}>{item.a}</div>
                  <span
                    style={{
                      display: 'inline-block',
                      marginTop: 10,
                      padding: '3px 10px',
                      background: '#FEF0F0',
                      fontSize: 10,
                      letterSpacing: '0.1em',
                      textTransform: 'uppercase',
                      color: 'var(--l2)',
                      borderRadius: 2,
                    }}
                  >
                    Gray area
                  </span>
                </div>
              ))}
              <div style={{ background: 'var(--ink-surface)', padding: '20px 28px' }}>
                <div
                  style={{ fontSize: 12, fontWeight: 500, color: 'white', marginBottom: 4 }}
                >
                  MBT closes all three gaps.
                </div>
                <div
                  style={{
                    fontSize: 12,
                    fontWeight: 300,
                    color: 'rgba(255,255,255,0.5)',
                    lineHeight: 1.6,
                  }}
                >
                  One governing body. One network. One authority accountable to the commuter — not
                  to franchise holders.
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── New section: table + essay ── */}
      <section style={{ background: 'var(--bg)' }}>
        <div style={{ padding: '60px 40px 100px', maxWidth: 1100, margin: '0 auto' }}>
          <div
            className="two-col-grid"
            style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 60, alignItems: 'start' }}
          >
            {/* ── LEFT: Population Table ── */}
            <div style={{ fontFamily: '"Times New Roman", Times, serif', color: 'var(--ink)' }}>
              <SecLabel>Figure 1.3 — Philippine Population by Region</SecLabel>
              <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 13, marginTop: 12 }}>
                <thead>
                  <tr style={{ borderTop: '2px solid var(--ink)', borderBottom: '1px solid var(--ink)' }}>
                    <th style={{ textAlign: 'left', padding: '4px 4px', width: 28, fontWeight: 700 }}>#</th>
                    <th style={{ textAlign: 'left', padding: '4px 4px', fontWeight: 700 }}>Regions</th>
                    <th style={{ textAlign: 'right', padding: '4px 8px', fontWeight: 700 }}>Population</th>
                  </tr>
                </thead>
                <tbody>
                  {REGIONS.map((r, i) => (
                    <tr
                      key={r.name}
                      style={{
                        borderBottom: '1px solid var(--border)',
                        backgroundColor: regionRowBg(r.pop),
                      }}
                    >
                      <td style={{ padding: '4px 4px', color: 'var(--ink3)' }}>{i + 1}</td>
                      <td style={{ padding: '4px 4px' }}>{r.name}</td>
                      <td style={{ padding: '4px 8px', textAlign: 'right' }}>{formatPop(r.pop)}</td>
                    </tr>
                  ))}
                  <tr>
                    <td
                      colSpan={3}
                      style={{ padding: '10px 4px 0', fontSize: 11, color: 'var(--ink3)', fontStyle: 'italic' }}
                    >
                      <a href="https://psa.gov.ph/content/2024-census-population-popcen-population-counts-declared-official-president" target="_blank" rel="noopener noreferrer" style={{ color: 'var(--ink3)', textDecoration: 'underline' }}>Philippine Statistics Authority, 2024 Census of Population</a><sup style={{ fontSize: 9, color: 'var(--ink3)' }}>[3]</sup>
                    </td>
                  </tr>
                </tbody>
              </table>

              <div
                style={{
                  marginTop: 20,
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 6,
                  fontSize: 11,
                  fontFamily: '"Times New Roman", Times, serif',
                  color: 'var(--ink3)',
                }}
              >
                {[
                  { bg: 'rgba(252, 165, 165, 0.4)', label: '≥ 10 million — planning imperative' },
                  { bg: 'rgba(254, 202, 202, 0.2)', label: '≥ 5 million — warrants further study' },
                ].map((leg) => (
                  <div key={leg.label} style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                    <span
                      style={{
                        display: 'inline-block',
                        width: 14,
                        height: 14,
                        background: leg.bg,
                        border: '1px solid var(--border)',
                        flexShrink: 0,
                      }}
                    />
                    <span>{leg.label}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* ── RIGHT: Essay (first half) ── */}
            <div
              style={{
                fontSize: 14,
                lineHeight: 1.9,
                color: 'var(--ink)',
                fontWeight: 400,
                fontFamily: '"Times New Roman", Times, serif',
                textAlign: 'justify',
              }}
            >
              <p>
                <span
                  style={{
                    float: 'left',
                    fontSize: 67,
                    lineHeight: 0.78,
                    paddingRight: 6,
                    marginTop: 4,
                    fontFamily: '"Times New Roman", Times, serif',
                    fontWeight: 700,
                  }}
                >
                  I
                </span>
                n reading the Bible, the first book to cover is Genesis. In today&apos;s time &amp; date, the word genesis has been used to connote the &ldquo;origin&rdquo;, &ldquo;first&rdquo;, and the &ldquo;beginning&rdquo; of something. If we were to discuss the Land Transportation Franchising and Regulatory Board, it is necessary for us to understand how it really started. Of course, it may be irrelevant in today&apos;s discussion if we cited the transportation system up to the creation of the First Philippine Republic. So, let&apos;s settle with the most &ldquo;original&rdquo; reason to where we are now in terms of transportation — &ldquo;Post-Martial Law Era&rdquo;.
              </p>
              <p style={{ marginTop: 14 }}>
                Executive Order No. 202, June 19, 1987.<sup style={{ fontSize: 9, color: 'var(--ink3)' }}>[1]</sup> This has been the bread and butter of this organization. Following are the most crucial parts of this regulatory board:
              </p>
              <p
                style={{
                  marginTop: 14,
                  marginLeft: 24,
                  paddingLeft: 16,
                  borderLeft: '2px solid var(--border)',
                  fontStyle: 'italic',
                }}
              >
                Sec. 5 (a). The board was created to <strong style={{ fontWeight: 700 }}>prescribe and regulate routes of service, economically viable capacities</strong> and zones or areas of operation of public land transportation services&hellip;<sup style={{ fontSize: 9, color: 'var(--ink3)' }}>[1]</sup>
              </p>
              <p style={{ marginTop: 14 }}>
                As you may observe, the exact wording of EO No. 202 contains the words, &ldquo;economically viable&rdquo;. Now, let those words sink in first before we continue.
              </p>
              <p style={{ marginTop: 14 }}>
                Given that the mandated role of the board encircles around a route being &ldquo;economically viable&rdquo; — this alone is the problem per se. Why? When we talk about the economic viability of a route, it pertains to the demand and supply of that proposed route, which sounds fair — right? But the problem for Metro Manila is that we are talking about moving 14 million passengers in this region alone.<sup style={{ fontSize: 9, color: 'var(--ink3)' }}>[3]</sup>
              </p>
              <p style={{ marginTop: 14 }}>
                Such words like a route being &ldquo;economically viable&rdquo; is definitely an understatement. It&apos;s like asking for a pepperoni pizza while being inside a Pancit Malabon House — completely doesn&apos;t make any sense, right? Same with the LTFRB. If we are still under the discretion of looking whether a route is economically viable in a region with 14 million population, then we must be the problem. Nothing will go right under those circumstances.
              </p>
            </div>
          </div>

          {/* ── Full-width essay (second half) ── */}
          <div
            style={{
              marginTop: 40,
              fontSize: 14,
              lineHeight: 1.9,
              color: 'var(--ink)',
              fontWeight: 400,
              fontFamily: '"Times New Roman", Times, serif',
              textAlign: 'justify',
            }}
          >
            <p>
              Okay, now let&apos;s stop throwing hate at least to the LTFRB. Let&apos;s try to point out what are the key points that the board was able to do excellently. If we were to discuss the purpose of identifying routes being &ldquo;economically viable&rdquo; or not, especially outside Metro Manila, or especially outside a 14 million region, then the conversation will be different.
            </p>
            <p style={{ marginTop: 14 }}>
              Imagine, in certain regions in the country where population is still not a big matter, the discussions of supply &amp; demand might take precedence. It might even be the most reasonable option available, right? Because indeed, this may be the same argument that the first writers of this executive order had in mind.
            </p>
            <p
              style={{
                marginTop: 14,
                marginLeft: 24,
                paddingLeft: 16,
                borderLeft: '2px solid var(--border)',
                fontStyle: 'italic',
              }}
            >
              &ldquo;Let&apos;s create a board where it judges if a proposed route is indeed economically viable or not — because data shows that that Metro Manila&apos;s population at that time was around 5.9 to 7.9 million, which is relatively lower compared to what we have right now.&rdquo;<sup style={{ fontSize: 9, color: 'var(--ink3)' }}>[3]</sup>
            </p>
            <p style={{ marginTop: 14 }}>
              Now, should we scrap the LTFRB — no. Exactly no reason for that. Should we update them — yes. To end this conversation about the LTFRB, let me cite the findings of Engr. Villarete of <em>The Cebu BRT Experience</em>, a presentation pertaining to Cebu BRT. In one of the observations &amp; recommendations he had, is to:
            </p>
            <p
              style={{
                marginTop: 14,
                marginLeft: 24,
                paddingLeft: 16,
                borderLeft: '2px solid var(--border)',
                fontStyle: 'italic',
              }}
            >
              &ldquo;Institutionalize the Framework for Service Contracting. The government should come up with a Service Contracting Regime which is clear and well defined and properly communicated to all actors.&rdquo;<sup style={{ fontSize: 9, color: 'var(--ink3)' }}>[2]</sup>
            </p>
            <p style={{ marginTop: 14 }}>
              This was brought to the table as some of the issues with Cebu BRT concerned the handling of the actual system — is it the LGU or the National Government (DOTr) duty? This resonates with the whole conversation about whether or not the LTFRB is still relevant to much greater populated regions like Metro Manila, and even Metro Cebu.
            </p>
            <p style={{ marginTop: 14 }}>
              As much as we want to move forward with our mass road public transportation — buses, jeepneys, and even UV Express — all these transportation modalities are under the LTFRB, thus returning to the same bread and butter of the board to only judge within the &ldquo;economic viability&rdquo; of a route.
            </p>
            <p style={{ marginTop: 14 }}>
              Major cities outside Metro Manila like SG, Hong Kong, and even Tokyo has there public transportation systems planned properly. Regardless if it&apos;s by means of macro or micro planning, it should always be planned. The question now for Metro Manila: who plans who? Who plans Metro Manila&apos;s traffic? Who plans Metro Manila&apos;s public transportation? Because if none, then indeed — my good friend Benjamin Franklin<sup style={{ fontSize: 9, color: 'var(--ink3)' }}>[4]</sup> might be right again — <strong style={{ fontWeight: 700, fontStyle: 'italic' }}>&ldquo;if we fail to plan, then we are planning to fail.&rdquo;</strong>
            </p>
            <p style={{ marginTop: 14 }}>
              An alternate solution for the board is to waive the duty of economically viable routes in regions with an overwhelming number of population. Respectively, the table above shows the recent total population of the country per region. As you can see, the regions with almost 10 million and above are: Region 3 (Central Luzon), Region 4-A (CALABARZON), and the National Capital Region (NCR).
            </p>
            <p style={{ marginTop: 14 }}>
              Instead, these regions should focus on both planning the micro and macro level of the movement of people. Indeed, almost 14 million is the population of the National Capital Region at nighttime — and might even be greater during daytime, as most of the people that work within the NCR also reside in neighboring regions, which is presented also in the table above.
            </p>
            <p style={{ marginTop: 14 }}>
              Now, for those regions that fall between more than 5 million and less than 10 million — where the population is comparable to other regions in the world with the &ldquo;best public transportation&rdquo; — it might also be crucial to study and further improve their transportation systems, since questions of economic viability are also deemed unreliable. These regions include Cebu, Davao, and many other growing regions.
            </p>
            <p style={{ marginTop: 14 }}>
              With those regions that are less than 5 million in population, indeed the question of routes being &ldquo;economically viable&rdquo; might still play a crucial role, as these said regions are yet to have enough population for sustaining the real economics of transportation.
            </p>
            <p style={{ marginTop: 14 }}>
              Revelation has been the final book of the New Testament.<sup style={{ fontSize: 9, color: 'var(--ink3)' }}>[5]</sup> This book primarily discusses the return of Jesus Christ and even the creation of a new Heaven &amp; Earth. Not to sound very religious, but I think it is now time for us to start writing our book of Revelation in terms of public transportation — not because the book of Genesis is outdated, but certain things and necessary writings must be done to stay true to the real purpose of this message.
            </p>
            <p style={{ marginTop: 14 }}>
              May the country be blessed with a prophet like John in writing the rightful book of Revelation in our country&apos;s public transportation.
            </p>
          </div>

          {/* ── References ── */}
          <div style={{ marginTop: 48, paddingTop: 20, borderTop: '1px solid var(--border)', fontFamily: '"Times New Roman", Times, serif', fontSize: 11, lineHeight: 1.8, color: 'var(--ink3)' }}>
            <p style={{ fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: 8, fontSize: 10 }}>References</p>
            <p>[1] Executive Order No. 202, June 19, 1987 — The Land Transportation Franchising and Regulatory Board (LTFRB) was created under Executive Order No. 202, signed by President Corazon C. Aquino on June 19, 1987. Section 5(a) mandates the Board &ldquo;to prescribe and regulate routes of service, economically viable capacities and zones or areas of operation of public land transportation services.&rdquo; Primary source — Official Gazette of the Republic of the Philippines: <a href="https://www.officialgazette.gov.ph/1987/06/19/executive-order-no-202-s-1987/" target="_blank" rel="noopener noreferrer" style={{ color: 'var(--ink3)', textDecoration: 'underline' }}>officialgazette.gov.ph</a> · Secondary source — Supreme Court E-Library: <a href="https://elibrary.judiciary.gov.ph/thebookshelf/showdocs/5/7641" target="_blank" rel="noopener noreferrer" style={{ color: 'var(--ink3)', textDecoration: 'underline' }}>elibrary.judiciary.gov.ph</a></p>
            <p style={{ marginTop: 4 }}>[2] Engr. Nigel Paul Villarete — <em>The Cebu BRT Experience</em>. Presented at the 27th Annual Conference of the Transportation Science Society of the Philippines (TSSP), November 19, 2021. Theme: &ldquo;Public Transport Reforms in Transition: Policy Lessons and Prospects on Competition, Consolidation and Contracting for the Philippine Road-based Public Transport Sector.&rdquo; Primary source — National Center for Transportation Studies (NCTS), University of the Philippines Diliman: <a href="https://ncts.upd.edu.ph/tssp/wp-content/uploads/2021/11/Paul-Villarete_TSSP-Nov-2021-Presentation-V4.pdf" target="_blank" rel="noopener noreferrer" style={{ color: 'var(--ink3)', textDecoration: 'underline' }}>ncts.upd.edu.ph</a></p>
            <p style={{ marginTop: 4 }}>[3] Philippine Statistics Authority (PSA) — 2024 Census of Population (POPCEN). Total Philippine population as of July 1, 2024: 112,729,484, declared official by President Ferdinand R. Marcos Jr. through Proclamation No. 973 dated July 11, 2025. Region IV-A (CALABARZON) recorded the largest population at 16.93 million, followed by NCR at 14.00 million, and Region III (Central Luzon) at 12.99 million. Primary source: <a href="https://psa.gov.ph/content/2024-census-population-popcen-population-counts-declared-official-president" target="_blank" rel="noopener noreferrer" style={{ color: 'var(--ink3)', textDecoration: 'underline' }}>psa.gov.ph</a> · NCR-specific data: <a href="https://psa.gov.ph/content/highlights-national-capital-region-ncr-population-2024-census-population-2024-popcen" target="_blank" rel="noopener noreferrer" style={{ color: 'var(--ink3)', textDecoration: 'underline' }}>psa.gov.ph (NCR)</a></p>
            <p style={{ marginTop: 4 }}>[4] Benjamin Franklin Attribution Note — The saying &ldquo;If we fail to plan, then we are planning to fail&rdquo; is widely attributed to Benjamin Franklin in popular usage. However, historical research by Quote Investigator traces the earliest known instance to Reverend H.K. Williams in 1919. The ascription to Franklin, who died in 1790, is not supported by documented historical sources. Source — Quote Investigator: <a href="https://quoteinvestigator.com/2018/07/08/plan/" target="_blank" rel="noopener noreferrer" style={{ color: 'var(--ink3)', textDecoration: 'underline' }}>quoteinvestigator.com</a></p>
            <p style={{ marginTop: 4 }}>[5] Book of Revelation — The final book of the New Testament of the Christian Bible, traditionally attributed to John of Patmos. Covers themes including the Second Coming of Jesus Christ, the Final Judgment, and the creation of a new Heaven and new Earth (Revelation 21). Theologically understood as the fulfillment and completion of what began in Genesis — the restoration of creation to its original intended purpose. Reference — Bible Gateway (New International Version): <a href="https://www.biblegateway.com/passage/?search=Revelation+21&version=NIV" target="_blank" rel="noopener noreferrer" style={{ color: 'var(--ink3)', textDecoration: 'underline' }}>biblegateway.com</a></p>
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
          href="/hierarchy"
          style={{
            fontSize: 12,
            fontWeight: 500,
            letterSpacing: '0.1em',
            textTransform: 'uppercase',
            color: 'var(--ink3)',
            textDecoration: 'none',
          }}
        >
          ← Why It Fails
        </a>
        <a
          href="/edsa"
          style={{
            fontSize: 12,
            fontWeight: 500,
            letterSpacing: '0.1em',
            textTransform: 'uppercase',
            color: 'var(--ink)',
            textDecoration: 'none',
          }}
        >
          Next: EDSA Proof →
        </a>
      </div>
    </>
  );
}
