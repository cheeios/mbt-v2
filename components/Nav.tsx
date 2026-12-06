'use client';

import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { track } from '@vercel/analytics';
import ThemeToggle from './ThemeToggle';

const LINE_COLORS = ['#F6CF2B', '#D92B2B', '#F07020', '#2D9E5F', '#1E5FA8'];

// Suspended while the proposal PDF is being revised — flip back on when it's ready to share again.
const SHOW_READ_PROPOSAL_CTA = false;

const GROUPS = [
  {
    label: 'The Issue',
    items: [
      { href: '/problem', label: 'The Problem' },
      { href: '/hierarchy', label: 'Why It Fails' },
      { href: '/ltfrb', label: 'LTFRB' },
      { href: '/simulation', label: 'Traffic Simulation' },
    ],
  },
  {
    label: 'The Solution',
    items: [
      { href: '/edsa', label: 'EDSA Proof' },
      { href: '/lines', label: 'The Lines' },
      { href: '/why', label: 'Why BRT' },
    ],
  },
  {
    label: 'Context',
    items: [
      { href: '/jeepney', label: 'Jeepney' },
      { href: '/gateways', label: 'Gateways' },
      { href: '/discussion', label: 'Discussion' },
    ],
  },
];

export default function Nav() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openGroup, setOpenGroup] = useState<string | null>(null);
  const [openDesktopGroup, setOpenDesktopGroup] = useState<string | null>(null);
  const pathname = usePathname();
  const navRef = useRef<HTMLElement>(null);

  // Close mobile menu on route change
  useEffect(() => {
    setMobileOpen(false);
    setOpenGroup(null);
  }, [pathname]);

  // Close desktop dropdowns on outside click
  useEffect(() => {
    function handleClick(e: MouseEvent) {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setOpenDesktopGroup(null);
      }
    }
    document.addEventListener('click', handleClick);
    return () => document.removeEventListener('click', handleClick);
  }, []);

  const toggleGroup = (label: string) => {
    setOpenGroup((prev) => (prev === label ? null : label));
  };

  const toggleDesktopGroup = (label: string) => {
    setOpenDesktopGroup((prev) => (prev === label ? null : label));
  };

  return (
    <>
      <nav
        ref={navRef}
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          zIndex: 100,
          height: 'var(--nav-h)',
          background: 'var(--nav-bg)',
          backdropFilter: 'blur(12px)',
          WebkitBackdropFilter: 'blur(12px)',
          borderBottom: '1px solid var(--border)',
          display: 'flex',
          alignItems: 'center',
          padding: '0 40px',
          justifyContent: 'space-between',
        }}
      >
        {/* Logo */}
        <Link
          href="/"
          style={{
            fontFamily: 'var(--font-serif)',
            fontSize: 22,
            letterSpacing: '-0.02em',
            textDecoration: 'none',
            color: 'var(--ink)',
            display: 'flex',
            alignItems: 'center',
            gap: 10,
          }}
        >
          <span>MBT</span>
          <div style={{ display: 'flex', gap: 4 }}>
            {LINE_COLORS.map((c, i) => (
              <span
                key={i}
                style={{
                  display: 'block',
                  width: 14,
                  height: 3,
                  borderRadius: 2,
                  background: c,
                }}
              />
            ))}
          </div>
        </Link>

        {/* Desktop nav */}
        <ul
          style={{
            alignItems: 'center',
            gap: 4,
            listStyle: 'none',
          }}
          className="hidden md:flex"
        >
          {/* Grouped dropdowns */}
          {GROUPS.map((group) => (
            <li key={group.label} style={{ position: 'relative' }}>
              <button
                onClick={() => toggleDesktopGroup(group.label)}
                style={{
                  fontSize: 12,
                  fontWeight: 400,
                  letterSpacing: '0.08em',
                  textTransform: 'uppercase',
                  background: 'none',
                  border: 'none',
                  color: openDesktopGroup === group.label ? 'var(--ink)' : 'var(--ink2)',
                  padding: '6px 12px',
                  borderRadius: 2,
                  cursor: 'pointer',
                  transition: 'background 0.15s, color 0.15s',
                  display: 'flex',
                  alignItems: 'center',
                  gap: 4,
                  backgroundColor: openDesktopGroup === group.label ? 'var(--bg2)' : 'transparent',
                  fontFamily: 'var(--font-sans)',
                }}
              >
                {group.label}
                <svg
                  width="8"
                  height="5"
                  viewBox="0 0 8 5"
                  fill="none"
                  style={{
                    transform: openDesktopGroup === group.label ? 'rotate(180deg)' : 'none',
                    transition: 'transform 0.2s',
                    opacity: 0.4,
                  }}
                >
                  <path d="M1 1l3 3 3-3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </button>
              {/* Always rendered (just hidden) so the links exist in the server HTML for crawlers */}
                <div
                  style={{
                    display: openDesktopGroup === group.label ? 'block' : 'none',
                    position: 'absolute',
                    top: 'calc(100% + 8px)',
                    left: '50%',
                    transform: 'translateX(-50%)',
                    minWidth: 200,
                    background: 'var(--bg)',
                    border: '1px solid var(--border)',
                    borderRadius: 4,
                    padding: 6,
                    zIndex: 200,
                    boxShadow: '0 8px 24px rgba(26,25,23,0.1)',
                  }}
                >
                  {group.items.map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={() => {
                        setOpenDesktopGroup(null);
                        track('nav_click', { label: item.label, href: item.href, variant: 'desktop' });
                      }}
                      style={{
                        display: 'block',
                        padding: '8px 12px',
                        fontSize: 12,
                        fontWeight: 400,
                        letterSpacing: '0.05em',
                        textTransform: 'uppercase',
                        color: 'var(--ink2)',
                        textDecoration: 'none',
                        borderRadius: 2,
                        transition: 'background 0.15s, color 0.15s',
                        whiteSpace: 'nowrap',
                      }}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.background = 'var(--bg2)';
                        e.currentTarget.style.color = 'var(--ink)';
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.background = 'transparent';
                        e.currentTarget.style.color = 'var(--ink2)';
                      }}
                    >
                      {item.label}
                    </Link>
                  ))}
                </div>
            </li>
          ))}

          {/* Standalone links */}
          <li>
            <Link
              href="/map"
              onClick={() => track('nav_click', { label: 'Map', href: '/map', variant: 'desktop' })}
              style={{
                fontSize: 12,
                fontWeight: pathname === '/map' ? 500 : 400,
                letterSpacing: '0.08em',
                textTransform: 'uppercase',
                textDecoration: 'none',
                color: pathname === '/map' ? 'var(--ink)' : 'var(--ink2)',
                padding: '6px 12px',
                borderRadius: 2,
                background: pathname === '/map' ? 'var(--bg2)' : 'transparent',
                transition: 'background 0.15s, color 0.15s',
                display: 'inline-block',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = 'var(--bg2)';
                e.currentTarget.style.color = 'var(--ink)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = pathname === '/map' ? 'var(--bg2)' : 'transparent';
                e.currentTarget.style.color = pathname === '/map' ? 'var(--ink)' : 'var(--ink2)';
              }}
            >
              Map
            </Link>
          </li>
          <li>
            <Link
              href="/routes"
              onClick={() => track('nav_click', { label: 'Routes', href: '/routes', variant: 'desktop' })}
              style={{
                fontSize: 12,
                fontWeight: pathname === '/routes' ? 500 : 400,
                letterSpacing: '0.08em',
                textTransform: 'uppercase',
                textDecoration: 'none',
                color: pathname === '/routes' ? 'var(--ink)' : 'var(--ink2)',
                padding: '6px 12px',
                borderRadius: 2,
                background: pathname === '/routes' ? 'var(--bg2)' : 'transparent',
                transition: 'background 0.15s, color 0.15s',
                display: 'inline-block',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = 'var(--bg2)';
                e.currentTarget.style.color = 'var(--ink)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = pathname === '/routes' ? 'var(--bg2)' : 'transparent';
                e.currentTarget.style.color = pathname === '/routes' ? 'var(--ink)' : 'var(--ink2)';
              }}
            >
              Routes
            </Link>
          </li>
          <li>
            <Link
              href="/network"
              onClick={() => track('nav_click', { label: 'Network Map', href: '/network', variant: 'desktop' })}
              style={{
                fontSize: 12,
                fontWeight: pathname === '/network' ? 500 : 400,
                letterSpacing: '0.08em',
                textTransform: 'uppercase',
                textDecoration: 'none',
                color: pathname === '/network' ? 'var(--ink)' : 'var(--ink2)',
                padding: '6px 12px',
                borderRadius: 2,
                background: pathname === '/network' ? 'var(--bg2)' : 'transparent',
                transition: 'background 0.15s, color 0.15s',
                display: 'inline-block',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = 'var(--bg2)';
                e.currentTarget.style.color = 'var(--ink)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = pathname === '/network' ? 'var(--bg2)' : 'transparent';
                e.currentTarget.style.color = pathname === '/network' ? 'var(--ink)' : 'var(--ink2)';
              }}
            >
              Network Map
            </Link>
          </li>

          {/* CTA */}
          {SHOW_READ_PROPOSAL_CTA && (
            <li>
              <Link
                href="/proposal"
                onClick={() => track('read_proposal', { location: 'nav' })}
                style={{
                  fontSize: 12,
                  fontWeight: 500,
                  letterSpacing: '0.12em',
                  textTransform: 'uppercase',
                  textDecoration: 'none',
                  color: 'white',
                  padding: '6px 14px',
                  borderRadius: 2,
                  background: 'var(--ink-surface)',
                  display: 'inline-flex',
                  alignItems: 'center',
                  transition: 'background 0.15s',
                }}
                onMouseEnter={(e) => { e.currentTarget.style.background = 'var(--l2)'; }}
                onMouseLeave={(e) => { e.currentTarget.style.background = 'var(--ink-surface)'; }}
              >
                Read Proposal
              </Link>
            </li>
          )}

          {/* Theme toggle — desktop */}
          <li>
            <ThemeToggle />
          </li>
        </ul>

        {/* Theme toggle — mobile (next to hamburger) */}
        <div className="flex md:hidden" style={{ alignItems: 'center', gap: 4 }}>
          <ThemeToggle />
          <button
            onClick={() => setMobileOpen((v) => !v)}
            aria-label="Menu"
            style={{
              flexDirection: 'column',
              gap: 5,
              background: 'none',
              border: 'none',
              cursor: 'pointer',
              padding: 6,
              display: 'flex',
            }}
          >
            {[0, 1, 2].map((i) => (
              <span
                key={i}
                style={{
                  display: 'block',
                  width: 22,
                  height: 2,
                  background: 'var(--ink)',
                  borderRadius: 1,
                  transition: 'all 0.3s',
                  transform:
                    mobileOpen && i === 0
                      ? 'translateY(7px) rotate(45deg)'
                      : mobileOpen && i === 2
                      ? 'translateY(-7px) rotate(-45deg)'
                      : mobileOpen && i === 1
                      ? 'scaleX(0)'
                      : 'none',
                }}
              />
            ))}
          </button>
        </div>
      </nav>

      {/* Mobile menu */}
      {mobileOpen && (
        <div
          style={{
            position: 'fixed',
            top: 'var(--nav-h)',
            left: 0,
            right: 0,
            background: 'var(--bg)',
            borderBottom: '1px solid var(--border)',
            zIndex: 99,
            maxHeight: 'calc(100vh - var(--nav-h))',
            overflowY: 'auto',
          }}
          className="md:hidden"
        >
          {/* Accordion groups */}
          {GROUPS.map((group) => (
            <div key={group.label} style={{ borderBottom: '1px solid var(--border)' }}>
              <button
                onClick={() => toggleGroup(group.label)}
                style={{
                  width: '100%',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  padding: '14px 20px',
                  background: 'none',
                  border: 'none',
                  cursor: 'pointer',
                  fontSize: 13,
                  fontWeight: 500,
                  letterSpacing: '0.08em',
                  textTransform: 'uppercase',
                  color: 'var(--ink)',
                  fontFamily: 'var(--font-sans)',
                }}
              >
                {group.label}
                <svg
                  width="10"
                  height="6"
                  viewBox="0 0 10 6"
                  fill="none"
                  style={{
                    transform: openGroup === group.label ? 'rotate(180deg)' : 'none',
                    transition: 'transform 0.2s',
                    opacity: 0.4,
                  }}
                >
                  <path d="M1 1l4 4 4-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </button>
              {openGroup === group.label && (
                <div style={{ paddingBottom: 8, paddingLeft: 16 }}>
                  {group.items.map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={() => {
                        setMobileOpen(false);
                        track('nav_click', { label: item.label, href: item.href, variant: 'mobile' });
                      }}
                      style={{
                        display: 'block',
                        padding: '10px 20px',
                        fontSize: 13,
                        fontWeight: 400,
                        letterSpacing: '0.06em',
                        textTransform: 'uppercase',
                        color: 'var(--ink2)',
                        textDecoration: 'none',
                        borderRadius: 2,
                        transition: 'background 0.15s',
                      }}
                    >
                      {item.label}
                    </Link>
                  ))}
                </div>
              )}
            </div>
          ))}

          {/* Standalone links */}
          <div style={{ padding: '8px 20px' }}>
            <Link
              href="/map"
              onClick={() => {
                setMobileOpen(false);
                track('nav_click', { label: 'Map', href: '/map', variant: 'mobile' });
              }}
              style={{
                display: 'block',
                padding: '10px 0',
                fontSize: 13,
                fontWeight: pathname === '/map' ? 500 : 400,
                letterSpacing: '0.06em',
                textTransform: 'uppercase',
                color: pathname === '/map' ? 'var(--ink)' : 'var(--ink2)',
                textDecoration: 'none',
              }}
            >
              Map
            </Link>
            <Link
              href="/routes"
              onClick={() => {
                setMobileOpen(false);
                track('nav_click', { label: 'Routes', href: '/routes', variant: 'mobile' });
              }}
              style={{
                display: 'block',
                padding: '10px 0',
                fontSize: 13,
                fontWeight: pathname === '/routes' ? 500 : 400,
                letterSpacing: '0.06em',
                textTransform: 'uppercase',
                color: pathname === '/routes' ? 'var(--ink)' : 'var(--ink2)',
                textDecoration: 'none',
              }}
            >
              Routes
            </Link>
            <Link
              href="/network"
              onClick={() => {
                setMobileOpen(false);
                track('nav_click', { label: 'Network Map', href: '/network', variant: 'mobile' });
              }}
              style={{
                display: 'block',
                padding: '10px 0',
                fontSize: 13,
                fontWeight: pathname === '/network' ? 500 : 400,
                letterSpacing: '0.06em',
                textTransform: 'uppercase',
                color: pathname === '/network' ? 'var(--ink)' : 'var(--ink2)',
                textDecoration: 'none',
              }}
            >
              Network Map
            </Link>
          </div>

        </div>
      )}
    </>
  );
}
