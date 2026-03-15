// src/components/home/Hero.jsx
import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { COMPANY } from '../../data/siteData';
import Icon from '../ui/Icon';
import styles from './Hero.module.css';

const Hero = () => {
  const [loaded, setLoaded] = useState(false);
  useEffect(() => { setTimeout(() => setLoaded(true), 100); }, []);

  return (
    <section className={styles.hero}>
      <div className={styles.bg}>
        <div className={styles.bgGrad}></div>
        <div className={styles.bgGrid}></div>
        <div className={styles.bgOrb1}></div>
        <div className={styles.bgOrb2}></div>
        <div className={styles.bgOrb3}></div>
      </div>

      <div className={`container ${styles.content}`}>
        {/* Left text */}
        <div className={`${styles.left} ${loaded ? styles.visible : ''}`}>
          <div className={styles.badge}>
            <span className={styles.badgeDot}></span>
            <span>Trusted by 50+ Indian Businesses</span>
          </div>

          <h1 className={styles.headline}>
            Get Your Business{' '}
            <span className={styles.highlight}>Online</span>{' '}
            — And Watch It{' '}
            <span className={styles.highlightAlt}>Grow</span>
          </h1>

          <p className={styles.sub}>
            We build websites, apps & digital systems for Indian businesses — affordable, fast, and built to bring you more customers.
          </p>

          <div className={styles.ctas}>
            <Link to="/contact" className="btn btn-primary btn-lg">
              <Icon name="MessageSquare" size={18} />
              Get Free Consultation
            </Link>
            <Link to="/work" className="btn btn-secondary btn-lg">
              See Our Work
              <Icon name="ArrowRight" size={18} />
            </Link>
          </div>

          <div className={styles.trust}>
            <div className={styles.trustItem}>
              <Icon name="Check" size={13} color="#16a349" />
              <span>No hidden costs</span>
            </div>
            <div className={styles.trustItem}>
              <Icon name="Check" size={13} color="#16a349" />
              <span>2–4 week delivery</span>
            </div>
            <div className={styles.trustItem}>
              <Icon name="Check" size={13} color="#16a349" />
              <span>Post-launch support</span>
            </div>
          </div>
        </div>

        {/* Right mockup — hidden on mobile via CSS */}
        <div className={`${styles.right} ${loaded ? styles.visible : ''}`}>
          <div className={styles.mockupWrap}>
            <div className={styles.browser}>
              <div className={styles.browserBar}>
                <div className={styles.dots}>
                  <span style={{ background: '#ff5f57' }}></span>
                  <span style={{ background: '#febc2e' }}></span>
                  <span style={{ background: '#28c840' }}></span>
                </div>
                <div className={styles.urlBar}>digitransformindia.com</div>
              </div>
              <div className={styles.browserContent}>
                <div className={styles.mockNav}>
                  <span></span><span></span><span></span>
                </div>
                <div className={styles.mockHero}>
                  <div className={styles.mockH1}></div>
                  <div className={styles.mockH2}></div>
                  <div className={styles.mockBtn}></div>
                </div>
                <div className={styles.mockCards}>
                  {[1, 2, 3].map(i => (
                    <div key={i} className={styles.mockCard}>
                      <div className={styles.mockCardIcon} style={{ background: i === 1 ? '#f5820d' : i === 2 ? '#1a3c6e' : '#16a349' }}></div>
                      <div className={styles.mockCardLines}><div></div><div></div></div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className={`${styles.floatCard} ${styles.fc1}`}>
              <div className={styles.fcIcon} style={{ background: 'rgba(22,163,73,0.12)' }}>
                <Icon name="TrendingUp" size={15} color="#16a349" />
              </div>
              <div>
                <div className={styles.fcVal}>+340%</div>
                <div className={styles.fcLabel}>Online Inquiries</div>
              </div>
            </div>

            <div className={`${styles.floatCard} ${styles.fc2}`}>
              <div className={styles.fcIcon} style={{ background: 'rgba(245,130,13,0.12)' }}>
                <Icon name="Star" size={15} color="#f5820d" />
              </div>
              <div>
                <div className={styles.fcVal}>50+</div>
                <div className={styles.fcLabel}>Happy Clients</div>
              </div>
            </div>

            <div className={`${styles.floatCard} ${styles.fc3}`}>
              <div className={styles.fcIcon} style={{ background: 'rgba(26,60,110,0.12)' }}>
                <Icon name="Zap" size={15} color="#1a3c6e" />
              </div>
              <div>
                <div className={styles.fcVal}>2–4 wks</div>
                <div className={styles.fcLabel}>Avg. Delivery</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className={styles.scrollCue}>
        <span>Scroll to explore</span>
        <div className={styles.scrollLine}></div>
      </div>
    </section>
  );
};

export default Hero;
