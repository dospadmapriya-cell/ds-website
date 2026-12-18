import type { Metadata } from 'next';
import './globals.css';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { socialPreview } from '@/lib/siteMetadata';
import { absoluteUrl, SITE_NOINDEX, SITE_URL } from '@/lib/site';
import { jsonLd, organizationSchema, websiteSchema } from '@/lib/structuredData';

const description =
  'Docking Station Technologies builds websites, booking and business software, and digital growth systems for businesses in India, the USA and Europe.';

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
    <html lang="en" data-scroll-behavior="smooth">
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: jsonLd([organizationSchema(), websiteSchema()]) }}
        />
        <a className="skip" href="#main-content">
          Skip to content
        </a>
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
}
