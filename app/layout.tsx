import type { Metadata, Viewport } from 'next';
import { DM_Sans, DM_Serif_Display } from 'next/font/google';
import { Analytics } from '@vercel/analytics/next';
import Nav from '@/components/Nav';
import Footer from '@/components/Footer';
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
    default: 'MBT — Manila Busway Transit | Connecting Metro Manila',
    template: '%s | MBT Manila Busway Transit',
  },
  description:
    'A citizen-driven proposal for a complete city bus network in Metro Manila — 7 BRT corridors, 73+ routes, one unified system for 14 million daily commuters.',
  authors: [{ name: 'Carlo Corcuera' }],
  creator: 'Carlo Corcuera',
  openGraph: {
    type: 'website',
    url: 'https://mbt.ph/',
    title: 'MBT — Manila Busway Transit | Connecting Metro Manila',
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
    title: 'MBT — Manila Busway Transit | Connecting Metro Manila',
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

export const viewport: Viewport = {
  themeColor: '#1A1917',
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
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
        <Nav />
        <main>{children}</main>
        <Footer />
        <Analytics />
      </body>
    </html>
  );
}
