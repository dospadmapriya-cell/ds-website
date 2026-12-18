import React from 'react';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { PAGES } from '@/data/pages';
import PageEnhancer from '@/components/PageEnhancer';
import { pageBreadcrumbs, pageSocialPreview } from '@/lib/siteMetadata';
import { preparePageMarkup } from '@/lib/v2Markup';
import { absoluteUrl } from '@/lib/site';
import { faqSchema, jsonLd, serviceSchema } from '@/lib/structuredData';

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
  const { slug } = await params;
  const page = Object.hasOwn(PAGES, slug) ? PAGES[slug] : undefined;

  if (!page) {
    notFound();
  }
  const faq = faqSchema(page.body);
  const service = page.group === 'services' && slug !== 'services'
    ? serviceSchema(slug, page.title, page.description) : null;

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(pageBreadcrumbs(slug, page.title, page.group)).replace(/</g, '\\u003c'),
        }}
      />
      {(slug === 'nexus' || slug === 'pharmasense' || slug === 'storesense') && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'SoftwareApplication',
              name: slug === 'nexus' ? 'Nexus' : slug === 'pharmasense' ? 'PharmaSense' : 'StoreSense',
              applicationCategory: 'BusinessApplication',
              operatingSystem: 'Web',
              description: page.description,
              url: absoluteUrl(`/${slug}`),
              provider: { '@id': `${absoluteUrl('/')}#organization` },
            }),
          }}
        />
      )}
      {service && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(service) }} />}
      {faq && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(faq) }} />}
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
