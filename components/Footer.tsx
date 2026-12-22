import React from 'react';
import Link from 'next/link';
import CopyrightYear from './CopyrightYear';
import { talkCurve, talkRings } from '@/lib/v2Artwork';
import { socialLinksHtml } from '@/lib/socialLinks';
import { imagePath } from '@/lib/htmlPaths';

export default function Footer() {
  return (
    <>
      <section className="closing" style={{ '--ds-talk-img': `url("${imagePath('office-entrance-detail.webp')}")` } as React.CSSProperties}>
        <div className="ds-amb flip" aria-hidden="true">
          <div className="ds-blob b1" />
          <div className="ds-blob b2" />
          <div className="ds-dots" />
        </div>
        <div className="container">
          <div className="closing-banner">
            <div>
              <h2 dangerouslySetInnerHTML={{ __html: `Let’s talk.${talkCurve}` }} />
              <p>Call, write, or start with the free Digital Audit.</p>
            </div>
            <div className="actions">
              <Link className="btn btn-green ds-gloss unified-button ds-lux" href="/audit">
                <span className="inner ds-lux-in">Get your free audit</span>
              </Link>
              <a className="btn btn-light ds-gloss unified-button" href="tel:+919496468961">
                <span className="inner">Call +91 94964 68961</span>
              </a>
            </div>
            <div className="ds-talk-art" aria-hidden="true">
              <span dangerouslySetInnerHTML={{ __html: talkRings }} />
              <div className="ds-talk-tile"><img src={imagePath('logo-mark-small.webp')} alt="" loading="lazy" decoding="async" /></div>
            </div>
          </div>
          <div className="contact-row">
            <div className="contact-detail">
              <div className="contact-detail-text">
                <small>Call</small>
                <a href="tel:+919496468961" className="contact-value">
                  <span className="contact-symbol" aria-hidden="true">
                    <span className="contact-png contact-icon-phone"></span>
                  </span>
                  <span className="contact-value-text">+91 94964 68961</span>
                </a>
                <a href="tel:+919895034545" className="contact-value">
                  <span className="contact-symbol" aria-hidden="true">
                    <span className="contact-png contact-icon-phone"></span>
                  </span>
                  <span className="contact-value-text">+91 98950 34545</span>
                </a>
              </div>
            </div>
            <div className="contact-detail">
              <div className="contact-detail-text">
                <small>Email</small>
                <a href="mailto:info@dockingstation.co.in" className="contact-value">
                  <span className="contact-symbol" aria-hidden="true">
                    <span className="contact-png contact-icon-email"></span>
                  </span>
                  <span className="contact-value-text">info@dockingstation.co.in</span>
                </a>
              </div>
            </div>
            <div className="contact-detail">
              <div className="contact-detail-text">
                <small>Office</small>
                <address className="contact-value">
                  <span className="contact-symbol" aria-hidden="true">
                    <span className="contact-png contact-icon-office"></span>
                  </span>
                  <span className="contact-value-text">
                    3rd Floor, Gayatri Building, Technopark Campus, Kazhakkoottam, Thiruvananthapuram 695581
                  </span>
                </address>
              </div>
            </div>
            <a
              className="location-tile"
              href="https://www.google.com/maps/search/?api=1&query=Gayatri+Building+Technopark+Thiruvananthapuram"
              target="_blank"
              rel="noopener noreferrer"
            >
              <span className="contact-png contact-icon-map" aria-hidden="true"></span>
              <span>
                Find our office
                <br />
                <small>Open Google Maps</small>
              </span>
            </a>
          </div>
        </div>
      </section>

      <footer className="ft-block">
        <div className="ft-inner">
          <div className="ft-top">
            <Link className="ft-logo" href="/" aria-label="Docking Station home">
              <img
                src={imagePath('logo-mark-small.webp')}
                alt="Docking Station Technologies"
                loading="lazy"
                width={1180}
                height={866}
                decoding="async"
              />
            </Link>
            <p className="ft-tagline">
              Software, websites and <br />
              digital growth for businesses.
            </p>
          </div>
          <div className="ft-grid">
            <nav className="ft-col" aria-label="Services">
              <h3 className="ft-heading">Services</h3>
              <ul className="ft-links">
                <li>
                  <Link href="/service-digital-presence">Digital presence and growth</Link>
                </li>
                <li>
                  <Link href="/service-websites-portals">Websites and portals</Link>
                </li>
                <li>
                  <Link href="/service-booking-commerce">Booking, ordering and <span className="ds-nw">e-commerce</span></Link>
                </li>
                <li>
                  <Link href="/service-customer-engagement">Customer engagement and retention</Link>
                </li>
                <li>
                  <Link href="/service-business-software">Business software and automation</Link>
                </li>
              </ul>
            </nav>
            <nav className="ft-col" aria-label="Industries">
              <h3 className="ft-heading">Industries</h3>
              <ul className="ft-links">
                <li>
                  <Link href="/industry-healthcare">Healthcare</Link>
                </li>
                <li>
                  <Link href="/industry-travel-stays">Travel and stays</Link>
                </li>
                <li>
                  <Link href="/industry-other-industries">Also built for</Link>
                </li>
              </ul>
            </nav>
            <nav className="ft-col" aria-label="Company">
              <h3 className="ft-heading">Company</h3>
              <ul className="ft-links">
                <li>
                  <Link href="/about">About us</Link>
                </li>
                <li>
                  <Link href="/work">Work</Link>
                </li>
                <li>
                  <Link href="/careers">Careers</Link>
                </li>
                <li>
                  <Link href="/contact">Contact</Link>
                </li>
                <li>
                  <Link href="/gallery">Gallery</Link>
                </li>
                <li>
                  <Link href="/audit">Free Digital Audit</Link>
                </li>
              </ul>
            </nav>
            <nav className="ft-col" aria-label="Products">
              <h3 className="ft-heading">Products</h3>
              <ul className="ft-links">
                <li>
                  <Link href="/nexus">Nexus, clinic management</Link>
                </li>
                <li>
                  <Link href="/pharmasense">PharmaSense, pharmacy billing</Link>
                </li>
                <li>
                  <Link href="/contact?interest=nexus">Book a demo</Link>
                </li>
              </ul>
              <div className="ft-social" dangerouslySetInnerHTML={{ __html: socialLinksHtml }} />
            </nav>
          </div>
          <div className="ft-legal">
            <span>© <CopyrightYear initialYear={new Date().getFullYear()} /> Docking Station Technologies Private Limited. All rights reserved.</span>
            <div className="ft-legal-links">
              <Link href="/privacy">Privacy information</Link>
              <Link href="/terms">Website terms</Link>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}
