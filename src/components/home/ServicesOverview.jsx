// src/components/home/ServicesOverview.jsx
import React from 'react';
import { SERVICES } from '../../data/siteData';
import AnimatedSection from '../ui/AnimatedSection';
import Icon from '../ui/Icon';
import styles from './ServicesOverview.module.css';

const ServicesOverview = () => (
  <section className="section" id="services">
    <div className="container">
      <AnimatedSection className={styles.sectionHead}>
        <span className="eyebrow">What We Do</span>
        <h2 className="section-title">
          Everything your business needs to go digital —{' '}
          <span>under one roof</span>
        </h2>
        <p className="section-subtitle">
          Six focused services. One reliable partner. No running around.
        </p>
      </AnimatedSection>

      <div className={styles.grid}>
        {SERVICES.map((s, i) => (
          <AnimatedSection key={s.id} delay={i * 0.08} className={styles.card}>
            <div className={styles.iconBox} style={{ background: s.color + '18', color: s.color }}>
              <Icon name={s.icon} size={24} strokeWidth={1.75} />
            </div>
            <h3 className={styles.name}>{s.title}</h3>
            <p className={styles.tagline}>{s.tagline}</p>
            <a
              href={`#service-${s.id}`}
              className={styles.link}
              onClick={(e) => {
                e.preventDefault();
                document.getElementById(`service-${s.id}`)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
              }}
            >
              See Details
              <Icon name="ArrowRight" size={13} />
            </a>
          </AnimatedSection>
        ))}
      </div>
    </div>
  </section>
);

export default ServicesOverview;
