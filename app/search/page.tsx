import type { Metadata } from 'next';
import { Suspense } from 'react';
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
      <section className="section search-page">
        <div className="container">
          <h1>Search results</h1>
          <Suspense fallback={<p role="status">Loading search…</p>}>
            <SearchResults />
          </Suspense>
        </div>
      </section>
    </main>
  );
}
