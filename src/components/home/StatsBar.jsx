// src/components/home/StatsBar.jsx
import React from 'react';
import { STATS } from '../../data/siteData';
import CountUp from '../ui/CountUp';
import AnimatedSection from '../ui/AnimatedSection';
import styles from './StatsBar.module.css';

const StatsBar = () => (
  <div className={styles.bar}>
    <div className="container">
      <div className={styles.grid}>
        {STATS.map((s, i) => (
          <AnimatedSection key={i} delay={i * 0.1} className={styles.item}>
            <div className={styles.value}>
              <CountUp end={s.value} suffix={s.suffix} />
            </div>
            <div className={styles.label}>{s.label}</div>
          </AnimatedSection>
        ))}
      </div>
    </div>
  </div>
);

export default StatsBar;
