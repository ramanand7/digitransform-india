// src/components/home/Packages.jsx
import React from 'react';
import { Link } from 'react-router-dom';
import { PACKAGES } from '../../data/siteData';
import AnimatedSection from '../ui/AnimatedSection';
import Icon from '../ui/Icon';
import styles from './Packages.module.css';

const Packages = () => (
  <section className="section" id="packages">
    <div className="container">
      <AnimatedSection className={styles.sectionHead}>
        <span className="eyebrow">Pricing</span>
        <h2 className="section-title">
          Every business is different —<br />so is every <span>quote</span>
        </h2>
        <p className="section-subtitle">
          We don't believe in one-size-fits-all pricing. Tell us about your business and we'll put together a package that fits your budget and your goals.
        </p>
      </AnimatedSection>

      <div className={styles.grid}>
        {PACKAGES.map((pkg, i) => (
          <AnimatedSection key={pkg.name} delay={i * 0.12} className={`${styles.card} ${pkg.highlight ? styles.highlighted : ''}`}>
            {pkg.highlight && (
              <div className={styles.popularBadge}>Most Popular</div>
            )}
            <div className={styles.icon}>
              <Icon name={pkg.icon} size={26} color={pkg.highlight ? 'white' : 'var(--accent)'} />
            </div>
            <h3 className={styles.name}>{pkg.name}</h3>
            <p className={styles.bestFor}>{pkg.bestFor}</p>
            <div className={styles.divider}></div>
            <ul className={styles.features}>
              {pkg.features.map((f, j) => (
                <li key={j}>
                  <span className={`${styles.check} ${pkg.highlight ? styles.checkLight : ''}`}>
                    <Icon name="Check" size={11} color={pkg.highlight ? 'var(--navy)' : 'white'} strokeWidth={3} />
                  </span>
                  {f}
                </li>
              ))}
            </ul>
            <Link
              to="/contact"
              className="btn btn-primary"
              style={pkg.highlight
                ? {}
                : { background: 'transparent', color: 'var(--navy)', border: '2px solid var(--navy)' }}
            >
              Get a Custom Quote
            </Link>
          </AnimatedSection>
        ))}
      </div>

      <AnimatedSection delay={0.4} className={styles.note}>
        <Icon name="Check" size={15} color="var(--green)" />
        All projects include free consultation, transparent milestone-based payments, and post-launch support.
      </AnimatedSection>
    </div>
  </section>
);

export default Packages;
