import type { Metadata } from 'next';
import { pageMetadata } from '@/lib/seo';
import FadeIn from '@/components/FadeIn';
import PageHeader from '@/components/PageHeader';
import SecLabel from '@/components/SecLabel';
import GatewayCard from '@/components/GatewayCard';
import { h2Style, bodyTextStyle } from '@/lib/page-styles';

export const metadata: Metadata = pageMetadata({
  title: 'Provincial Bus Gateways',
  description:
    'Provincial buses stop at the gate; MBT takes it from there. Eight gateway terminals connect every provincial bus approach to the Metro Manila BRT network.',
  path: '/gateways',
});

export default function GatewaysPage() {
  return (
    <>
      <PageHeader
        group="Context"
        prev={{ label: 'Jeepney', href: '/jeepney' }}
        next={{ label: 'Discussion', href: '/discussion' }}
      />

      <section style={{ background: 'var(--white)' }}>
        <div style={{ padding: '60px 40px 100px', maxWidth: 1100, margin: '0 auto' }}>
          <SecLabel>Provincial integration</SecLabel>
          <div
            className="two-col-grid"
            style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 60, alignItems: 'start' }}
          >
            <FadeIn>
              <h1 style={h2Style}>
                Provincial buses stop at the gate.<br />MBT takes it from there.
              </h1>
            </FadeIn>
            <FadeIn>
              <div style={bodyTextStyle}>
                <p>
                  If MBT&apos;s internal network is strong enough, provincial buses no longer need to
                  fight Manila traffic to drop passengers at Cubao or Pasay. They stop at a gateway
                  terminal. MBT handles the rest. Eight gateways intercept buses at the Metro Manila
                  boundary — covering every major provincial approach road from the northwest, north,
                  north-northeast, northeast, southeast, south-southeast, southwest, and south.
                </p>
              </div>
            </FadeIn>
          </div>

          {/* ── Northern gateways: 4-column ── */}
          <FadeIn>
            <div
              className="four-col-grid"
              style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 2, marginTop: 48 }}
            >
              <GatewayCard
                letter="NW"
                label="Northwestern gateway"
                name="MacArthur Highway Terminal*"
                sub="MacArthur Hwy · Metro Manila northern boundary"
                body="Proposed intercept terminal for provincial buses arriving via MacArthur Highway — the old trunk road from Bulacan, Pampanga, and Tarlac. Stops buses at the city boundary so they do not need to penetrate Metro Manila traffic."
                bg="var(--l11)"
                scheme="light"
                textAlpha={0.7}
                labelAlpha={0.45}
                subAlpha={0.5}
                connections={[
                  { color: 'rgba(26,25,23,0.6)', label: 'L11 Yellow — MacArthur Highway Line' },
                ]}
              />
              <GatewayCard
                letter="N"
                label="Northern gateway"
                name="Valenzuela Gateway Complex"
                sub="VGC · Paso de Blas, Valenzuela City"
                body="Built in 2018 as the designated terminal for buses from Central and Northern Luzon — Bulacan, Bataan, Pampanga, Pangasinan, Baguio, Ilocos, and Cagayan Valley. Adjacent to the NLEX at Paso de Blas."
                bg="var(--l1)"
                scheme="light"
                textAlpha={0.7}
                labelAlpha={0.45}
                subAlpha={0.5}
                connections={[
                  { color: 'rgba(26,25,23,0.6)', label: 'L1 Yellow — EDSA Line via Balintawak' },
                  {
                    color: 'rgba(26,25,23,0.3)',
                    label: 'Line 12 — Balintawak Station · VGC',
                    dim: true,
                  },
                ]}
              />
              <GatewayCard
                letter="NNE"
                label="North-Northeastern gateway"
                name="Quirino Highway Terminal*"
                sub="Quirino Hwy · North Caloocan / San Jose del Monte, Bulacan"
                body="Intercepts provincial buses from San Jose del Monte and interior Bulacan via Quirino Highway — before they enter Caloocan."
                bg="var(--l20)"
                textAlpha={0.75}
                labelAlpha={0.45}
                subAlpha={0.5}
                connections={[
                  {
                    color: 'rgba(255,255,255,0.9)',
                    label: 'Line 20 — Quirino Hwy – Angat Line',
                  },
                ]}
              />
              <GatewayCard
                letter="NE"
                label="Northeastern gateway"
                name="Sumulong Highway Terminal*"
                sub="Sumulong Hwy · Antipolo / Marikina boundary"
                body="Intercept terminal for buses from Antipolo, upland Rizal, and the Sierra Madre corridor. Stops the flow at the Metro Manila edge before buses descend into Marikina and Pasig traffic."
                bg="var(--l6)"
                textAlpha={0.7}
                labelAlpha={0.45}
                subAlpha={0.5}
                connections={[
                  {
                    color: 'rgba(255,255,255,0.9)',
                    label: 'L6 Blue — Aurora Blvd. Line',
                  },
                ]}
              />
            </div>
          </FadeIn>

          {/* ── Southern gateways: 4-column ── */}
          <FadeIn>
            <div
              className="four-col-grid"
              style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 2, marginTop: 2 }}
            >
              <GatewayCard
                letter="SW"
                label="Southwestern gateway"
                name="Parañaque Integrated Terminal Exchange"
                sub="PITX · Dr. A. Santos Ave., Parañaque City"
                body="Southwestern gateway for buses from Cavite, Batangas, and Laguna. Purpose-built as an intermodal exchange — receiving provincial buses and redistributing passengers into the metro network."
                bg="var(--l5)"
                textAlpha={0.75}
                labelAlpha={0.5}
                subAlpha={0.55}
                connections={[
                  {
                    color: 'rgba(255,255,255,0.9)',
                    label: 'L5 Green — Roxas Blvd. northbound to Navotas',
                  },
                ]}
              />
              <GatewayCard
                letter="S"
                label="Southern gateway"
                name="SM Center Muntinlupa Terminal*"
                sub="Pan-Philippine Hwy · Muntinlupa City"
                body="Gateway at the southeastern edge of Metro Manila, intercepting buses from Laguna, Quezon, Bicol, and the rest of the archipelago traveling via the Pan-Philippine Highway. Space is constrained, but the route logic demands the stop."
                bg="var(--l4)"
                textAlpha={0.75}
                labelAlpha={0.45}
                subAlpha={0.5}
                connections={[
                  {
                    color: 'rgba(255,255,255,0.9)',
                    label: 'L4 Brown — Main Line',
                  },
                ]}
              />
              <GatewayCard
                letter="SSE"
                label="South-Southeastern gateway"
                name="Muntinlupa Gateway Complex*"
                sub="MGC · SLEX Entrance, Alabang, Muntinlupa City"
                body="A second Muntinlupa gateway, distinct from the Pan-Philippine Highway terminal — this one intercepts buses arriving via SLEX from Cavite, Batangas, and Laguna before they cross into the city proper, sitting right where SLEX traffic funnels into Metro Manila near Festival Mall."
                bg="var(--l4)"
                textAlpha={0.75}
                labelAlpha={0.45}
                subAlpha={0.5}
                connections={[
                  {
                    color: 'rgba(255,255,255,0.9)',
                    label: 'L4 Brown — Main Line',
                  },
                  {
                    color: 'rgba(255,255,255,0.5)',
                    label: 'Line 45 — Festival Mall – Muntinlupa GC',
                    dim: true,
                  },
                ]}
              />
              <GatewayCard
                letter="SE"
                label="Southeastern gateway"
                name="TayTay Rotonda Monumento Terminal*"
                sub="Manila East Rd · Taytay, Rizal"
                body="Gateway at the well-known Taytay rotonda, intercepting buses from Taytay, Angono, Binangonan, Cardona, and the rest of eastern and coastal Rizal before they enter Pasig and the metro core."
                bg="var(--l7)"
                textAlpha={0.75}
                labelAlpha={0.45}
                subAlpha={0.5}
                connections={[
                  {
                    color: 'rgba(255,255,255,0.9)',
                    label: 'L7 Violet — Ortigas Ave. Line',
                  },
                ]}
              />
            </div>
          </FadeIn>

          {/* Footnote */}
          <p
            style={{
              marginTop: 24,
              fontSize: 11,
              color: 'var(--ink3)',
              letterSpacing: '0.04em',
            }}
          >
            * Proposed terminal. Location and infrastructure subject to planning.
          </p>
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
                my field, which is programming, API has been a tool utilized by almost all systems. May it be a banking system, payroll system, student portal system, all these systems utilize API. I remember when I was teaching, the easiest way to explain it is, using the Jollibee analogy. Imagine the kitchen, this plays as your backend, while the cashier serves as your front end, and once the client already orders their food, an API will run to confirm the order to the kitchen, and once the meal is cooked, then a new API will return the prepared meal for the client&apos;s consumption.
              </p>
              <p style={{ marginTop: 14 }}>
                Now, of course following this model, efficiency and effectiveness plays a crucial role. It&apos;s not enough to deliver what the clients want but also guarantee that even in a bulk request, it can handle it smoothly and efficiently. The same architectural thinking that drives efficient systems design applies directly to public transportation.
              </p>
              <p style={{ marginTop: 14 }}>
                It&apos;s not enough that we&apos;re doing public transportation, it&apos;s not enough that we were able to move a typical &ldquo;Juan Dela Cruz&rdquo; from his point A to his point B, right? But we should also ask ourselves, did we handle it with efficiency? Was this system effective? If a simple movement of a &ldquo;Juan Dela Cruz&rdquo; seems to be problematic, and time-consuming then expect the same result for the rest of the commuters.
              </p>
              <p style={{ marginTop: 14 }}>
                With that being said, let&apos;s cover the discussion about the real score of &lsquo;provincial buses&rsquo; in Metro Manila. If we look at the map of Metro Manila, common terminals for these provincial buses are usually located within Recto in Manila City, Cubao in Quezon City, and even in Pasay City, and the harshest reality about this is that these are &ldquo;private terminals&rdquo;, means that these buses own and serves their bus line only, and mind you, these terminals are also located right in the middle of Metro Manila.
              </p>
              <p style={{ marginTop: 14 }}>
                Imagine the usual number of passengers of a provincial bus running around 30&ndash;60 commuters. Now, for example, a trip by Victory Liner bus, from Cubao to Baguio, this route has almost 40+ trips per day.<sup style={{ fontSize: 9, color: 'var(--ink3)' }}>[1]</sup> That&apos;s a clear reflection of options but a clear question of efficiency and effectiveness per se. Imagine going to Baguio with 40+ options. Damn! That number is high, and relatively fine if it always carries in full capacity? But does it always run in full capacity?
              </p>
              <p style={{ marginTop: 14, marginLeft: 24, paddingLeft: 16, borderLeft: '2px solid var(--border)', fontStyle: 'italic' }}>
                You might be wondering why Victory Liner was even allowed to have these number of trips per route. The answer traces back to <strong>Section 5A of Executive Order 202 of 1987</strong> &mdash; yes, that infamous section, the real culprit in today&apos;s public transportation. As long as a route proves economically viable, the LTFRB is mandated to issue a Certificate of Public Convenience.
              </p>
              <p style={{ marginTop: 14 }}>
                But honestly, this has been pointed out, even before. There was even an argument whether or not provincial buses should be permitted to enter Metro Manila or not, they even set up a window period for these terminals with their supposed time of entry/exit within Metro Manila.<sup style={{ fontSize: 9, color: 'var(--ink3)' }}>[2]</sup>
              </p>
              <p style={{ marginTop: 14 }}>
                You remember the API earlier, imagine consuming an API for each, items, and not in a per order-basis system. So for example, if the client orders: 1 small fries, 1pc. chicken, 1 soda, and 1 apple pie, the current setup will run each API to inform the kitchen of the orders that pertains to one small fries, another request for 1pc chicken, another request for soda, and another request for apple pie, thus alone consumes four APIs.
              </p>
              <p style={{ marginTop: 14 }}>
                Now, it&apos;s relatively fine if Jollibee is not every Filipino&apos;s favorite, but it is. So imagine alone if a branch was able to accept a total number of 30&ndash;60 orders, for the same request, it would run around 240 requests just to inform the kitchen of their order, and for the kitchen to deliver the cooked meal, another 240. Again, let&apos;s remember Jollibee is the No.1 chicken service restaurant in Southeast Asia,<sup style={{ fontSize: 9, color: 'var(--ink3)' }}>[3]</sup> and 60 orders is an understatement. Right?
              </p>
              <p style={{ marginTop: 14 }}>
                But, luckily the DOTr already knows about this one. As they have already implemented this system through the Parañaque Integrated Terminal Exchange (PITX).<sup style={{ fontSize: 9, color: 'var(--ink3)' }}>[4]</sup> Yehey!
              </p>
              <p style={{ marginTop: 14 }}>
                Same goes &mdash; next question applies, is this a one time thing only? Is PITX going to be first and last?
              </p>
              <p style={{ marginTop: 14 }}>
                Indeed, not. Because in 2018, Valenzuela Gateway Complex (VGC) Integrated Terminal was already implemented prior to the Parañaque Integrated Terminal Exchange (PITX).<sup style={{ fontSize: 9, color: 'var(--ink3)' }}>[5]</sup> Thank God!
              </p>
            </div>

            {/* RIGHT column */}
            <div style={{ fontSize: 14, lineHeight: 1.9, color: 'var(--ink)', fontWeight: 400, fontFamily: '"Times New Roman", Times, serif', textAlign: 'justify' }}>
              <p>
                But the conversation continues, are these two, the final list? Should we even push for more?
              </p>
              <p style={{ marginTop: 14 }}>
                In an alternate option, I humbly suggest we should build not just 2 but eight integrated terminals that sit on the border of Metro Manila. <strong>The North-Western Gateway Terminal, The North Gateway Terminal (Valenzuela Gateway Complex), North-Northeast Gateway Terminal, North-Eastern Gateway Terminal, South-Eastern Gateway Terminal, South-Southeastern Gateway Terminal (Muntinlupa Gateway Complex), Southern Gateway Terminal, and South-Western Gateway Terminal (Parañaque Integrated Terminal Exchange).</strong>
              </p>
              <p style={{ marginTop: 14 }}>
                The same idea follows, capturing all commuters from these gateway terminals and start moving them within Metro Manila through a network of mass public transportation systems, that includes the railway system, and also bus system. This is where feeder lines, tertiary lines play a crucial role in moving people to their destination.
              </p>
              <p style={{ marginTop: 14 }}>
                The PITX is already a live proof to this model. PITX is even connected with LRT1,<sup style={{ fontSize: 9, color: 'var(--ink3)' }}>[6]</sup> and all other city and provincial bus routes that run through Metro Manila, and is indeed a blessing for all commuters. But a careful reminder, let me repeat what I did mentioned in my writings in &lsquo;Why BRT&rsquo;,
              </p>
              <p style={{ marginTop: 14, marginLeft: 24, paddingLeft: 16, borderLeft: '2px solid var(--border)', fontStyle: 'italic' }}>
                &ldquo;This is where it brings reality into the table. Regardless of how beautiful the project may be, if no proper support is presented, no executive order that backs it, no legal writing that argues for it, then time will tell whether or not how EDSA Carousel can sustain this demand or just naturally degrade its service on its own.&rdquo;
              </p>
              <p style={{ marginTop: 14 }}>
                As this is also the same with PITX, and VGC. Regardless of how beautiful the intention of the project, if no proper support is presented and no executive order that backs it, it&apos;s just a waste of time and energy. If the handling and system itself is not well organized for these terminals, then, this will degenerate on its own. Maintenance of these infrastructure is crucial as it will serve the 14 million commuters 24/7 and 365 days.
              </p>
              <p style={{ marginTop: 14 }}>
                In these hubs/terminals, holidays do not exist, indeed, only &ldquo;patay-oras&rdquo; but not totally closed as these infrastructures, as they are designed to serve people all year round.
              </p>
              <p style={{ marginTop: 14 }}>
                Now, do you remember the Baguio trip? And the in-efficient consumption of API?
              </p>
              <p style={{ marginTop: 14 }}>
                If we were to redesign that, Jollibee should focus on per-item basis, only one API should inform the kitchen of the client&apos;s order, and another API to present the orders of the client. Instead of 240 individual API calls, a single batch request handles it all &mdash; from one order to one delivery. That&apos;s the gateway model.
              </p>
              <p style={{ marginTop: 14 }}>
                I suggest creating another North Luzon Terminal, possibly located in Pangasinan. Another terminal that would cater trips to further north. In that way, we collate all commuters that will use the same route, and once arrived in Pangasinan, they can either decide where to continue the trip, continue it up to Baguio or continue further to La Union. As bus trip is also available from Pangasinan terminal to La Union. So imagine once you arrive in Valenzuela Gateway Complex, you can now hop on another bus trip to Pangasinan Terminal, in which you can select another trip that would cater your actual desired destination.
              </p>
              <p style={{ marginTop: 14 }}>
                Why Pangasinan? Since almost all north bound trips enter the same route up until Pangasinan, then it makes more sense to place it and position there. This will also increase the local economy as this will encourage foot traffic in the province, and at the same time an opportunity for travellers to depart and enjoy the beautiful province of Pangasinan. This can also be done on the south side, thus integration of another terminal in the likes of Cavite, Batangas, Laguna as we all know Region 4A is also the region with the highest population, amounting to 16 million+ in population, thus demanding the same quality of transportation planning in this region too.
              </p>
              <p style={{ marginTop: 14 }}>
                Let&apos;s stop acting as if we are the first region to encounter these issues, we are not &mdash; we are relatively late, actually.
              </p>
              <p style={{ marginTop: 14 }}>
                Lastly, a gentle reminder to all, encourage people from moving, walking and making those transfers as this is the real answer in moving the rest of the 14 million people of this region.
              </p>
            </div>
          </div>

          {/* References */}
          <div style={{ marginTop: 48, paddingTop: 20, borderTop: '1px solid var(--border)', fontFamily: '"Times New Roman", Times, serif', fontSize: 11, lineHeight: 1.8, color: 'var(--ink3)' }}>
            <p style={{ fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: 8, fontSize: 10 }}>References</p>
            <p>[1] Victory Liner &mdash; Cubao to Baguio Trips. The Victory Liner booking page is a live real-time booking system and does not archive historical trip counts. The 40+ trips per day figure cited in the text is based on the observable number of scheduled departures on the Victory Liner online booking platform at the time of writing. Since this is a live booking page that changes daily, the citation should be read with a noted date of access. Via Victory Liner Inc., Official Online Booking System: <a href="https://www.victoryliner.com/BookSelection.aspx?TripSelection=first" target="_blank" rel="noopener noreferrer" style={{ color: 'var(--ink3)', textDecoration: 'underline' }}>victoryliner.com</a></p>
            <p style={{ marginTop: 4 }}>[2] LTFRB and MMDA &mdash; Provincial Bus Rules and Window Hours Scheme, April 2022. Following the dry run, the LTFRB and MMDA publicly blamed each other over implementation of the window hours scheme in April 2022. The Move as One transport coalition estimated a shortage of around 2.8 million daily passenger trips in Metro Manila not served by public transportation at the time. Via Philippine Star, April 21, 2022, by Franco Luna: <a href="https://www.philstar.com/headlines/2022/04/21/2175765/ltfrb-mmda-point-fingers-over-provincial-bus-rules" target="_blank" rel="noopener noreferrer" style={{ color: 'var(--ink3)', textDecoration: 'underline' }}>philstar.com</a></p>
            <p style={{ marginTop: 4 }}>[3] Jollibee &mdash; No. 1 Chicken Quick Service Restaurant in Southeast Asia. Jollibee has been ranked as the No. 1 Chicken Quick Service Restaurant (QSR) in Southeast Asia by Euromonitor International, based on 2025 value sales in its Consumer Foodservice 2026 study. As of December 31, 2025, Jollibee operates 1,658 stores across Southeast Asia, with 317 stores outside the Philippines. The brand was also named among the Top 5 Strongest Restaurant Brands Globally in Brand Finance&apos;s Restaurants 25 ranking for 2026, and ranked No. 1 Best Fast-Food Fried Chicken by USA Today for two consecutive years. Via Jollibee Group, April 30, 2026: <a href="https://www.jollibeegroup.com/news/jollibee-named-no-1-chicken-quick-service-restaurant-in-southeast-asia-by-euromonitor-international/" target="_blank" rel="noopener noreferrer" style={{ color: 'var(--ink3)', textDecoration: 'underline' }}>jollibeegroup.com</a></p>
            <p style={{ marginTop: 4 }}>[4] Parañaque Integrated Terminal Exchange (PITX) &mdash; November 2018. PITX opened on November 5, 2018, inaugurated by President Rodrigo Duterte. Dubbed the Philippines&apos; first integrated multimodal terminal and a flagship project of the Build, Build, Build program, PITX serves as a transfer point between provincial buses from Cavite and Batangas and in-city modes of transportation. The terminal can accommodate up to 100,000 passengers and features departure bays for buses, jeepneys, and taxis, plus a shopping center and commercial spaces. It was developed as a public-private partnership project bid out in 2014, under a 35-year concession agreement with MWM Terminals &mdash; a consortium of Megawide Construction Corporation and WM Property Management. Via Rappler, October 31, 2018: <a href="https://www.rappler.com/business/215169-paranaque-integrated-terminal-exchange-opening-november-5-2018/" target="_blank" rel="noopener noreferrer" style={{ color: 'var(--ink3)', textDecoration: 'underline' }}>rappler.com</a></p>
            <p style={{ marginTop: 4 }}>[5] Valenzuela Gateway Complex &mdash; August 2018. The 5-hectare Valenzuela Gateway Center (VGC) Integrated Terminal on Paso de Blas Road in Valenzuela City was opened in August 2018, with around 300 provincial buses from Bulacan, Bataan, and Pampanga rerouted to terminate at the facility starting August 15, 2018. The nine affected bus companies included Baliwag Transit, Bataan Transit, First North Luzon Transit Inc., Genesis Transport, German Espiritu Lines, Golden Bee Transport, RJ Express, Victory Liner, and Pangasinan Five Star Bus Co. MMDA operations head Bong Nebrija confirmed that bus companies approved of the plan, saying it was more efficient and logical since their drivers would no longer have to endure traffic when driving from Balintawak to their terminals on EDSA. Via Philippine Daily Inquirer, August 7, 2018, by Dexter Cabalza: <a href="https://newsinfo.inquirer.net/1018352/new-valenzuela-bus-terminal-to-ease-traffic-on-edsa" target="_blank" rel="noopener noreferrer" style={{ color: 'var(--ink3)', textDecoration: 'underline' }}>newsinfo.inquirer.net</a></p>
            <p style={{ marginTop: 4 }}>[6] LRT-1 Cavite Extension Phase 1 &mdash; PITX Station Directly Linked to LRT-1. The PITX Station, also referred to as Asia World Station, is directly linked to the Parañaque Integrated Terminal Exchange (PITX) via an escalator. From the PITX Station, passengers can transfer to the EDSA Carousel Bus, airport shuttles (UBE Express to NAIA T1, T2, T3, T4), traditional PUJs, modern jeepneys, city buses, and provincial buses headed for various destinations including Quezon, Laguna, Baguio, Occidental Mindoro, Bicol, and Batangas. The LRT-1 Cavite Extension Phase 1 opened on November 16, 2024, adding five new stations &mdash; Redemptorist-Aseana, MIA Road, PITX, Ninoy Aquino Avenue, and Dr. Santos &mdash; all in Parañaque, increasing the total number of LRT-1 stations from 20 to 25. Via Top Gear Philippines, February 2, 2025, by Kara Santos: <a href="https://www.topgear.com.ph/features/feature-articles/lrt-1-cavite-extension-phase-1-stations-guide-a4682-20250202-lfrm" target="_blank" rel="noopener noreferrer" style={{ color: 'var(--ink3)', textDecoration: 'underline' }}>topgear.com.ph</a></p>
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
          href="/jeepney"
          style={{
            fontSize: 12,
            fontWeight: 500,
            letterSpacing: '0.1em',
            textTransform: 'uppercase',
            color: 'var(--ink3)',
            textDecoration: 'none',
          }}
        >
          ← Jeepney
        </a>
        <a
          href="/discussion"
          style={{
            fontSize: 12,
            fontWeight: 500,
            letterSpacing: '0.1em',
            textTransform: 'uppercase',
            color: 'var(--ink)',
            textDecoration: 'none',
          }}
        >
          Next: Discussion →
        </a>
      </div>
    </>
  );
}
