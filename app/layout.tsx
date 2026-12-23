import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import WhatsAppButton from '@/components/WhatsAppButton';
import Analytics from '@/components/Analytics';
import { NAV_SECTIONS } from '@/lib/navigation';
import { PAGES } from '@/data/pages';
import { socialPreview } from '@/lib/siteMetadata';
import { absoluteUrl, SITE_NOINDEX, SITE_URL } from '@/lib/site';
import { jsonLd, organizationSchema, websiteSchema } from '@/lib/structuredData';

// Inter is the site typeface (Figma "Docking Station"). Loaded as the variable font so
// every weight the stylesheet uses is real; globals.css reads it through --head/--body.
const inter = Inter({ subsets: ['latin'], variable: '--font-inter', display: 'swap' });
// Same family, so italic text uses it. Only the testimonials and footer tagline need it: not preloaded.
const interItalic = Inter({ subsets: ['latin'], style: 'italic', variable: '--font-inter-italic', display: 'swap', preload: false });

// Which menu item each page belongs to.
const pageGroups = Object.fromEntries(Object.entries(PAGES).map(([slug, page]) => [slug, page.group]));

const description =
  'Docking Station builds websites, business software and digital growth systems for businesses in India, the UAE, the USA, Ireland and across Europe.';

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: 'Software, websites and digital growth | Docking Station',
  description,
  alternates: {
    canonical: absoluteUrl('/'),
  },
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    url: absoluteUrl('/'),
    siteName: 'Docking Station Technologies',
    title: 'Software, websites and digital growth | Docking Station',
    description,
    images: [socialPreview],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Software, websites and digital growth | Docking Station',
    description,
    images: [socialPreview.url],
  },
  // Site ownership checks carried over from the current live site (Google Search Console,
  // Bing Webmaster Tools, Meta Business). Removing any of these drops that verification.
  verification: {
    google: '4T87brr6NRbNjPkRfx_wbWwMtDJlYIdcFNeB-DuNqUw',
    other: {
      // Two Bing accounts: the original owner's tag and the dsproducts2026 account added on 23 Dec 2026.
      'msvalidate.01': ['1F6CB255487605B28A6FC167F5AFF451', 'CE606224E4AF9647CBD73F73CC305597'],
      'facebook-domain-verification': 'ijcxh2cipt5n1n3bqhz9w1iguyp8a7',
    },
  },
  ...(SITE_NOINDEX && {
    robots: { index: false, follow: false, googleBot: { index: false, follow: false } },
  }),
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" data-scroll-behavior="smooth" className={`${inter.variable} ${interItalic.variable}`}>
      <body suppressHydrationWarning>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: jsonLd([organizationSchema(), websiteSchema()]) }}
        />
        <a className="skip" href="#main-content">
          Skip to content
        </a>
        <Header pageGroups={pageGroups} sections={NAV_SECTIONS} />
        {children}
        <Footer />
        <WhatsAppButton />
        <Analytics />
      </body>
    </html>
  );
}
