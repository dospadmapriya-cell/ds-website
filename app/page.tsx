import React from 'react';
import { PAGES } from '@/data/pages';
import PageEnhancer from '@/components/PageEnhancer';
import { preparePageMarkup } from '@/lib/v2Markup';
import { faqSchema, jsonLd } from '@/lib/structuredData';

export default function HomePage() {
  const page = PAGES.index;
  const faq = faqSchema(page.body);

  return (
    <>
      {faq && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(faq) }} />}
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
