import React from 'react';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { PAGES } from '@/data/pages';
import PageEnhancer from '@/components/PageEnhancer';

interface PageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return Object.keys(PAGES)
    .filter((slug) => slug !== 'index')
    .map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const page = PAGES[slug];
  if (!page) {
    return { title: 'Not Found | Docking Station' };
  }
  return {
    title: `${page.title} | Docking Station`,
  };
}

export default async function SubPage({ params }: PageProps) {
  const { slug } = await params;
  const page = PAGES[slug];

  if (!page) {
    notFound();
  }

  return (
    <>
      <main
        id="main-content"
        tabIndex={-1}
        dangerouslySetInnerHTML={{ __html: page.body }}
      />
      <PageEnhancer page={slug} group={page.group} />
    </>
  );
}
