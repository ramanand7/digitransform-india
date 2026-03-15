// src/components/home/CaseStudy.jsx
import React from 'react';
import { Link } from 'react-router-dom';
import { CASE_STUDY } from '../../data/siteData';
import AnimatedSection from '../ui/AnimatedSection';
import Icon from '../ui/Icon';
import styles from './CaseStudy.module.css';

const CaseStudy = () => (
  <section className="section section-alt" id="case-study">
    <div className="container">
      <AnimatedSection className={styles.sectionHead}>
        <span className="eyebrow">Case Study</span>
        <h2 className="section-title">
          Real business. <span>Real results.</span>
        </h2>
      </AnimatedSection>

      <AnimatedSection className={styles.card}>
        <div className={styles.header}>
          <div className={styles.clientBadge}>
            <div className={styles.clientInitials}>CA</div>
            <div>
              <div className={styles.clientName}>{CASE_STUDY.client}</div>
              <div className={styles.clientIndustry}>{CASE_STUDY.industry}</div>
            </div>
          </div>
        </div>

        <div className={styles.body}>
          <div className={styles.col}>
            <div className={styles.block}>
              <h4><Icon name="Building" size={14} color="var(--accent)" /> The Situation</h4>
              <p>{CASE_STUDY.situation}</p>
            </div>
            <div className={styles.block}>
              <h4><Icon name="Zap" size={14} color="var(--accent)" /> What We Built</h4>
              <p>{CASE_STUDY.solution}</p>
            </div>
          </div>

          <div className={styles.col}>
            <div className={styles.results}>
              <h4><Icon name="TrendingUp" size={14} color="var(--accent)" /> The Results</h4>
              <ul>
                {CASE_STUDY.results.map((r, i) => (
                  <li key={i}>
                    <span className={styles.resultDot}></span>
                    {r}
                  </li>
                ))}
              </ul>
            </div>

            <div className={styles.quote}>
              <Icon name="Quote" size={24} color="var(--accent)" />
              <blockquote>"{CASE_STUDY.quote}"</blockquote>
              <cite>— {CASE_STUDY.quotee}</cite>
            </div>
          </div>
        </div>

        <div className={styles.footer}>
          <Link to="/work" className="btn btn-outline">
            See More Results
            <Icon name="ArrowRight" size={15} />
          </Link>
        </div>
      </AnimatedSection>
    </div>
  </section>
);

export default CaseStudy;
