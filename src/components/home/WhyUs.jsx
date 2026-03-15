// src/components/home/WhyUs.jsx
import React from 'react';
import { WHY_US } from '../../data/siteData';
import AnimatedSection from '../ui/AnimatedSection';
import Icon from '../ui/Icon';
import styles from './WhyUs.module.css';

const WhyUs = () => (
  <section className="section section-alt" id="why-us">
    <div className="container">
      <AnimatedSection className={styles.sectionHead}>
        <span className="eyebrow">Why DigiTransform</span>
        <h2 className="section-title">
          Why businesses across India <span>trust us</span>
        </h2>
        <p className="section-subtitle">
          We're not a faceless agency. We're your digital partner — as invested in your success as you are.
        </p>
      </AnimatedSection>

      <div className={styles.grid}>
        {WHY_US.map((w, i) => (
          <AnimatedSection key={i} delay={i * 0.09} className={styles.card}>
            <div className={styles.iconBox}>
              <Icon name={w.icon} size={22} color="var(--accent)" />
            </div>
            <h3 className={styles.title}>{w.title}</h3>
            <p className={styles.desc}>{w.desc}</p>
          </AnimatedSection>
        ))}
      </div>
    </div>
  </section>
);

export default WhyUs;
