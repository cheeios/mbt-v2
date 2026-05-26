import type { Metadata } from 'next';
import FadeIn from '@/components/FadeIn';
import PageHeader from '@/components/PageHeader';
import SecLabel from '@/components/SecLabel';
import GatewayCard from '@/components/GatewayCard';
import { h2Style, bodyTextStyle } from '@/lib/page-styles';

export const metadata: Metadata = {
  title: 'Gateways — Provincial Integration',
  description:
    'Provincial buses stop at the gate. MBT takes it from there. Six gateways cover every major provincial approach — north, northwest, northeast, southeast, southwest, and south.',
};

export default function GatewaysPage() {
  return (
    <>
      <PageHeader
        group="Context"
        prev={{ label: 'Jeepney', href: '/jeepney' }}
        next={{ label: 'Discussion', href: '/discussion' }}
      />

      <section style={{ padding: '60px 40px 100px', maxWidth: 1100, margin: '0 auto' }}>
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
                terminal. MBT handles the rest. Six gateways intercept buses at the Metro Manila
                boundary — covering every major provincial approach road from the north, northwest,
                northeast, southeast, southwest, and south.
              </p>
            </div>
          </FadeIn>
        </div>

        {/* ── Row 1: North gateways ── */}
        <FadeIn>
          <div
            className="two-col-grid"
            style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 2, marginTop: 48 }}
          >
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
                  label: 'Line 12 — Balintawak Station · VGC (Feeder)',
                  dim: true,
                },
              ]}
            />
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
          </div>
        </FadeIn>

        {/* ── Row 2: East gateways ── */}
        <FadeIn>
          <div
            className="two-col-grid"
            style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 2, marginTop: 2 }}
          >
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

        {/* ── Row 3: South gateways ── */}
        <FadeIn>
          <div
            className="two-col-grid"
            style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 2, marginTop: 2 }}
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
                  label: 'L7 Violet — Main Line',
                },
              ]}
            />
          </div>
        </FadeIn>

        {/* ── Option B: 3-column layout ─────────────────────────── */}
        <div
          style={{
            marginTop: 80,
            paddingTop: 48,
            borderTop: '1px dashed var(--border)',
          }}
        >
          <p
            style={{
              fontSize: 10,
              letterSpacing: '0.2em',
              textTransform: 'uppercase',
              color: 'var(--ink3)',
              marginBottom: 2,
            }}
          >
            Layout variant — 3 column
          </p>

          {/* North row */}
          <FadeIn>
            <div
              style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 2 }}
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
                    label: 'Line 12 — Balintawak Station · VGC (Feeder)',
                    dim: true,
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

          {/* South row */}
          <FadeIn>
            <div
              style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 2, marginTop: 2 }}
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
                    label: 'L7 Violet — Main Line',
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
        </div>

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
