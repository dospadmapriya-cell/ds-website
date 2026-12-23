import React from 'react';
import { PAGES } from '@/data/pages';
import PageEnhancer from '@/components/PageEnhancer';
import { preparePageMarkup } from '@/lib/v2Markup';
import { faqSchema, jsonLd } from '@/lib/structuredData';
import waves from './assets/hero-banner-waves.webp';
import wavesSmall from './assets/hero-banner-waves-small.webp';

export default function HomePage() {
  const page = PAGES.index;
  const faq = faqSchema(page.body);

  return (
    <>
      {/* Hero background from globals.css: loaded early, as it is the largest item on the first screen. */}
      <link rel="preload" as="image" href={wavesSmall.src} media="(max-width: 720px)" fetchPriority="high" />
      <link rel="preload" as="image" href={waves.src} media="(min-width: 721px)" fetchPriority="high" />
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
