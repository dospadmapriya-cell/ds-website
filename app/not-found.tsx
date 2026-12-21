import type { Metadata } from 'next';
import Link from 'next/link';

// SEO-005: own title, and no canonical inherited from the home page.
export const metadata: Metadata = {
  title: 'Page not found | Docking Station',
  alternates: { canonical: null },
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <main id="main-content" tabIndex={-1}>
      <section className="not-found section">
        <div className="container">
          <h1>Page not found.</h1>
          <p>Choose a page from the navigation to continue.</p>
          <div className="actions">
            <Link className="btn btn-primary ds-lux" href="/">
              <span className="ds-lux-in">Back to home</span>
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
