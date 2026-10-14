import type { Metadata } from 'next';
import { pageMetadata } from '@/lib/seo';
import PageHeader from '@/components/PageHeader';
import SecLabel from '@/components/SecLabel';
import { cardBodyStyle } from '@/lib/page-styles';

export const metadata: Metadata = pageMetadata({
  title: 'Jeepney Phaseout — MBT\'s Position',
  description:
    'MBT opposes the blanket jeepney phaseout. The jeepney isn\'t a transit problem — it\'s a cultural institution in the wrong place. Rationalize, don\'t replace.',
  path: '/jeepney',
});

export default function JeepneyPage() {
  return (
    <>
      <PageHeader
        group="Context"
        prev={{ label: 'Why BRT', href: '/why' }}
        next={{ label: 'Gateways', href: '/gateways' }}
      />

      <section style={{ background: 'var(--white)' }}>
        <div style={{ padding: '60px 40px 100px', maxWidth: 1100, margin: '0 auto' }}>
          <SecLabel as="h1">On the jeepney phaseout — MBT says no</SecLabel>
          <div
            className="two-col-grid"
            style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 2, marginBottom: 2 }}
          >
            <div style={{ background: 'var(--ink-surface)', color: 'white', padding: '40px 36px' }}>
              <div
                style={{
                  fontFamily: 'var(--font-serif)',
                  fontStyle: 'italic',
                  fontSize: 'clamp(18px, 2.5vw, 26px)',
                  lineHeight: 1.35,
                  color: 'white',
                  marginBottom: 20,
                }}
              >
                &ldquo;The jeepney is not a transit problem. It is a cultural institution that has
                been put in the wrong place.&rdquo;
              </div>
              <div
                style={{
                  fontSize: 13,
                  fontWeight: 300,
                  color: 'rgba(255,255,255,0.6)',
                  lineHeight: 1.85,
                }}
              >
                <p>
                  The traditional jeepney does not belong on EDSA, C5, or Roxas Boulevard. It was
                  never designed for highways — and mixing it with buses and trucks at speed is
                  where the safety and congestion issues come from.
                </p>
                <p style={{ marginTop: 12 }}>
                  Remove it from those roads — not by banning it, but by giving those roads to BRT
                  — and the jeepney finds its natural home: the barangay streets, the narrow
                  collectors, the last-mile corridors where no articulated bus can go.
                </p>
              </div>
            </div>
            <div style={{ background: 'var(--l3)', color: 'white', padding: '40px 36px' }}>
              <div
                style={{
                  fontSize: 10,
                  letterSpacing: '0.2em',
                  textTransform: 'uppercase',
                  color: 'rgba(255,255,255,0.5)',
                  marginBottom: 14,
                }}
              >
                The cultural argument
              </div>
              <div
                style={{
                  fontFamily: 'var(--font-serif)',
                  fontSize: 22,
                  color: 'white',
                  lineHeight: 1.3,
                  marginBottom: 16,
                }}
              >
                Celebrate it. Don&apos;t erase it.
              </div>
              <div
                style={{
                  fontSize: 13,
                  fontWeight: 300,
                  color: 'rgba(255,255,255,0.8)',
                  lineHeight: 1.85,
                }}
              >
                <p>
                  The jeepney is one of the most recognizable symbols of Filipino identity in the
                  world. The hand-painted murals, the chrome horses, the names of saints along the
                  side — these are a living folk art tradition born from repurposed WWII vehicles
                  that became something entirely our own.
                </p>
                <p style={{ marginTop: 12 }}>
                  The so-called e-jeepney, frankly, is a different vehicle entirely — closer to a
                  mini-bus or coaster in form and function. What the traditional jeepney actually
                  needs is proper enforcement, safety standards, and route rationalization. Not
                  replacement.
                </p>
              </div>
            </div>
          </div>
          <div
            className="three-col-grid"
            style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 2 }}
          >
            {[
              {
                title: 'What MBT opposes',
                body: 'A blanket phaseout that eliminates traditional jeepneys with no acknowledgment of the cultural and economic loss it represents.',
                tag: 'Opposed',
                tagBg: 'rgba(217,43,43,0.12)',
                tagColor: 'var(--l2)',
              },
              {
                title: 'What MBT proposes',
                body: 'Route rationalization — jeepneys off highways and major arterials (which BRT now serves), retained as Tier 3 lines on narrow streets where buses cannot operate.',
                tag: 'Supported',
                tagBg: 'rgba(45,158,95,0.12)',
                tagColor: 'var(--l5)',
              },
              {
                title: 'On e-jeepneys',
                body: "The e-jeepney is not a jeepney — it is a mini-bus in a different body. What traditional jeepneys need is proper safety enforcement and appropriate routing, not forced replacement.",
                tag: "Regulate, don't replace",
                tagBg: 'rgba(240,112,32,0.12)',
                tagColor: 'var(--l3)',
              },
            ].map((item) => (
              <div
                key={item.title}
                style={{ background: 'var(--bg2)', padding: '24px 28px' }}
              >
                <div
                  style={{
                    fontSize: 13,
                    fontWeight: 500,
                    color: 'var(--ink)',
                    marginBottom: 8,
                  }}
                >
                  {item.title}
                </div>
                <div style={cardBodyStyle}>{item.body}</div>
                <span
                  style={{
                    display: 'inline-block',
                    marginTop: 10,
                    padding: '3px 10px',
                    background: item.tagBg,
                    fontSize: 10,
                    letterSpacing: '0.1em',
                    textTransform: 'uppercase',
                    color: item.tagColor,
                    borderRadius: 2,
                  }}
                >
                  {item.tag}
                </span>
              </div>
            ))}
          </div>
          <div
            style={{
              marginTop: 2,
              background: 'var(--ink-surface)',
              padding: '24px 32px',
              fontFamily: 'var(--font-serif)',
              fontStyle: 'italic',
              fontSize: 'clamp(14px, 1.8vw, 18px)',
              color: 'rgba(255,255,255,0.8)',
              lineHeight: 1.6,
            }}
          >
            Metro Manila&apos;s roads are as creative as its people. There are streets in Cubao,
            Tondo, and Sampaloc where no articulated bus will ever fit. The jeepney was made for
            those streets. Let it work there — celebrated and properly routed — while BRT handles
            everything it was never suited for.
          </div>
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
              <p>
                <span style={{ float: 'left', fontSize: 67, lineHeight: 0.78, paddingRight: 6, marginTop: 4, fontFamily: '"Times New Roman", Times, serif', fontWeight: 700 }}>I</span>n
                the recent happenings, amidst the US-Iran War of 2026, Metro Manila as a region was among the cities that got affected by these conflicts. The fuel prices ballooned up to twice its price prior to the start of the US-Iran War. Many experts pointed out that the Oil Deregulation of 1998 is the main reason why a typical Juan Dela Cruz bears the sudden impact of the tensions far from our native soil.<sup style={{ fontSize: 9, color: 'var(--ink3)' }}>[1]</sup>
              </p>
              <p style={{ marginTop: 14 }}>
                If a typical Juan Dela Cruz is already affected, what more for public transportation, and more importantly the &lsquo;Jeepney Drivers&rsquo; in Metro Manila who, even today, are still running under the &lsquo;boundary system&rsquo;.<sup style={{ fontSize: 9, color: 'var(--ink3)' }}>[2]</sup>
              </p>
              <p style={{ marginTop: 14 }}>
                Unlike major cities outside the country, &ldquo;boundary-system&rdquo; seems to be a foreign system to them. Thus, it makes &ldquo;boundary-system&rdquo; kinda unique, the same uniqueness we have in our traditional jeepneys.
              </p>
              <p style={{ marginTop: 14 }}>
                Let&apos;s dig deeper into the main issues that lie under &lsquo;boundary-system&rsquo;.
              </p>
              <p style={{ marginTop: 14 }}>
                The word &lsquo;boundary-system&rsquo;, and &lsquo;public transportation&rsquo; are two words that technically contradict each other. If you really think about it, the boundary system was never designed to work with the movement of people, or at least in favor of the commuter?
              </p>
              <p style={{ marginTop: 14 }}>
                But the question is, does it even favor the drivers, and operators themselves?
              </p>
              <p style={{ marginTop: 14 }}>
                The implementation of the boundary system resonates with the &ldquo;economic viability&rdquo; of the LTFRB. This explains why they are fine removing traditional jeepneys in the streets of Metro Manila but not the &ldquo;economic viability&rdquo; and not promote &ldquo;urban planning&rdquo; in the region.
              </p>
              <p style={{ marginTop: 14 }}>
                No, it doesn&apos;t favor the region with 14 million people. It only favors those regions that are relatively low in population, thus meriting a low transportation demand.
              </p>
              <p style={{ marginTop: 14 }}>
                Honestly, has the boundary system made a good impact?
              </p>
              <p style={{ marginTop: 14 }}>
                Again, this system needs no rocket science. Just look at different cities and learn from them. For the nth time, demand is never the problem, we are 14 million as a region.
              </p>
              <p style={{ marginTop: 14 }}>
                Now, you might be wondering: if indeed 14 million is a target market of these &ldquo;jeepney drivers&rdquo;, then it would be safe to assume that these jeepney drivers will have unlimited ridership, right?
              </p>
              <p style={{ marginTop: 14 }}>
                Then you&apos;re wrong. Again, following the hierarchy of movement, the streets of Manila are flooded with jeepneys, UV Express, and at the same time, private vehicles, Grab, taxi, and even motorcycles which are considered lower tiers of the hierarchy.
              </p>
              <p style={{ marginTop: 14 }}>
                So, yes 14 million is the <strong>number but the market has already shifted, from prioritising public transportation, the 14 million have already decided to take transportation into their own hands</strong>, which explains &ldquo;private transportation&rdquo;. Hence the rise of Grab, Angkas, JoyRide and many more.
              </p>
              <p style={{ marginTop: 14 }}>
                The call for removal of the &lsquo;boundary system&rsquo; is nothing new. This has been brought up to the discussion table over and over again. Just search it in Google and articles up to 2010, 2011 and 2012 have been pointing it out already. As to why it was never implemented, I personally don&apos;t know. A lack of alternatives? A lack of political will?
              </p>
            </div>

            {/* RIGHT column */}
            <div style={{ fontSize: 14, lineHeight: 1.9, color: 'var(--ink)', fontWeight: 400, fontFamily: '"Times New Roman", Times, serif', textAlign: 'justify' }}>
              <p>
                Seriously, when and what are the short-term plans of the country&apos;s transportation system in Metro Manila&apos;s traffic? Build more rail? Build a train? Removal of traditional jeepneys? Attend another speaking engagement?
              </p>
              <p style={{ marginTop: 14 }}>
                Going back, has oil deregulation made a good impact? Depending on which lens you are looking at, the same question applies: has the boundary system made a good impact Again, it depends on which lens you are looking at.
              </p>
              <p style={{ marginTop: 14 }}>
                Imagine oil prices controlling everything, your electricity, your goods, your service, and even your &ldquo;private transportation&rdquo;, damn it&apos;s indeed painful for a Filipino who just wants to live in Metro Manila.
              </p>
              <p style={{ marginTop: 14 }}>
                Again, the point of discussion is not to remove people from governments in the transportation sector, they&apos;re paid to improve the lives of many Filipinos. <em>But, if it warrants it, why not?</em>
              </p>
              <p style={{ marginTop: 14 }}>
                Mind you, this is the same government institution that pushes for the removal of jeepneys in the streets of Metro Manila.
              </p>
              <p style={{ marginTop: 14 }}>
                Again, if we were to talk about roadworthiness of every vehicle, then all vehicles must be in compliance with that &mdash; this includes private cars, public vehicles, motorcycles, e-bikes, police patrols, tricycles, ambulances, city hall&apos;s red-plate cars, and all. As in all, not just jeepneys.
              </p>
              <p style={{ marginTop: 14 }}>
                And with regard to safety, a High Speed Rail is not meant to consume the rail tracks of LRT-1, MRT3, heck even the Dalian Train Set was never compatible for MRT3 due to its safety<sup style={{ fontSize: 9, color: 'var(--ink3)' }}>[3]</sup> then what more a High Speed Rail, same analogy with the jeepneys &mdash; why were they even allowed to run in Commonwealth, Roxas Boulevard, EDSA, and immediately raises the idea of safety &mdash; if in the first place they should never have been given a Certificate of Public Convenience or a route there?
              </p>
              <p style={{ marginTop: 14 }}>
                Guess why again?
              </p>
              <p style={{ marginTop: 14 }}>
                Same old <strong>Section 5A of Executive Order 202 of 1987</strong>, which views jeepneys in these highways solely on its economic viability and not through its capacity and even its safety.
              </p>
              <p style={{ marginTop: 14 }}>
                Make use of jeepneys where they shine the most, the tight streets of Manila where buses are awkward to run through. Streets of Tondo, Sampaloc and even in the Binondo Area. Heck, do we really expect buses to fit within those tiny streets?
              </p>
              <p style={{ marginTop: 14 }}>
                Let the jeepney be preserved. No need to phase it out.
              </p>
              <p style={{ marginTop: 14 }}>
                Remove the boundary system and replace it with a network of mass public transportation for the whole region, and remove these people from a transportation system that lacks initiative in improving the lives of every Juan.
              </p>
              <p style={{ marginTop: 14 }}>
                Now to end this, are we even trying to adapt and create more measures so that a sudden crisis in the Middle East can&apos;t immediately break a typical Juan Dela Cruz, again?
              </p>
              <p style={{ marginTop: 14 }}>
                Apparently yes, since Republic Act 11697 of April 15, 2022 was signed,<sup style={{ fontSize: 9, color: 'var(--ink3)' }}>[4]</sup> then indeed we as a state already support EVs as they already have no color coding anymore.
              </p>
              <p style={{ marginTop: 14 }}>
                Indeed Metro Manila is on the right path of bettering its public transportation. Cheers to us all!
              </p>
            </div>
          </div>

          {/* References */}
          <div style={{ marginTop: 48, paddingTop: 20, borderTop: '1px solid var(--border)', fontFamily: '"Times New Roman", Times, serif', fontSize: 11, lineHeight: 1.8, color: 'var(--ink3)' }}>
            <p style={{ fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: 8, fontSize: 10 }}>References</p>
            <p>[1] US-Iran War &mdash; Oil Price Impact on the Philippines. The Iran war contributed to sharp increases in global oil prices with particularly significant effects in the Philippines. Diesel prices effectively doubled during this period &mdash; and for the first time, fuel costs reached triple-digit pesos per liter, equating to over $6.50 US dollars per gallon. On March 24, 2026, President Ferdinand Marcos Jr. issued an executive order declaring a national energy emergency. The Philippines is doubly leveraged to oil &mdash; about 30% of primary energy supply comes from oil, virtually all of it imported, and the country&apos;s transportation system is almost entirely oil-based. The country also lacks sufficient fuel storage capacity to absorb supply disruptions, which amplifies pressure when shortages occur. Via Collins, Gabriel and Tim Koeppl. &ldquo;The Iran War&apos;s Energy Aftershocks in the Philippines.&rdquo; Rice University&apos;s Baker Institute for Public Policy, Center for Energy Studies, March 27, 2026: <a href="https://www.bakerinstitute.org/research/iran-wars-energy-aftershocks-philippines" target="_blank" rel="noopener noreferrer" style={{ color: 'var(--ink3)', textDecoration: 'underline' }}>bakerinstitute.org</a></p>
            <p style={{ marginTop: 4 }}>[2] Boundary System &mdash; Quota and Boundary Systems in PUVs. Under the boundary system, drivers must rent the vehicle from owners or operators by paying the &ldquo;boundary&rdquo; fee, shoulder the costs of fuel and light maintenance, and collect all revenue from fares. This means jeepney drivers are incentivized to behave erratically &mdash; loading and unloading passengers in illegal locations and skimping on maintenance since it directly affects their take-home pay. As transport economist R. Anthony Siy noted, the system forces drivers to make a difficult choice: drive dangerously or let their families starve. The boundary system has a legal foundation traceable to DOLE Memorandum Circular 118-12 of 2012, which allows PUV staff to be compensated based on ridership &mdash; a provision that directly incentivizes the dangerous driving behavior observed daily on Metro Manila roads. Via VISOR.ph, July 12, 2018, by R. Anthony Siy (Transport Economist): <a href="https://visor.ph/wisdom/our-puvs-need-to-get-rid-of-quota-and-boundary-systems/" target="_blank" rel="noopener noreferrer" style={{ color: 'var(--ink3)', textDecoration: 'underline' }}>visor.ph</a></p>
            <p style={{ marginTop: 4 }}>[3] Dalian Train Set &mdash; MRT3 Compatibility and Safety Issues. The 48 Dalian trains were delivered in 2016 but remained unused due to compatibility issues. The DOTr confirmed that the trains exceeded the total weight required in the contract &mdash; each train was specified at 46.4 tons but the delivered trains weighed 49.7 tons. Chinese firm CRRC Dalian Company Limited agreed to absorb all costs related to repairing the trains after high-level meetings in Beijing. The trains were purchased under the Aquino administration in 2014 for &#8369;3.8 billion. It was not until July 16, 2025 &mdash; nearly a decade after delivery &mdash; that the first Dalian train was finally deployed for revenue service on MRT-3. Primary source via Rappler, August 30, 2018 (Dalian agrees to pay costs): <a href="https://www.rappler.com/philippines/210767-dalian-corp-to-pay-unused-mrt3-trains-fixing-costs/" target="_blank" rel="noopener noreferrer" style={{ color: 'var(--ink3)', textDecoration: 'underline' }}>rappler.com</a>. Supporting source via Rappler, July 16, 2025 (finally deployed): <a href="https://www.rappler.com/business/mrt3-dalian-trains-operational/" target="_blank" rel="noopener noreferrer" style={{ color: 'var(--ink3)', textDecoration: 'underline' }}>rappler.com</a>. Supporting source via Philippine Star, February 4, 2018 (&#8369;3.8B refund sought): <a href="https://www.philstar.com/headlines/2018/02/04/1784439/p38-b-refund-sought-unusable-mrt-trains" target="_blank" rel="noopener noreferrer" style={{ color: 'var(--ink3)', textDecoration: 'underline' }}>philstar.com</a></p>
            <p style={{ marginTop: 4 }}>[4] Republic Act 11697 &mdash; Electric Vehicle Industry Development Act (EVIDA). Under Section 25(a)(2) of Republic Act 11697, also known as the Electric Vehicle Industry Development Act (EVIDA), electric vehicles are explicitly exempted from the Unified Vehicular Volume Reduction Program (UVVRP) &mdash; more commonly known as number coding &mdash; as confirmed by the Department of Energy. Primary source via Supreme Court E-Library: <a href="https://elibrary.judiciary.gov.ph/thebookshelf/showdocs/2/95174" target="_blank" rel="noopener noreferrer" style={{ color: 'var(--ink3)', textDecoration: 'underline' }}>elibrary.judiciary.gov.ph</a>. DOE confirmation via Philippine News Agency, October 8, 2025: <a href="https://www.pna.gov.ph/articles/1260527" target="_blank" rel="noopener noreferrer" style={{ color: 'var(--ink3)', textDecoration: 'underline' }}>pna.gov.ph</a></p>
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
          href="/why"
          style={{
            fontSize: 12,
            fontWeight: 500,
            letterSpacing: '0.1em',
            textTransform: 'uppercase',
            color: 'var(--ink3)',
            textDecoration: 'none',
          }}
        >
          ← Why BRT
        </a>
        <a
          href="/gateways"
          style={{
            fontSize: 12,
            fontWeight: 500,
            letterSpacing: '0.1em',
            textTransform: 'uppercase',
            color: 'var(--ink)',
            textDecoration: 'none',
          }}
        >
          Next: Gateways →
        </a>
      </div>
    </>
  );
}
