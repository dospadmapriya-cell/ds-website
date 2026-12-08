import React from 'react';
import { PAGES } from '@/data/pages';
import PageEnhancer from '@/components/PageEnhancer';
import { preparePageMarkup } from '@/lib/v2Markup';

export default function HomePage() {
  const page = PAGES.index;

  return (
    <>
      <main
        id="main-content"
        data-page="index"
        tabIndex={-1}
        dangerouslySetInnerHTML={{ __html: preparePageMarkup(page.body) }}
      />
      <PageEnhancer page="index" />
    </>
  );
}
