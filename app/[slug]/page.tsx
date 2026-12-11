import React from 'react';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { PAGES } from '@/data/pages';
import PageEnhancer from '@/components/PageEnhancer';
import { socialPreview } from '@/lib/siteMetadata';
import { preparePageMarkup } from '@/lib/v2Markup';

interface PageProps {
  params: Promise<{ slug: string }>;
}

export const dynamicParams = false;

export function generateStaticParams() {
  return Object.keys(PAGES)
    .filter((slug) => slug !== 'index')
    .map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const page = Object.hasOwn(PAGES, slug) ? PAGES[slug] : undefined;
  if (!page) {
    return { title: 'Not Found | Docking Station' };
  }
  const title = page.metaTitle ?? `${page.title} | Docking Station`;
  const description = page.description ? { description: page.description } : {};
  return {
    title,
    ...description,
    alternates: {
      canonical: `/${slug}`,
    },
    openGraph: {
      title,
      ...description,
      url: `/${slug}`,
      images: [socialPreview],
    },
    twitter: {
      card: 'summary_large_image',
      images: [socialPreview.url],
      title,
      ...description,
    },
  };
}

export default async function SubPage({ params }: PageProps) {
  const { slug } = await params;
  const page = Object.hasOwn(PAGES, slug) ? PAGES[slug] : undefined;

  if (!page) {
    notFound();
  }

  return (
    <>
      <main
        id="main-content"
        data-page={slug}
        tabIndex={-1}
        dangerouslySetInnerHTML={{ __html: preparePageMarkup(page.body) }}
      />
      <PageEnhancer page={slug} />
    </>
  );
}
