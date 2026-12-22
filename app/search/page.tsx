import type { Metadata } from 'next';
import { Suspense } from 'react';
import UtilityHero from '@/components/UtilityHero';
import SearchResults from './search-results';

export const metadata: Metadata = {
  title: 'Search results | Docking Station',
  description: 'Search the Docking Station website.',
  alternates: { canonical: '/search' },
  robots: { index: false, follow: true },
};

export default function SearchPage() {
  return (
    <main id="main-content" data-page="search" tabIndex={-1}>
      <UtilityHero title="Search results" />
      <section className="sp-what ss-utility search-page">
        <div className="sp-wrap">
          <Suspense fallback={<p role="status">Loading search…</p>}>
            <SearchResults />
          </Suspense>
        </div>
      </section>
    </main>
  );
}
