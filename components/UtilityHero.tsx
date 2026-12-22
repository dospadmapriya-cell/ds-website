import { preparePageMarkup } from '@/lib/v2Markup';

/** Compact version of the inner-page banner, for Search results and Page not found. */
export default function UtilityHero({ title }: { title: string }) {
  const html = `<section class="sp-hero ss-hero-compact" aria-labelledby="sp-hero-title"><img class="full-hero-image sp-hero-img" src="/images/hero-tech-workspace.webp" alt="" width="1920" height="640" fetchpriority="high" decoding="async"><div class="sp-hero-shade" aria-hidden="true"></div><div class="sp-wrap sp-hero-inner"><h1 id="sp-hero-title" class="sp-hero-title" tabindex="-1">${title}</h1></div></section>`;
  return <div style={{ display: 'contents' }} dangerouslySetInnerHTML={{ __html: preparePageMarkup(html) }} />;
}
