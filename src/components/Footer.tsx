import React from 'react';
import Link from 'next/link';
import { navLinks, siteConfig } from '../config/site';
import styles from './Footer.module.css';

/**
 * Laid out like the title block in the corner of a drawing sheet: a ruled
 * box with one cell for each thing you need to know about who drew it.
 */
const Footer = () => {
  const { phone, email, address } = siteConfig;

  return (
    <footer role="contentinfo" className={styles.footer}>
      <div className={styles.inner}>
        <div className={styles.titleBlock}>
          <div className={styles.cell}>
            <span className={styles.name}>{siteConfig.name}</span>
            <span>{siteConfig.jobTitle}</span>
            <span>Pembrokeshire &amp; West Wales</span>
          </div>
          <div className={styles.cell}>
            <span className={styles.label}>Telephone</span>
            <a href={`tel:${phone.e164}`}>{phone.display}</a>
            {email && <a href={`mailto:${email}`}>{email}</a>}
          </div>
          <address className={styles.cell}>
            <span className={styles.label}>Address</span>
            <span>{address.street}</span>
            <span>
              {address.locality}, {address.region}
            </span>
            <span>{address.postcode}</span>
          </address>
          <nav className={styles.cell} aria-label="Footer">
            <span className={styles.label}>Pages</span>
            <ul className={styles.pages}>
              {navLinks.map(({ href, label }) => (
                <li key={href}>
                  <Link href={href}>{label}</Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
        <p className={styles.legal}>
          {siteConfig.tagline} © {new Date().getFullYear()} {siteConfig.shortName}, {siteConfig.name}. All Rights Reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
