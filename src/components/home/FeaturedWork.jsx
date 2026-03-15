// src/components/home/FeaturedWork.jsx
import React from 'react';
import { Link } from 'react-router-dom';
import { PROJECTS } from '../../data/siteData';
import AnimatedSection from '../ui/AnimatedSection';
import Icon from '../ui/Icon';
import styles from './FeaturedWork.module.css';

const FeaturedWork = () => (
  <section className="section" id="work-preview">
    <div className="container">
      <AnimatedSection className={styles.header}>
        <div>
          <span className="eyebrow">Our Work</span>
          <h2 className="section-title" style={{ margin: 0 }}>
            Some of the businesses<br />we've <span>helped</span>
          </h2>
        </div>
        <Link to="/work" className={`btn btn-outline ${styles.headerBtn}`}>
          View All Work
          <Icon name="ArrowRight" size={16} />
        </Link>
      </AnimatedSection>

      <div className={styles.grid}>
        {PROJECTS.slice(0, 4).map((p, i) => (
          <AnimatedSection key={p.id} delay={i * 0.1} className={styles.card}>
            <div className={styles.thumb} style={{ background: p.gradient }}>
              <div className={styles.thumbIcon}>
                <Icon name="Monitor" size={30} color="rgba(255,255,255,0.7)" strokeWidth={1.25} />
              </div>
              <span className={styles.categoryTag}>{p.category}</span>
            </div>
            <div className={styles.info}>
              <h3 className={styles.name}>{p.name}</h3>
              <p className={styles.result}>
                <Icon name="TrendingUp" size={13} color="var(--green)" />
                {p.result}
              </p>
              <div className={styles.tags}>
                {p.tags.map((t, j) => (
                  <span key={j} className={styles.tag}>{t}</span>
                ))}
              </div>
            </div>
          </AnimatedSection>
        ))}
      </div>
    </div>
  </section>
);

export default FeaturedWork;
