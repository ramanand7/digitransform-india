// src/pages/Work.jsx
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { PROJECTS, CASE_STUDY } from '../data/siteData';
import AnimatedSection from '../components/ui/AnimatedSection';
import Icon from '../components/ui/Icon';
import styles from './Work.module.css';

const FILTERS = ['All', 'Restaurant', 'Healthcare', 'Retail', 'Salon', 'Education', 'E-commerce'];

const ProjectCard = ({ project, index }) => (
  <AnimatedSection delay={index * 0.08} className={styles.projectCard}>
    <div className={styles.projectThumb} style={{ background: project.gradient }}>
      <div className={styles.projectThumbIcon}>
        <Icon name="Monitor" size={32} color="rgba(255,255,255,0.7)" strokeWidth={1.25} />
      </div>
      <span className={styles.projectCategory}>{project.category}</span>
    </div>
    <div className={styles.projectInfo}>
      <h3 className={styles.projectName}>{project.name}</h3>
      <p className={styles.projectDesc}>{project.description}</p>
      <div className={styles.projectResult}>
        <Icon name="TrendingUp" size={13} color="var(--green)" />
        <span>{project.result}</span>
      </div>
      <div className={styles.projectTags}>
        {project.tags.map((t, i) => (
          <span key={i} className={styles.projectTag}>{t}</span>
        ))}
      </div>
    </div>
  </AnimatedSection>
);

const Work = () => {
  const [filter, setFilter] = useState('All');
  const filtered = filter === 'All'
    ? PROJECTS
    : PROJECTS.filter(p => p.category === filter);

  return (
    <>
      {/* Page Header */}
      <section className={styles.header}>
        <div className={styles.headerBg}></div>
        <div className={styles.headerGrid}></div>
        <div className={`container ${styles.headerContent}`}>
          <AnimatedSection>
            <span className="eyebrow" style={{ color: 'rgba(255,255,255,0.6)' }}>Portfolio</span>
            <h1 className={styles.headerTitle}>
              Our Work — Real Projects,<br /><span>Real Results</span>
            </h1>
            <p className={styles.headerSub}>
              Every project here is a business that took the step to go digital. Here's what we built — and what happened after.
            </p>
          </AnimatedSection>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="section">
        <div className="container">
          <AnimatedSection className={styles.filters}>
            {FILTERS.map(f => (
              <button
                key={f}
                className={`${styles.filterBtn} ${filter === f ? styles.filterActive : ''}`}
                onClick={() => setFilter(f)}
              >
                {f}
              </button>
            ))}
          </AnimatedSection>

          <div className={styles.projectsGrid}>
            {filtered.map((p, i) => (
              <ProjectCard key={p.id} project={p} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* Case Studies */}
      <section className="section section-alt">
        <div className="container">
          <AnimatedSection className={styles.caseHead}>
            <span className="eyebrow">In-Depth</span>
            <h2 className="section-title">
              Case Studies — The Full <span>Story</span>
            </h2>
          </AnimatedSection>

          <AnimatedSection className={styles.caseCard}>
            <div className={styles.caseHeader}>
              <div className={styles.caseClient}>
                <div className={styles.caseAvatar}>CA</div>
                <div>
                  <div className={styles.caseClientName}>{CASE_STUDY.client}</div>
                  <div className={styles.caseIndustry}>{CASE_STUDY.industry}</div>
                </div>
              </div>
            </div>

            <div className={styles.caseBody}>
              <div className={styles.caseSection}>
                <h4 className={styles.caseSectionTitle}>
                  <Icon name="Building" size={14} color="var(--accent)" /> The Situation
                </h4>
                <p>{CASE_STUDY.situation}</p>
              </div>

              <div className={styles.caseSection}>
                <h4 className={styles.caseSectionTitle}>
                  <Icon name="Zap" size={14} color="var(--accent)" /> What We Built
                </h4>
                <p>{CASE_STUDY.solution}</p>
              </div>

              <div className={styles.caseResults}>
                <h4 className={styles.caseSectionTitle}>
                  <Icon name="TrendingUp" size={14} color="var(--accent)" /> The Results
                </h4>
                <ul>
                  {CASE_STUDY.results.map((r, i) => (
                    <li key={i}>
                      <span className={styles.resultDot}></span>
                      {r}
                    </li>
                  ))}
                </ul>
              </div>

              <div className={styles.caseQuote}>
                <Icon name="Quote" size={24} color="var(--accent)" />
                <blockquote>"{CASE_STUDY.quote}"</blockquote>
                <cite>— {CASE_STUDY.quotee}</cite>
              </div>
            </div>

            <div className={styles.caseCta}>
              <p>Want similar results for your business?</p>
              <Link to="/contact" className="btn btn-primary">
                Let's Talk
                <Icon name="ArrowRight" size={15} />
              </Link>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* Page CTA */}
      <section className={styles.pageCta}>
        <div className="container">
          <AnimatedSection className={styles.pageCtaContent}>
            <h2>Liked what you saw?</h2>
            <p>Let's build something like this for your business.</p>
            <Link to="/contact" className="btn btn-primary btn-lg">
              Get a Free Quote
              <Icon name="ArrowRight" size={17} />
            </Link>
          </AnimatedSection>
        </div>
      </section>
    </>
  );
};

export default Work;
