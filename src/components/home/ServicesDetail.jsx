// src/components/home/ServicesDetail.jsx
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { SERVICES } from '../../data/siteData';
import AnimatedSection from '../ui/AnimatedSection';
import Icon from '../ui/Icon';
import styles from './ServicesDetail.module.css';

const ServiceBlock = ({ service, index }) => {
  const isEven = index % 2 === 0;
  return (
    <div id={`service-${service.id}`} className={styles.block}>
      <div className={`container ${styles.inner} ${isEven ? styles.normal : styles.reversed}`}>
        {/* Visual */}
        <AnimatedSection direction={isEven ? 'left' : 'right'} className={styles.visual}>
          <div className={styles.visualCard} style={{ background: service.color }}>
            <div className={styles.visualIcon}>
              <Icon name={service.icon} size={64} color="rgba(255,255,255,0.9)" strokeWidth={1.25} />
            </div>
            <div className={styles.visualGlow} style={{ background: service.color }}></div>
            {/* Tags */}
            <div className={styles.typeTags}>
              {(service.types.length ? service.types : service.whoFor).slice(0, 4).map((t, i) => (
                <span key={i} className={styles.tag}>{t}</span>
              ))}
            </div>
          </div>
        </AnimatedSection>

        {/* Text */}
        <AnimatedSection direction={isEven ? 'right' : 'left'} delay={0.1} className={styles.text}>
          <span className="eyebrow">{`0${index + 1}`} / Service</span>
          <h2 className={styles.title}>{service.title}</h2>
          <p className={styles.desc}>{service.description}</p>

          {service.whoFor.length > 0 && (
            <div className={styles.whoFor}>
              <strong>Perfect for:</strong>{' '}
              {service.whoFor.join(' • ')}
            </div>
          )}

          <ul className={styles.includes}>
            {service.includes.map((item, i) => (
              <li key={i}>
                <span className={styles.checkIcon}>
                  <Icon name="Check" size={13} color="white" strokeWidth={2.5} />
                </span>
                {item}
              </li>
            ))}
          </ul>

          {service.example && (
            <div className={styles.example}>
              <Icon name="Quote" size={20} color="var(--accent)" />
              <p>{service.example}</p>
            </div>
          )}

          <Link to="/contact" className="btn btn-primary" style={{ marginTop: 8 }}>
            Get a Quote for This
            <Icon name="ArrowRight" size={16} />
          </Link>
        </AnimatedSection>
      </div>
    </div>
  );
};

const ServicesDetail = () => (
  <section className={styles.section}>
    {SERVICES.map((s, i) => (
      <ServiceBlock key={s.id} service={s} index={i} />
    ))}
  </section>
);

export default ServicesDetail;
