// src/components/home/Problem.jsx
import React from 'react';
import AnimatedSection from '../ui/AnimatedSection';
import styles from './Problem.module.css';

const pains = [
  {
    icon: '🔍',
    title: 'No website = No Google presence',
    desc: "Your competitors are showing up when customers search online. You're invisible. Every day, potential customers are going to them instead of you.",
  },
  {
    icon: '🚶',
    title: 'Walk-ins are a ceiling, not a strategy',
    desc: "Depending only on foot traffic limits how much your business can ever grow. You're leaving entire markets — other cities, younger customers, night-time orders — completely untapped.",
  },
  {
    icon: '💸',
    title: 'No digital systems = lost money every day',
    desc: "No online booking. No digital payments. No WhatsApp order system. Each day without these isn't just inconvenient — it's revenue walking out the door.",
  },
];

const Problem = () => (
  <section className={`section ${styles.problem}`}>
    <div className="container">
      <AnimatedSection className={styles.sectionHead}>
        <span className="eyebrow">The Real Problem</span>
        <h2 className="section-title">
          Most Indian businesses are{' '}
          <span>invisible online</span> — and losing customers every single day.
        </h2>
      </AnimatedSection>

      <div className={styles.grid}>
        {pains.map((p, i) => (
          <AnimatedSection key={i} delay={i * 0.12} className={styles.card}>
            <div className={styles.iconWrap}>{p.icon}</div>
            <h3 className={styles.title}>{p.title}</h3>
            <p className={styles.desc}>{p.desc}</p>
          </AnimatedSection>
        ))}
      </div>

      <AnimatedSection delay={0.4} className={styles.close}>
        <div className={styles.closeLine}></div>
        <p>That's exactly the problem we solve.</p>
        <div className={styles.closeLine}></div>
      </AnimatedSection>
    </div>
  </section>
);

export default Problem;
