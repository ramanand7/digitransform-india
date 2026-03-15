// src/components/layout/Footer.jsx
import React from 'react';
import { Link } from 'react-router-dom';
import { COMPANY } from '../../data/siteData';
import Icon from '../ui/Icon';
import styles from './Footer.module.css';

const Footer = () => {
  return (
    <footer className={styles.footer}>
      <div className="container">
        <div className={styles.top}>
          {/* Brand */}
          <div className={styles.brand}>
            <div className={styles.logo}>
              <div className={styles.logoMark}><span>DT</span></div>
              <div>
                <div className={styles.logoName}>DigiTransform India</div>
                <div className={styles.logoTag}>{COMPANY.tagline}</div>
              </div>
            </div>
            <p className={styles.brandDesc}>
              We help Indian businesses go digital — with websites, apps, and digital systems that actually bring results.
            </p>
            <div className={styles.socials}>
              <a href={COMPANY.social.instagram} target="_blank" rel="noopener noreferrer" className={styles.social} aria-label="Instagram">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
                  <circle cx="12" cy="12" r="4"/>
                  <circle cx="17.5" cy="6.5" r=".5" fill="currentColor"/>
                </svg>
              </a>
              <a href={COMPANY.social.linkedin} target="_blank" rel="noopener noreferrer" className={styles.social} aria-label="LinkedIn">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-2-2 2 2 0 00-2 2v7h-4v-7a6 6 0 016-6z"/>
                  <rect x="2" y="9" width="4" height="12"/>
                  <circle cx="4" cy="4" r="2"/>
                </svg>
              </a>
              <a href={`https://wa.me/${COMPANY.whatsapp}`} target="_blank" rel="noopener noreferrer" className={styles.social} aria-label="WhatsApp">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                </svg>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className={styles.col}>
            <h4 className={styles.colTitle}>Quick Links</h4>
            <ul className={styles.linkList}>
              <li><button onClick={() => document.getElementById('services')?.scrollIntoView({behavior:'smooth'})} className={styles.footerLink}>Our Services</button></li>
              <li><Link to="/work" className={styles.footerLink}>Our Work</Link></li>
              <li><Link to="/contact" className={styles.footerLink}>Get a Quote</Link></li>
              <li><button onClick={() => document.getElementById('packages')?.scrollIntoView({behavior:'smooth'})} className={styles.footerLink}>Packages</button></li>
              <li><button onClick={() => document.getElementById('about')?.scrollIntoView({behavior:'smooth'})} className={styles.footerLink}>About Us</button></li>
            </ul>
          </div>

          {/* Services */}
          <div className={styles.col}>
            <h4 className={styles.colTitle}>Services</h4>
            <ul className={styles.linkList}>
              <li><span className={styles.footerText}>Website Development</span></li>
              <li><span className={styles.footerText}>Mobile App Development</span></li>
              <li><span className={styles.footerText}>E-commerce Setup</span></li>
              <li><span className={styles.footerText}>Digital Business Setup</span></li>
              <li><span className={styles.footerText}>Business Automation</span></li>
              <li><span className={styles.footerText}>Monthly Maintenance</span></li>
            </ul>
          </div>

          {/* Contact */}
          <div className={styles.col}>
            <h4 className={styles.colTitle}>Get in Touch</h4>
            <ul className={styles.contactList}>
              <li>
                <Icon name="Phone" size={15} color="var(--accent)" />
                <a href={`tel:${COMPANY.phone}`} className={styles.contactLink}>{COMPANY.phone}</a>
              </li>
              <li>
                <Icon name="Mail" size={15} color="var(--accent)" />
                <a href={`mailto:${COMPANY.email}`} className={styles.contactLink}>{COMPANY.email}</a>
              </li>
              <li>
                <Icon name="Clock" size={15} color="var(--accent)" />
                <span className={styles.footerText}>{COMPANY.hours}</span>
              </li>
              <li>
                <Icon name="MapPin" size={15} color="var(--accent)" />
                <span className={styles.footerText}>{COMPANY.address}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className={styles.bottom}>
          <div className={styles.legal}>
            <span>GST: {COMPANY.gst}</span>
            <span>•</span>
            <span>© 2025 DigiTransform India. All rights reserved.</span>
          </div>
          <div className={styles.legal}>
            <span>Registered in India</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
