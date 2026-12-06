import type { Metadata } from 'next';
import { pageMetadata } from '@/lib/seo';
import PageHeader from '@/components/PageHeader';
import LinesSection from '@/components/LinesSection';
import SecLabel from '@/components/SecLabel';

export const metadata: Metadata = pageMetadata({
  title: '7 BRT Lines for Metro Manila',
  description:
    '7 BRT corridors covering Metro Manila — EDSA, Quezon Ave., C5, Osmeña, Roxas Blvd., Aurora Blvd., and Ortigas Ave. 79 feeder routes, 24/7 main line operations.',
  path: '/lines',
});

export default function LinesPage() {
  return (
    <>
      <PageHeader
        group="The Solution"
        prev={{ label: 'EDSA Proof', href: '/edsa' }}
        next={{ label: 'Why BRT', href: '/why' }}
      />

      {/* LinesSection already handles its own padding and layout */}
      <div style={{ paddingTop: 32 }}>
        <LinesSection />
      </div>

      {/* Essay Section */}
      <section>
        <div style={{ padding: '60px 40px 80px', maxWidth: 1100, margin: '0 auto' }}>
          <SecLabel>Why seven? Not eight? Not nine? Not six? Six-seven?</SecLabel>
          <div
            className="two-col-grid"
            style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 60, alignItems: 'start' }}
          >
            {/* LEFT column */}
            <div style={{ fontSize: 14, lineHeight: 1.9, color: 'var(--ink)', fontWeight: 400, fontFamily: '"Times New Roman", Times, serif', textAlign: 'justify' }}>
              <p>
                <span style={{ float: 'left', fontSize: 67, lineHeight: 0.78, paddingRight: 6, marginTop: 4, fontFamily: '"Times New Roman", Times, serif', fontWeight: 700 }}>I</span>f
                we look up the map of Metro Manila it tells a different story at every part of it. Every barangay means
                another culture and even every city has a different environment. In Metro Manila, it is composed of 17
                different LGU&apos;s yet we are still a single region. Obviously, there is a disparity within the
                seventeen and that&apos;s both obvious and understandable. Understandable in a way that each local
                government unit&apos;s economics varies from one another, and obvious since some cities are much larger
                and some are relatively much smaller in area alone.
              </p>
              <p style={{ marginTop: 14 }}>
                Like any other major cities in the world, Metro Manila is composed of a well diverse community. Some
                communities serve campus life, college life, some areas of the cities, are defined as residential areas,
                where most people are expected to move-in and move-out especially during the region&apos;s rush hour.
                Some are also classified as business districts where most 9-5 employees are expected to go in and out.
              </p>
              <p style={{ marginTop: 14 }}>
                Luckily for some, who live within a close proximity to these areas it would be naturally much convenient
                for them to commute, but for those who reside from the other side of Metro Manila and some who even
                reside outside Metro Manila, the expected travel time is real.
              </p>
              <p style={{ marginTop: 14 }}>
                This is where urban planning comes in and takes its beauty. A lot of highly decorated urban planners can be
                commissioned to write up or even plan Metro Manila, but I guess we don&apos;t need them anymore, right? Since
                we can do it? I mean we have been doing it ever since the world began, might as well end the world
                without one, right?
              </p>
              <p style={{ marginTop: 14 }}>
                Then honestly, this is where the problems start to kick-in. I&apos;m no urban planner, and definitely
                a lot of them are much widely known outside Metro Manila, who can creatively do his/her interpretation
                of Metro Manila&apos;s movement, but since you&apos;re already reading this writing, I assume
                you&apos;re also curious how I ended up with the seven major routes.
              </p>
              <p style={{ marginTop: 14 }}>
                One thing that I can be proud of, is that I lived the majority of my life in Metro Manila. When people
                go back to their provinces during holy week or christmas break, I am still here in Metro Manila as
                I&apos;m a pure tagalog, both my parents are from the city. Indeed a true QCitizen, if that&apos;s
                the case.
              </p>
              <p style={{ marginTop: 14 }}>
                And seriously, I think this is the best badge that I can show to other people, I lived here and
                I&apos;m from here. I don&apos;t wanna sound like I&apos;m bragging but I know my city, and I know my
                region; not to every inch of it, but surely, yes I&apos;m familiar with it. This explains why it was
                easier for me to do/plan it, since I know what I&apos;m talking about.
              </p>
              <p style={{ marginTop: 14 }}>
                If I wrote that Navotas Terminal should be activated, people might seem to underestimate that call, but
                honestly — look at the map of Metro Manila. It sits right at the end of EDSA if you continue past the Bonifacio Shrine, aligning naturally with R10. I know R10 is indeed dangerous per se, but then
                again — check the map of Metro Manila. Once this line is activated, it will directly serve people of
                the south, like Cavite, Las Pi&ntilde;as, Para&ntilde;aque a clear access to the North without going
                through EDSA, C5 and even Skyway because we are running this through Roxas Boulevard up to R10.
              </p>
              <p style={{ marginTop: 14 }}>
                Again, I might sound crazy to suggest that, but in this region where we are supposed to move 14
                million passengers, we have to be creative. That&apos;s the only way to do it. We have to distribute the people and filter them, 
                that way we can honestly consume the other parts of the region.
              </p>
              <p style={{ marginTop: 14 }}>
                Another wild take for some, but truly makes sense to me is the Red Line. This Line starts from Quirino
                Highway, and will continue to pass the infamous Commonwealth Avenue, pass through Quezon City Circle,
                and enter Quezon Avenue. From there, it is already a straight course, the only concern left is to where
                this route will actually end, if you ask me — I&apos;ll end it in front of the Metropolitan Theater.
                Yes, I&apos;ve been into that place before, it&apos;s crazy tight there, but at the same time, it is
                also connected through a massive walkway towards Central Terminal, which connects the Red BRT to another
                LRT station, thus also means, that commuters from Fairview, who wants to either go to Cavite or South
                can now ride only Red Line and transfer to LRT1 — Central Terminal, that&apos;s a blessing for every
                commuters out there. Right?
              </p>
              <p style={{ marginTop: 14 }}>
                Straightforward and easy to connect from one mode of transportation to the other. These lines aim to
                complement the both existing stations and also stations that are &ldquo;pending&rdquo; up to this day.
              </p>
              <p style={{ marginTop: 14 }}>
                But honestly, I get it. It might be too much for now, but soon it will resonate to you as well.
              </p>
            </div>

            {/* RIGHT column */}
            <div style={{ fontSize: 14, lineHeight: 1.9, color: 'var(--ink)', fontWeight: 400, fontFamily: '"Times New Roman", Times, serif', textAlign: 'justify' }}>
              <p>
                The C5 Route too, to me this is also an obvious one. This route is something that we sleep on for
                the majority of time. If you check the Orange Line, it literally starts in a place where nobody gets
                there, and honestly it is designed that way. Isolated, far from the current supply of people, this aims
                so that we can distribute the movement of people.
              </p>
              <p style={{ marginTop: 14 }}>
                This is why the network of bus systems plays a crucial role, as much as we only want the main lines —
                these feeder lines and even tertiary lines are the game changer. They are like the ones that connect and
                make the system complete in contrast to the current existing routes in the region today, which are mostly scattered and fragmented.
              </p>
              <p style={{ marginTop: 14 }}>
                Imagine riding a BRT Line that starts in Quezon City and will pass through Pasig City&apos;s business
                district, and can casually drop you off either in 26th Street Stop or even in Upper McKinley Stop and
                you&apos;re already connected to BGC. To top it all up, this line will end up connected to Line 4 — Osme&ntilde;a
                Line. This line on the other hand will traverse within Osme&ntilde;a Highway, even up to SLEX and will
                end within Muntinlupa City.
              </p>
              <p style={{ marginTop: 14 }}>
                This is what we lack in Metro Manila today, compared to other regions outside the country, their public transportation
                is connected. In our current situation, it&apos;s really hard to connect what is yet to be
                built.
              </p>
              <p style={{ marginTop: 14 }}>
                For Line 4, this literally starts at Quirino Avenue, Manila City - where no site of possible terminals may be
                positioned yet, and will end also in SM Center Muntinlupa. Again, eyebrows are raised, since these two
                mentioned &ldquo;terminals&rdquo; are relatively non-existent, but at the same time, check again the
                map of Metro Manila. 
              </p>
              <p style={{ marginTop: 14 }}>
                Imagine the SLEX having a BRT Line within its median lane and will connect you to
                the heart of Manila City and up to Muntinlupa City, and let&apos;s not forget the other
                communities it will run through, Makati Central Business District, Villamor Air Base, BRT Line 3 that
                runs through BGC & Pasig, and even a possible transfer line to the Ninoy Aquino International Airport (NAIA), 
                and also let’s not forget the residential side of Para&ntilde;aque, and even up to Alabang Town Center.
              </p>
              <p style={{ marginTop: 14 }}>
                I know it&apos;s hard to imagine how these lines will be executed, but it&apos;s much more doable than
                other crazy ideas like turning C5 on a one-way road during rush hour,<sup style={{ fontSize: 9, color: 'var(--ink3)' }}>[1][2]</sup> or even creating another elevated expressway on top of EDSA.<sup style={{ fontSize: 9, color: 'var(--ink3)' }}>[3]</sup>
              </p>
              <p style={{ marginTop: 14 }}>
                I know these might be deemed as &ldquo;wild idea&rdquo; but the same goes with the current status of our public 
                transportation, the current system is also wild in a way we let &ldquo;operators&rdquo; passively decide which routes
                to run into, and only judging it based on its &ldquo;economic viability&rdquo;, and not even a city wide plan to follow.  
                It may be a wild idea but this might work.
              </p>
              <p style={{ marginTop: 14 }}>
                For Line 6 and Line 7, these are lines that support people from the East side of Metro Manila. Both
                lines are parallel to each other, as it aims to decongest and push commuters to enter Metro Manila
                through BRT Lines that will link them both in Cubao and Gilmore, in Quezon City where transfer towards LRT2, MRT3,
                EDSA BRT and other feeder lines that plays a crucial role in moving people within the region.
              </p>
              <p style={{ marginTop: 14 }}>
                This is a prime example of expanding people&apos;s options from letters E to Z. As we can promote mass
                public transportation, this also aims for these commuters to trust public transportation again, for the
                sake of efficiency and effectiveness in travel.
              </p>
              <p style={{ marginTop: 14 }}>
                Again, these are not merely &lsquo;new lines&rsquo; per se. The main difference in this plan is that they are now connected and now act as a network of bus
                routes and not just random routes that were approved for the sake of it being &lsquo;economically viable&rsquo;.
              </p>
              <p style={{ marginTop: 14 }}>
                As I keep on saying in this writing, this is just a starting point, and not a final answer.
              </p>
              <p style={{ marginTop: 14 }}>
                This may seem crazy but let&apos;s also ask ourselves, what other options are still available for us, if we
                really want to improve our public transportation, specifically in terms of our short-term planning?
              </p>
              <p style={{ marginTop: 14 }}>
                Honestly, I can just write all these without even attributing an alternate plan/solution, right? But what makes those words new if I will not float an alternate idea?
              </p>
              <p style={{ marginTop: 14 }}>
                Every Juan can clamor for better public transportation, every Juan can just point out what is wrong in the system, and honestly, it&apos;s the easiest job in the world &mdash; spreading frustrations about how terrible public transportation we have. But that&apos;s not me, I&apos;d rather come up with a wild idea in bettering public transportation as this is the only way to spark conversation that can hopefully, change the real situation in our region.
              </p>
            </div>
          </div>

          {/* References */}
          <div style={{ marginTop: 48, paddingTop: 20, borderTop: '1px solid var(--border)', fontFamily: '"Times New Roman", Times, serif', fontSize: 11, lineHeight: 1.8, color: 'var(--ink3)' }}>
            <p style={{ fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: 8, fontSize: 10 }}>References</p>
            <p>[1] GPI Engineers Inc. — EDSA &amp; C5 One-Way Scheme. In August 2019, GPI Engineers proposed converting EDSA into a one-way southbound highway and C5 into a one-way northbound thoroughfare, a plan originally submitted to the Office of the President as early as 2016. President Fernando Guevara estimated average speeds could reach 40 km/h, though MMDA traffic manager Bong Nebrija cautioned the scheme would require significant engineering intervention and franchise rerouting. Via AutoIndustriya.com: <a href="https://www.autoindustriya.com/auto-industry-news/this-is-what-the-edsa-and-c5-one-way-scheme-would-look-like.html" target="_blank" rel="noopener noreferrer" style={{ color: 'var(--ink3)', textDecoration: 'underline' }}>autoindustriya.com</a></p>
            <p style={{ marginTop: 4 }}>[2] Philippine Daily Inquirer described the same proposal as &ldquo;extreme,&rdquo; noting it was based on several years of research by GPI Engineers. UP Planning and Development Research Foundation executive director Primitivo Cal acknowledged the proposal was worth testing but cautioned that unlike New York&apos;s complementary one-way grid, Metro Manila&apos;s road network is not grid-type and EDSA and C5 are too far apart to serve similar travel patterns. Via Philippine Daily Inquirer: <a href="https://newsinfo.inquirer.net/1158702/extreme-proposal-make-edsa-one-way-southbound" target="_blank" rel="noopener noreferrer" style={{ color: 'var(--ink3)', textDecoration: 'underline' }}>newsinfo.inquirer.net</a></p>
            <p style={{ marginTop: 4 }}>[3] San Miguel Corporation &mdash; Elevated EDSA Expressway Proposal. In October 2019, SMC president and COO Ramon Ang announced the company was projecting to spend at least $3 billion for a proposed 10-lane elevated expressway along EDSA from Macapagal Avenue to Balintawak, discusssed with the Department of Transportation. Based on a 38-kilometer elevated steel expressway in Jakarta, it was estimated to be completable within 24 to 30 months if approved. A transport economist from AltMobility warned the project could worsen traffic by encouraging more private car use, noting private cars already take up 80 percent of Metro Manila&apos;s main thoroughfares. Via Philippine Star: <a href="https://www.philstar.com/business/2019/10/07/1957932/elevated-edsa-expressway-cost-3-billion-ang" target="_blank" rel="noopener noreferrer" style={{ color: 'var(--ink3)', textDecoration: 'underline' }}>philstar.com</a></p>
          </div>
        </div>
      </section>

      <p style={{ maxWidth: 1100, margin: '0 auto', padding: '0 40px 32px', fontSize: 14, color: 'var(--ink2)' }}>
        How busy are these corridors today?{' '}
        <a href="/simulation" style={{ color: 'var(--ink)', textDecoration: 'underline', textUnderlineOffset: 3 }}>
          Watch a modelled day of traffic on all seven →
        </a>
      </p>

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
          href="/edsa"
          style={{
            fontSize: 12,
            fontWeight: 500,
            letterSpacing: '0.1em',
            textTransform: 'uppercase',
            color: 'var(--ink3)',
            textDecoration: 'none',
          }}
        >
          ← EDSA Proof
        </a>
        <a
          href="/why"
          style={{
            fontSize: 12,
            fontWeight: 500,
            letterSpacing: '0.1em',
            textTransform: 'uppercase',
            color: 'var(--ink)',
            textDecoration: 'none',
          }}
        >
          Next: Why BRT →
        </a>
      </div>
    </>
  );
}
