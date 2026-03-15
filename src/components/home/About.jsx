// src/components/home/About.jsx
import React from 'react';
import AnimatedSection from '../ui/AnimatedSection';
import Icon from '../ui/Icon';
import styles from './About.module.css';

const values = [
  { icon: 'IndianRupee', text: 'Honest pricing — always' },
  { icon: 'HeartHandshake', text: 'We only succeed when you do' },
  { icon: 'MessageSquare', text: 'No technical jargon, ever' },
  { icon: 'Users', text: 'Long-term relationships over quick transactions' },
];

const team = [
  { name: 'Arjun Sharma', role: 'Founder & CEO', initials: 'AS', color: '#1a3c6e' },
  { name: 'Priya Nair', role: 'Head of Design', initials: 'PN', color: '#7c3aed' },
  { name: 'Rahul Gupta', role: 'Lead Developer', initials: 'RG', color: '#059669' },
];

const About = () => (
  <section className="section" id="about">
    <div className="container">
      <div className={styles.grid}>
        <AnimatedSection direction="left" className={styles.left}>
          <span className="eyebrow">Who We Are</span>
          <h2 className="section-title">
            We're on a mission to help{' '}
            <span>Indian businesses</span> grow online
          </h2>
          <p className={styles.story}>
            DigiTransform India was started because we kept seeing the same story — great businesses, amazing products, hardworking owners — completely invisible online while less deserving competitors with websites were getting all the customers.
          </p>
          <p className={styles.story}>
            We started with one simple mission: make going digital accessible, affordable, and genuinely useful for every Indian business — from the dhaba in Lajpat Nagar to the furniture store in Rajkot.
          </p>

          <div className={styles.values}>
            {values.map((v, i) => (
              <div key={i} className={styles.value}>
                <div className={styles.valueIcon}>
                  <Icon name={v.icon} size={15} color="var(--accent)" />
                </div>
                <span>{v.text}</span>
              </div>
            ))}
          </div>

          <div className={styles.vision}>
            <Icon name="Rocket" size={17} color="var(--accent)" />
            <p>Our goal: help <strong>1,000 Indian businesses</strong> go digital by 2026.</p>
          </div>
        </AnimatedSection>

        <AnimatedSection direction="right" delay={0.15} className={styles.right}>
          <div className={styles.teamCard}>
            <h4 className={styles.teamLabel}>The Team</h4>
            <div className={styles.teamGrid}>
              {team.map((m, i) => (
                <div key={i} className={styles.member}>
                  <div className={styles.memberAvatar} style={{ background: m.color }}>
                    {m.initials}
                  </div>
                  <div className={styles.memberName}>{m.name}</div>
                  <div className={styles.memberRole}>{m.role}</div>
                </div>
              ))}
            </div>
            <div className={styles.teamNote}>
              <Icon name="MapPin" size={13} color="rgba(255,255,255,0.3)" />
              <span>Based in New Delhi — serving businesses across India</span>
            </div>
          </div>

          <div className={styles.statBig}>
            <div className={styles.statNum}>1,000</div>
            <div className={styles.statLabel}>businesses — our 2026 target</div>
            <div className={styles.statBar}>
              <div className={styles.statBarFill} style={{ width: '5%' }}></div>
            </div>
            <div className={styles.statProgress}>
              50 businesses helped so far. We're just getting started.
            </div>
          </div>
        </AnimatedSection>
      </div>
    </div>
  </section>
);

export default About;
