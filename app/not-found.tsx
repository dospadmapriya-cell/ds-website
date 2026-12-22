import type { Metadata } from 'next';
import Link from 'next/link';
import UtilityHero from '@/components/UtilityHero';

// SEO-005: own title, and no canonical inherited from the home page.
export const metadata: Metadata = {
  title: 'Page not found | Docking Station',
  alternates: { canonical: null },
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <main id="main-content" tabIndex={-1}>
      <UtilityHero title="Page not found." />
      <section className="sp-what ss-utility">
        <div className="sp-wrap">
          <p className="ss-lead">Choose a page from the navigation to continue.</p>
          <Link className="sp-cta-btn" href="/">Back to home</Link>
        </div>
      </section>
    </main>
  );
}
