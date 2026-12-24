'use client';

import Link from 'next/link';
import Image from 'next/image';
import { useSearchParams } from 'next/navigation';
import { useSiteSearch } from '@/lib/useSiteSearch';

export default function SearchResults() {
  const params = useSearchParams();
  const query = params.get('q')?.trim() ?? '';
  const { results, loading, failed } = useSiteSearch(query);

  return (
    <>
      <p className="search-page-status" role="status">
        {loading ? 'Searching…' : failed ? 'Search is unavailable. Try again.'
          : !query ? 'Use the search icon in the header to find pages.'
          : results.length ? `${results.length} result${results.length === 1 ? '' : 's'} for “${query}”`
          : `No results found for “${query}”. Try a different keyword.`}
      </p>
      <ul className="site-search-results search-page-results" aria-busy={loading}>
        {!loading && results.map(result => (
          <li key={result.title}>
            <Link href={result.href} className="site-search-result">
              <Image src={result.image} alt="" width={160} height={100} />
              <span><strong>{result.title}</strong><small>{result.description}</small></span>
            </Link>
          </li>
        ))}
      </ul>
      {query && !loading && !failed && !results.length && (
        <nav className="search-help" aria-label="Popular pages">
          <p>These pages may help:</p>
          <ul>
            <li><Link href="/services">Services</Link></li>
            <li><Link href="/products">Products</Link></li>
            <li><Link href="/work">Our Work</Link></li>
            <li><Link href="/contact">Contact</Link></li>
          </ul>
        </nav>
      )}
    </>
  );
}
