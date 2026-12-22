import React from 'react';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { VISIBLE_PAGES } from '@/data/pages';
import PageEnhancer from '@/components/PageEnhancer';
import { pageBreadcrumbs, pageSocialPreview } from '@/lib/siteMetadata';
import { preparePageMarkup } from '@/lib/v2Markup';
import { absoluteUrl } from '@/lib/site';
import { faqSchema, jsonLd } from '@/lib/structuredData';
import { pageSchema } from '@/lib/pageSchema';

interface PageProps {
  params: Promise<{ slug: string[] }>;
}

export const dynamicParams = false;

export function generateStaticParams() {
  return Object.keys(VISIBLE_PAGES)
    .filter((slug) => slug !== 'index')
    .map((slug) => ({ slug: slug.split('/') }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const slug = (await params).slug.join('/');
  const page = Object.hasOwn(VISIBLE_PAGES, slug) ? VISIBLE_PAGES[slug] : undefined;
  if (!page) {
    return { title: 'Not Found | Docking Station' };
  }
  const title = page.metaTitle ?? `${page.title} | Docking Station`;
  const description = page.description ? { description: page.description } : {};
  const preview = pageSocialPreview(page.body, page.title);
  return {
    title,
    ...description,
    alternates: {
      canonical: absoluteUrl(`/${slug}`),
    },
    openGraph: {
      title,
      ...description,
      url: absoluteUrl(`/${slug}`),
      images: [preview],
    },
    twitter: {
      card: 'summary_large_image',
      images: [preview],
      title,
      ...description,
    },
  };
}

export default async function SubPage({ params }: PageProps) {
  const slug = (await params).slug.join('/');
  const page = Object.hasOwn(VISIBLE_PAGES, slug) ? VISIBLE_PAGES[slug] : undefined;

  if (!page) {
    notFound();
  }
  const faq = faqSchema(page.body);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(pageBreadcrumbs(slug, page.title, page.group)).replace(/</g, '\\u003c'),
        }}
      />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(pageSchema(slug)) }} />
      {faq && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(faq) }} />}
      {page.draft && <p className="draft-note">Draft, open on the local site only. Waiting for: {page.draft}.</p>}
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
