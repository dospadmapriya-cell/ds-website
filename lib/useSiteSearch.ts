'use client';

import { useEffect, useState } from 'react';
import type { SearchResult } from './siteSearch';

export function searchHref(query: string) {
  return `/search?${new URLSearchParams({ q: query.trim() })}`;
}

export function useSiteSearch(input: string) {
  const query = input.trim();
  const [response, setResponse] = useState<{ query: string; results: SearchResult[]; failed?: boolean }>();

  useEffect(() => {
    if (!query) return;
    let active = true;
    import('./siteSearch')
      .then(({ searchSite }) => searchSite(query))
      .then((results) => {
        if (active) setResponse({ query, results });
      })
      .catch(() => {
        if (active) setResponse({ query, results: [], failed: true });
      });
    return () => { active = false; };
  }, [query]);

  const current = response?.query === query ? response : undefined;
  return { results: current?.results ?? [], loading: Boolean(query && !current), failed: current?.failed };
}
