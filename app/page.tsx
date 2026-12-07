import React from 'react';
import { PAGES } from '@/data/pages';
import PageEnhancer from '@/components/PageEnhancer';

export default function HomePage() {
  const page = PAGES.index;

  return (
    <>
      <main
        id="main-content"
        tabIndex={-1}
        dangerouslySetInnerHTML={{ __html: page.body }}
      />
      <PageEnhancer page="index" group={page.group} />
    </>
  );
}
