import type { Metadata } from 'next';
import './globals.css';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { siteOrigin, socialPreview } from '@/lib/siteMetadata';

export const metadata: Metadata = {
  metadataBase: new URL(siteOrigin),
  title: 'Software, websites and digital growth | Docking Station',
  description:
    'Docking Station Technologies builds software, websites, and digital growth systems for businesses.',
  alternates: {
    canonical: '/',
  },
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    url: 'https://dockingstation.co.in',
    siteName: 'Docking Station Technologies',
    title: 'Software, websites and digital growth | Docking Station',
    description:
      'Docking Station Technologies builds software, websites, and digital growth systems for businesses.',
    images: [socialPreview],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Software, websites and digital growth | Docking Station',
    description:
      'Docking Station Technologies builds software, websites, and digital growth systems for businesses.',
    images: [socialPreview.url],
  },
  icons: {
    icon: '/ds-website/images/media-ecca5827a4c30d.webp',
    shortcut: '/ds-website/images/media-ecca5827a4c30d.webp',
    apple: '/ds-website/images/media-ecca5827a4c30d.webp',
  },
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
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'Organization',
              name: 'Docking Station Technologies',
              url: 'https://dockingstation.co.in',
              logo: 'https://dockingstation.co.in/ds-website/images/media-ecca5827a4c30d.webp',
              email: 'info@dockingstation.co.in',
              telephone: '+91-94964-68961',
              address: {
                '@type': 'PostalAddress',
                streetAddress: '3rd Floor, Gayatri Building, Technopark Campus, Kazhakkoottam',
                addressLocality: 'Thiruvananthapuram',
                postalCode: '695581',
                addressRegion: 'KL',
                addressCountry: 'IN',
              },
            }),
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'WebSite',
              name: 'Docking Station Technologies',
              url: 'https://dockingstation.co.in',
            }),
          }}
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
