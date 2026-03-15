// src/components/home/Testimonials.jsx
import React from 'react';
import { TESTIMONIALS } from '../../data/siteData';
import AnimatedSection from '../ui/AnimatedSection';
import Icon from '../ui/Icon';
import styles from './Testimonials.module.css';

const Stars = ({ count = 5 }) => (
  <div className={styles.stars}>
    {Array.from({ length: count }).map((_, i) => (
      <Icon key={i} name="Star" size={14} color="#f5820d" />
    ))}
  </div>
);

const Testimonials = () => (
  <section className="section section-alt" id="testimonials">
    <div className="container">
      <AnimatedSection className={styles.sectionHead}>
        <span className="eyebrow">Client Love</span>
        <h2 className="section-title">
          What our clients <span>say</span>
        </h2>
      </AnimatedSection>

      <div className={styles.grid}>
        {TESTIMONIALS.map((t, i) => (
          <AnimatedSection key={i} delay={i * 0.1} className={styles.card}>
            <Stars />
            <blockquote className={styles.quote}>"{t.quote}"</blockquote>
            <div className={styles.author}>
              <div className={styles.avatar} style={{ background: t.color }}>
                {t.initials}
              </div>
              <div>
                <div className={styles.name}>{t.name}</div>
                <div className={styles.biz}>{t.business}, {t.city}</div>
              </div>
            </div>
          </AnimatedSection>
        ))}
      </div>
    </div>
  </section>
);

export default Testimonials;
