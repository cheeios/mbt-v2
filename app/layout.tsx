import type { Metadata, Viewport } from 'next';
import { DM_Sans, DM_Serif_Display } from 'next/font/google';
import { Analytics } from '@vercel/analytics/next';
import Nav from '@/components/Nav';
import Footer from '@/components/Footer';
import { jsonLd, SITE_URL, SITE_NAME, AUTHOR } from '@/lib/seo';
import './globals.css';

const dmSans = DM_Sans({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-dm-sans',
  axes: ['opsz'],
});

const dmSerifDisplay = DM_Serif_Display({
  weight: '400',
  style: ['normal', 'italic'],
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-dm-serif-display',
});

export const metadata: Metadata = {
  metadataBase: new URL('https://mbt.ph'),
  title: {
    default: 'Manila Busway Transit (MBT) — A BRT Network for Metro Manila',
    template: '%s | Manila Busway Transit',
  },
  description:
    'A citizen proposal for a Metro Manila BRT network — 7 bus rapid transit lines built on the EDSA Busway, 73+ feeder routes, one system for 14 million commuters.',
  authors: [{ name: 'Carlo Corcuera' }],
  creator: 'Carlo Corcuera',
  openGraph: {
    type: 'website',
    url: 'https://mbt.ph/',
    title: 'Manila Busway Transit (MBT) — A BRT Network for Metro Manila',
    description:
      'Connecting every Juan, wherever in Metro Manila. A citizen-driven BRT proposal for Metro Manila\'s 14 million daily commuters.',
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: 'MBT — Manila Busway Transit. Connecting every Juan, wherever in Metro Manila.',
      },
    ],
    siteName: 'Manila Busway Transit',
    locale: 'en_PH',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Manila Busway Transit (MBT) — A BRT Network for Metro Manila',
    description:
      'Connecting every Juan, wherever in Metro Manila. A citizen-driven BRT proposal for Metro Manila\'s 14 million daily commuters.',
    images: [{ url: '/og-image.png', alt: 'MBT — Manila Busway Transit' }],
    creator: '@carloicorcuera',
  },
  robots: { index: true, follow: true },
  icons: {
    icon: [
      { url: '/favicon.ico' },
      { url: '/favicon-16x16.png', sizes: '16x16', type: 'image/png' },
      { url: '/favicon-32x32.png', sizes: '32x32', type: 'image/png' },
      { url: '/favicon-96x96.png', sizes: '96x96', type: 'image/png' },
    ],
    apple: [{ url: '/favicon-180x180.png', sizes: '180x180' }],
    other: [
      { url: '/favicon-192x192.png', sizes: '192x192', type: 'image/png' },
      { url: '/favicon-512x512.png', sizes: '512x512', type: 'image/png' },
    ],
  },
};

const SITE_JSON_LD = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  name: SITE_NAME,
  alternateName: 'MBT',
  url: SITE_URL,
  inLanguage: 'en-PH',
  description:
    'A citizen proposal for a Metro Manila bus rapid transit (BRT) network — 7 BRT lines built on the EDSA Busway, with 73+ feeder routes.',
  author: { '@type': 'Person', name: AUTHOR },
};

export const viewport: Viewport = {
  themeColor: '#1A1917',
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en-PH"
      className={`${dmSans.variable} ${dmSerifDisplay.variable}`}
      suppressHydrationWarning
      data-scroll-behavior="smooth"
    >
      <head>
        {/* Reads localStorage before first paint — prevents white flash on dark mode reload */}
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var t=localStorage.getItem('mbt-theme');if(t==='dark')document.documentElement.setAttribute('data-theme','dark');}catch(e){}})();`,
          }}
        />
      </head>
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(SITE_JSON_LD)} />
        <Nav />
        <main>{children}</main>
        <Footer />
        <Analytics />
      </body>
    </html>
  );
}
